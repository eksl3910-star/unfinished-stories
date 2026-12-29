// 계산기 아이콘 PNG 를 의존성 없이 그린다 (node tools/make-icons.cjs).
// 어두운 바탕 + 회색 키 + 주황 "=" 키. 4배 슈퍼샘플링으로 가장자리를 부드럽게 한다.
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const OUT = path.join(__dirname, '..', 'public', 'icons');
fs.mkdirSync(OUT, { recursive: true });

const crcTable = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function png(w, h, rgba) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (w * 4 + 1)] = 0; rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4); }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
function inRound(x, y, r) { // 단위 좌표의 사각형 [x0,y0,x1,y1] 둥근 모서리 판정
  const [x0, y0, x1, y1, rad] = r;
  if (x < x0 || x > x1 || y < y0 || y > y1) return false;
  const cx = Math.min(Math.max(x, x0 + rad), x1 - rad);
  const cy = Math.min(Math.max(y, y0 + rad), y1 - rad);
  return (x - cx) ** 2 + (y - cy) ** 2 <= rad * rad;
}

/** 단위 좌표(0..1)의 도형 목록을 그린다. 뒤에 있는 도형이 위에 그려진다. */
function draw(size, shapes, pad) {
  const SS = 4;
  const buf = Buffer.alloc(size * size * 4);
  for (let py = 0; py < size; py++) for (let px = 0; px < size; px++) {
    let r = 0, g = 0, b = 0, a = 0;
    for (let sy = 0; sy < SS; sy++) for (let sx = 0; sx < SS; sx++) {
      let x = (px + (sx + 0.5) / SS) / size, y = (py + (sy + 0.5) / SS) / size;
      x = (x - pad) / (1 - 2 * pad); y = (y - pad) / (1 - 2 * pad);
      let col = null;
      for (const s of shapes) if (inRound(x, y, s.r)) col = s.c;
      if (col) { r += col[0]; g += col[1]; b += col[2]; a += 255; }
    }
    const n = SS * SS, i = (py * size + px) * 4;
    buf[i] = a ? r / (a / 255) : 0; buf[i + 1] = a ? g / (a / 255) : 0; buf[i + 2] = a ? b / (a / 255) : 0; buf[i + 3] = a / n;
  }
  return png(size, size, buf);
}

function iconShapes(full) {
  const bg = hex('#1c1c1e'), key = hex('#4a4a4c'), light = hex('#a5a5a5'), orange = hex('#ff9f0a'), screen = hex('#2c2c2e');
  const s = [];
  s.push({ r: full ? [0, 0, 1, 1, 0] : [0, 0, 1, 1, 0.225], c: bg });
  s.push({ r: [0.2, 0.17, 0.8, 0.33, 0.04], c: screen });
  const cols = [0.2, 0.36, 0.52, 0.68], rows = [0.4, 0.54, 0.68];
  const k = 0.12;
  rows.forEach((y, ri) => cols.forEach((x, ci) => {
    const c = ci === 3 ? orange : ri === 0 ? light : key;
    s.push({ r: [x, y, x + k, y + k, k / 2], c });
  }));
  // "=" 를 주황 키 위에
  const ex = cols[3], ey = rows[2], w = hex('#ffffff');
  s.push({ r: [ex + 0.03, ey + 0.04, ex + k - 0.03, ey + 0.055, 0.007], c: w });
  s.push({ r: [ex + 0.03, ey + 0.068, ex + k - 0.03, ey + 0.083, 0.007], c: w });
  return s;
}

const write = (name, size, full, pad = 0) => {
  fs.writeFileSync(path.join(OUT, name), draw(size, iconShapes(full), pad));
  console.log('wrote', name);
};
write('icon-192.png', 192, false);
write('icon-512.png', 512, false);
write('apple-touch-icon.png', 180, true);           // iOS 가 직접 모서리를 깎는다
write('icon-maskable-512.png', 512, true, 0.1);     // 안전 영역 안에 들어가게 여백
// 알림 배지(안드로이드 상태바): 흰색 "=" 만
fs.writeFileSync(path.join(OUT, 'badge-96.png'), draw(96, [
  { r: [0.2, 0.33, 0.8, 0.45, 0.05], c: [255, 255, 255] },
  { r: [0.2, 0.55, 0.8, 0.67, 0.05], c: [255, 255, 255] },
], 0));
console.log('wrote badge-96.png');
// 진짜 폰 알림에 쓰는 배지: 흰색 달력 모양(c: null 은 뚫린 곳)
const W = [255, 255, 255];
fs.writeFileSync(path.join(OUT, 'badge-cal-96.png'), draw(96, [
  { r: [0.12, 0.17, 0.88, 0.89, 0.13], c: W },
  { r: [0.21, 0.41, 0.79, 0.80, 0.05], c: null },
  { r: [0.29, 0.07, 0.38, 0.25, 0.045], c: W },
  { r: [0.62, 0.07, 0.71, 0.25, 0.045], c: W },
  { r: [0.54, 0.56, 0.70, 0.72, 0.03], c: W },
], 0));
console.log('wrote badge-cal-96.png');
