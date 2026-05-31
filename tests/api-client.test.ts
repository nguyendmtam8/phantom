import { test } from "node:test";
import assert from "node:assert/strict";

const { createApiClient, ApiError } = await import("../src/shared/apiClient.js");

interface Recorded { url: string; init: any; }

function fakeFetch(response: { status?: number; body: any }, sink: Recorded[]) {
  return async (url: any, init: any) => {
    sink.push({ url: String(url), init });
    return {
      ok: (response.status ?? 200) >= 200 && (response.status ?? 200) < 300,
      status: response.status ?? 200,
      json: async () => response.body,
    } as any;
  };
}

test("attaches the app-owned Authorization header and posts JSON", async () => {
  const calls: Recorded[] = [];
  const api = createApiClient({
    baseUrl: "https://phantom.test",
    getAuthToken: () => "tok_ABCDEFGHIJKLMNOPQRSTUVWXYZ012345",
    fetchImpl: fakeFetch({ body: { ok: true, session: { id: "s1" } } }, calls),
  });

  const res = await api.createSession({ type: "chat", ttl_sec: 3600 });
  assert.deepEqual(res, { ok: true, session: { id: "s1" } });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://phantom.test/api/sessions");
  assert.equal(calls[0].init.method, "POST");
  assert.equal(calls[0].init.headers["Authorization"], "Phantom-App-Device-V1 tok_ABCDEFGHIJKLMNOPQRSTUVWXYZ012345");
  assert.equal(calls[0].init.headers["Content-Type"], "application/json");
  assert.deepEqual(JSON.parse(calls[0].init.body), { type: "chat", ttl_sec: 3600 });
});

test("omits Authorization when there is no token (auth bootstrap)", async () => {
  const calls: Recorded[] = [];
  const api = createApiClient({
    baseUrl: "https://phantom.test",
    getAuthToken: () => null,
    fetchImpl: fakeFetch({ body: { ok: true, challenge: "abc", expires_in_sec: 300 } }, calls),
  });
  await api.authChallenge();
  assert.equal(calls[0].url, "https://phantom.test/api/native/auth/challenge");
  assert.equal(calls[0].init.headers["Authorization"], undefined);
});

test("throws ApiError with the server error code on ok:false", async () => {
  const api = createApiClient({
    baseUrl: "https://phantom.test",
    getAuthToken: () => "tok_ABCDEFGHIJKLMNOPQRSTUVWXYZ012345",
    fetchImpl: fakeFetch({ status: 403, body: { ok: false, error: "not_participant" } }, []),
  });
  await assert.rejects(api.getSession("s1"), (err: unknown) => {
    assert.ok(err instanceof ApiError);
    assert.equal((err as InstanceType<typeof ApiError>).code, "not_participant");
    assert.equal((err as InstanceType<typeof ApiError>).status, 403);
    return true;
  });
});

test("builds GET URLs without a body", async () => {
  const calls: Recorded[] = [];
  const api = createApiClient({
    baseUrl: "https://phantom.test",
    getAuthToken: () => "tok_ABCDEFGHIJKLMNOPQRSTUVWXYZ012345",
    fetchImpl: fakeFetch({ body: { ok: true, messages: [] } }, calls),
  });
  await api.getMessages("sess_42");
  assert.equal(calls[0].url, "https://phantom.test/api/sessions/sess_42/messages");
  assert.equal(calls[0].init.method, "GET");
  assert.equal(calls[0].init.body, undefined);
});
