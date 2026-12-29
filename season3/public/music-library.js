/* Music library & album pages, iOS 26 style: glass back/more buttons, red accents, playlists / artist / downloads wired up. */
const MLI={
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m14.5 5-7 7 7 7"/></svg>',
 more:'<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="19" cy="12" r="2" fill="currentColor"/></svg>',
 plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
 chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m9.5 5.5 6.5 6.5-6.5 6.5"/></svg>',
 play:'<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>',
 shuffle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h3.5c4.5 0 6.5 10 11 10H21M3 17h3.5c1.6 0 2.8-1.2 3.8-2.8M13.7 9.8C14.7 8.2 15.9 7 17.5 7H21"/><path d="m18.5 4.5 2.5 2.5-2.5 2.5M18.5 14.5l2.5 2.5-2.5 2.5"/></svg>',
 sort:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M4 7h16M7 12h10M10 17h4"/></svg>',
 person:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="4" fill="currentColor"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0z" fill="currentColor"/></svg>',
 star:'<svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6-4.5-4.2 6.1-.8z" fill="#fff"/></svg>',
 lossless:'<svg viewBox="0 0 24 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M1 7c1.5-4 3-4 4.5 0s3 4 4.5 0 3-4 4.5 0 3 4 4.5 0 3-4 4 0"/></svg>'
};
const mlTitle=i=>MU_ALBUMS[i][0]+(MU_ALBUMS[i][1]==='싱글'?' - Single':MU_ALBUMS[i][1]==='EP'?' - EP':'');
const mlNow=(a,t)=>mu.playing!==null&&mu.a===a&&mu.t===t;
const mlEq='<i class="ml-eq"><b></b><b></b><b></b></i>';
let mlBackTo=['music'];
function mlPage(cls,inner,mode=''){render(`<div class="app-page mu-page ml ${cls}"><div class="content mu-scroll">${inner}</div>${muMini()}${muTabbar()}</div>`,mode);}
const mlFloat=(back,right='')=>`<header class="ml-float">${B(back,MLI.back,'class="ml-glass" aria-label="뒤로"')}<span class="sp"></span>${right}</header>`;
const mlCard=i=>B('mu-album',`<span class="ml-ci"><img src="${muArt(i)}" alt="" loading="lazy"></span><strong>${esc(mlTitle(i))}</strong><small>투어스</small>`,`data-id="${i}" class="ml-card"`);
const mlSongRow=([a,t],extra='')=>`<div class="ml-srow${mlNow(a,t)?' now':''}">${B('mu-play',`<span class="ml-sart"><img src="${muArt(a)}" alt="" loading="lazy">${mlNow(a,t)?mlEq:''}</span><span class="ml-st"><strong>${esc(MU_ALBUMS[a][4][t][0])}</strong><small>${esc(muArtist(a,t))}${extra}</small></span>`,`data-id="${a}-${t}"`)}${B('mu-noop',MLI.more,'class="ml-dots" aria-label="더 보기"')}</div>`;

muTabbar=function(on='library'){return `<div class="ml-tabs"><nav class="ml-tabpill">${[['home','홈'],['grid','새로운 음악'],['radio','라디오'],['library','보관함']].map(([k,l])=>B(k==='library'?'music':'mu-noop',`<i class="mu-ti mu-ti-${k}"></i><span>${l}</span>`,k===on?'class="on"':'')).join('')}</nav>${B('mu-noop','<i class="mu-ti mu-ti-search"></i>','class="ml-search" aria-label="검색"')}</div>`;};

music=function(){current='music';const recent=MU_ALBUMS.map((_,i)=>i).sort((p,q)=>MU_ALBUMS[q][2]-MU_ALBUMS[p][2]||p-q);
 mlPage('ml-lib',`<header class="ml-big"><h1>보관함</h1>${B('mu-noop',MLI.person,'class="ml-glass ml-me" aria-label="계정"')}</header>
 <div class="ml-rows">${[['playlist','플레이리스트','ml-playlists'],['artist','아티스트','ml-artists'],['album','앨범','mu-albums'],['song','노래','mu-songs'],['download','다운로드됨','ml-downloads']].map(([k,l,a])=>B(a,`<i class="mu-ri mu-ri-${k}"></i><span>${l}</span><em>${MLI.chev}</em>`)).join('')}</div>
 ${B('mu-albums',`최근 추가된 항목<i>${MLI.chev}</i>`,'class="ml-h2"')}<div class="ml-grid">${recent.slice(0,12).map(mlCard).join('')}</div>`);};

