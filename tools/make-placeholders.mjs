// 저장소에 없는 이미지 자리에 회색 그림을 채운다. 이미 있는 파일은 건드리지 않는다.
//   node tools/make-placeholders.mjs
// 소리·영상·글꼴은 만들지 않는다(없으면 소리 없이 돈다). 목록은 assets-manifest.txt.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
// 확장자가 webp·jpg 여도 브라우저는 내용을 보고 PNG 로 읽는다
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGPYvXs3AARmAjKtwk2xAAAAAElFTkSuQmCC', 'base64');
const SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><path fill="#bbb" d="M0 0h1v1H0z"/></svg>';
let made = 0;
for (const f of fs.readFileSync(path.join(ROOT, 'assets-manifest.txt'), 'utf8').split(/\r?\n/)) {
  if (!/\.(webp|png|jpe?g|svg)$/i.test(f)) continue;
  const to = path.join(ROOT, f);
  if (fs.existsSync(to)) continue;
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.writeFileSync(to, f.endsWith('.svg') ? SVG : PNG);
  made++;
}
console.log(`자리표시 그림 ${made}개를 만들었습니다.`);
