// 받는 쪽(브라우저 역할) 복호화 — worker/webpush.js 와 다른 API(node:crypto)로 독립 구현해 서로 검증한다.
import crypto from 'node:crypto';

export function makeReceiver() {
  const ecdh = crypto.createECDH('prime256v1');
  ecdh.generateKeys();
  const auth = crypto.randomBytes(16);
  return {
    ecdh,
    auth,
    keys: { p256dh: ecdh.getPublicKey().toString('base64url'), auth: auth.toString('base64url') },
  };
}

const hmac = (key, data) => crypto.createHmac('sha256', key).update(data).digest();

export function decrypt(rx, body) {
  body = Buffer.from(body);
  const salt = body.subarray(0, 16);
  const rs = body.readUInt32BE(16);
  const idlen = body[20];
  const asPublic = body.subarray(21, 21 + idlen);
  const cipher = body.subarray(21 + idlen);
  if (rs !== 4096 || idlen !== 65) throw new Error(`bad header rs=${rs} idlen=${idlen}`);

  const uaPublic = rx.ecdh.getPublicKey();
  const secret = rx.ecdh.computeSecret(asPublic);
  const prkKey = hmac(rx.auth, secret);
  const ikm = hmac(prkKey, Buffer.concat([Buffer.from('WebPush: info\0'), uaPublic, asPublic, Buffer.from([1])]));
  const prk = hmac(salt, ikm);
  const cek = hmac(prk, Buffer.concat([Buffer.from('Content-Encoding: aes128gcm\0'), Buffer.from([1])])).subarray(0, 16);
  const nonce = hmac(prk, Buffer.concat([Buffer.from('Content-Encoding: nonce\0'), Buffer.from([1])])).subarray(0, 12);

  const d = crypto.createDecipheriv('aes-128-gcm', cek, nonce);
  d.setAuthTag(cipher.subarray(cipher.length - 16));
  const plain = Buffer.concat([d.update(cipher.subarray(0, cipher.length - 16)), d.final()]);
  let end = plain.length - 1;
  while (end >= 0 && plain[end] === 0) end--;
  if (plain[end] !== 2) throw new Error('missing last-record delimiter');
  return plain.subarray(0, end).toString('utf8');
}

/** VAPID Authorization 헤더 검증. 공개키는 헤더의 k= 값. */
export function verifyVapid(header, endpoint) {
  const m = /^vapid t=([^,]+), k=(.+)$/.exec(header || '');
  if (!m) throw new Error('bad Authorization header');
  const [h, p, s] = m[1].split('.');
  const claims = JSON.parse(Buffer.from(p, 'base64url').toString());
  const pub = Buffer.from(m[2], 'base64url');
  const key = crypto.createPublicKey({
    key: { kty: 'EC', crv: 'P-256', x: pub.subarray(1, 33).toString('base64url'), y: pub.subarray(33).toString('base64url') },
    format: 'jwk',
  });
  const ok = crypto.verify('sha256', Buffer.from(`${h}.${p}`), { key, dsaEncoding: 'ieee-p1363' }, Buffer.from(s, 'base64url'));
  if (!ok) throw new Error('VAPID signature invalid');
  if (claims.aud !== new URL(endpoint).origin) throw new Error('VAPID aud mismatch');
  if (claims.exp * 1000 < Date.now()) throw new Error('VAPID expired');
  return claims;
}
