// 소리·영상 나눠 보내기. iPhone(Safari)은 "몇 바이트부터 몇 바이트까지"(Range)로 물어보고 206 으로 답해야만 재생한다.
// 정적 파일은 늘 전체(200)를 보내므로, 소리·영상만 여기를 거쳐 필요한 만큼 잘라 보낸다.
// 크기표(media.json)는 tools/build.mjs 가 만든다.
import SIZES from './media.json';

export const isMedia = (p) => /\.(mp4|m4a|mp3)$/i.test(p);

const cut = (start, end) => {
  let pos = 0;
  return new TransformStream({
    transform(chunk, out) {
      const a = Math.max(start - pos, 0), b = Math.min(end + 1 - pos, chunk.byteLength);
      if (b > a) out.enqueue(chunk.subarray(a, b));
      pos += chunk.byteLength;
      if (pos > end) out.terminate(); // 나머지는 읽지 않는다
    },
  });
};

export async function media(req, env, p) {
  const range = req.headers.get('range'), ifRange = req.headers.get('if-range');
  const ask = new Headers(req.headers);
  ask.delete('range'); ask.delete('if-range');
  const res = await env.ASSETS.fetch(new Request(req.url, { method: req.method, headers: ask }));
  let size; try { size = SIZES[decodeURIComponent(p).slice(1)]; } catch { /* 깨진 주소 */ }
  if (res.status !== 200 || !size) return res;

  const h = new Headers(res.headers);
  h.set('accept-ranges', 'bytes');
  const m = /^bytes=(\d*)-(\d*)$/.exec((range || '').trim());
  const same = !ifRange || ifRange.replace(/^W\//, '') === (h.get('etag') || '').replace(/^W\//, '');
  if (req.method !== 'GET' || !m || (!m[1] && !m[2]) || !same) return new Response(res.body, { status: 200, headers: h });

  const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
  const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  if (start > end) {
    await res.body?.cancel();
    h.set('content-range', `bytes */${size}`); h.delete('content-length');
    return new Response(null, { status: 416, headers: h });
  }
  h.set('content-range', `bytes ${start}-${end}/${size}`);
  h.set('content-length', String(end - start + 1));
  return new Response(res.body.pipeThrough(cut(start, end)).pipeThrough(new FixedLengthStream(end - start + 1)), { status: 206, headers: h });
}
