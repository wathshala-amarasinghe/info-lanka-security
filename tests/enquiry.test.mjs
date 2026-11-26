import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { enquirySchema } from "../src/lib/enquiry.ts";
import { handleEnquiry } from "../src/lib/enquiry-handler.ts";
import { publicSiteUrl } from "../src/lib/site-config.ts";

const origin = "https://infolanka.invalid";
const enquiry = {
  fullName: "Test Visitor",
  phone: "077 123 4567",
  service: "static-guarding",
  location: "Colombo",
  message: "I would like to discuss visitor access coverage.",
};
const payload = { enquiry, token: "stub-token", requestId: randomUUID(), website: "" };

function request(body = JSON.stringify(payload), { headers, url = origin, ...options } = {}) {
  return new Request(`${url}/api/enquiries`, {
    method: "POST",
    headers: headers ?? { origin, "content-type": "application/json" },
    body,
    ...options,
  });
}

test("normalizes local and international numbers and accepts missing or whitespace-only email", () => {
  assert.equal(enquirySchema.parse(enquiry).phone, "+94771234567");
  assert.equal(enquirySchema.parse(enquiry).email, "");
  assert.equal(enquirySchema.parse({ ...enquiry, phone: "0044 20 7946 0958", email: "  " }).phone, "+442079460958");
  assert.equal(enquirySchema.parse({ ...enquiry, email: " visitor@example.com " }).email, "visitor@example.com");
  for (const phone of ["+94 077 123 4567", "077 123", "123456789", "+12 3456\n7890"]) {
    assert.equal(enquirySchema.safeParse({ ...enquiry, phone }).success, false, phone);
  }
  assert.equal(enquirySchema.safeParse({ ...enquiry, email: "visitor@example.com\nBcc: hidden@example.com" }).success, false);
});

test("accepts only HTTPS canonical origins with a public hostname", () => {
  assert.equal(publicSiteUrl("https://info-company.org").origin, "https://info-company.org");
  for (const url of ["http://info-company.org", "https://localhost", "https://127.0.0.1", "https://test.local", "https://info-company.org/path", "https://foo:bar@info-company.org"]) {
    assert.equal(publicSiteUrl(url), undefined, url);
  }
});

test("rejects disabled delivery, wrong origins, wrong hosts and native form encoding before reading a body", async () => {
  const delivery = { origin, verify: async () => assert.fail("verification should not run"), send: async () => assert.fail("send should not run") };
  const disabled = request();
  const result = await handleEnquiry(disabled);
  assert.equal(result.status, 503);
  assert.equal(disabled.bodyUsed, false);
  assert.equal(result.headers.get("cache-control"), "no-store");
  const wrongRequests = [
    [request(undefined, { headers: { "content-type": "application/json" } }), 403],
    [request(undefined, { headers: { origin: "https://foreign.invalid", "content-type": "application/json" } }), 403],
    [request(undefined, { url: "https://preview.invalid" }), 403],
    [request(undefined, { headers: { origin, "content-type": "application/x-www-form-urlencoded" } }), 415],
  ];
  for (const [input, status] of wrongRequests) {
    assert.equal((await handleEnquiry(input, delivery)).status, status);
    assert.equal(input.bodyUsed, false);
  }
});

test("bounds bodies with and without Content-Length and rejects malformed data", async () => {
  const delivery = { origin, verify: async () => assert.fail("verification should not run"), send: async () => assert.fail("send should not run") };
  const oversized = "x".repeat(16_385);
  assert.equal((await handleEnquiry(request(oversized), delivery)).status, 413);
  const declared = request("{}", { headers: { origin, "content-type": "application/json", "content-length": "16385" } });
  assert.equal((await handleEnquiry(declared, delivery)).status, 413);
  assert.equal(declared.bodyUsed, false);
  assert.equal((await handleEnquiry(request("{"), delivery)).status, 400);
  assert.equal((await handleEnquiry(request(JSON.stringify({ ...payload, website: "filled" })), delivery)).status, 400);
  const wrongNumber = request(JSON.stringify({ ...payload, enquiry: { ...enquiry, phone: "abc" } }));
  const fieldResponse = await handleEnquiry(wrongNumber, delivery);
  assert.equal(fieldResponse.status, 400);
  assert.ok((await fieldResponse.json()).errors.phone.length);
});

test("requires verification and forwards normalized data and the same retry ID to delivery", async (t) => {
  const send = t.mock.fn(async () => {});
  assert.equal((await handleEnquiry(request(), { origin, verify: async () => false, send })).status, 403);
  assert.equal(send.mock.callCount(), 0);
  const verified = { origin, verify: async (token) => token === payload.token, send };
  assert.equal((await handleEnquiry(request(), verified)).status, 200);
  assert.equal((await handleEnquiry(request(), verified)).status, 200);
  assert.equal(send.mock.callCount(), 2);
  assert.deepEqual(send.mock.calls[0].arguments, [{ ...enquiry, email: "", phone: "+94771234567" }, payload.requestId]);
  assert.deepEqual(send.mock.calls[1].arguments, send.mock.calls[0].arguments);
});

test("provider errors result in retryable messages with no leaked details", async (t) => {
  const log = t.mock.method(console, "error", () => {});
  const internal = async () => { throw new Error("internal provider detail"); };
  const outcomes = [
    [503, { origin, verify: internal, send: async () => assert.fail("send should not run") }],
    [502, { origin, verify: async () => true, send: internal }],
  ];
  for (const [status, delivery] of outcomes) {
    const result = await handleEnquiry(request(), delivery);
    assert.equal(result.status, status);
    assert.doesNotMatch(await result.text(), /internal provider detail|Test Visitor/);
  }
  assert.equal(log.mock.callCount(), 2);
});
