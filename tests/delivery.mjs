import assert from "node:assert/strict";
import { deliver } from "../lib/delivery.ts";
let envelope;
const fake = async (mail) => {
  envelope = mail;
  return 502;
};
const data = {
  type: "feedback",
  message: "Preview",
  email: "preview@example.invalid",
  mayContact: false,
  mayPublish: true,
};
delete process.env.APPROVED_EMAIL_PROVIDER;
assert.equal(await deliver(data, fake), 503);
assert.equal(envelope, undefined);
process.env.APPROVED_EMAIL_PROVIDER = "resend";
assert.equal(await deliver(data, fake), 502);
assert.equal(envelope.reply, undefined);
assert(!envelope.text.includes(data.email));
assert(envelope.text.includes("mayPublish — true"));
assert.equal(await deliver({ ...data, mayContact: true }, fake), 502);
assert.equal(envelope.reply, data.email);
console.log(
  "Provider gate, simulated failure and independent permissions passed",
);
