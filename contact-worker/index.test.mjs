import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import worker, { handle } from "./index.mjs";

const hostname = "branch.example.pages.dev";
const origin = "https://" + hostname;
const form = { name: "Jan", email: "jan@example.org", message: "Test message", topic: "other", token: "mock" };

function request(fields = {}) {
  const body = JSON.stringify({ ...form, ...fields });
  return new Request(origin + "/api/contact", {
    method: "POST", body,
    headers: {
      "content-type": "application/json", "cf-connecting-ip": "192.0.2.1",
      origin, "content-length": String(Buffer.byteLength(body)),
    },
  });
}

function setup(t) {
  const db = new DatabaseSync(":memory:");
  t.after(() => db.close());
  db.exec(readFileSync(new URL("./schema.sql", import.meta.url), "utf8"));
  const sent = [];
  const env = {
    PREVIEW_DOMAIN: "example.pages.dev", SITE_KEY: "public", TURNSTILE_SECRET: "secret",
    INBOX: "owner@example.org",
    EMAIL: { send: async mail => sent.push(mail) },
    LIMITS: {
      prepare: sql => ({ bind: (...args) => () => ({ meta: db.prepare(sql).run(...args) }) }),
      batch: statements => statements.map(run => run()),
    },
  };
  return { sent, env };
}

const valid = async () => Response.json({ success: true, hostname, action: "contact" });

test("Reject invalid input before verification or delivery", async t => {
  const { env, sent } = setup(t);
  for (const fields of [
    { name: "  " }, { name: "a".repeat(101) }, { company: "b".repeat(101) },
    { email: "not-an-address" }, { email: "a@b.pl\r\nBcc: other@example.org" },
    { topic: "constructor" }, { message: " ".repeat(20) }, { message: "a".repeat(1001) },
    { token: "" }, { token: "t".repeat(2049) }, { company: {} },
  ]) {
    const res = await handle(request(fields), env, () => assert.fail("verification attempted"));
    assert.equal(res.status, 400);
  }
  assert.equal(sent.length, 0);
});

test("Turnstile must confirm success, hostname and action", async t => {
  const { env, sent } = setup(t);
  for (const mismatch of [{ success: false }, { hostname: "other.example.org" }, { action: "login" }]) {
    const verify = async () => Response.json({ success: true, hostname, action: "contact", ...mismatch });
    assert.equal((await handle(request(), env, verify)).status, 403);
  }
  assert.equal(sent.length, 0);
});

test("Only the configured inbox receives mail, with a validated reply address", async t => {
  const { env, sent } = setup(t);
  const res = await handle(request({ to: "other@example.org", name: " Jan " }), env, valid);
  assert.equal(res.status, 204);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, env.INBOX);
  assert.equal(sent[0].replyTo, form.email);
  assert.match(sent[0].text, /^Jan\n/);
  assert.doesNotMatch(sent[0].text, /mock/);
});

test("Fourth verified submission in one window is rate limited", async t => {
  const { env, sent } = setup(t);
  t.mock.method(Date, "now", () => 1800000);
  for (const status of [204, 204, 204, 429]) {
    assert.equal((await handle(request(), env, valid)).status, status);
  }
  assert.equal(sent.length, 3);
  Date.now.mock.mockImplementation(() => 2400000);
  assert.equal((await handle(request(), env, valid)).status, 204);
});

test("Delivery failure does not expose exception details", async t => {
  const { env } = setup(t);
  t.mock.method(globalThis, "fetch", valid);
  env.EMAIL.send = () => { throw new Error("private provider details"); };
  const res = await worker.fetch(request(), env);
  assert.equal(res.status, 502);
  assert.equal(await res.text(), "");
});

test("Production only accepts the configured hostname and fails closed without a host", async (t) => {
  const { env } = setup(t);
  env.PRODUCTION_HOST = "example.org";
  const get = host => handle(new Request("https://" + host + "/api/contact"), env);
  assert.equal((await get("example.org")).status, 200);
  for (const host of [hostname, "shop.example.org", "example.org.invalid"]) {
    assert.equal((await get(host)).status, 403);
  }
  delete env.PRODUCTION_HOST;
  delete env.PREVIEW_DOMAIN;
  assert.equal((await get("example.org")).status, 403);
});
