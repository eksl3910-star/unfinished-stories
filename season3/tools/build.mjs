// 올릴 폴더(dist)를 만든다. wrangler 가 dev·deploy 전에 저절로 부른다(wrangler.jsonc 의 build).
// 게임은 example.com/calendar/ 에서 열리므로 public 의 파일을 dist/calendar 아래에 하드링크로 놓는다
// (용량을 더 쓰지 않고, dist 를 지워도 public 은 그대로다). 고칠 때는 늘 public 을 고친다.
// public/_headers·.assetsignore 의 경로에는 앞에 /calendar 를 붙여 dist 에 둔다.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(ROOT, 'dist'), out = path.join(dist, 'calendar'), pub = path.join(ROOT, 'public');
fs.mkdirSync(dist, { recursive: true });
const files = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir, { recursive: true, withFileTypes: true }).filter((d) => d.isFile()).map((d) => path.relative(dir, path.join(d.parentPath, d.name))) : []);
const want = new Set(files(pub));
for (const f of files(out)) if (!want.has(f) && !/^pack[\w-]*\.[0-9a-f]{10}\.(js|css)$/.test(f)) fs.unlinkSync(path.join(out, f));
for (const f of want) {
  if (f === 'index.html') continue; // 아래에서 버전 번호를 붙여 따로 쓴다
  const a = path.join(pub, f), b = path.join(out, f);
  const sa = fs.statSync(a, { bigint: true }), sb = fs.statSync(b, { bigint: true, throwIfNoEntry: false });
  if (sb && sa.ino === sb.ino) continue;
  if (sb) fs.unlinkSync(b);
  fs.mkdirSync(path.dirname(b), { recursive: true });
  fs.linkSync(a, b);
}
const write = (name, text) => { const f = path.join(dist, name); if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== text) fs.writeFileSync(f, text); };
const lines = (f) => fs.readFileSync(path.join(pub, f), 'utf8').split(/\r?\n/);
// index.html 이 부르는 js·css 에 내용으로 만든 버전 번호를 붙인다. 고친 파일은 번호가 저절로 바뀌어 휴대폰에 옛 파일이 남지 않는다
const page = path.join(out, 'index.html'), src = path.join(pub, 'index.html');
if (fs.existsSync(page) && fs.statSync(page, { bigint: true }).ino === fs.statSync(src, { bigint: true }).ino) fs.unlinkSync(page); // 하드링크면 끊는다(public 을 덮어쓰지 않게)
const sha = (t) => crypto.createHash('sha1').update(t).digest('hex').slice(0, 10);
const read = (f) => fs.readFileSync(path.join(pub, f), 'utf8');
/* 휴대폰이 파일 170여 개를 하나씩 받느라 시작이 느렸다 → js 는 한 파일, css 도 한 파일로 묶는다(이름에 내용 번호가 들어가 오래 저장해도 된다).
   묶음 안에서도 파일마다 따로 <script> 로 실행하므로 순서와 결과는 하나씩 부를 때와 같다.
   큰 번역 사전은 한국어로 하는 사람에게는 빈 사전으로 바꿔 보낸다(말을 바꾸면 새로고침되면서 사전이 든 묶음을 받는다). */
