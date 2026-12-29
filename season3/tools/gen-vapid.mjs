// VAPID 키 한 쌍을 만든다.
//   node tools/gen-vapid.mjs          → .dev.vars(로컬 개발용)에 쓴다. 이미 있으면 키 줄만 바꾼다.
//   node tools/gen-vapid.mjs --print  → 화면에만 출력(배포용 secret 등록 시)
// 배포: npx wrangler secret put VAPID_PRIVATE_JWK / VAPID_PUBLIC_KEY
// 주의: 키를 바꾸면 기존 구독이 전부 무효가 된다. 24일 개통 시작 후에는 절대 바꾸지 않는다.
import { webcrypto as crypto } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
const jwk = await crypto.subtle.exportKey('jwk', pair.privateKey);
const raw = Buffer.from(await crypto.subtle.exportKey('raw', pair.publicKey));
const pub = raw.toString('base64url');
const priv = JSON.stringify({ kty: jwk.kty, crv: jwk.crv, x: jwk.x, y: jwk.y, d: jwk.d });

if (process.argv.includes('--print')) {
  console.log('VAPID_PUBLIC_KEY=' + pub);
  console.log('VAPID_PRIVATE_JWK=' + priv);
} else {
  const file = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '.dev.vars');
  let text = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  text = text.split(/\r?\n/).filter((l) => l && !/^VAPID_(PUBLIC_KEY|PRIVATE_JWK)=/.test(l)).join('\n');
  text += `${text ? '\n' : ''}VAPID_PUBLIC_KEY=${pub}\nVAPID_PRIVATE_JWK=${priv}\n`;
  fs.writeFileSync(file, text);
  console.log('wrote .dev.vars (public key ' + pub.slice(0, 12) + '…)');
}
