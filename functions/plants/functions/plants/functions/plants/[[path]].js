// صفحات دليل النباتات — بتتقدم من ملف واحد (plants-data.txt) جوه نفس الموقع
// المسار: /plants/<slug> أو /plants/<slug>.html
const HEADERS = { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=3600" };
const OLD = "https://ncc-plants.pages.dev/plants/";

function notFound() {
  return new Response(
    '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>الصفحة غير موجودة</title>' +
      '<body style="font-family:system-ui;padding:40px;text-align:center"><h1>الصفحة غير موجودة</h1>' +
      '<p><a href="' + OLD + '">دليل النباتات</a></p></body></html>',
    { status: 404, headers: HEADERS }
  );
}

export async function onRequest(context) {
  const { env, params, request } = context;
  const url = new URL(request.url);
  let parts = params && params.path ? params.path : "";
  if (Array.isArray(parts)) parts = parts.join("/");
  let slug = String(parts).replace(/^\/+|\/+$/g, "");
  if (slug.endsWith(".html")) slug = slug.slice(0, -5);
  if (!slug) return Response.redirect(OLD, 302);

  const res = await env.ASSETS.fetch(new URL("/plants-data.txt", url.origin));
  if (!res.ok) return new Response("data unavailable", { status: 500 });
  const text = await res.text();

  const marker = "@@" + slug + "@@\n";
  let from = -1;
  if (text.startsWith(marker)) from = marker.length;
  else {
    const i = text.indexOf("\n" + marker);
    if (i !== -1) from = i + 1 + marker.length;
  }
  if (from === -1) return notFound();

  const next = text.indexOf("\n@@", from);
  const html = next === -1 ? text.slice(from) : text.slice(from, next);
  return new Response(html, { headers: HEADERS });
}
