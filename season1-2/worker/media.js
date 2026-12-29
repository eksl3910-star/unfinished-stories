/* /media/<id>.mp4 — the long YouTube videos, streamed from the R2 bucket tus-media (binding MEDIA). Static assets are limited to
   25 MiB a file, which forced 360p; R2 has no such limit. Range requests are answered with 206 so the player can seek and
   iPhone Safari can stream. The Range header is parsed here and R2 is asked for exact bytes: the range R2 reports back is not
   reliable for every form (its suffix can be NaN), and Safari refuses a wrong Content-Range. */
export async function media(request, env, url) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('method', { status: 405 });
  if (!env.MEDIA) return new Response('unavailable', { status: 503 });
  const key = decodeURIComponent(url.pathname.slice('/media/'.length));
  if (!/^[A-Za-z0-9_-]{6,20}\.mp4$/.test(key)) return new Response('not found', { status: 404 });
  const meta = await env.MEDIA.head(key);
  if (!meta) return new Response('not found', { status: 404 });
  const size = meta.size, h = new Headers();
  meta.writeHttpMetadata(h);
  h.set('etag', meta.httpEtag);
  h.set('accept-ranges', 'bytes');
  if (!h.has('content-type')) h.set('content-type', 'video/mp4');
  if (!h.has('cache-control')) h.set('cache-control', 'public, max-age=31536000, immutable');
  if (request.headers.get('if-none-match') === meta.httpEtag) return new Response(null, { status: 304, headers: h });
  /* a range is honoured only if the file is still the one the client asked about */
  const ifRange = request.headers.get('if-range');
  const header = !ifRange || ifRange === meta.httpEtag ? request.headers.get('range') : null;
  const m = header && /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (m && (m[1] || m[2])) {
    let start, end;
    if (m[1]) { start = Number(m[1]); end = m[2] ? Math.min(Number(m[2]), size - 1) : size - 1; }
    else { const n = Math.min(Number(m[2]), size); start = size - n; end = size - 1; }
    if (start >= size || end < start) { h.set('content-range', `bytes */${size}`); return new Response(null, { status: 416, headers: h }); }
    const length = end - start + 1;
    h.set('content-range', `bytes ${start}-${end}/${size}`);
    h.set('content-length', String(length));
    if (request.method === 'HEAD') return new Response(null, { status: 206, headers: h });
    const part = await env.MEDIA.get(key, { range: { offset: start, length } });
    if (!part) return new Response('not found', { status: 404 });
    return new Response(part.body, { status: 206, headers: h });
  }
  h.set('content-length', String(size));
  if (request.method === 'HEAD') return new Response(null, { status: 200, headers: h });
  const all = await env.MEDIA.get(key);
  if (!all) return new Response('not found', { status: 404 });
  return new Response(all.body, { status: 200, headers: h });
}
