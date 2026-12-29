import assert from 'node:assert/strict';
import {serveMounted,rewriteText,isMounted} from './worker/mount.js';
assert.equal(isMounted('/X'),true);assert.equal(isMounted('/X/a'),true);assert.equal(isMounted('/XYZ'),false);assert.equal(isMounted('/x'),false);
const canonical=await serveMounted(new Request('https://example.com/X?a=1'),{}, {},{});assert.equal(canonical.status,308);assert.equal(canonical.headers.get('Location'),'https://example.com/X/?a=1');
let seen;
const app={async fetch(request){seen=request;return new Response('<html><head><title>Game</title></head><body><script src="app.js"></script><script>fetch("/api/beat");const v=`/media/id.mp4`;const a="https://outside.test/api/a";</script></body></html>',{headers:{'Content-Type':'text/html','Content-Length':'123','ETag':'old'}});}};
const html=await serveMounted(new Request('https://example.com/X/'),{}, {},app);assert.equal(new URL(seen.url).pathname,'/');assert.equal(html.headers.get('Content-Length'),null);assert.equal(html.headers.get('ETag'),null);const text=await html.text();assert.ok(text.includes('<base href="/X/">'));assert.ok(text.includes('/X/api/beat'));assert.ok(text.includes('/X/media/id.mp4'));assert.ok(text.includes('https://outside.test/api/a'));
const echo={async fetch(request){assert.equal(new URL(request.url).pathname,'/api/report');assert.equal(request.headers.get('Origin'),'https://example.com');return Response.json({body:await request.json()});}};
const post=await serveMounted(new Request('https://example.com/X/api/report',{method:'POST',headers:{Origin:'https://example.com'},body:'{"ok":true}'}),{}, {},echo);assert.deepEqual(await post.json(),{body:{ok:true}});
const bytes=new Uint8Array([0,255,8]);const media=await serveMounted(new Request('https://example.com/X/media/abcdef.mp4',{headers:{Range:'bytes=0-2'}}),{}, {},{async fetch(request){assert.equal(request.headers.get('Range'),'bytes=0-2');return new Response(bytes,{status:206,headers:{'Content-Type':'video/mp4','Content-Range':'bytes 0-2/300'}});}});assert.equal(media.status,206);assert.deepEqual(new Uint8Array(await media.arrayBuffer()),bytes);
const redirect=await serveMounted(new Request('https://example.com/X/index.html'),{}, {},{async fetch(){return new Response(null,{status:307,headers:{Location:'/'}});}});assert.equal(redirect.headers.get('Location'),'https://example.com/X/');
const root=await serveMounted(new Request('https://example.workers.dev/'),{}, {},{async fetch(request){assert.equal(new URL(request.url).pathname,'/');return new Response('original');}});assert.equal(await root.text(),'original');
assert.equal(rewriteText("location.origin+'/'"),"location.origin+'/X/'");
for(const [path,target]of [['/','/X/'],['/?from=old','/X/?from=old'],['/X/','/X/'],['/X','/X/'],['/admin','/X/admin'],['/assets/icon.webp','/X/assets/icon.webp'],['/media/abcdef.mp4','/X/media/abcdef.mp4'],['/index.html','/X/']]){
  const response=await serveMounted(new Request('https://three-unfinished-stories.example.workers.dev'+path),{}, {},{});assert.equal(response.status,308);assert.equal(response.headers.get('Location'),'https://example.com'+target);
}
const oldPost=await serveMounted(new Request('https://three-unfinished-stories.example.workers.dev/api/report',{method:'POST',body:'{}'}),{}, {},{});assert.equal(oldPost.status,308);assert.equal(oldPost.headers.get('Location'),'https://example.com/X/api/report');
console.log('PASS: old workers.dev canonical redirect, query/path preservation, no duplicate /X, asset/media/API redirects and new-domain loop prevention');
console.log('PASS: /X canonical path, mounted base/assets/API/media/share links, streaming Range, POST body/origin, redirects and existing workers.dev root');
