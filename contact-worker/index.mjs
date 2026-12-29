const topics = new Map([
  ["job-offer", "Job offer"],
  ["collaboration", "Collaboration"],
  ["feedback", "Portfolio feedback"],
  ["other", "Other"],
]);

const response = (status) => new Response(null, {
  status, headers: { "Cache-Control": "no-store" },
});

function parseForm(body) {
  if (!body || typeof body !== "object") return null;
  const { name, email, company = "", message, topic, token } = body;
  if (![name, email, company, message, topic, token].every(v => typeof v === "string")) return null;
  if ([name, email, company].some(v => /[\x00-\x1f\x7f]/.test(v))) return null;
  if (!topics.has(topic) || !token || token.length > 2048) return null;
  const address = email.trim();
  if (address.length > 254 || !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(address)) return null;
  if (name.trim().length < 2 || name.trim().length > 100 || company.trim().length > 100) return null;
  if (message.trim().length < 10 || message.trim().length > 1000) return null;
  return { name: name.trim(), email: address, company: company.trim(), message: message.trim(), topic, token };
}

// Fixed ten-minute windows. Store only a salted digest, never the IP or form.
async function withinLimit(db, ip, salt) {
  const window = Math.floor(Date.now() / 600000);
  const bytes = new TextEncoder().encode([salt, window, ip].join(":"));
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  const bucket = btoa(String.fromCharCode(...new Uint8Array(hash)));
  const [, result] = await db.batch([
    db.prepare("DELETE FROM contact_limits WHERE window < ?").bind(window),
    db.prepare(`INSERT INTO contact_limits VALUES (?, ?, 1)
      ON CONFLICT(bucket) DO UPDATE SET hits = hits + 1 WHERE hits < 3`).bind(bucket, window),
  ]);
  return result.meta.changes === 1;
}

export async function handle(request, env, verify = fetch) {
  const url = new URL(request.url);
  const allowed = env.PRODUCTION_HOST
    ? url.hostname === env.PRODUCTION_HOST
    : env.PREVIEW_DOMAIN && url.hostname.endsWith("." + env.PREVIEW_DOMAIN);
  if (!allowed) return response(403);
  if (!env.SITE_KEY || !env.TURNSTILE_SECRET || !env.INBOX || !env.EMAIL || !env.LIMITS) return response(503);
  if (request.method === "GET") {
    return Response.json({ sitekey: env.SITE_KEY }, { headers: { "Cache-Control": "no-store" } });
  }
  if (request.method !== "POST") return response(405);
  if (request.headers.get("origin") !== url.origin) return response(403);
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return response(415);
  const ip = request.headers.get("cf-connecting-ip");
  if (!ip) return response(403);
  const length = request.headers.get("content-length");
  if (!length || Number(length) > 16384) return response(413);
  const data = parseForm(await request.json().catch(() => null));
  if (!data) return response(400);
  const result = await verify("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: data.token, remoteip: ip }),
    signal: AbortSignal.timeout(8000),
  });
  if (!result.ok) return response(503);
  const check = await result.json();
  if (!check.success || check.hostname !== url.hostname || check.action !== "contact") return response(403);
  if (!await withinLimit(env.LIMITS, ip, env.TURNSTILE_SECRET)) return response(429);
  await env.EMAIL.send({
    from: "portfolio@send.szymon-michalek.dev",
    to: env.INBOX,
    replyTo: data.email,
    subject: "[Portfolio] " + topics.get(data.topic),
    text: [data.name, data.company, data.email, "", data.message].join("\n"),
  });
  return response(204);
}

export default {
  async fetch(request, env) {
    try {
      return await handle(request, env);
    } catch {
      return response(502);
    }
  },
};