function muAlbums(title='앨범',back='music'){current='mu-albums';mlPage('ml-list',`${mlFloat(back,B('mu-noop',MLI.sort,'class="ml-glass" aria-label="정렬"'))}<h1 class="ml-ttl">${title}</h1><div class="ml-grid">${MU_ALBUMS.map((_,i)=>mlCard(i)).join('')}</div>`);}
function muSongs(){current='mu-songs';const rows=[];MU_ALBUMS.forEach((a,ai)=>a[4].forEach((t,ti)=>rows.push([ai,ti])));rows.sort((p,q)=>MU_ALBUMS[p[0]][4][p[1]][0].localeCompare(MU_ALBUMS[q[0]][4][q[1]][0],'ko'));
 const r=rows[Math.floor(Math.random()*rows.length)];
 mlPage('ml-list',`${mlFloat('music',B('mu-noop',MLI.sort,'class="ml-glass" aria-label="정렬"'))}<h1 class="ml-ttl">노래</h1><div class="ml-btns">${B('mu-play',MLI.play+'재생',`data-id="${rows[0].join('-')}"`)}${B('mu-play',MLI.shuffle+'임의 재생',`data-id="${r.join('-')}"`)}</div><div class="ml-slist">${rows.map(x=>mlSongRow(x)).join('')}</div>`);}

function muAlbum(i){i=Number(i);current='mu-album';const a=MU_ALBUMS[i],mins=Math.round(a[4].reduce((n,t)=>n+t[2],0)/60),r=Math.floor(Math.random()*a[4].length);
 const others=MU_ALBUMS.map((_,k)=>k).filter(k=>k!==i).slice(0,8);
 mlPage('ml-album',`${mlFloat('ml-back',B('mu-noop',MLI.plus,'class="ml-glass" aria-label="보관함에 추가"')+B('mu-noop',MLI.more,'class="ml-glass" aria-label="더 보기"'))}
 <div class="ml-atop"><img class="ml-cover" src="${muArt(i)}" alt=""><h1>${esc(mlTitle(i))}</h1>${B('ml-artist','투어스','class="ml-artist"')}<small>K-Pop · ${a[2]} · <span class="ml-ll">${MLI.lossless}무손실</span></small>
 <div class="ml-btns">${B('mu-play',MLI.play+'재생',`data-id="${i}-0"`)}${B('mu-play',MLI.shuffle+'임의 재생',`data-id="${i}-${r}"`)}</div></div>
 <ol class="ml-tracks">${a[4].map((t,j)=>`<li class="${mlNow(i,j)?'now':''}">${B('mu-play',`<em>${mlNow(i,j)?mlEq:j+1}</em><span>${esc(t[0])}${t[1]?`<small>${esc(t[1])}</small>`:''}</span>`,`data-id="${i}-${j}"`)}${B('mu-noop',MLI.more,'class="ml-dots" aria-label="더 보기"')}</li>`).join('')}</ol>
 <p class="ml-foot">${a[2]}년<br>${a[4].length}곡, ${mins}분<br>℗ ${a[2]} PLEDIS Entertainment</p>
 ${B('ml-artist',`투어스의 다른 앨범<i>${MLI.chev}</i>`,'class="ml-h2"')}<div class="ml-hscroll">${others.map(mlCard).join('')}</div>`);}

function mlPlaylists(){current='ml-playlists';const n=(state.muFav||[]).length;
 mlPage('ml-list',`${mlFloat('music')}<h1 class="ml-ttl">플레이리스트</h1><div class="ml-plist">${B('mu-noop',`<span class="ml-pnew">${MLI.plus}</span><strong>새로운 플레이리스트…</strong>`,'class="ml-prow add"')}${B('ml-favs',`<span class="ml-pfav">${MLI.star}</span><span><strong>즐겨찾는 노래</strong><small>${n}곡</small></span><em>${MLI.chev}</em>`,'class="ml-prow"')}</div>`);}
