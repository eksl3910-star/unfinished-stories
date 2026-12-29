
const SA='assets/story/',SAI='../../story/';
Object.assign(MEDIA.photos,{'IMG-01':SA+'x-tip.webp','IMG-04':SA+'fourcut.webp','FILE-X-CAPTURE':SA+'x-tip.webp','PHOTO-007':SA+'x-tip.webp'});

const saBaseXMedia=xMedia;xMedia=function(p){if(p.media==='A-COMPARE')return `<div class="x-media x-grid4 x-real">${['a-1','sy-4-10','a-2','sy-5-14'].map(f=>`<span><img src="${SA}${f}.webp" alt="" loading="lazy"></span>`).join('')}</div>`;return saBaseXMedia(p);};
{const p=X_POSTS.find(x=>x.id==='s3-02');if(p)p.text='대사 4593';}
{const p=X_POSTS.find(x=>x.id==='bw-1');if(p)p.media=undefined;}

IG_STORY_POSTS.splice(0,IG_STORY_POSTS.length,
 {id:'A-P01',acct:'A',day:-200,caption:'대사 4594',likes:38,comments:2,photo:SAI+'a-4.webp'},
 {id:'A-P02',acct:'A',day:-30,caption:'대사 4595',likes:27,comments:1,photo:SAI+'a-1.webp'},
 {id:'A-P03',acct:'A',day:-21,caption:'대사 4596',likes:35,comments:3,photo:SAI+'a-3.webp'},
 {id:'A-P04',acct:'A',day:-8,caption:'대사 930',likes:44,comments:5,photo:SAI+'a-2.webp'},
 {id:'B-P01',acct:'B',day:-560,caption:'대사 4597',likes:2,comments:1,photo:SAI+'b-00.webp',proof:true},
 {id:'B-P02',acct:'B',day:-480,caption:'대사 4598',likes:2,comments:1,photo:SAI+'b-03.webp',album:[SAI+'b-03.webp',SAI+'b-04.webp'],proof:true},
 {id:'B-P03',acct:'B',day:-250,caption:'대사 4599',likes:2,comments:2,photo:SAI+'fourcut.webp',proof:true},
 {id:'B-P04',acct:'B',day:-100,caption:'대사 1837',likes:2,comments:0,photo:SAI+'b-01.webp',album:[SAI+'b-01.webp',SAI+'b-02.webp'],proof:true},
 {id:'B-P05',acct:'B',day:-40,caption:'대사 4600',likes:2,comments:1,photo:SAI+'b-05.webp',proof:true},
 {id:'B-P06',acct:'B',day:-15,caption:'대사 4601',likes:2,comments:1,photo:SAI+'b-07.webp',proof:true},
 {id:'B-P07',acct:'B',day:-1,caption:'대사 4602',likes:1,comments:0,photo:SAI+'b-06.webp',proof:true});
IG_STORY_POSTS.sort((x,y)=>y.day-x.day);
const SY_IG_POSTS=[
 {id:'SY-IG1',day:-120,caption:'🖥️',likes:182340,comments:2310,album:['sy-1-00','sy-1-01']},
 {id:'SY-IG2',day:-90,caption:'📚',slideCaptions:['📚','대사 4603'],likes:194021,comments:2684,album:['sy-2-02','sy-2-03']},
 {id:'SY-IG3',day:-55,caption:'대사 4604',likes:187115,comments:2433,album:['sy-3-04','sy-3-05','sy-3-06']},
 {id:'SY-IG4',day:-30,caption:'대사 4605',likes:201870,comments:2751,album:['sy-4-07','sy-4-08','sy-4-09','sy-4-10']},
 {id:'SY-IG5',day:-8,caption:'대사 4606',likes:236302,comments:5219,album:['sy-5-11','sy-5-12','sy-5-13','sy-5-14']}
].reverse().map(p=>({...p,author:'sy',album:p.album.map(f=>SAI+f+'.webp'),photo:SAI+p.album[0]+'.webp'}));

const SA_FOLLOWERS={sy:'38.6만',dh:'31.2만',yj:'27.9만'};const saBaseProfile=igProfile;igProfile=function(id='me',section){saBaseProfile(id,section);if(SA_FOLLOWERS[id]){const b=S.querySelector('[data-a="ig-followers"] b');if(b)b.textContent=SA_FOLLOWERS[id];}};

const saBind=igBindPosts;igBindPosts=function(){const r=saBind.apply(this,arguments);S.querySelectorAll('.ig-post').forEach(art=>{const p=SY_IG_POSTS.find(x=>x.id===art.dataset.igPost);const car=art.querySelector('.ig-carousel'),cap=art.querySelector('.ig-caption');if(!p?.slideCaptions||!car||!cap)return;const b=cap.querySelector('b')?.outerHTML||'';car.addEventListener('scroll',()=>{const n=Math.round(car.scrollLeft/(car.clientWidth||1));const t=p.slideCaptions[Math.min(n,p.slideCaptions.length-1)];if(cap.dataset.n!==String(n)){cap.dataset.n=n;cap.innerHTML=b+' '+esc(t);}},{passive:true});});return r;};
const saBaseAll=igAllPosts;igAllPosts=function(){return [...saBaseAll(),...SY_IG_POSTS.map(p=>({...p,date:igStoryDate(p.day)}))];};

