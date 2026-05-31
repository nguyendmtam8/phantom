import { strict as assert } from "node:assert";
import { test } from "node:test";
import { extractIdentityQrScanPayload } from "../mini-app/src/identityQrScanner.ts";

test("identity QR scanner extracts the first Phantom QR payload", () => {
  const payload = "phantom-idv1:abc123";
  assert.equal(
    extractIdentityQrScanPayload([
      { rawValue: "https://example.invalid" },
      { rawValue: `  ${payload}  ` },
    ]),
    payload,
  );
});

test("identity QR scanner ignores malformed camera detections", () => {
  assert.equal(
    extractIdentityQrScanPayload([
      { rawValue: null },
      { rawValue: 42 },
      { rawValue: "not-a-phantom-payload" },
    ]),
    null,
  );
});