const DICT = /^i18n-(ja-(story|ui|apps|social|more|last)|zh-(full|cn)|en-(story|ui))\.js$/;
let html = fs.readFileSync(src, 'utf8');
const js = [...html.matchAll(/<script defer src="([\w-]+\.js)(?:\?[^"]*)?"><\/script>/g)], css = [...html.matchAll(/<link rel="stylesheet" href="([\w-]+\.css)(?:\?[^"]*)?">/g)];
const empty = (f) => [...read(f).matchAll(/^(?:const|let|var) ([A-Za-z_$][\w$]*)\s*=\s*\{/gm)].map((m) => `const ${m[1]}={};`).join('');
const pack = (ko) => `(()=>{const run=(n,t)=>{const s=document.createElement('script');s.textContent=t+'\\n//# sourceURL=/calendar/'+n;document.head.append(s);s.remove();};\n${js.map(([, f]) => `run(${JSON.stringify(f)},${JSON.stringify(ko && DICT.test(f) ? empty(f) : read(f))});`).join('\n')}\n})();\n`;
for (const f of js.map((m) => m[1]).filter((f) => DICT.test(f))) if (!empty(f)) throw new Error('번역 사전 이름을 못 찾음: ' + f);
const sheet = css.map(([, f]) => `/* ${f} */\n${read(f)}`).join('\n');
const made = { ko: pack(true), all: pack(false) }, name = { ko: `pack.${sha(made.ko)}.js`, all: `pack-all.${sha(made.all)}.js`, css: `pack.${sha(sheet)}.css` };
// 옛 묶음도 최근 9개는 남긴다: 올린 직후 1분은 옛 index.html 을 받는 사람이 있어서, 옛 묶음이 없으면 화면이 안 뜬다
const when = (f) => { try { return fs.statSync(path.join(out, f)).mtimeMs; } catch { return 0; } }; // 동시에 도는 빌드가 먼저 지웠을 수 있다
const old = fs.readdirSync(out).filter((f) => /^pack[\w-]*\./.test(f) && !Object.values(name).includes(f)).sort((a, b) => when(b) - when(a));
// 올리기 전에 여러 번 묶으면 지금 올라가 있는 묶음이 밀려나므로 3시간 안에 만든 것은 다 남긴다
for (const f of old.slice(40).filter((f) => Date.now() - when(f) > 3 * 36e5)) fs.rmSync(path.join(out, f), { force: true });
write('calendar/' + name.ko, made.ko); write('calendar/' + name.all, made.all); write('calendar/' + name.css, sheet);
// 새 버전이 퍼지는 1분 사이에 묶음을 못 받으면 잠깐 뒤 다시 연다(1분쯤까지)
const retry = `function packFail(){var n=+sessionStorage.packFail||0;if(n<25){sessionStorage.packFail=n+1;if(document.body)document.body.insertAdjacentHTML('beforeend','<p style="position:fixed;left:0;right:0;top:46%;z-index:99999;text-align:center;color:#8e8e93;font:15px -apple-system,sans-serif">불러오는 중</p>');setTimeout(function(){location.reload()},n<4?1200:2500)}}`;
// 휴대폰 언어가 중국어·일본어면 그 말로 바로 시작한다(나라만 봤더니 VPN 을 켰거나 한국에 있는 중국 사람은 중국어가 안 나왔다, 2026-12-25). 전에 나라로 잘못 골라 둔 것도 고친다. 직접 고른 언어는 그대로.
// 언어를 아직 고르지 않은 사람은 접속한 나라에 맞춰 저절로 바꾼다(한국 한국어 · 일본 일본어 · 중국·대만·홍콩·마카오 중국어 · 그 밖 영어).
// 나라는 Cloudflare 가 주는 /cdn-cgi/trace 로 안다. 한국어 화면은 기다리지 않고 바로 뜨고, 다른 나라일 때만 언어를 적어 두고 한 번 새로 연다.
// 한국어 휴대폰으로 이미 하던 사람은 해외에 있어도 그대로 둔다.
const where = `function where(){try{if(/^ko/i.test(navigator.language)&&(localStorage.getItem('s3.save')||localStorage.getItem('s3.meta')))return;var used=0;addEventListener('pointerdown',function(){used=1},true);fetch('/cdn-cgi/trace',{cache:'no-store'}).then(function(r){return r.ok?r.text():''}).then(function(t){var c=(/^loc=([A-Z]{2})$/m.exec(t)||[])[1];if(!c||c==='XX'||c==='KR'||c==='KP')return;var g=c==='JP'?'ja':/^(CN|TW|HK|MO)$/.test(c)?'zh-CN':'en',k='unfinished-language-v1';if(localStorage.getItem(k))return;localStorage.setItem(k,g);localStorage.setItem('s3.autoLang',g);if(!used&&localStorage.getItem(k)===g)location.reload()}).catch(function(){})}catch(e){}}`;
const loader = `<script>window.S3_BUILD='${sha(made.all + sheet)}';${retry}${where}(function(){var l=null,k='unfinished-language-v1',a='s3.autoLang',n=navigator.language||'',w=/^zh/i.test(n)?'zh-CN':/^ja/i.test(n)?'ja':'';try{l=localStorage.getItem(k);if(w&&w!==l&&(!l||l===localStorage.getItem(a))){localStorage.setItem(k,w);localStorage.setItem(a,w);l=w}}catch(e){}document.write('<script defer src="'+(l==='ja'||l==='en'||l==='zh-CN'?'${name.all}':'${name.ko}')+'" onload="sessionStorage.removeItem(\\'packFail\\')" onerror="packFail()"><\\/script>');if(!l)where()})()</script>`;
html = html.replace(js[0][0], () => '@@JS@@').replace(css[0][0], () => `<link rel="stylesheet" href="${name.css}" onerror="packFail()">`);
for (const [t] of js.slice(1)) html = html.replace(t, ''); for (const [t] of css.slice(1)) html = html.replace(t + '\n', '').replace(t, '');
write('calendar/index.html', html.replace('@@JS@@', () => loader).replace(/\b(src|href)="([\w./-]+\.(?:js|css))(?:\?v=[^"]*)?"/g, (m, k, f) => (fs.existsSync(path.join(pub, f)) ? `${k}="${f}?v=${sha(read(f))}"` : m)));

write('_headers', lines('_headers').map((l) => (l.startsWith('/') ? '/calendar' + l : l)).join('\n'));
write('.assetsignore', ['calendar/_headers', 'calendar/.assetsignore', ...lines('.assetsignore').map((l) => (l && !l.startsWith('#') ? 'calendar/' + l : l))].join('\n'));
// 소리·영상 크기표: worker/media.js 가 나눠 보낼 때 쓴다
const sizes = Object.fromEntries([...want].filter((f) => /\.(mp4|m4a|mp3)$/i.test(f)).sort().map((f) => [f.replaceAll('\\', '/'), fs.statSync(path.join(pub, f)).size]));
const table = JSON.stringify(sizes, null, 1) + '\n', tf = path.join(ROOT, 'worker', 'media.json');
if (!fs.existsSync(tf) || fs.readFileSync(tf, 'utf8') !== table) fs.writeFileSync(tf, table);
