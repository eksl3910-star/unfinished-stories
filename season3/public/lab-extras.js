

(()=>{if(!window.TUS_LAB)return;
const tr=k=>{try{return I18N.t(k);}catch(e){return k;}};
const won=n=>Number(n).toLocaleString('ko-KR')+'원';

const gd=extraActions['general-detail'];extraActions['general-detail']=function(id){const r=gd.apply(this,arguments);if(id!=='about')return r;
 const er=S.querySelector('[data-a="erase-open"]');if(er&&!S.querySelector('[data-a="endings-open"]')){const c=er.cloneNode(true);c.dataset.a='endings-open';
  const walk=n=>{for(const x of n.childNodes){if(x.nodeType===3&&x.textContent.trim()){x.textContent=tr('엔딩 모음');return true;}if(x.nodeType===1&&walk(x))return true;}return false;};walk(c);
  er.parentElement.insertBefore(c,er.parentElement.firstChild);}return r;};

const POST=['대사 416','대사 417','대사 418','대사 419'];
const wp=extraActions['wv-post'];extraActions['wv-post']=function(id){if(id==='artist-shinyu-19'&&!SV().SY_POST_SEEN){SV().SY_POST_SEEN=Date.now();save();}return wp.apply(this,arguments);};

const st0=seTitle;seTitle=function(){const s=ST();if(s.ending==='END-19'&&s.titleAt&&!s.titleShown&&!SV().SY_POST_SEEN&&Date.now()<s.titleAt+120000)return;return st0.apply(this,arguments);};
function replay(){document.querySelector('.ec-page')?.remove();const el=document.createElement('div');el.className='lab-wv';
 el.innerHTML=`<header>${B('lab-wv-close','닫기','class="lab-wv-x"')}<b>Weverse</b><span></span></header><article><div class="lab-wv-who"><i>${typeof avatar==='function'?avatar('sy','sm'):''}</i><span><b>신유</b><small>TWS</small></span></div>${POST.map(p=>`<p>${esc(tr(p))}</p>`).join('')}</article>`;
 $('.glass').append(el);}
extraActions['lab-wv-replay']=replay;extraActions['lab-wv-close']=()=>document.querySelector('.lab-wv')?.remove();
const eo=extraActions['endings-open'];extraActions['endings-open']=function(){const r=eo.apply(this,arguments);const seen=(()=>{try{return JSON.parse(localStorage.getItem('tus-endings')||'[]');}catch(e){return [];}})();
 if(seen.includes('END-19')){const rows=[...document.querySelectorAll('.ec-page .ec-row')],ids=Object.keys(END_META),i=ids.indexOf('END-19');const row=rows[i];if(row&&!row.querySelector('.lab-replay'))row.insertAdjacentHTML('beforeend',B('lab-wv-replay','신유의 글 다시 보기','class="lab-replay"'));}return r;};

const kp=extraActions['kakao-product'];extraActions['kakao-product']=function(id){const r=kp.apply(this,arguments);const p=KAKAO_PRODUCTS.find(x=>x.id===id);const g=O.querySelector('.kakao-gift-button');
 if(p&&g&&!O.querySelector('[data-a="lab-buy"]'))g.insertAdjacentHTML('beforebegin',B('lab-buy','구매하기',`class="kakao-gift-button lab-buy" data-id="${id}"`));

 const sv=O.querySelector('[data-a="kakao-save-product"]'),price=O.querySelector('.kakao-product-detail>strong');if(sv&&price&&!sv.classList.contains('lab-heart')){const on=(prefs.kakaoSaved||[]).includes(id);sv.className='kakao-product-heart lab-heart'+(on?' saved':'');sv.setAttribute('aria-label',tr('찜하기'));sv.setAttribute('aria-pressed',String(on));sv.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 20.3s-7.8-4.8-7.8-10.4A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.8 2.3c0 5.6-7.8 10.4-7.8 10.4z"/></svg>';const row=document.createElement('div');row.className='lab-price-row';price.replaceWith(row);row.append(price,sv);}
 return r;};
extraActions['lab-buy']=id=>{const p=KAKAO_PRODUCTS.find(x=>x.id===id);if(!p)return;const bal=window.kpay?kpay.get():0;
 if(bal<p.price)return sheet(`<h2>${esc(tr('대사 420'))}</h2><p>${esc(tr('대사 421'))} ${won(bal)}</p>${B('dismiss','확인','class="cancel"')}`);
 kpay.spend(p.price);const orders=state.labOrders=Array.isArray(state.labOrders)?state.labOrders:[];orders.unshift({id,at:Date.now()});save();
 sheet(`<h2>${esc(tr('대사 422'))}</h2><p>${esc(tr(p.title))}</p><p>${esc(tr('대사 421'))} ${won(p.price)} · ${esc(tr('잔액'))} ${won(kpay.get())}</p>${B('dismiss','확인','class="cancel"')}`);
 setTimeout(()=>{try{if(typeof floodBanner==='function')floodBanner('kakao',tr('대사 423'),tr('대사 424'));}catch(e){}},60000);};
const css=document.createElement('style');css.textContent=`.lab-replay{display:inline-block;margin-top:8px;font-size:13px;font-weight:600;color:var(--end,#0a84ff);background:rgba(0,0,0,.06);border:0;border-radius:14px;padding:6px 12px}
.lab-buy{background:#191919!important;color:#fff!important;margin-bottom:8px}
.lab-price-row{display:flex;align-items:center;justify-content:space-between}.lab-heart{width:40px;height:40px;display:grid!important;place-items:center;background:none!important;border:0!important;padding:0!important}
.lab-heart svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round;color:#191919}.lab-heart.saved svg{fill:#ff4b3e;stroke:#ff4b3e}
.lab-wv{position:absolute;inset:0;z-index:2147482000;background:#fff;color:#111;display:flex;flex-direction:column;font-family:-apple-system,'Apple SD Gothic Neo','Malgun Gothic',sans-serif}
.lab-wv header{display:flex;align-items:center;justify-content:space-between;padding:58px 16px 12px;border-bottom:1px solid #eee}.lab-wv header b{font-size:17px;color:#07d0b9}.lab-wv header span{width:40px}
.lab-wv-x{border:0;background:none;color:#007aff;font-size:16px;width:40px;text-align:left;padding:0}
.lab-wv article{padding:18px 18px 40px;overflow-y:auto}.lab-wv-who{display:flex;align-items:center;gap:10px;margin-bottom:16px}.lab-wv-who span{display:flex;flex-direction:column}.lab-wv-who small{color:#888}
.lab-wv article p{font-size:16px;line-height:1.6;margin:0 0 14px}`;document.head.append(css);
if(typeof I18N!=='undefined'){const T=[['엔딩 모음','대사 425','대사 426','Endings'],['대사 427','대사 428','대사 429','See Shinyu’s post again'],['대사 430','대사 431','购买','Buy'],
 ['대사 420','대사 432','대사 433','Not enough balance'],['대사 422','대사 434','대사 435','Payment complete'],['대사 423','대사 436','KakaoTalk购物','KakaoTalk Shopping'],
 ['대사 424','대사 437','대사 438','Your order has shipped.']];
 const ja={},zh={},en={};for(const [k,j,z,e] of T){ja[k]=j;zh[k]=z;en[k]=e;}I18N.register('ja',ja);I18N.register('zh-CN',zh);I18N.register('en',en);}
})();

(()=>{if(!window.TUS_LAB||typeof nvShop!=='function')return;const cache={};
 const pic=async q=>{if(q in cache)return cache[q];cache[q]='';try{const r=await fetch('/api/naver-search?type=shop&q='+encodeURIComponent(q));const j=await r.json();cache[q]=(j.items||[]).find(x=>x.image)?.image||'';}catch(e){}return cache[q];};
 const shop0=nvShop;nvShop=function(){const r=shop0.apply(this,arguments);S.querySelectorAll('.nv-goods>div').forEach(async card=>{const name=card.querySelector('p')?.textContent?.trim(),i=card.querySelector('i');if(!name||!i)return;const u=await pic(name);if(u&&document.body.contains(i)){i.style.backgroundImage=`url("${u.replace(/"/g,'')}")`;i.style.backgroundSize='cover';i.style.backgroundPosition='center';}});return r;};})();
