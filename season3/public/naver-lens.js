

(()=>{if(typeof nvGo!=='function')return;
const shots=()=>window.stShots?.()||[],shotOf=id=>shots().find(x=>x.id===id);
/* the file name of a picture, without folder or ?v= — the same picture under another path (admin page, cache bust) still matches */
const base=s=>{const m=String(s||'').split('?')[0].split('#')[0].match(/([^/]+)\.(?:webp|png|jpe?g|gif)$/i);return m?m[1].toLowerCase():'';};
/* pictures that are part of the screen, not the content (icons, interface art, avatars) are not searched */
const SKIP=/assets\/(?:icons|ui|sounds|calls)\/|avatar|profile|emoji|sticker/i;
const srcsOf=html=>[...String(html||'').matchAll(/src="([^"]+)"/g)].map(m=>m[1]).filter(s=>!/^data:/.test(s)&&!SKIP.test(s));
const picked=id=>{const sh=shotOf(id);if(sh)return new Set(srcsOf(sh.html).map(base).filter(Boolean));const u=MEDIA.photos?.[id];return new Set(u&&!/^data:/.test(u)?[base(u)]:[]);};
const hit=(html,keys)=>{for(const s of srcsOf(html))if(keys.has(base(s)))return true;return false;};
function lensFind(keys){const out=[];if(!keys.size)return out;
 /* X: what the X app would draw for each visible post (quote cards of the photo post count: they show it too) */
 try{const posts=typeof xPosts==='function'?xPosts():[];
  posts.forEach((p,i)=>{let h='';try{h=xRow(p);}catch(e){return;}if(!hit(h,keys))return;const a=xAccount(p.by);
   out.push({k:'x',id:p.id,who:`${a.name} @${a.handle}`,text:String(p.text||'').replace(/\s+/g,' '),when:p.ago||'',at:typeof p._at==='number'?p._at:-1e9+(posts.length-i)});});}catch(e){}
 out.sort((a,b)=>a.at-b.at);
 

 try{const priv=()=>{try{return ig.acct==='B'?ig.bPrivate!==false:!!ig.profile?.private;}catch(e){return true;}};
  const posts=typeof igAllPosts==='function'?igAllPosts():[];
  for(const p of posts){if(!p||(p.author==='me'&&priv()))continue;let h='';try{h=igPostCard(p);}catch(e){continue;}if(!hit(h,keys))continue;const a=igAccount(p.author);
   

   if(p.author==='s2her'){out.push({k:'igp',id:'',who:'@'+String(a.handle||'').slice(0,2)+'•••••',text:'비공개 계정입니다 · 📍 오후세시 연남',when:p.date||''});continue;}
   out.push({k:'ig',id:p.id,who:a.handle||a.name||'',text:String(p.caption||'').replace(/\s+/g,' '),when:p.date||''});}}catch(e){}
 try{const posts=[...(typeof wvArtistPosts==='function'?wvArtistPosts():[]),...(typeof wvOwnPosts==='function'?wvOwnPosts():[])];
  for(const p of posts){if(!p)continue;let h='';try{h=wvPostCard(p);}catch(e){continue;}if(!hit(h,keys))continue;
   out.push({k:'wv',id:p.id,who:p.name||'',text:String(p.text||'').replace(/\s+/g,' '),when:p.date||''});}}catch(e){}
 /* NAVER news shown in the game */
 try{const news=typeof stNewsLive==='function'?stNewsLive():[];
  for(const n of news){const img=typeof nvImg==='function'?nvImg(n.id):'';if(img&&keys.has(base(img)))out.push({k:'news',id:n.id,who:n.outlet||'',text:n.title||'',when:typeof stShort==='function'?stShort(n.day||0):'',img});}}catch(e){}
 return out;}
let lensPhoto='';
const thumb=id=>shotOf(id)?`<span class="photo-fill shot-fill" data-shot="${esc(id)}"></span>`:`<img src="${esc(MEDIA.photos?.[id]||'')}" alt="" loading="lazy">`;
 
function lensPick(){const hidden=new Set(prefs.photoHidden||[]),all=photoData.filter(p=>!state.deleted.includes(p.id)&&(shotOf(p.id)||MEDIA.photos?.[p.id]));
 const grid=l=>`<div class="st-pick-grid">${l.map(p=>B('nv-lens-pick',thumb(p.id),`data-id="${esc(p.id)}" aria-label="이 사진으로 검색"`)).join('')}</div>`;
 const list=all.filter(p=>!hidden.has(p.id)).slice(0,60),hid=all.filter(p=>hidden.has(p.id)).slice(0,60);
 sheet(`<h2>사진 선택</h2>${list.length?grid(list):'<p class="empty-native">사진 없음</p>'}${hid.length?`<h3 class="nv-lens-hid">가려진 항목</h3>${grid(hid)}`:''}${B('dismiss','취소','class="cancel"')}`);}
function lensPage(){const id=lensPhoto,res=lensFind(picked(id));
 nvPage('nv-lensp',`<header class="nv-lens-top">${B('nv-back',NVI.back,'aria-label="뒤로"')}<b>스마트렌즈</b><span></span></header>
 <div class="nv-lens-shot">${thumb(id)}</div>
 <p class="nv-lens-h">${res.length?`이 이미지가 포함된 페이지 <em>${res.length}</em>`:'일치하는 결과가 없습니다.'}</p>
 ${res.map(r=>B({x:'nv-lens-x',ig:'nv-lens-ig',igp:'nv-lens-igp',wv:'nv-lens-wv'}[r.k]||'nv-article',`<span class="nv-lens-src">${{x:'<i class="nv-lens-xi">𝕏</i>',ig:'<i class="nv-lens-ii">IG</i>',igp:'<i class="nv-lens-ii">IG</i>',wv:'<i class="nv-lens-wi">W</i>'}[r.k]||'<i class="nv-lens-ni">N</i>'}${esc(r.who)}</span><span class="nv-lens-t">${esc(r.text)}</span><small>${esc(r.when)}</small>`,`data-id="${esc(r.id)}" class="nv-lens-row"`)).join('')}`);}
{const go=nvGo;nvGo=function(entry,push=true){if(entry&&entry[0]==='lens'){if(push)nvStack.push(entry);current='naver';lensPhoto=entry[1]||lensPhoto;return lensPage();}return go.apply(this,arguments);};}
Object.assign(extraActions,{
 'nv-lens':()=>lensPick(),
 'nv-lens-pick':id=>{closeOverlay();nvGo(['lens',id]);},
 'nv-lens-x':id=>{if(typeof xDetail==='function'){xDetail(id);}},
 'nv-lens-ig':id=>{if(typeof igOpenPost!=='function')return;showApp('instagram');igOpenPost(id);},
 'nv-lens-igp':()=>{},
 'nv-lens-wv':id=>{if(!extraActions['wv-post'])return;showApp('weverse');extraActions['wv-post'](id);}});
/* the camera icons: on the home search bar (inside the bar, which itself opens the search input) and under the search input */
{const h=nvHome;nvHome=function(){const r=h.apply(this,arguments);const c=document.querySelector('.nv-pill .nv-pill-i');if(c){c.dataset.a='nv-lens';c.setAttribute('role','button');c.setAttribute('aria-label','스마트렌즈');}return r;};}
{const f=nvInput;nvInput=function(){const r=f.apply(this,arguments);const c=document.querySelectorAll('.nv-tools button')[1];if(c){c.dataset.a='nv-lens';c.setAttribute('aria-label','스마트렌즈');}return r;};}
const st=document.createElement('style');st.textContent=`
.nv-lensp .nv-lens-top{display:flex;align-items:center;gap:8px;padding:6px 12px 8px}.nv-lensp .nv-lens-top button{all:unset;width:34px;height:34px;display:grid;place-items:center}.nv-lensp .nv-lens-top button svg{width:22px;height:22px}.nv-lensp .nv-lens-top b{flex:1;text-align:center;font-size:16px;font-weight:700}.nv-lensp .nv-lens-top span{width:34px}
.nv-lens-shot{margin:4px auto 14px;width:62%;max-width:240px;aspect-ratio:9/16;border-radius:14px;overflow:hidden;background:#000;position:relative;box-shadow:0 0 0 2px #03c75a}.nv-lens-shot img{width:100%;height:100%;object-fit:contain}.nv-lens-shot .photo-fill{position:absolute;inset:0}
.nv-lens-h{margin:0 16px 6px;font-size:15px;font-weight:700}.nv-lens-h em{font-style:normal;color:#03c75a}
.nv-lens-row{all:unset;cursor:pointer;display:block;margin:0 16px;padding:12px 0;border-bottom:1px solid rgba(127,127,127,.18)}
.nv-lens-src{display:flex;align-items:center;gap:6px;font-size:12.5px;opacity:.7}.nv-lens-src i{font-style:normal;width:18px;height:18px;border-radius:5px;display:grid;place-items:center;font-size:11px;font-weight:800;color:#fff;background:#000}.nv-lens-src .nv-lens-ni{background:#03c75a}.nv-lens-src .nv-lens-ii{background:linear-gradient(45deg,#f9a31c,#e1306c 55%,#833ab4);font-size:9px}.nv-lens-src .nv-lens-wi{background:#00cbc8}
.nv-lens-t{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin:4px 0 3px;font-size:15px;line-height:1.4}.nv-lens-row small{font-size:12px;opacity:.55}
.nv-pill .nv-pill-i{cursor:pointer}.nv-lens-hid{margin:14px 2px 8px;font-size:15px;font-weight:600}`;document.head.append(st);
})();
