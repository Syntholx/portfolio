// Only the preview project has this private service binding until release.
export function onRequest({ request, env }) {
  if (!env.CONTACT) return new Response(null, { status: 503 });
  return env.CONTACT.fetch(request);
}
