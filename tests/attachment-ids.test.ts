import { test } from "node:test";
import { strict as assert } from "node:assert";
import {
  ATTACHMENT_ID_PATTERN,
  generateAttachmentId,
  isValidAttachmentId,
} from "../src/services/attachmentIds.js";

test("attachment ids are safe for Redis keys and URL paths", () => {
  const id = generateAttachmentId(1770000000000);

  assert.match(id, ATTACHMENT_ID_PATTERN);
  assert.equal(isValidAttachmentId(id), true);
  assert.equal(isValidAttachmentId("att_vector_001"), true);
  assert.equal(isValidAttachmentId("att_../.env"), false);
  assert.equal(isValidAttachmentId("att_has-dashes"), false);
  assert.equal(isValidAttachmentId("msg_vector_001"), false);
  assert.equal(isValidAttachmentId(null), false);
});
