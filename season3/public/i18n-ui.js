/* Last display layer, after all game wrappers. No story data is rewritten. */
/* Chinese is offered: the rest of the game is in i18n-zh-full.js and i18n-extra.js (2026-11-06). Set false to hide it again; a device that already chose it keeps it. */
const ZH_PUBLIC=true;
const EN_PUBLIC=true; // offered since 2026-11-06 (reviewed: every string Japanese and Chinese translate, plus built-up lines in i18n-extra.js)
I18N.register('ja',JA_STORY);
I18N.register('en',EN_STORY);
I18N.register('en',EN_UI);
if(typeof ZH_FULL!=='undefined')I18N.register('zh-CN',ZH_FULL);  /* the rest of the game; ZH_CN after it wins on shared keys */
I18N.register('zh-CN',ZH_CN);
I18N.register('ja',JA_UI);
I18N.register('ja',JA_APPS);
I18N.register('ja',JA_SOCIAL);
I18N.register('ja',JA_MORE);
I18N.register('ja',JA_LAST);
// Timings from local transcription of the supplied Korean recordings; native/audio review is tracked in the handoff.
I18N.callCaptions={
  'VOICE-DH-SULK':[[.56,2.56,'いや、切らないで'],[2.56,4.56,'切らないでって'],[4.56,6.56,'さっきすねた？'],[6.56,10.56,'切らないで、本当にごめん'],[10.56,12.56,'何してあげようか？'],[12.56,14.56,'してほしいこと全部するから'],[14.56,16.56,'機嫌直して']],
  'VOICE-SY-MORNING':[[.53,2.53,'まだ遅くないよね？'],[3.53,5.53,'モーニングコールしてって言われたから、ちゃんとかけたよ'],[6.53,8.53,'朝ご飯ちゃんと食べて'],[8.53,10.53,'今日も俺の声聞いたんだから'],[10.53,12.53,'俺のこと考えながら過ごして']],
  'VOICE-SY-WALK':[[.02,1.18,'今何してる？'],[2.28,4.58,'今タルギと散歩してるんだけど'],[4.58,8.58,'外いい天気だし、暇だったらちょっと出てこない？'],[8.96,10.28,'一緒に散歩しよう'],[11.36,13.14,'バナナ牛乳も二つ買っておいた'],[13.14,14.4,'好きでしょ']]
};
I18N.paintCall=(audio,failed=false)=>{
  if(!['ja','zh-CN','en'].includes(I18N.locale))return;
  const r=ST().ringing,rows=r&&(I18N.locale==='en'?EN_CALL_CAPTIONS:I18N.locale==='zh-CN'?ZH_CALL_CAPTIONS:I18N.callCaptions)[r.id],el=$('#st-call');if(!rows||!r.answered||!el)return;
  let cap=el.querySelector('.i18n-call-caption');if(!cap){cap=document.createElement('div');cap.className='i18n-call-caption';cap.setAttribute('aria-live','polite');el.append(cap);}
  const text=failed?rows.map(r=>r[2]).join('\n'):(rows.find(r=>audio.currentTime>=r[0]&&audio.currentTime<r[1])?.[2]||'');
  if(cap.textContent!==text)cap.textContent=text;
};
(() => {
  document.documentElement.lang=I18N.locale;
  const surface=$('.glass');
  function selector(){
    

    const start=null,host=start||(current==='settings'&&typeof activeSettingsTitle!=='undefined'&&activeSettingsTitle==='언어 및 지역'?S.querySelector('.content'):null); /* the picker sits on 설정 → 일반 → 언어 및 지역 (and the start screen), not at the bottom of the main Settings list */
    if(!host||S.querySelector('.i18n-language'))return;
    const row=document.createElement('label');row.className='i18n-language';
    row.innerHTML='<span>'+(I18N.locale==='en'?'Language / 언어':I18N.locale==='zh-CN'?'语言 / 언어':'言語 / 언어')+'</span><select aria-label="Language / 언어"><option value="ko">한국어</option><option value="ja">日本語</option>'+(ZH_PUBLIC||I18N.locale==='zh-CN'?'<option value="zh-CN">简体中文</option>':'')+(EN_PUBLIC||I18N.locale==='en'?'<option value="en">English</option>':'')+'</select>';
    const select=row.querySelector('select');select.value=I18N.locale;select.addEventListener('change',()=>I18N.set(select.value));if(start){row.classList.add('i18n-start');start.prepend(row);}else host.append(row);
  }
  function paint(){selector();I18N.apply(surface);}
  const render0=render;render=function(...args){const result=render0.apply(this,args);paint();return result;};
  // Translate only generated text. A manually authored chat bubble must retain its exact spelling.
  const msg0=stMsg;stMsg=function(line,...args){let html=msg0.call(this,line,...args);if(line.who==='me'&&(line.node==='free'||line.typed===true))html=html.replace('class="balloon"','class="balloon" data-i18n-user');return html;};
  /* the message list joins a text into one line, so translate it before it is joined */
  const preview0=smsPreview;smsPreview=function(th){if(I18N.locale==='ko')return preview0.call(this,th);const last=[...th.lines].reverse().find(l=>l[0]==='m');return (last[2]?I18N.t(last[2])+' ':'')+last[1].replace(/\[\[(\d[\d :]*)\]\]/g,'$1').replace('{name}',state.name||'').split('\n').map(x=>I18N.t(x)).join(' ');};
  /* what is not on screen as text: the ending image is drawn on a canvas and the share post is a URL */
  if(I18N.locale!=='ko'&&typeof CanvasRenderingContext2D!=='undefined'){const P=CanvasRenderingContext2D.prototype,fill=P.fillText,measure=P.measureText;P.fillText=function(text,...a){return fill.call(this,I18N.t(text),...a);};P.measureText=function(text){return measure.call(this,I18N.t(text));};}
  const share0=extraActions['end-share-x'];extraActions['end-share-x']=id=>{if(I18N.locale==='ko')return share0(id);const m=END_META[id]||[],text=I18N.t(seGameTitle())+'\n'+(I18N.locale==='en'?'Ending':I18N.locale==='zh-CN'?'结局':'結末')+' ['+I18N.t(m[0])+' ・ '+I18N.t(m[1])+']\n《'+I18N.t(END_TITLES[id])+'》\n\n'+seShareTag();window.open('https://x.com/intent/post?text='+encodeURIComponent(text)+'&url='+encodeURIComponent(location.origin+S3_BASE+'/'),'_blank','noopener');};
  const choose0=extraActions['st-choose'];let typing=0;
  extraActions['st-choose']=(id,el)=>{
    if(I18N.locale==='ko')return choose0(id,el);
    const input=$('#message-input'),index=Number(el.dataset.i),choice=STORY_NODES[id]?.choices[index];
    /* no input box (the text message app): the answer goes straight, as in Korean */
    if(!input)return choose0(id,el);
    if(!choice)return;
    clearInterval(typing);S.querySelectorAll('.st-choices button').forEach(b=>b.classList.toggle('picked',b===el));
    const text=I18N.t(choice.t);let n=0;input.value='';
    typing=setInterval(()=>{input.value=text.slice(0,++n);input.dispatchEvent(new Event('input'));if(n>=text.length)clearInterval(typing);},45);
  };
  // Existing submit handler converts the picked index back to the canonical Korean line.
  // Stop the Japanese typing timer first, so it cannot overwrite the next reply box.
  S.addEventListener('submit',()=>clearInterval(typing),true);
  new MutationObserver(records=>{
    if(I18N.locale==='ko')return;
    const roots=new Set();for(const record of records){
      if(record.type==='characterData')roots.add(record.target.parentElement);
      else if(record.type==='attributes')roots.add(record.target);
      else for(const node of record.addedNodes)roots.add(node.nodeType===1?node:node.parentElement);
    }
    for(const root of roots)I18N.apply(root);
  }).observe(surface,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label','title','alt']});
  paint();
  /* right after choosing Japanese: where to report a translation that reads wrong */
  let picked=false;try{picked=sessionStorage.getItem('ja-picked')==='1';sessionStorage.removeItem('ja-picked');}catch{}
  if(picked&&I18N.locale==='ja'){const url=CREDITS.maker.spinUrl,el=document.createElement('div');el.className='i18n-notice';
    el.innerHTML='<div class="i18n-notice-card"><p>翻訳がおかしいと感じたら、下のリンクからお問い合わせください！</p><a class="cr-link i18n-notice-link" href="'+url+'" target="_blank" rel="noopener">SPINでお問い合わせ</a><button type="button" class="i18n-notice-close">閉じる</button></div>';
    el.querySelector('.i18n-notice-close').addEventListener('click',()=>el.remove());surface.append(el);}
})();