function mlFavs(){current='ml-favs';const favs=(state.muFav||[]).map(k=>k.split('-').map(Number)).filter(([a,t])=>MU_ALBUMS[a]?.[4][t]);
 mlPage('ml-album',`${mlFloat('ml-playlists',B('mu-noop',MLI.more,'class="ml-glass" aria-label="더 보기"'))}<div class="ml-atop"><span class="ml-cover ml-pfav big">${MLI.star}</span><h1>즐겨찾는 노래</h1><p class="ml-sub">나</p>
 ${favs.length?`<div class="ml-btns">${B('mu-play',MLI.play+'재생',`data-id="${favs[0].join('-')}"`)}${B('mu-play',MLI.shuffle+'임의 재생',`data-id="${favs[Math.floor(Math.random()*favs.length)].join('-')}"`)}</div>`:''}</div>
 ${favs.length?`<div class="ml-slist">${favs.map(x=>mlSongRow(x)).join('')}</div><p class="ml-foot">${favs.length}곡</p>`:'<p class="ml-empty">즐겨찾기한 노래가 없습니다.</p>'}`);}
function mlArtists(){current='ml-artists';mlPage('ml-list',`${mlFloat('music')}<h1 class="ml-ttl">아티스트</h1><div class="ml-plist">${B('ml-artist',`<img class="ml-round" src="${muArt(0)}" alt=""><strong>투어스</strong><em>${MLI.chev}</em>`,'class="ml-prow"')}</div>`);}
function mlArtist(){current='ml-artist';const top=MU_ALBUMS.map((a,ai)=>[ai,0]).filter(([ai])=>MU_ALBUMS[ai][1]!=='싱글').slice(0,5);
 const eps=MU_ALBUMS.map((_,k)=>k).filter(k=>MU_ALBUMS[k][1]!=='싱글'),singles=MU_ALBUMS.map((_,k)=>k).filter(k=>MU_ALBUMS[k][1]==='싱글');
 mlPage('ml-artistp',`<div class="ml-hero" style="--art:url('${muArt(eps[0]??0)}')">${mlFloat('ml-back',B('mu-noop',MLI.more,'class="ml-glass" aria-label="더 보기"'))}<h1>투어스</h1>${B('mu-play',MLI.play,`data-id="0-0" class="ml-heroplay" aria-label="재생"`)}</div>
 <h2 class="ml-h2 plain">최신 발매</h2>${B('mu-album',`<img src="${muArt(0)}" alt=""><span><small>${MU_ALBUMS[0][2]}</small><strong>${esc(mlTitle(0))}</strong><small>${MU_ALBUMS[0][4].length}곡</small></span>`,'data-id="0" class="ml-latest"')}
 <h2 class="ml-h2 plain">인기곡</h2><div class="ml-slist">${top.map(x=>mlSongRow(x,' · '+esc(MU_ALBUMS[x[0]][0]))).join('')}</div>
 <h2 class="ml-h2 plain">앨범</h2><div class="ml-hscroll">${eps.map(mlCard).join('')}</div>
 <h2 class="ml-h2 plain">싱글</h2><div class="ml-hscroll">${singles.map(mlCard).join('')}</div>`,'white');}
/* album pages remember where they were opened from */
Object.assign(extraActions,{music,'mu-albums':()=>{mlBackTo=['mu-albums'];muAlbums();},'mu-songs':muSongs,'mu-album':id=>{if(current!=='mu-album')mlBackTo=[current];muAlbum(id);},
 'ml-back':()=>{const [k]=mlBackTo;({music,'mu-albums':muAlbums,'ml-artist':mlArtist,'ml-downloads':mlDownloads,'mu-player':muPlayer,'ml-favs':mlFavs})[k]?.()??music();},
 'ml-playlists':mlPlaylists,'ml-favs':mlFavs,'ml-artists':mlArtists,'ml-artist':()=>{if(current!=='ml-artist')mlBackTo=[current==='mu-album'?'music':current];mlArtist();},
 'ml-downloads':()=>{mlBackTo=['ml-downloads'];mlDownloads();}});
function mlDownloads(){muAlbums('다운로드됨');current='ml-downloads';}
/* keep the playing-row equaliser in sync */
{const base=muPaint;muPaint=function(){base();if(/^(mu-album|mu-songs|ml-favs|ml-artist)$/.test(current)){const playing=S.querySelectorAll('.ml-eq');playing.forEach(e=>e.classList.toggle('stop',!mu.playing));}};}