ST_COUPLE.splice(0,ST_COUPLE.length,['PHOTO-001',-600,'오후 10:12',''],['PHOTO-002',-480,'오후 9:40',''],['PHOTO-003',-250,'오후 8:31',''],['PHOTO-009',-60,'오후 3:20',''],['PHOTO-004',-100,'오후 1:05',''],['PHOTO-005',-15,'오후 11:20',''],['PHOTO-006',-1,'오전 10:34','']);
Object.assign(MEDIA.photos,{'PHOTO-001':SA+'ph-01.webp','PHOTO-002':SA+'ph-02.webp','PHOTO-003':SA+'fourcut.webp','PHOTO-004':SA+'ph-12.webp','PHOTO-005':SA+'ph-00.webp','PHOTO-006':SA+'ph-14.webp','PHOTO-009':SA+'ph-13.webp'});
ST_DAILY.splice(0,ST_DAILY.length,'떡볶이','회','','로제','연어','노을','','호수','대사 4607');
['ph-03','ph-04','ph-05','ph-06','ph-07','ph-08','ph-09','ph-10','ph-11'].forEach((f,i)=>{MEDIA.photos['daily-'+String(i+1).padStart(2,'0')]=SA+f+'.webp';});

Object.assign(MEDIA.photos,{'daily-10':SA+'ph-19.webp','daily-11':SA+'ph-20.webp'});
{const b0=stBuildPhotos;stBuildPhotos=function(){const r=b0.apply(this,arguments);for(const [id,time] of [['daily-10','오후 6:12'],['daily-11','오후 6:14']])if(!photoData.some(p=>p.id===id))photoData.unshift({id,offset:0,date:stShort(0),time,caption:''});photoData.sort((a,b)=>(b.offset??-999)-(a.offset??-999));return r;};}

{const i=ST_FILES.findIndex(f=>f.id==='file-notice');if(i>=0)ST_FILES.splice(i,1);}
const saBaseBuildPhotos=stBuildPhotos;stBuildPhotos=function(){saBaseBuildPhotos();const i=photoData.findIndex(p=>p.id==='PHOTO-008');if(i>=0)photoData.splice(i,1);};

const SH_IMG={'SH-01':'ph-13','SH-02':'b-00','SH-03':'fourcut','SH-04':'ph-12','SH-05':'b-06'};
const saBaseThumb=shThumb;shThumb=function(it){return SH_IMG[it.id]?`<img class="st-shared-img" src="${SA}${SH_IMG[it.id]}.webp" alt="" loading="lazy">`:saBaseThumb(it);};
const saBaseShared=extraActions['st-shared-open'];extraActions['st-shared-open']=id=>{saBaseShared(id);if(SH_IMG[id]){const g=S.querySelector('.st-gray-photo');if(g)g.outerHTML=`<img class="st-shared-full" src="${SA}${SH_IMG[id]}.webp" alt="">`;}};
const saBaseMsg=stMsg;stMsg=function(l,conv,first,showTime){let h=saBaseMsg(l,conv,first,showTime);if(l.photo&&SH_IMG[l.photo])h=h.replace('<span class="st-gray-thumb big"></span>',`<img class="st-gray-thumb big" src="${SA}${SH_IMG[l.photo]}.webp" alt="">`);return h;};
{const cov=detailPhotoCollections;detailPhotoCollections=function(){cov();const c=S.querySelector('.st-shared-cover');if(c&&!c.classList.contains('memo'))c.innerHTML=`<img src="${SA}ph-13.webp" alt="">`;};}

const saBaseArticle=stArticle;stArticle=function(id){saBaseArticle(id);const slot=S.querySelector('.st-photo-slot');if(!slot)return;const img={'N-001':'x-tip','N-002':'x-tip','N-003':'a-1','N-004P':'fourcut'}[id];if(img)slot.innerHTML=`<img src="${SA}${img}.webp" alt="">`;else slot.remove();};
Object.assign(extraActions,{'st-news':stArticle});
stRebuildRecords(true);

{const sh0=extraActions['st-shared'];extraActions['st-shared']=()=>{sh0();const g=S.querySelector('.detail-photo-grid');if(g)[...g.children].reverse().forEach(c=>g.append(c));};
 const op0=extraActions['st-shared-open'];extraActions['st-shared-open']=id=>{op0(id);const st=S.querySelector('.st-shared-stage');if(st)st.dataset.shared=id;};

 const sw0=swipePhoto;swipePhoto=function(d){const st=S.querySelector('.st-shared-stage');if(!st)return sw0.apply(this,arguments);const order=shItems().slice().reverse().map(x=>x.id),j=order.indexOf(st.dataset.shared)+d;if(j>=0&&j<order.length)extraActions['st-shared-open'](order[j]);};}
