(()=>{'use strict';
const path=()=>location.hash.replace(/^#\/?/,'').split(/[?&]/)[0];

/* 커뮤니티 메뉴 마지막: 언론 속 하늘바람교회 (PC/모바일 공통) */
function hbDeduplicatePressLinks(root){
 const links=[...root.querySelectorAll('a[href]')].filter(a=>
  a.getAttribute('href')==='#/news-press'||a.dataset.hbChurchPressMenu==='1'||(a.textContent||'').trim()==='언론 속 하늘바람교회'
 );
 if(!links.length)return;
 const keep=links[0];keep.href='#/news-press';keep.dataset.hbChurchPressMenu='1';
 for(const duplicate of links.slice(1))duplicate.remove();
}
function addChurchPressMenu(){
 const pressHref='#/news-press';
 // Remove unintended copies inserted into home schedule cards by the
 // old whole-document ancestor search. Keep the actual press preview.
 for(const link of document.querySelectorAll('#app a[href="#/news-press"],#app a[data-hb-church-press-menu]')){
  if(link.closest('#app .side,#hb-press-preview'))continue;
  if((link.textContent||'').trim()==='언론 속 하늘바람교회'||link.dataset.hbChurchPressMenu==='1'){
   const wrapper=link.closest('#hb-missionbridge-calendar-2026');
   if(wrapper)wrapper.remove();else link.remove();
  }
 }
 const menus=[];
 for(const group of document.querySelectorAll('.desktopnav .nav-group,.nav-group')){
  const parent=[...group.children].find(el=>el.tagName==='A');
  if(parent?.textContent.trim()==='커뮤니티'){
   const menu=group.querySelector('.drop');if(menu)menus.push(menu);
  }
 }
 for(const group of document.querySelectorAll('#siteMobileNav > details')){
  if(group.querySelector(':scope > summary')?.textContent.trim()==='커뮤니티')menus.push(group);
 }
 for(const side of document.querySelectorAll('#app .side')){
  const parent=side.querySelector('.hb-mobile-section-grid')||side;
  if(parent.querySelectorAll('a[href^="#/news-"]').length>=5)menus.push(parent);
 }
 for(const menu of new Set(menus)){
  hbDeduplicatePressLinks(menu);
  const existing=[...menu.querySelectorAll('a[href]')].find(a=>a.getAttribute('href')===pressHref);
  if(existing)continue;
  const links=[...menu.querySelectorAll('a[href]')].filter(a=>/^#\/news-\d+$/.test(a.getAttribute('href')||''));
  const last=links[links.length-1];if(!last)continue;
  const clone=last.cloneNode(true);clone.href=pressHref;clone.dataset.hbChurchPressMenu='1';
  clone.textContent='언론 속 하늘바람교회';clone.classList.remove('on','active');
  clone.removeAttribute('aria-current');clone.removeAttribute('id');
  last.insertAdjacentElement('afterend',clone);
 }
}
let hbPressMenuQueued=false;
function queueChurchPressMenu(){
 if(hbPressMenuQueued)return;hbPressMenuQueued=true;
 requestAnimationFrame(()=>{hbPressMenuQueued=false;addChurchPressMenu()});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',queueChurchPressMenu);
else queueChurchPressMenu();
window.addEventListener('hashchange',queueChurchPressMenu);
new MutationObserver(queueChurchPressMenu).observe(document.documentElement,{childList:true,subtree:true});


/* 언론 속 하늘바람교회: 원래 홈페이지 안의 커뮤니티 게시판 */
const hbPressRoute=()=>/^#\/?news-press(?:[?&]|$)/.test(location.hash);
let hbPressRows=[];
const hbPressCSS=document.createElement('style');
hbPressCSS.textContent='#hb-press-board{padding:5px 0 30px}#hb-press-board .hb-press-note{color:#71899e;font-size:13px;margin:0 0 18px}#hb-press-board .hb-press-records{border-top:2px solid #3b647f}#hb-press-board .hb-press-record{display:flex;gap:14px;align-items:center;padding:17px 8px;border-bottom:1px solid #dbe6ef;text-decoration:none;color:#2d526e;background:#fff}#hb-press-board .hb-press-record:hover{background:#f5f9fc}#hb-press-board .hb-press-no{font-size:12px;color:#8599a8;width:30px;text-align:center;flex-shrink:0}#hb-press-board .hb-press-content{flex:1;min-width:0}#hb-press-board .hb-press-name{font-weight:800;font-size:15px;line-height:1.55;word-break:keep-all}#hb-press-board .hb-press-byline{font-size:12px;color:#8194a3;margin-top:5px}#hb-press-board .hb-press-more{font-size:12px;color:#4380ac;white-space:nowrap}@media(max-width:520px){#hb-press-board .hb-press-more{display:none}#hb-press-board .hb-press-record{gap:7px;padding:14px 3px}}';
hbPressCSS.textContent+='#app .page-grid:has(#hb-press-board) .article{min-width:0;max-width:100%;overflow-wrap:anywhere}#hb-press-board,#hb-press-board .hb-press-records,#hb-press-board .hb-press-expand{max-width:100%;min-width:0;box-sizing:border-box}#hb-press-board .hb-press-name{overflow-wrap:anywhere}#hb-press-board .hb-press-expand>div{padding-left:clamp(12px,2.5vw,24px)!important;padding-right:clamp(12px,2.5vw,24px)!important;overflow-wrap:anywhere}#hb-press-board .hb-press-no{display:none}@media(max-width:900px){#app .page-grid:has(#hb-press-board){display:flex!important;flex-direction:column!important;gap:20px!important}#app .page-grid:has(#hb-press-board) .side.hb-mobile-grid-ready{display:block!important;width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important}#app .page-grid:has(#hb-press-board) .hb-mobile-section-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important}#hb-press-board .hb-press-record{gap:10px!important;padding:14px 2px!important}#hb-press-board .hb-press-record>img{width:95px!important;height:76px!important}#hb-press-board .article-title{margin-top:8px}}';
document.head.append(hbPressCSS);
let hbPressSavedSide=null;
function hbPressRememberSidebar(){
 if(hbPressRoute())return;
 const nativeSide=document.querySelector('#app .page-grid .side');
 if(nativeSide&&nativeSide.querySelector('a[href]'))hbPressSavedSide=nativeSide.cloneNode(true);
}
function hbPressMakeSidebar(){
 const side=hbPressSavedSide?hbPressSavedSide.cloneNode(true):document.createElement('aside');
 side.classList.add('side');
 if(!side.querySelector('a[href]')){
  const heading=document.createElement('h3');heading.textContent='커뮤니티';side.append(heading);
  const labels=[['news-1','교회소식'],['news-2','주보'],['news-3','교회행사'],['news-4','교우소식'],['news-5','새가족 안내'],['news-6','교인사업장'],['news-7','자주 묻는 질문'],['news-10','교회일정']];
  const menuLinks=[...document.querySelectorAll('nav a[href],header a[href],[class*="dropdown"] a[href]')].filter(a=>/^#\/?news-\d+$/.test(a.getAttribute('href')||''));
  const found=new Map();
  for(const a of menuLinks){const href=a.getAttribute('href');if(!found.has(href))found.set(href,(a.textContent||'').trim())}
  for(const [route,label] of labels){
   const a=document.createElement('a');a.href='#/'+route;a.textContent=found.get('#/'+route)||label;side.append(a);
  }
 }
 side.querySelectorAll('a[data-hb-church-press-menu],a[href="#/news-press"]').forEach(a=>a.remove());
 const press=document.createElement('a');press.href='#/news-press';press.textContent='언론 속 하늘바람교회';press.className='on';press.setAttribute('aria-current','page');
 side.append(press);
 for(const a of side.querySelectorAll('a[href]')){
  if(a!==press){a.classList.remove('on');a.removeAttribute('aria-current')}
 }
 return side;
}
function hbPressShow(){
 const app=document.getElementById('app');if(!app)return;
 if(!hbPressRoute()){
  // The full two-column press view belongs exclusively to the community route.
  const owned=app.querySelector('[data-hb-press-page="1"]');
  if(owned)owned.remove();
  return;
 }
 // Never show the homepage preview inside the full community press page.
 app.querySelector('#hb-press-preview')?.remove();
 let layout=app.querySelector('.page-grid');
 if(!layout||!layout.querySelector('.side')){
  // Reuse the site's native community view instead of replacing the entire app.
  // The native view includes the hero, breadcrumb and mobile three-column tabs.
  if(typeof render==='function' && typeof views!=='undefined' && views['news-press']){
   render();
   layout=app.querySelector('.page-grid');
  }
  if(!layout||!layout.querySelector('.side'))return;
 }
 layout.classList.add('container');
 layout.style.maxWidth='1110px';
 layout.style.width='100%';
 layout.style.boxSizing='border-box';
 layout.style.marginLeft='auto';
 layout.style.marginRight='auto';
 let side=layout.querySelector('.side');
 if(!side){
  side=hbPressMakeSidebar();
  layout.prepend(side);
 }else if(!side.querySelector('a[href="#/news-press"]')){
  side.append(hbPressMakeSidebar().querySelector('a[href="#/news-press"]'));
 }
 // Only this route marks the press menu as active; other pages keep their own sidebar.
 hbDeduplicatePressLinks(side);
 const active=side.querySelector('a[href="#/news-press"]');
 if(active){side.querySelectorAll('a').forEach(a=>{a.classList.toggle('on',a===active);if(a===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
 let article=layout.querySelector('article.article');
 if(!article){article=document.createElement('article');article.className='article';layout.append(article)}
 article.style.minWidth='0';article.style.maxWidth='100%';article.style.overflowWrap='anywhere';
 if(article.querySelector('#hb-press-board'))return;
 article.replaceChildren();
 const crumbs=document.createElement('div');crumbs.className='breadcrumbs';
 crumbs.textContent='HOME / 커뮤니티 / 언론 속 하늘바람교회';
 const title=document.createElement('div');title.className='article-title';
 const small=document.createElement('small');small.textContent='HANEUL BARAM CHURCH';
 const h2=document.createElement('h2');h2.textContent='언론 속 하늘바람교회';
 title.append(small,h2);
 article.append(crumbs);
 const box=document.createElement('section');box.id='hb-press-board';
 const note=document.createElement('p');note.className='hb-press-note';note.textContent='하늘바람교회의 지역사회 섬김과 활동을 다룬 언론보도입니다.';
 const records=document.createElement('div');records.className='hb-press-records';box.append(note,records);article.append(title,box);
 hbPressRows.forEach((post,i)=>{
  const item=document.createElement('details');item.className='hb-press-expand';item.style.cssText='border-bottom:1px solid #dbe6ef;background:#fff';
  const summary=document.createElement('summary');summary.className='hb-press-record';
  summary.style.cssText='cursor:pointer;list-style:none';
  const n=document.createElement('span');n.className='hb-press-no';n.textContent=String(hbPressRows.length-i);
  const body=document.createElement('div');body.className='hb-press-content';
  const heading=document.createElement('div');heading.className='hb-press-name';heading.textContent=post.title||'언론보도';
  const meta=document.createElement('div');meta.className='hb-press-byline';meta.textContent=(post.source||'언론사')+' · '+(post.date?post.date.replaceAll('-','.'):'게시일 확인 중');
  const more=document.createElement('span');more.className='hb-press-more';more.textContent='펼치기 ▾';
  if(post.image){const thumb=document.createElement('img');thumb.src=post.image;thumb.alt=post.imageAlt||post.title||'보도자료 사진';thumb.loading='lazy';thumb.style.cssText='width:92px;height:66px;object-fit:cover;border-radius:8px;flex:0 0 auto';summary.append(n,thumb,body,more)}else{summary.append(n,body,more)}
  body.append(heading,meta);
  const details=document.createElement('div');details.style.cssText='padding:2px 16px 20px 52px;background:#f8fbfe;color:#567188;font-size:14px;line-height:1.75';
  if(post.galleryTitle){const heading=document.createElement('h3');heading.textContent=post.galleryTitle;heading.style.cssText='margin:18px 0 14px;color:#244d69;font-size:clamp(16px,2.6vw,20px);font-weight:800';details.append(heading)}
  {const gallery=Array.isArray(post.images)&&post.images.length?post.images:(post.image?[post.image]:[]);gallery.forEach((src,i)=>{const fig=document.createElement('figure');fig.style.cssText='margin:12px auto 20px;max-width:680px';const img=document.createElement('img');img.src=src;img.alt=i===0?(post.imageAlt||post.title||'보도자료 사진'):(post.title||'보도자료 사진')+' 사진 '+(i+1);img.loading='lazy';img.style.cssText='display:block;width:100%;height:auto;object-fit:contain;border-radius:12px';fig.append(img);const text=Array.isArray(post.imageCaptions)?post.imageCaptions[i]:'';if(text){const cap=document.createElement('figcaption');cap.textContent=text;cap.style.cssText='margin:6px 0 0;text-align:center;color:#7890a3;font-size:12px';fig.append(cap)}details.append(fig)})}
  for(const paragraph of String(post.body||post.summary||'기사 본문을 준비 중입니다.').split(/\n\s*\n/)){
   const p=document.createElement('p');p.textContent=paragraph;p.style.cssText='margin:0 0 12px;white-space:pre-wrap';details.append(p);
  }
  if(/^https?:\/\//.test(post.url||'')){const original=document.createElement('a');original.href=post.url;original.target='_blank';original.rel='noopener noreferrer';original.textContent='기사 원문 보기 ↗';original.style.cssText='display:inline-block;margin-top:8px;padding:7px 0;color:#286e9e;font-weight:800;text-decoration:underline;text-underline-offset:3px';details.append(original);}
  item.append(summary,details);records.append(item);
  item.addEventListener('toggle',()=>{more.textContent=item.open?'접기 ▴':'펼치기 ▾'});
 });
}
let hbPressPending=false;function hbPressSchedule(){if(hbPressPending)return;hbPressPending=true;requestAnimationFrame(()=>{hbPressPending=false;hbPressShow()})}
fetch('/assets/church-press.json',{cache:'no-store'}).then(r=>r.ok?r.json():[]).then(data=>{hbPressRows=(Array.isArray(data)?data:[]).sort((a,b)=>(a.displayOrder??999)-(b.displayOrder??999));if(hbPressRoute()){document.querySelector('#hb-press-board')?.remove();hbPressSchedule()}}).catch(()=>{});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{hbPressRememberSidebar();hbPressSchedule()});else{hbPressRememberSidebar();hbPressSchedule()}
window.addEventListener('hashchange',()=>{hbPressRememberSidebar();hbPressSchedule()});
new MutationObserver(()=>{hbPressRememberSidebar();hbPressSchedule()}).observe(document.getElementById('app')||document.documentElement,{childList:true,subtree:true});

const style=document.createElement('style');style.id='hb-community-fixes-v3';style.textContent=`
#app .hb-business-card h4,#app .hb-business-line{font-weight:750!important}
#app .hb-business-line{font-size:15px!important;line-height:1.85!important}
#app .hb-bulletin-admin-link{display:inline-flex;align-items:center;justify-content:center;background:#e8f3fd;color:#245477;font-weight:800;text-decoration:none;padding:10px 15px;border-radius:12px;white-space:nowrap;font-size:clamp(12px,2.5vw,15px)}
#app .hb-news-bulletin-heading{display:flex!important;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
#app .hb-news-bulletin-heading h2{margin:0}
#app .hb-prayer-full-videos{display:block;width:max-content;max-width:100%;padding:12px 17px;background:#e8f3fd;color:#245477;border-radius:10px;text-decoration:none;font-weight:800;margin:22px 0}
#app .hb-verified-schedule-link{display:block;border:1px solid #d9e6f1;background:#f7fbff;padding:15px;border-radius:12px;margin-top:18px}

/* Only on the three community pages: remove the extra divider beneath the title. */
#app .hb-community-clean .article-title{border-bottom:0!important;margin-bottom:12px!important;padding-bottom:10px!important}
#app .hb-community-clean .hb-legacy-bulletin-preview{display:none!important}
#app .hb-community-clean .hb-bulletin-admin-link{display:none!important}
#app .hb-community-clean .hb-board-title-row{display:flex!important;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
#app .hb-community-clean .hb-board-title-row>a{font-size:13px;font-weight:750;padding:9px 12px;border-radius:9px;background:#e9f3fb;color:#245477;text-decoration:none;white-space:nowrap}
`;document.head.append(style);

/* Home: latest official Naver blog posts, synced by GitHub Actions. */
function hbHomeBlogPreview(){
 const root=document.getElementById('app');if(!root||document.getElementById('hb-home-naver-blog'))return;
 const section=document.createElement('section');section.id='hb-home-naver-blog';
 section.style.cssText='max-width:1160px;margin:0 auto 12px;padding:8px 18px 12px;background:transparent;border-radius:0';
 section.innerHTML='<div class="hb-blog-heading" style="text-align:center;margin-bottom:22px"><h2 style="margin:0;color:#314e66;font-size:24px;font-weight:800;line-height:1.3">하늘바람교회 블로그 최신글</h2><p style="margin:12px 0 0;color:#8295a4;font-size:15px;line-height:1.6">하늘바람교회의 새로운 소식을 만나보세요.</p></div><div class="hb-blog-cards" style="display:grid;grid-template-columns:minmax(0,1fr);gap:14px;max-width:600px;margin:0 auto"><p style="text-align:center">최신 블로그 글을 불러오는 중입니다.</p></div>';
 const videoHeading=[...root.querySelectorAll('h1,h2,h3')].find(el=>(el.textContent||'').trim()==='하늘바람교회 영상');
 if(videoHeading){const videoSection=videoHeading.closest('.home-video-six');if(videoSection)videoSection.classList.add('hb-home-video-aligned');}
 if(!document.getElementById('hb-blog-gap-fix-20261128')){
  const style=document.createElement('style');style.id='hb-blog-gap-fix-20261128';
  style.textContent='#app #hb-home-naver-blog{margin-top:0!important;margin-bottom:12px!important;padding-top:8px!important;padding-bottom:12px!important}#app #hb-home-naver-blog .hb-blog-heading{margin-bottom:14px!important;padding-top:4px!important;padding-bottom:12px!important}@media(min-width:701px){#app #hb-home-naver-blog .hb-blog-cards>a>img{min-height:210px!important}}';
  document.head.append(style);
 }
 if(!document.getElementById('hb-home-blog-layout-20261124')){const css=document.createElement('style');css.id='hb-home-blog-layout-20261124';css.textContent=`
 #app #hb-home-naver-blog,#app .hb-home-video-aligned{width:100%!important;max-width:1160px!important;box-sizing:border-box!important;margin-left:auto!important;margin-right:auto!important}
 #app #hb-home-naver-blog .hb-blog-heading h2,#app .hb-home-video-aligned .home-video-six-header h2{font-size:24px!important;font-weight:800!important;line-height:1.3!important;color:#314e66!important;letter-spacing:-.025em!important;margin:0!important}
 #app #hb-home-naver-blog .hb-blog-heading p,#app .hb-home-video-aligned .home-video-six-header p{font-size:15px!important;color:#8295a4!important;line-height:1.6!important;margin:12px 0 0!important}
 @media(min-width:701px){#app #hb-home-naver-blog .hb-blog-cards{max-width:none!important;width:100%!important}#app #hb-home-naver-blog .hb-blog-cards>a{display:grid!important;grid-template-columns:minmax(0,42%) minmax(0,1fr);grid-template-rows:auto auto;column-gap:26px;align-content:center;align-items:center;padding:18px!important}#app #hb-home-naver-blog .hb-blog-cards>a>img{grid-row:1 / 3;margin:0!important;align-self:center}#app #hb-home-naver-blog .hb-blog-cards>a>h3,#app #hb-home-naver-blog .hb-blog-cards>a>p{text-align:left!important;grid-column:2}#app #hb-home-naver-blog .hb-blog-cards>a>h3{font-size:20px!important;align-self:end}#app #hb-home-naver-blog .hb-blog-cards>a>p{align-self:start;-webkit-line-clamp:4!important}}
 @media(max-width:700px){#app #hb-home-naver-blog{padding-left:4px!important;padding-right:4px!important}#app #hb-home-naver-blog .hb-blog-cards>a{padding:10px!important}#app #hb-home-naver-blog .hb-blog-cards>a>h3{font-size:16px!important;word-break:keep-all;overflow-wrap:break-word}#app #hb-home-naver-blog .hb-blog-heading h2,#app .hb-home-video-aligned .home-video-six-header h2{font-size:21px!important}#app #hb-home-naver-blog .hb-blog-heading p,#app .hb-home-video-aligned .home-video-six-header p{font-size:13px!important}}
 `;document.head.append(css);}

 const target=root.querySelector('.home-video-six-grid')?.closest('section')||root.querySelector('footer,.footer,#footer');if(target)target.parentNode.insertBefore(section,target);else root.prepend(section);
 fetch('/assets/habach-naver-blog.json',{cache:'no-store'}).then(res=>{if(!res.ok)throw Error('blog feed unavailable');return res.json()}).then(data=>{
  if(!section.isConnected)return;
  const cards=section.querySelector('.hb-blog-cards');cards.replaceChildren();
  const posts=(data.posts||[]).filter(post=>/^https:\/\/blog\.naver\.com\//.test(post.url||''));
  posts.sort((a,b)=>Date.parse(b.date||0)-Date.parse(a.date||0));
  for(const post of posts.slice(0,1)){
   const a=document.createElement('a');a.href=post.url;a.target='_blank';a.rel='noopener noreferrer';a.style.cssText='display:block;text-decoration:none;color:#203e4d;background:white;border:1px solid #e0e9ee;border-radius:14px;padding:16px';
   if(typeof post.image==='string'&&/^https:\/\//.test(post.image)){
    const image=document.createElement('img');
    const imageUrl=post.image;
    const proxied='/api/blog-thumbnail?url='+encodeURIComponent(imageUrl);
    image.src=proxied;image.loading='eager';image.fetchPriority='high';image.decoding='async';
    image.alt=post.title||'블로그 대표 이미지';
    image.style.cssText='display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:10px;margin-bottom:12px;background:#e9f1f6';
    image.onerror=()=>{
     if(!image.dataset.originalTried){image.dataset.originalTried='1';image.referrerPolicy='no-referrer';image.src=imageUrl;return;}
     image.style.objectFit='contain';image.style.padding='24px';image.style.background='#eaf2f7';image.src='/images/logo.png';
     image.onerror=()=>{image.style.display='none'};
    };
    a.append(image);
   }
   const h=document.createElement('h3');const title=post.title||'교회 블로그 글';const parts=title.split(/(전승학\s*목사)/g);for(let i=0;i<parts.length;i++){if(i%2){const name=document.createElement('span');name.style.whiteSpace='nowrap';name.textContent=parts[i];h.append(name)}else h.append(document.createTextNode(parts[i]));}h.style.cssText='font-size:17px;line-height:1.5;margin:0 0 10px;text-align:center';
   const p=document.createElement('p');p.textContent=post.excerpt||'네이버 블로그에서 글 읽기';p.style.cssText='font-size:14px;line-height:1.65;color:#667983;margin:0;text-align:center;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden';
   a.append(h,p);cards.append(a);
  }
  if(!cards.children.length)throw Error('no posts');
 }).catch(()=>{const cards=section.querySelector('.hb-blog-cards');if(cards)cards.innerHTML='<p style="text-align:center">최신 글을 불러오지 못했습니다. <a href="https://blog.naver.com/habachurch" target="_blank" rel="noopener noreferrer">블로그 더보기 →</a></p>'});
}
/* Naver cafe menu 2 preview directly below the home blog card. */
function hbHomeCafePreview(){
 const blog=document.getElementById('hb-home-naver-blog');
 if(!blog||document.getElementById('hb-home-cafe-preview'))return;
 const url='https://m.cafe.naver.com/ca-fe/web/cafes/31371644/menus/2';
 const section=document.createElement('section');section.id='hb-home-cafe-preview';
 section.style.cssText='box-sizing:border-box;width:100%;max-width:1160px;margin:0 auto 36px;padding:16px 18px 24px;text-align:center';
 const h=document.createElement('h2');h.textContent='하늘바람교회 카페 포토갤러리';h.style.cssText='margin:0 0 10px;color:#314e66;font-size:24px;font-weight:800;line-height:1.3;letter-spacing:-.025em';
 const p=document.createElement('p');p.textContent='교회 사진과 현장 소식을 네이버 카페에서 만나보세요.';p.style.cssText='margin:12px 0 0;color:#8295a4;font-size:15px;line-height:1.6;text-align:center';
 const preview=document.createElement('a');preview.href=url;preview.target='_blank';preview.rel='noopener noreferrer';preview.setAttribute('aria-label','하늘바람교회 카페 포토갤러리 열기');
 preview.style.cssText='box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;max-width:600px;margin:0 auto;padding:30px 24px;min-height:180px;background:#f7fbfd;border:1px solid #dce7ee;border-radius:14px;text-decoration:none;color:#245477';
 // A responsive preview matching the supplied cafe join screen, without blocked iframe content.
 preview.style.cssText='box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;max-width:none;width:100%;margin:0 auto;padding:34px 22px 24px;min-height:370px;background:#fff;border:1px solid #e8ecef;border-radius:0;text-decoration:none;color:#171717';
 const count=document.createElement('strong');count.style.cssText='display:block;width:100%;font-size:clamp(22px,4vw,30px);line-height:1.35;letter-spacing:-.035em;text-align:center;word-break:keep-all';count.innerHTML='<span style="display:block;font-size:.9em;font-weight:800;margin-top:4px">카페에 가입해 보세요!</span>';

 const cta=document.createElement('span');cta.textContent='10초 만에 가입하기';cta.style.cssText='box-sizing:border-box;display:block;width:100%;padding:15px 12px;border-radius:12px;background:#00b35a;color:#fff;font-weight:800;font-size:19px';
 preview.append(count,cta);
 // Expand the cafe join preview on desktop, retaining the compact mobile layout.
 if(!document.getElementById('hb-cafe-desktop-wide')){
  const wide=document.createElement('style');wide.id='hb-cafe-desktop-wide';
  wide.textContent='@media(min-width:900px){#app #hb-home-cafe-preview{max-width:1160px!important;width:100%!important}#app #hb-home-cafe-preview>a{max-width:100%!important;width:100%!important;min-height:0!important;height:auto!important;padding:16px 32px!important;gap:12px!important}#app #hb-home-cafe-preview>a strong{font-size:clamp(27px,3vw,36px)!important;line-height:1.35!important}#app #hb-home-cafe-preview>a span:last-child{font-size:22px!important;padding:20px 16px!important}#app #hb-home-cafe-preview>a span:nth-last-child(2){max-width:800px!important;font-size:18px!important}}@media(min-width:701px) and (max-width:899px){#app #hb-home-cafe-preview>a{max-width:100%!important;width:100%!important}}';
  document.head.append(wide);
 }

 if(!document.getElementById('hb-cafe-heading-size-match')){const css=document.createElement('style');css.id='hb-cafe-heading-size-match';css.textContent='#app #hb-home-cafe-preview h2,#app #hb-home-naver-blog .hb-blog-heading h2,#app .hb-home-video-aligned .home-video-six-header h2{font-size:24px!important;font-weight:800!important;line-height:1.3!important;letter-spacing:-.025em!important;color:#314e66!important;margin:0!important;text-align:center!important}#app #hb-home-cafe-preview>p,#app #hb-home-naver-blog .hb-blog-heading p,#app .hb-home-video-aligned .home-video-six-header p{font-size:15px!important;font-weight:400!important;line-height:1.6!important;color:#8295a4!important;margin:12px 0 0!important;text-align:center!important}#app #hb-home-cafe-preview{padding-top:24px!important}#app #hb-home-cafe-preview>a{margin-top:22px!important}#app #hb-home-naver-blog .hb-blog-heading{margin-bottom:22px!important}';document.head.append(css)}
 if(!document.getElementById('hb-cafe-edge-alignment-20261129')){
  const css=document.createElement('style');css.id='hb-cafe-edge-alignment-20261129';
  css.textContent=`
    #app #hb-home-cafe-preview{width:100%!important;max-width:1160px!important;box-sizing:border-box!important;margin-left:auto!important;margin-right:auto!important}
    #app #hb-home-cafe-preview>a{display:flex!important;width:100%!important;max-width:none!important;box-sizing:border-box!important;border-radius:0!important;box-shadow:none!important}
    #app #hb-home-cafe-preview>a span:last-child{border-radius:0!important}
    @media(max-width:700px){
      #app #hb-home-cafe-preview{padding-left:6px!important;padding-right:6px!important}
      #app #hb-home-cafe-preview>a{width:100%!important;max-width:none!important;margin-left:0!important;margin-right:0!important}
    }`;
  document.head.append(css);
 }
 section.append(h,p,preview);blog.insertAdjacentElement('afterend',section);
}

/* Home video cards: update each service independently from verified official uploads. */
let hbVideoRefreshAt=0;
function hbRefreshHomeVideos(){
 if(Date.now()-hbVideoRefreshAt<60000)return;hbVideoRefreshAt=Date.now();
 fetch('/assets/official-video-albums.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('feed');return r.json()}).then(data=>{
  const dawn=(data['sermon-8']||[])[0],friday=(data['friday-evening']||[]).filter(v=>/금요\s*(?:강청\s*기도회|철야|예배|설교|기도회)|철야\s*(?:기도회|예배)/.test(v.title||'')&&!/새벽/.test(v.title||'')).sort((a,b)=>{const date=v=>(v.title.match(/20\d{2}[.\-]\s*\d{1,2}[.\-]\s*\d{1,2}/)||[''])[0].split(/[.\-]/).map(x=>x.trim().padStart(2,'0')).join('');return date(b).localeCompare(date(a))})[0],david=(data['david-worship']||[])[0];
  for(const [label,video] of [['새벽설교',dawn],['금요설교',friday],['주일설교',david]]){
   if(!video||!/^[-_a-zA-Z0-9]{11}$/.test(video.id||''))continue;
   const headers=[...document.querySelectorAll('#app h2,#app h3,#app h4')];
   const heading=headers.find(h=>(h.textContent||'').trim()===label);if(!heading)continue;
   const section=heading.closest('.home-six-item')||heading.closest('section')||heading.parentElement?.parentElement;if(!section)continue;
   const card=[...section.querySelectorAll('a[href]')].find(a=>a.querySelector('img')&&a.textContent.trim().length>4);
   if(!card)continue;
   const link='https://www.youtube.com/watch?v='+video.id;
   card.href=link;card.target='_blank';card.rel='noopener noreferrer';
   const img=card.querySelector('img');if(img){img.src='https://i.ytimg.com/vi/'+video.id+'/hqdefault.jpg';img.alt=video.title||label;}
   const title=[...card.querySelectorAll('h3,h4,h5,p')].find(e=>(e.textContent||'').trim().length>4);
   if(title)title.textContent=video.title||label;
  }
 }).catch(()=>{});
}
function hbVisionBanner(){
 const old=document.querySelector('.hb-mbmc-footer-banner');
 if(!old)return;
 // The upload icon belongs to the existing purple MBMC image, not a detached empty section.
 old.style.position='relative';
 let upload=document.getElementById('hb-footer-banner-upload');
 if(!upload){
  upload=document.createElement('a');
  upload.id='hb-footer-banner-upload';
  upload.href='/admin/vision-banner.html';
  upload.title='하단 비전 현수막 관리';
  upload.setAttribute('aria-label','하단 비전 현수막 업로드');
  upload.style.cssText='position:absolute;top:8px;right:8px;z-index:8;display:inline-flex;align-items:center;justify-content:center;width:29px;height:29px;border:1px solid #d4e1e9;border-radius:4px;background:#fff;color:#265477;text-decoration:none';
  upload.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 16V3m-5 5 5-5 5 5M4 16v4h16v-4"/></svg>';
  old.append(upload);
  const alignUploadWithImage=()=>{
   const picture=old.querySelector('img');
   if(!picture||!upload.isConnected)return;
   const parentRect=old.getBoundingClientRect();
   const pictureRect=picture.getBoundingClientRect();
   upload.style.top=Math.max(0,Math.round(pictureRect.top-parentRect.top+8))+'px';
   upload.style.right=Math.max(0,Math.round(parentRect.right-pictureRect.right+8))+'px';
  };
  requestAnimationFrame(alignUploadWithImage);
  old.querySelector('img')?.addEventListener('load',alignUploadWithImage,{once:true});
  window.addEventListener('resize',alignUploadWithImage,{passive:true});
 }
 // Update the existing footer image, rather than adding a hidden duplicate.
 const link=old.querySelector('a:not(#hb-footer-banner-upload)');
 const img=link?.querySelector('img');
 if(!img||img.dataset.hbBannerBound)return;
 img.dataset.hbBannerBound='1';
 const publicUrl='https://veghdecosrimscedkrdo.supabase.co/storage/v1/object/public/habach-bulletins/admin/site-vision-banner';
 const refresh=()=>{
  const fresh=publicUrl+'?v='+Date.now();
  const probe=new Image();
  probe.onload=()=>{
   if(!img.isConnected)return;
   img.src=fresh;img.alt='하늘바람교회 행사 안내 배너';
   link.href=fresh;link.target='_blank';link.rel='noopener noreferrer';
   link.setAttribute('aria-label','교회 하단 배너 크게 보기');
   img.style.setProperty('height','auto','important');
   img.style.setProperty('object-fit','contain','important');
  };
  probe.onerror=()=>{
   if(!img.isConnected)return;
   img.src='https://d2ol7oe51mr4n9.cloudfront.net/user_38vbAv9qgw2UH7cP3nl562ZKIOp/146c92a7-8e6a-4bff-be8c-7236e4f629f5.jpg';
   img.alt='MBMC 미션브릿지 2026 선교대회';link.href='#/ministry-4';link.removeAttribute('target');link.setAttribute('aria-label','미션브릿지 선교대회 자세히 보기');
  };
  probe.src=fresh;
 };
 refresh();
 window.addEventListener('pageshow',e=>{if(e.persisted&&img.isConnected)refresh()});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&img.isConnected)refresh()});

}
function hbTopVisionBanner(){
 const hero=document.getElementById('hero')||document.querySelector('.mainhero')||document.querySelector('section.hero');
 const blog=document.getElementById('hb-home-naver-blog');
 if(!hero&&!blog)return;
 const existing=document.getElementById('hb-vision-top-banner');
 if(existing){
  if(hero&&existing.previousElementSibling!==hero)hero.insertAdjacentElement('afterend',existing);
  return;
 }
 const section=document.createElement('section');
 section.id='hb-vision-top-banner';
 section.style.cssText='display:none;box-sizing:border-box;width:100%;max-width:none;padding:0;margin:0 auto 0;line-height:0;overflow:hidden';
 const img=document.createElement('img');
 img.alt='하늘바람교회 메인 영상 아래 비전 배너';img.loading='eager';img.decoding='async';
 img.style.cssText='display:block;width:100%;height:auto;object-fit:contain;border-radius:6px';
 img.onload=()=>{section.style.display='block'};
 img.onerror=()=>{section.remove()};
 section.append(img);
 if(hero)hero.insertAdjacentElement('afterend',section);
 else blog.insertAdjacentElement('beforebegin',section);
 img.src='https://veghdecosrimscedkrdo.supabase.co/storage/v1/object/public/habach-bulletins/admin/site-home-video-banner?v='+Date.now();
}
/* New family registration notice immediately below the top vision banner. */
function hbNewFamilyNotice(){
 const route=path();if(route&&route!=='home'&&route!=='index')return;
 const banner=document.getElementById('hb-vision-top-banner');
 if(!banner)return;
 let notice=document.getElementById('hb-new-family-registration-notice');
 if(!notice){
  notice=document.createElement('aside');
  notice.id='hb-new-family-registration-notice';
  notice.setAttribute('aria-label','새가족 등록 안내');
  for(const line of ['새가족분들을 환영합니다. 새가족 등록을 원하시는 성도분들은','사역자분이나 새가족팀에 말씀해주시기 바랍니다.']){
   const span=document.createElement('span');span.textContent=line;span.style.cssText='display:block;white-space:nowrap;text-align:center';notice.append(span);
  }
  notice.style.cssText='box-sizing:border-box;width:100%;max-width:none;margin:0 auto;padding:14px 8px;background:#e3eff8;color:#314e66;text-align:center;font-size:clamp(9px,3.05vw,15px);font-weight:500;line-height:1.7;word-break:keep-all;overflow-wrap:break-word;border-bottom:1px solid #e4ebf2';
 }
 if(!document.getElementById('hb-family-desktop-line')){
  const css=document.createElement('style');css.id='hb-family-desktop-line';
  css.textContent='@media(min-width:900px){#hb-new-family-registration-notice{white-space:nowrap;text-align:center!important;font-size:clamp(12px,1.35vw,15px)!important}#hb-new-family-registration-notice>span{display:inline!important}#hb-new-family-registration-notice>span+span::before{content:" "}}';
  document.head.append(css);
 }
 if(banner.nextElementSibling!==notice)banner.insertAdjacentElement('afterend',notice);
}
function hbHeroBannerUploadButton(){
 const hero=document.getElementById('hero')||document.querySelector('.mainhero')||document.querySelector('section.hero');
 if(!hero||document.getElementById('hb-hero-banner-upload'))return;
 hero.style.position='relative';
 const a=document.createElement('a');a.id='hb-hero-banner-upload';
 a.href='/admin/vision-banner.html?position=home';
 a.title='메인 영상 아래 배너 업로드';a.setAttribute('aria-label','메인 영상 아래 배너 업로드');
 a.style.cssText='position:absolute;bottom:20px;right:20px;z-index:50;display:inline-flex;align-items:center;justify-content:center;width:29px;height:29px;border:1px solid #cee0ec;border-radius:8px;background:rgba(255,255,255,.94);color:#215476;box-shadow:0 3px 13px rgba(0,0,0,.12);text-decoration:none;pointer-events:auto';
 a.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V3m-5 5 5-5 5 5M4 16v4h16v-4"/></svg>';
 hero.append(a);
}

function hbVideoBoardButton(){
 const h=[...document.querySelectorAll('#app h1,#app h2,#app h3')].find(e=>e.textContent.trim()==='하늘바람교회 영상');
 if(!h||document.getElementById('hb-video-board-actions'))return;
 const header=h.parentElement;
 if(!header)return;
 const row=document.createElement('div');row.id='hb-video-board-actions';
 row.style.cssText='position:absolute;right:0;margin:0;display:flex;align-items:center;justify-content:flex-end;z-index:1';
 const upload=document.createElement('a');upload.href='/admin/bulletin.html';upload.title='영상 등록';upload.setAttribute('aria-label','영상 등록');
 upload.style.cssText='display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;min-width:20px;min-height:20px;border:1px solid #cee0ec;border-radius:3px;padding:0;color:#215476;background:white;text-decoration:none';
 upload.innerHTML='<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 16V3m-5 5 5-5 5 5M4 16v4h16v-4"/></svg>';
 row.append(upload);
 header.style.position='relative';header.append(row);
 const alignToSubtitle=()=>{
  if(!row.isConnected)return;
  const subtitle=[...header.querySelectorAll('p')].find(x=>(x.textContent||'').includes('예배와 설교'));
  if(!subtitle)return;
  const parentRect=header.getBoundingClientRect(),rect=subtitle.getBoundingClientRect();
  row.style.top=Math.max(0,Math.round(rect.top-parentRect.top+(rect.height-row.offsetHeight)/2))+'px';
 };
 requestAnimationFrame(alignToSubtitle);
 window.addEventListener('resize',alignToSubtitle,{passive:true});
}

function apply(){
 const key=path();if(!key||key==='home'){hbHomeBlogPreview();hbHomeCafePreview();hbVideoBoardButton();hbVisionBanner();hbTopVisionBanner();hbHeroBannerUploadButton();}
 const article=document.querySelector('#app .page-grid article.article');
 if(!article)return;
 if(['news-1','news-2','news-6'].includes(key))article.classList.add('hb-community-clean');
 if(key==='news-1'||key==='news-6'){
  // Remove only the redundant separator directly below the page heading.
  const title=article.querySelector('.article-title');if(title){
   for(let el=title.nextElementSibling,count=0;el&&count<3;el=el.nextElementSibling,count++)if(el.tagName==='HR'||el.classList.contains('boardhead'))el.style.setProperty('display','none','important');
  }
  if(key==='news-6'){
   for(const titleEl of article.querySelectorAll('.hb-business-card h4,.hb-business-line')){
    if(titleEl.textContent.includes('하스놀')&&titleEl.children.length===0){
      const newText=titleEl.textContent.replace(/(?:\\(주\\)\\s*하스놀|하스놀\\s*\\(주\\))/g,'하스놀(주)');
      if(titleEl.textContent!==newText)titleEl.textContent=newText;
    }
    titleEl.style.setProperty('font-weight','750','important');
   }
  }
 }
 if(key==='news-2'){
  article.querySelectorAll('#hb-community-single-bulletin-viewer').forEach(el=>el.remove());
  // The uploaded bulletin board below remains untouched.

  // Remove all legacy preview content between page title and real bulletin board.
  const boardHeading=[...article.querySelectorAll('h1,h2,h3,h4,h5')].find(e=>/주보\s*게시판/.test(e.textContent||''));
  const pageTitle=article.querySelector('.article-title');
  if(boardHeading&&pageTitle){
    let node=pageTitle.nextElementSibling;
    let limit=0;
    while(node&&node!==boardHeading&&!node.contains(boardHeading)&&limit++<20){
      const next=node.nextElementSibling;
      // Do not erase the actual shared bulletin board or its uploaded images.
      if(node.id!=='hb-community-synced-bulletin'&&!node.querySelector('.hb-board-title-row,.board-table,.board-results,#hb-community-synced-bulletin,#hb-community-single-bulletin-viewer')){
        node.style.setProperty('display','none','important');
      }
      node=next;
    }
  }
  // The old slideshow may be injected into a wrapper; identify by its broken image plus caption.
  for(const label of [...article.querySelectorAll('h2,h3,h4,span,p')]){
    if(label.children.length||label.textContent.trim()!=='교회 주보')continue;
    const holder=label.closest('.hb-book-section,.hb-book-gallery,.hb-book-preview,.hb-bulletin-legacy,.hb-book-viewer')||label.parentElement;
    if(holder&&holder!==article&&!holder.contains(boardHeading))holder.style.setProperty('display','none','important');
  }

  // Remove the legacy standalone bulletin slideshow above the actual bulletin board.
  // Keep the Supabase-backed board and its uploaded images intact.
  const heading=[...article.querySelectorAll('h2,h3,h4')].find(h=>(h.textContent||'').replace(/\s+/g,'').includes('주보게시판'));
  if(heading){
    let node=article.querySelector('.article-title')?.nextElementSibling;
    const boundary=heading.closest('section')||heading.parentElement;
    while(node&&node!==boundary&&!node.contains(heading)){
      const next=node.nextElementSibling;
      if(node.matches('.hb-book-section,.hb-book-gallery,.hb-book-reader,.hb-book-preview,[id*="bulletin-legacy"],[class*="book-section"]') ||
        (node.querySelector('button')&&/교회\s*주보/.test(node.textContent||'')&&/이전|다음/.test(node.textContent||''))){
        node.style.setProperty('display','none','important');
      }
      node=next;
    }
    for(const el of [...article.querySelectorAll('div,section')]){
      if(el.contains(heading)||el.closest('.hb-board-title-row'))continue;
      const tx=(el.textContent||'').replace(/\s+/g,'');
      if(tx.length<100&&tx.includes('교회주보')&&tx.includes('이전')&&tx.includes('다음')&&el.querySelector('button')){
        el.style.setProperty('display','none','important');
      }
    }
  }

  // Native board data stays intact. Remove the broken old book viewer and duplicate upload pills.
  article.querySelectorAll('.hb-book-reader,.hb-book-controls,.hb-book-section,.hb-book-gallery,.hb-book-preview').forEach(el=>{
    el.classList.add('hb-legacy-bulletin-preview');el.style.setProperty('display','none','important');
  });
  for(const img of article.querySelectorAll('img')){
    if(!img.complete||img.naturalWidth===0){
      const wrapper=img.closest('.hb-book-page,.hb-book-reader,.hb-book-section,.hb-book-gallery');
      if(wrapper)wrapper.style.setProperty('display','none','important');
    }
  }
  const headings=[...article.querySelectorAll('h2,h3,h4')];
  const boardTitle=headings.find(h=>/주보\\s*게시판/.test(h.textContent||''));
  if(boardTitle){
    let row=boardTitle.closest('.hb-board-title-row');
    if(!row){row=document.createElement('div');row.className='hb-board-title-row';boardTitle.parentNode.insertBefore(row,boardTitle);row.append(boardTitle)}
    let upload=row.querySelector('a[href="/admin/bulletin.html"]');
    if(!upload){upload=document.createElement('a');upload.href='/admin/bulletin.html';upload.textContent='업로드';row.append(upload)}
  }
  // Remove navigation buttons labeled bulletin board, not the actual board heading.
  article.querySelectorAll('a,button,[role="button"]').forEach(el=>{
    if((el.textContent||'').replace(/\\s+/g,'').trim()==='주보게시판')el.style.setProperty('display','none','important');
  });
  // Replace redundant bulletin-board navigation buttons with an inline expandable list.
  for(const el of article.querySelectorAll('a,button')){
    if((el.textContent||'').replace(/\\s+/g,'').trim()==='주보게시판'){
      el.style.setProperty('display','none','important');
    }
  }
  const bulletinRows=[...article.querySelectorAll('.board-table tbody tr,.board-results > li,.board-list > li,.hb-bulletin-list > li')];
  if(bulletinRows.length>5){
    let more=article.querySelector('#hb-bulletin-more');
    if(!more){
      more=document.createElement('button');more.id='hb-bulletin-more';more.type='button';more.textContent='더보기';
      more.style.cssText='display:block;margin:16px auto;padding:10px 26px;border:1px solid #d4dce4;background:#fff;border-radius:8px;color:#23527a;cursor:pointer';
      bulletinRows[bulletinRows.length-1].closest('table,ul,ol')?.after(more);
      more.addEventListener('click',()=>{const expanded=more.getAttribute('aria-expanded')==='true';more.setAttribute('aria-expanded',String(!expanded));more.textContent=expanded?'더보기':'접기';bulletinRows.forEach((row,i)=>{row.style.display=expanded&&i>=5?'none':''});});
    }
    if(more.getAttribute('aria-expanded')!=='true')bulletinRows.forEach((row,i)=>{if(i>=5)row.style.display='none'});
  }
  // Hide other upload controls, keeping exactly the one beside the board heading.
  for(const el of article.querySelectorAll('a,button')){
    const label=(el.textContent||'').replace(/\\s+/g,'');
    if(!/^(이번주교회주보업로드|교회주보업로드|업로드)$/.test(label))continue;
    if(el.closest('.hb-board-title-row'))continue;
    el.style.setProperty('display','none','important');
  }
 }
 if(key==='next-1'){
   article.querySelectorAll('.hb-education-schedule').forEach(el=>{
    if(!el.textContent.includes('주짓수'))return;
    const textNodes=[...el.childNodes];const text=textNodes.find(n=>n.nodeType===3&&n.textContent.includes('주짓수'));
    if(text)text.textContent=text.textContent.replace(/주짓수/g,'');
    const strong=[...el.querySelectorAll('strong')].find(n=>n.textContent.trim()==='활동');
    if(strong){const prev=strong.previousSibling;const next=strong.nextSibling;if(prev?.nodeType===1&&prev.tagName==='BR')prev.remove();strong.remove();if(next?.nodeType===3&&!next.textContent.trim())next.remove()}
   });
 }
 if(key==='ministry-2'){
  const section=article.querySelector('.hb-prayer-section')||article;
  let button=section.querySelector('#hb-prayer-video-all');
  if(!button){button=document.createElement('button');button.type='button';button.id='hb-prayer-video-all';button.className='hb-prayer-full-videos';button.textContent='기도집회 영상 전체 보기 ▾';button.style.cursor='pointer';section.append(button)}
  if(button.tagName==='A'){const replacement=document.createElement('button');replacement.id=button.id;replacement.className=button.className;replacement.type='button';replacement.textContent='기도집회 영상 전체 보기 ▾';replacement.style.cursor='pointer';button.replaceWith(replacement);button=replacement}
  if(!button.dataset.previewBound){
   button.dataset.previewBound='1';
   button.setAttribute('aria-expanded','false');
   button.onclick=()=>{
    let preview=section.querySelector('#hb-prayer-video-preview');
    if(!preview){
     preview=document.createElement('div');preview.id='hb-prayer-video-preview';
     preview.style.cssText='width:100%;margin:12px 0 28px';
     const frame=document.createElement('iframe');
     frame.title='하늘바람교회 기도집회 영상 미리보기';
     frame.src='https://www.youtube-nocookie.com/embed/videoseries?list=PLmD7ZicLdWIpmQHw1_1mLb8xYyxcvfSgp';
     frame.loading='lazy';frame.allow='accelerometer;autoplay;encrypted-media;picture-in-picture;fullscreen';frame.allowFullscreen=true;
     frame.style.cssText='width:100%;aspect-ratio:16/9;border:0;border-radius:14px;display:block;background:#132d42';
     const link=document.createElement('a');link.href='#/sermon-9';link.textContent='기도집회 영상 앨범 전체 보기 →';
     link.style.cssText='display:inline-block;margin:12px 0;font-weight:700;color:#285b7d';
     preview.append(frame,link);button.insertAdjacentElement('afterend',preview);
    }else{preview.hidden=!preview.hidden}
    button.setAttribute('aria-expanded',String(!preview.hidden));
    button.textContent=preview.hidden?'기도집회 영상 전체 보기 ▾':'기도집회 영상 미리보기 닫기 ▴';
   };
  }
 }
 if(key==='news-10'){
  if(!article.querySelector('.hb-verified-schedule-link')){
   const section=document.createElement('div');section.className='hb-verified-schedule-link';
   const a=document.createElement('a');a.href='#/news-2';a.textContent='이번 주 주보에서 교회 일정 확인하기 →';section.append(a);
   (article.querySelector('#hbSharedBoardCalendar')||article.querySelector('.article-title')||article).insertAdjacentElement('afterend',section);
  }
 }
}
/* Add Naver BAND immediately below Naver Blog in the SNS dropdown. */
function hbAddBandToSNS(){
 const url='https://www.band.us/n/afa8b7sf94f3c';
 const blog=[...document.querySelectorAll('a[href],button,[role="menuitem"]')].find(el=>{
  const name=(el.textContent||'').replace(/\\s+/g,'').trim();
  const href=el.getAttribute('href')||'';
  return !el.closest('#hb-home-naver-blog')&&(name==='네이버블로그'||name==='NaverBlog'||href.includes('blog.naver.com'));
 });
 if(!blog)return;
 const row=blog.closest('li')||blog;
 const parent=row.parentElement;
 if(!parent)return;
 const existing=parent.querySelector('[data-hb-sns-band="1"]');
 if(existing)return;
 const copy=row.cloneNode(true);
 copy.dataset.hbSnsBand='1';
 let link=copy.matches('a')?copy:copy.querySelector('a');
 if(!link){link=document.createElement('a');copy.replaceChildren(link);}
 link.href=url;link.target='_blank';link.rel='noopener noreferrer';
 link.setAttribute('aria-label','하늘바람교회 네이버 밴드 열기');
 const walker=document.createTreeWalker(link,NodeFilter.SHOW_TEXT);
 const changes=[];
 while(walker.nextNode()){
  const node=walker.currentNode;
  if(/네이버\\s*블로그|Naver\\s*Blog/i.test(node.textContent||''))changes.push(node);
 }
 for(const node of changes)node.textContent=node.textContent.replace(/네이버\\s*블로그|Naver\\s*Blog/ig,'네이버 밴드');
 if(!changes.length){
  const label=[...link.querySelectorAll('span,div')].reverse().find(el=>!el.children.length&&(el.textContent||'').trim()==='네이버 블로그');
  if(label)label.textContent='네이버 밴드';
 }
 // The cloned original icon and arrow keep precisely the same dimensions.
 row.insertAdjacentElement('afterend',copy);
}
/* Official church group chat link, directly below YouTube in the shared SNS menu. */
function hbAddChurchChatToSNS(){
 const menu=document.getElementById('mobileNav');
 if(!menu)return;
 const url='https://open.kakao.com/o/geMlE0pf';
 const youtube=menu.querySelector('a[href="https://www.youtube.com/@Gimpo_HBC"]');
 if(!youtube)return;
 let link=menu.querySelector('a[data-hb-sns-church-chat="1"]')||menu.querySelector('a[href="'+url+'"]');
 if(!link){
  link=document.createElement('a');
  link.dataset.hbSnsChurchChat='1';
  link.href=url;link.target='_blank';link.rel='noopener noreferrer';
  link.innerHTML='<span class="sns-mark" aria-hidden="true" style="background:#FEE500;color:#391B1B"><svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M12 3C6.48 3 2 6.49 2 10.8c0 2.75 1.83 5.16 4.6 6.55L5.5 21l4.3-2.5c.72.11 1.46.17 2.2.17 5.52 0 10-3.5 10-7.87S17.52 3 12 3z"/></svg></span><span>교회 단톡방</span><span class="sns-arrow" aria-hidden="true">↗</span>';
  link.setAttribute('aria-label','교회 단톡방 카카오톡 오픈채팅 열기');
 }
 if(youtube.nextElementSibling!==link)youtube.insertAdjacentElement('afterend',link);
}
/* Unified section headers for blog, cafe gallery and church video. */
function hbUnifyHomeSectionHeaders(){
 if(!document.getElementById('hb-unified-section-headings')){
  const style=document.createElement('style');style.id='hb-unified-section-headings';
  style.textContent=`
  #app #hb-home-naver-blog .hb-blog-heading,
  #app #hb-home-cafe-preview .hb-cafe-heading,
  #app .hb-home-video-aligned .home-video-six-header{
    box-sizing:border-box!important;width:100%!important;max-width:100%!important;
    display:flex!important;flex-direction:column!important;align-items:center!important;
    justify-content:center!important;gap:8px!important;text-align:center!important;
    margin:0 auto 22px!important;padding:16px 12px 18px!important;
    border-bottom:0!important;
  }
  #app #hb-home-naver-blog .hb-blog-heading h2,
  #app #hb-home-cafe-preview .hb-cafe-heading h2,
  #app .hb-home-video-aligned .home-video-six-header h2{
    margin:0!important;font-size:24px!important;font-weight:800!important;
    color:#314e66!important;line-height:1.3!important;letter-spacing:-.025em!important;
  }
  #app #hb-home-naver-blog .hb-blog-heading p,
  #app #hb-home-cafe-preview .hb-cafe-heading p,
  #app .hb-home-video-aligned .home-video-six-header p{
    margin:0!important;color:#8295a4!important;font-size:15px!important;
    line-height:1.6!important;font-weight:400!important;
  }
  @media(max-width:700px){
   #app #hb-home-naver-blog .hb-blog-heading,
   #app #hb-home-cafe-preview .hb-cafe-heading,
   #app .hb-home-video-aligned .home-video-six-header{padding:12px 8px 16px!important}
  }`;
  document.head.append(style);
 }
 const cafe=document.getElementById('hb-home-cafe-preview');
 if(cafe&&!cafe.querySelector('.hb-cafe-heading')){
  const h=[...cafe.children].find(x=>x.tagName==='H2');
  const p=h?.nextElementSibling;
  if(h&&p?.tagName==='P'){
   const wrapper=document.createElement('div');wrapper.className='hb-cafe-heading';
   h.before(wrapper);wrapper.append(h,p);
  }
 }
}
/* Architectural pencil-stroke heading detail, no cloud graphics or boxed decorations. */
function hbMinimalSketchHeadings(){
 if(document.getElementById('hb-minimal-sketch-headings'))return;
 const style=document.createElement('style');style.id='hb-minimal-sketch-headings';
 style.textContent=`
 #app #hb-home-naver-blog .hb-blog-heading h2,
 #app #hb-home-cafe-preview .hb-cafe-heading h2,
 #app .hb-home-video-aligned .home-video-six-header h2{
   position:relative!important;display:inline-block!important;
   padding-bottom:8px!important;isolation:isolate;
 }
 #app #hb-home-naver-blog .hb-blog-heading h2::after,
 #app #hb-home-cafe-preview .hb-cafe-heading h2::after,
 #app .hb-home-video-aligned .home-video-six-header h2::after{
   content:"";position:absolute;left:50%;bottom:0;width:var(--hb-monthly-reference-underline,64px);height:2px;
   background:#90aab8;opacity:.43;transform:translateX(-50%) rotate(-1.1deg);
   border-radius:40% 60% 55% 45%;pointer-events:none;
 }
 #app #hb-vision-top-banner{width:100%!important;max-width:none!important;padding:0!important;margin:0!important}
 #app #hb-vision-top-banner img{display:block!important;width:100%!important;height:auto!important;border-radius:0!important}
 @media(max-width:700px){
   #app #hb-home-naver-blog .hb-blog-heading,
   #app #hb-home-cafe-preview .hb-cafe-heading{padding-top:12px!important}
 }`;
 document.head.append(style);
}
/* Unified compact edit controls and squared editorial-style content cards. */
function hbEditorialHomeStyling(){
 if(!document.getElementById('hb-editorial-home-style')){
  const css=document.createElement('style');css.id='hb-editorial-home-style';
  css.textContent=`
  /* Compact upload icons: same 29px footprint as the hero upload button. */
  #app a[href="/admin/bulletin.html"],
  #app a[href="/admin.html#bulkVideo"],
  #app a[href="/admin/vision-banner.html"],
  #app a[href="/admin/vision-banner.html?position=home"],
  #app #hb-video-board-actions a,
  #app #hb-hero-banner-upload,
  #app #hb-vision-2027 a[aria-label*="업로드"]{
    box-sizing:border-box!important;width:29px!important;height:29px!important;
    min-width:29px!important;min-height:29px!important;
    max-width:29px!important;max-height:29px!important;
    padding:0!important;display:inline-flex!important;
    align-items:center!important;justify-content:center!important;
    flex:0 0 29px!important;gap:0!important;
    border:1px solid #d4e1e9!important;border-radius:4px!important;
    background:#fff!important;color:#265477!important;
    font-size:0!important;line-height:1!important;text-decoration:none!important;
  }
  #app a[href="/admin/bulletin.html"] svg,
  #app a[href="/admin.html#bulkVideo"] svg,
  #app a[href="/admin/vision-banner.html"] svg,
  #app #hb-hero-banner-upload svg,
  #app #hb-video-board-actions svg{
    width:14px!important;height:14px!important;flex:none!important;
  }
  /* Smaller video and weekly bulletin upload controls. */
  #app a[href="/admin/bulletin.html"],
  #app a[href="/admin.html#bulkVideo"],
  #app #hb-video-board-actions a,
  #app .hb-board-title-row>a{
    box-sizing:border-box!important;width:20px!important;height:20px!important;
    min-width:20px!important;min-height:20px!important;
    max-width:20px!important;max-height:20px!important;
    flex:0 0 20px!important;padding:0!important;margin:0!important;
    border-radius:3px!important;display:inline-flex!important;
    align-items:center!important;justify-content:center!important;
  }
  #app a[href="/admin/bulletin.html"] svg,
  #app a[href="/admin.html#bulkVideo"] svg,
  #app #hb-video-board-actions svg{
    width:11px!important;height:11px!important;
  }
  /* Straight, simple editorial rectangles; maintain content dimensions and colors. */
  #app #hb-home-naver-blog .hb-blog-cards > a,
  #app #hb-home-naver-blog .hb-blog-cards > a > img,
  #app #hb-home-cafe-preview > a,
  #app .home-video-six-grid > *,
  #app .home-video-six-grid a,
  #app .home-video-six-grid img,
  #app .hb-home-video-aligned .home-video-six-grid > *,
  #app #hb-vision-top-banner img,
  #app #hb-vision-2027 img,
  #app .hb-home-bulletin-preview,
  #app .hb-home-bulletin-preview img{
    border-radius:4px!important;
  }
  #app #hb-home-naver-blog .hb-blog-cards > a,
  #app #hb-home-cafe-preview > a,
  #app .home-video-six-grid > *{
    box-shadow:none!important;
  }
  @media(max-width:700px){
   #app #hb-home-naver-blog .hb-blog-cards > a,
   #app #hb-home-cafe-preview > a{border-radius:4px!important}
  }`;
  document.head.append(css);
 }
 // Keep links keyboard-accessible and preserve their destinations.
 const uploadLinks=[...document.querySelectorAll('#app a[href="/admin/bulletin.html"],#app a[href="/admin.html#bulkVideo"],#app a[href="/admin/vision-banner.html"],#app a[href="/admin/vision-banner.html?position=home"]')];
 for(const link of uploadLinks){
  const label=(link.textContent||'').replace(/\\s+/g,'').trim();
  if(label==='업로드'||label==='주보업로드'){
   if(!link.dataset.hbCompactUpload){
    link.dataset.hbCompactUpload='1';
    link.title=link.title||'업로드';link.setAttribute('aria-label',link.getAttribute('aria-label')||'업로드');
    link.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 16V3m-5 5 5-5 5 5M4 16v4h16v-4"/></svg>';
   }
  }
 }
}
/* Precisely square the homepage cards and actual preview frames, not only their images. */
function hbSquareHomeCards(){
 const home=!path()||path()==='home';
 document.documentElement.classList.toggle('hb-square-home',home);
 if(document.getElementById('hb-square-home-style'))return;
 const sheet=document.createElement('style');sheet.id='hb-square-home-style';
 sheet.textContent=`
 .hb-square-home #app .card,
 .hb-square-home #app .news-bulletin,
 .hb-square-home #app .home-video-six-grid > *,
 .hb-square-home #app .home-video-six-grid a,
 .hb-square-home #app .home-video-six-grid img,
 .hb-square-home #app .home-six-item,
 .hb-square-home #app .sermon-album-card,
 .hb-square-home #app #hb-home-naver-blog .hb-blog-cards,
 .hb-square-home #app #hb-home-naver-blog .hb-blog-cards > a,
 .hb-square-home #app #hb-home-naver-blog .hb-blog-cards > a img,
 .hb-square-home #app #hb-home-cafe-preview > a,
 .hb-square-home #app #hb-home-cafe-preview > a img,
 .hb-square-home #app #hb-home-latest-bulletin-restored,
 .hb-square-home #app #hb-home-latest-bulletin-restored img,
 .hb-square-home #app #hb-canonical-bulletin-viewer,
 .hb-square-home #app #hb-canonical-bulletin-viewer img,
 .hb-square-home #app .hb-home-bulletin-preview,
 .hb-square-home #app .hb-home-bulletin-preview img,
 .hb-square-home #app .hb-bulletin-card,
 .hb-square-home #app .hb-bulletin-card img,
 .hb-square-home #app .hb-mbmc-footer-banner,
 .hb-square-home #app .hb-mbmc-footer-banner > img,
 .hb-square-home #app #hb-home-cafe-preview .hb-cafe-card,
 .hb-square-home #app .home-event-card,
 .hb-square-home #app .home-event-card img,
 .hb-square-home #app .home-news-card,
 .hb-square-home #app .home-news-card img{
  border-radius:0!important;
 }
 .hb-square-home #app .card,
 .hb-square-home #app .news-bulletin,
 .hb-square-home #app #hb-home-naver-blog .hb-blog-cards > a,
 .hb-square-home #app #hb-home-cafe-preview > a,
 .hb-square-home #app .home-video-six-grid > *,
 .hb-square-home #app .home-event-card,
 .hb-square-home #app .home-news-card{
  box-shadow:none!important;
 }
 `;
 document.head.append(sheet);
}
/* A single left/right grid for all editorial homepage boxes on mobile and desktop. */
function hbAlignHomeContentEdges(){
 const home=!path()||path()==='home';
 if(!home)return;
 if(!document.getElementById('hb-home-equal-edges-20261129')){
  const sheet=document.createElement('style');sheet.id='hb-home-equal-edges-20261129';
  sheet.textContent=`
   .hb-square-home #app .hb-edge-aligned-home{
     width:calc(100% - 32px)!important;
     max-width:1160px!important;
     box-sizing:border-box!important;
     margin-left:auto!important;margin-right:auto!important;
     border-radius:0!important;
     min-width:0!important;
   }
   .hb-square-home #app .hb-edge-aligned-home .card,
   .hb-square-home #app .hb-edge-aligned-home .news-bulletin,
   .hb-square-home #app .hb-edge-aligned-home img,
   .hb-square-home #app .hb-edge-aligned-home [class*="event-card"],
   .hb-square-home #app .hb-edge-aligned-home [class*="schedule-card"],
   .hb-square-home #app .hb-edge-aligned-home [class*="calendar-card"],
   .hb-square-home #app .hb-edge-aligned-home [class*="preview"],
   .hb-square-home #app .hb-edge-aligned-home [class*="bulletin"]{
     border-radius:0!important;
   }
   .hb-square-home #app .hb-edge-aligned-home [class*="event-card"],
   .hb-square-home #app .hb-edge-aligned-home [class*="schedule-card"]{
     box-shadow:none!important;
   }
   .hb-square-home #app #hb-home-naver-blog,
   .hb-square-home #app #hb-home-cafe-preview{
     box-sizing:border-box!important;width:calc(100% - 32px)!important;
     max-width:1160px!important;margin-left:auto!important;margin-right:auto!important;
     padding-left:0!important;padding-right:0!important;
   }
   .hb-square-home #app #hb-home-cafe-preview>a,
   .hb-square-home #app #hb-home-naver-blog .hb-blog-cards,
   .hb-square-home #app #hb-home-naver-blog .hb-blog-cards>a{
     width:100%!important;max-width:none!important;
     box-sizing:border-box!important;border-radius:0!important;
   }
   .hb-square-home #app .hb-mbmc-footer-banner{
     box-sizing:border-box!important;
     width:calc(100vw - 32px)!important;
     max-width:1160px!important;
     margin-left:auto!important;margin-right:auto!important;
     position:relative!important;
     left:50%!important;transform:translateX(-50%)!important;
     border-radius:0!important;
   }
   .hb-square-home #app .hb-mbmc-footer-banner img{
     width:100%!important;max-width:100%!important;height:auto!important;
     border-radius:0!important;
   }
   .hb-square-home #app #hb-press-preview{
     width:calc(100% - 32px)!important;max-width:1160px!important;
     box-sizing:border-box!important;border-radius:0!important;
   }
   @media(max-width:700px){
     .hb-square-home #app .hb-edge-aligned-home{
       width:calc(100vw - 32px)!important;
       max-width:calc(100vw - 32px)!important;
     }
   }
  `;
  document.head.append(sheet);
 }
 // Restrict reflow to independently titled sections; never resize the hero or nav.
 const titles=['이번주 교회주보','이번 주 교회주보','예배시간','월간 교회일정'];
 for(const heading of document.querySelectorAll('#app h2,#app h3,#app h4')){
  const txt=(heading.textContent||'').replace(/\\s+/g,'').trim();
  if(!titles.some(name=>name.replace(/\\s+/g,'')===txt))continue;
  // Find the closest bounded, independently-rendered section or panel.
  let panel=heading.closest('section');
  if(!panel || panel.id==='app'){
    let el=heading.parentElement;
    while(el&&el.id!=='app'){
      if(el.matches('.card,.news-bulletin,[class*="schedule"],[class*="calendar"],[class*="bulletin"]')){panel=el;break;}
      el=el.parentElement;
    }
  }
  if(!panel||panel.id==='app'||panel.id==='hero')continue;
  // A section containing several unrelated page headings must not be stretched.
  const unrelated=[...panel.querySelectorAll('h2,h3')].filter(h=>/블로그 최신글|카페 포토갤러리|하늘바람교회 영상|언론 속/.test(h.textContent||''));
  if(unrelated.length)continue;
  panel.classList.add('hb-edge-aligned-home');
 }
}
/* Mobile: match the exact left and right of the church-video card grid. */
function hbVideoAlignedMobileEdges(){
 if(!document.getElementById('hb-video-aligned-mobile-edges')){
  const sheet=document.createElement('style');sheet.id='hb-video-aligned-mobile-edges';
  sheet.textContent=`
  @media(max-width:700px){
   html.hb-square-home{--hb-video-side:20px}
   html.hb-square-home #app #hb-home-naver-blog,
   html.hb-square-home #app #hb-home-cafe-preview,
   html.hb-square-home #app #hb-press-preview,
   html.hb-square-home #app .hb-edge-aligned-home,
   html.hb-square-home #app .hb-mbmc-footer-banner,
   html.hb-square-home #app #hb-vision-2027,
   html.hb-square-home #app .hb-home-video-aligned{
     box-sizing:border-box!important;
     width:calc(100vw - 2 * var(--hb-video-side))!important;
     max-width:calc(100vw - 2 * var(--hb-video-side))!important;
     padding-left:0!important;padding-right:0!important;
     margin-left:0!important;margin-right:0!important;
     position:relative!important;
     left:50%!important;transform:translateX(-50%)!important;
     border-radius:0!important;
   }
   html.hb-square-home #app .hb-home-video-aligned{
     margin-left:auto!important;margin-right:auto!important;
     left:auto!important;transform:none!important;
   }
   html.hb-square-home #app #hb-home-naver-blog .hb-blog-cards,
   html.hb-square-home #app #hb-home-naver-blog .hb-blog-cards>a,
   html.hb-square-home #app #hb-home-cafe-preview>a,
   html.hb-square-home #app #hb-home-latest-bulletin-restored,
   html.hb-square-home #app .hb-edge-aligned-home .card,
   html.hb-square-home #app .hb-edge-aligned-home .news-bulletin{
     width:100%!important;max-width:100%!important;
     box-sizing:border-box!important;
   }
   html.hb-square-home #app .hb-mbmc-footer-banner,
   html.hb-square-home #app .hb-mbmc-footer-banner img,
   html.hb-square-home #app .hb-edge-aligned-home,
   html.hb-square-home #app .hb-edge-aligned-home [class*="event"],
   html.hb-square-home #app .hb-edge-aligned-home [class*="schedule"],
   html.hb-square-home #app .hb-edge-aligned-home [class*="calendar"],
   html.hb-square-home #app .hb-edge-aligned-home [class*="bulletin"],
   html.hb-square-home #app .hb-edge-aligned-home img,
   html.hb-square-home #app #hb-press-preview,
   html.hb-square-home #app #hb-press-preview img,
   html.hb-square-home #app #hb-home-naver-blog .hb-blog-cards>a,
   html.hb-square-home #app #hb-home-naver-blog .hb-blog-cards>a img,
   html.hb-square-home #app #hb-home-cafe-preview>a,
   html.hb-square-home #app #hb-home-cafe-preview>a span:last-child{
     border-radius:0!important;
   }
  }
  footer .footer-brand img,
  footer .footer-brand a:has(img),
  footer img[alt*="하늘바람"],
  footer img[alt*="미션브릿지"]{border-radius:0!important}
  `;
  document.head.append(sheet);
 }
 if(window.innerWidth>700)return;
 const grid=document.querySelector('#app .home-video-six-grid');
 if(!grid)return;
 const card=grid.querySelector(':scope > *');
 const rootRect=(card||grid).getBoundingClientRect();
 const secondRect=grid.getBoundingClientRect();
 const left=Math.max(10,Math.min(48,Math.round(rootRect.left)));
 const right=Math.max(10,Math.min(48,Math.round(window.innerWidth-secondRect.right)));
 const inset=Math.max(left,right);
 const value=inset+'px';
 if(document.documentElement.style.getPropertyValue('--hb-video-side')!==value)
  document.documentElement.style.setProperty('--hb-video-side',value);
}
/* Square only homepage content buttons; preserve navigation and music controls. */
function hbSquareHomeButtons(){
 if(document.getElementById('hb-square-home-buttons'))return;
 const style=document.createElement('style');style.id='hb-square-home-buttons';
 style.textContent=`
 html.hb-square-home #app button,
 html.hb-square-home #app input[type="button"],
 html.hb-square-home #app input[type="submit"],
 html.hb-square-home #app .btn,
 html.hb-square-home #app .btn-more,
 html.hb-square-home #app .btn-primary,
 html.hb-square-home #app .btn-outline,
 html.hb-square-home #app a[class*="btn"],
 html.hb-square-home #app a[class*="button"],
 html.hb-square-home #app [role="button"],
 html.hb-square-home #app #hb-home-cafe-preview>a span:last-child,
 html.hb-square-home #app #hb-hero-banner-upload,
 html.hb-square-home #app #hb-footer-banner-upload,
 html.hb-square-home #app #hb-video-board-actions a,
 html.hb-square-home #app .hb-home-press-more,
 html.hb-square-home #app [class*="bulletin"] button,
 html.hb-square-home #app [class*="calendar"] button,
 html.hb-square-home #app [class*="schedule"] button,
 html.hb-square-home #app [class*="pagination"] button{
  border-radius:0!important;
 }
 html.hb-square-home footer .footer-brand a:has(img),
 html.hb-square-home footer a:has(>img[alt*="하늘바람"]),
 html.hb-square-home footer a:has(>img[alt*="미션브릿지"]){
  border-radius:0!important;
 }
 `;
 document.head.append(style);
}
/* Match the press and weekly-bulletin title typography and center their headings. */
function hbCenteredPressBulletinTitles(){
 if(!document.getElementById('hb-centered-press-bulletin-titles')){
  const css=document.createElement('style');
  css.id='hb-centered-press-bulletin-titles';
  css.textContent=`
   html.hb-square-home #app #hb-press-preview .hb-press-head{
     display:flex!important;align-items:center!important;justify-content:center!important;
     position:relative!important;min-height:48px!important;
     padding:0 84px!important;box-sizing:border-box!important;flex-wrap:nowrap!important;
   }
   html.hb-square-home #app #hb-press-preview .hb-press-head h2,
   html.hb-square-home #app .hb-equal-bulletin-title{
     font-size:clamp(22px,3vw,29px)!important;font-weight:800!important;
     line-height:1.35!important;color:#244967!important;letter-spacing:-.025em!important;
     text-align:center!important;margin:0!important;word-break:keep-all!important;
   }
   html.hb-square-home #app #hb-press-preview .hb-press-all{
     position:absolute!important;right:0!important;top:50%!important;
     transform:translateY(-50%)!important;font-size:14px!important;
     white-space:nowrap!important;
   }
   html.hb-square-home #app .hb-equal-bulletin-heading{
     position:relative!important;display:flex!important;
     align-items:center!important;justify-content:center!important;
     padding:12px 40px!important;box-sizing:border-box!important;
     text-align:center!important;
   }
   html.hb-square-home #app .hb-equal-bulletin-heading>a,
   html.hb-square-home #app .hb-equal-bulletin-heading>button{
     position:absolute!important;right:10px!important;top:50%!important;
     transform:translateY(-50%)!important;
   }
   @media(max-width:700px){
    html.hb-square-home #app #hb-press-preview .hb-press-head{
     display:block!important;padding:2px 0 26px!important;
     min-height:0!important;
    }
    html.hb-square-home #app #hb-press-preview .hb-press-head h2{
     display:block!important;width:100%!important;
     text-align:center!important;
    }
    html.hb-square-home #app #hb-press-preview .hb-press-all{
     right:0!important;top:auto!important;bottom:0!important;
     transform:none!important;font-size:12px!important;
    }
   }
  `;
  document.head.append(css);
 }
 const labels=[...document.querySelectorAll('#app h1,#app h2,#app h3,#app h4,#app h5')]
   .filter(el=>(el.textContent||'').replace(/\\s+/g,'').trim()==='이번주교회주보');
 for(const title of labels){
  // Only the home-page bulletin preview, not the article inside the bulletin board.
  if(title.closest('.page-grid,.article,#hb-press-preview'))continue;
  title.classList.add('hb-equal-bulletin-title');
  const header=title.parentElement;
  if(header)header.classList.add('hb-equal-bulletin-heading');
 }
}
/* Worship table, monthly calendar and event-list panels: rectangular frames and controls. */
function hbSquareWorshipAndCalendar(){
 if(document.getElementById('hb-square-worship-calendar')){
  // Styles persist between the homepage's dynamic re-renders.
 }else{
  const sheet=document.createElement('style');sheet.id='hb-square-worship-calendar';
  sheet.textContent=`
   html.hb-square-home #app .hb-worship-calendar-square,
   html.hb-square-home #app .hb-worship-calendar-square :is(
     section,article,div,aside,header,table,thead,tbody,tfoot,tr,td,th,
     button,a,input,select,textarea,img,figure,summary,[role="button"]
   ){
     border-radius:0!important;
   }
   html.hb-square-home #app .hb-worship-calendar-square :is(
     button,a[class*="btn"],a[class*="button"],[role="button"]
   ){border-radius:0!important}
   html.hb-square-home #app .hb-worship-calendar-square :is(
     [class*="event"],[class*="schedule"],[class*="calendar"],[class*="worship"]
   ){border-radius:0!important}
   html.hb-square-home #app .hb-worship-calendar-square,
   html.hb-square-home #app .hb-worship-calendar-square *,
   html.hb-square-home #app .hb-worship-calendar-square *::before,
   html.hb-square-home #app .hb-worship-calendar-square *::after{
     border-radius:0!important;
   }
  `;
  document.head.append(sheet);
 }
 for(const heading of document.querySelectorAll('#app h1,#app h2,#app h3,#app h4')){
  const title=(heading.textContent||'').replace(/\\s+/g,'').trim();
  if(title!=='예배시간'&&title!=='월간교회일정')continue;
  if(heading.closest('.page-grid,.article'))continue;
  let panel=heading.closest('.hb-edge-aligned-home')||heading.closest('section');
  if(!panel||panel.id==='app'){
   // Sections rendered as div cards: include the whole card, not only its header.
   let node=heading.parentElement;
   for(let depth=0;node&&depth<5;depth++,node=node.parentElement){
    if(node.id==='app'||node.id==='hero')break;
    if(node.matches('[class*="calendar"],[class*="schedule"],[class*="worship"],[class*="card"],[class*="panel"],[class*="box"]')){
      panel=node;break;
    }
   }
   if(!panel||panel.id==='app')panel=heading.parentElement?.parentElement;
  }
  if(panel&&panel.id!=='app'&&panel.id!=='hero'&&!panel.querySelector('#hb-home-naver-blog'))panel.classList.add('hb-worship-calendar-square');
 }
}
/* Make weekly bulletin, worship information and the following section titles consistent. */
function hbUnifyInformationHeadings(){
 if(!document.getElementById('hb-unify-info-headings-20261129')){
  const css=document.createElement('style');css.id='hb-unify-info-headings-20261129';
  css.textContent=`
   html.hb-square-home #app .hb-info-unified-title{
     box-sizing:border-box!important;display:block!important;width:100%!important;
     margin:0!important;padding:0!important;font-size:clamp(22px,3vw,29px)!important;
     line-height:1.35!important;font-weight:800!important;color:#244967!important;
     letter-spacing:-.025em!important;text-align:center!important;word-break:keep-all!important;
   }
   html.hb-square-home #app .hb-info-unified-title-wrap{
     box-sizing:border-box!important;position:relative!important;
     display:flex!important;flex-wrap:wrap!important;align-items:center!important;
     justify-content:center!important;min-height:60px!important;
     padding:12px 48px!important;text-align:center!important;
   }
   html.hb-square-home #app .hb-info-unified-title-wrap>a[aria-label*="업로드"],
   html.hb-square-home #app .hb-info-unified-title-wrap>a[title*="업로드"],
   html.hb-square-home #app .hb-info-unified-title-wrap>#hb-video-board-actions{
     position:absolute!important;right:10px!important;top:50%!important;
     transform:translateY(-50%)!important;
   }
   html.hb-square-home #app .hb-info-unified-title-wrap .hb-info-month-controls{
     width:100%!important;display:flex!important;justify-content:center!important;
     align-items:center!important;gap:12px!important;margin:10px auto 0!important;
   }
   @media(max-width:700px){
     html.hb-square-home #app .hb-info-unified-title-wrap{
       padding:12px 36px!important;min-height:58px!important;
     }
   }
  `;
  document.head.append(css);
 }
 const re=/^(?:이번주교회주보|이번주교회정보|예배시간|예배시간안내|월간교회일정|교회일정)$/;
 for(const heading of document.querySelectorAll('#app h1,#app h2,#app h3,#app h4')){
  const t=(heading.textContent||'').replace(/\\s+/g,'').trim();
  if(!re.test(t)||heading.closest('.page-grid,.article'))continue;
  heading.classList.add('hb-info-unified-title');
  const parent=heading.parentElement;
  if(!parent||parent.id==='app')continue;
  parent.classList.add('hb-info-unified-title-wrap');
  // Month navigation belongs below the centered month title, not beside it.
  if(/^(월간교회일정|교회일정)$/.test(t)){
   for(const child of [...parent.children]){
    if(child!==heading&&child.querySelector('button'))child.classList.add('hb-info-month-controls');
   }
  }
 }
}
/* 2026-11-29: Center the three information headers with one consistent type scale. */
function hbCenterWorshipBulletinCalendar(){
 if(!document.getElementById('hb-center-information-headers-v2')){
  const style=document.createElement('style');style.id='hb-center-information-headers-v2';
  style.textContent=`
   html.hb-square-home #app .hb-matched-information-title{
     display:block!important;position:relative!important;box-sizing:border-box!important;
     width:100%!important;max-width:100%!important;flex:0 0 100%!important;
     margin:0!important;padding:0!important;text-align:center!important;
     font-size:clamp(22px,3vw,29px)!important;line-height:1.35!important;
     font-weight:800!important;letter-spacing:-.025em!important;color:#244967!important;
     word-break:keep-all!important;
   }
   html.hb-square-home #app .hb-matched-information-header{
     display:flex!important;position:relative!important;flex-direction:column!important;
     align-items:center!important;justify-content:center!important;
     box-sizing:border-box!important;width:100%!important;max-width:100%!important;
     margin:0!important;padding:16px 36px!important;
     text-align:center!important;gap:8px!important;
   }
   html.hb-square-home #app .hb-matched-information-header > a[aria-label*="업로드"],
   html.hb-square-home #app .hb-matched-information-header > a[title*="업로드"],
   html.hb-square-home #app .hb-matched-information-header > button[aria-label*="업로드"]{
     position:absolute!important;right:8px!important;top:50%!important;
     transform:translateY(-50%)!important;
   }
   html.hb-square-home #app .hb-matched-information-header > .hb-matched-month-navigation{
     display:flex!important;justify-content:center!important;align-items:center!important;
     flex-wrap:wrap!important;gap:10px!important;width:100%!important;
     margin:4px auto 0!important;max-width:100%!important;
   }
   @media(max-width:700px){
    html.hb-square-home #app .hb-matched-information-header{padding:14px 30px!important}
   }
  `;
  document.head.append(style);
 }
 // In some site builds these headings are div/span rather than h2.
 const isTitle=t=>/^(이번주교회주보|이번주교회정보|예배시간|예배시간안내|월간교회일정)$/.test(t);
 const nodes=document.querySelectorAll('#app h1,#app h2,#app h3,#app h4,#app h5,#app strong,#app [class*="title"]');
 for(const heading of nodes){
  const normalized=(heading.textContent||'').replace(/\\s+/g,'').trim();
  if(!isTitle(normalized)||heading.closest('.article,.page-grid,#hb-press-preview'))continue;
  if([...heading.children].some(ch=>isTitle((ch.textContent||'').replace(/\\s+/g,'').trim())))continue;
  const parent=heading.parentElement;
  if(!parent||parent.id==='app'||parent.closest('nav,footer'))continue;
  heading.classList.add('hb-matched-information-title');
  parent.classList.add('hb-matched-information-header');
  if(normalized==='월간교회일정'){
   for(const sibling of parent.children){
    if(sibling!==heading&&sibling.querySelector('button'))sibling.classList.add('hb-matched-month-navigation');
   }
  }
 }
}
/* The worship-information panel shares the exact left/right edges of the home bulletin. */
function hbMatchWorshipToBulletinWidth(){
 if(!(!path()||path()==='home'||path()==='index'))return;
 if(!document.getElementById('hb-worship-bulletin-width-20261129')){
  const css=document.createElement('style');css.id='hb-worship-bulletin-width-20261129';
  css.textContent=`
    html.hb-square-home #app .hb-worship-matches-bulletin{
      box-sizing:border-box!important;max-width:none!important;
      min-width:0!important;border-radius:0!important;
    }
    html.hb-square-home #app .hb-worship-matches-bulletin > *,
    html.hb-square-home #app .hb-worship-matches-bulletin table{
      box-sizing:border-box!important;border-radius:0!important;
    }
    html.hb-square-home #app .hb-worship-matches-bulletin [class*="header"]{
      border-radius:0!important;
    }
  `;
  document.head.append(css);
 }
 const headings=[...document.querySelectorAll('#app h2,#app h3,#app h4,#app h5,#app [class*="title"]')]
  .filter(h=>!h.closest('nav,footer,.page-grid,.article'));
 const findTitle=(pattern)=>headings.find(h=>{
  const t=(h.textContent||'').replace(/\s+/g,'').trim();
  return pattern.test(t) && ![...h.children].some(c=>pattern.test((c.textContent||'').replace(/\s+/g,'').trim()));
 });
 const bulletin=findTitle(/^(이번주교회주보|이번주교회정보)$/);
 const worship=findTitle(/^(예배시간|예배시간안내|예배안내)$/);
 if(!bulletin||!worship)return;
 const findPanel=(heading)=>{
  let node=heading.parentElement;
  while(node&&node.id!=='app'){
   if(node.matches('section,.card,[class*="worship"],[class*="bulletin"],[class*="panel"],[class*="table-wrap"]') &&
      node.querySelectorAll('h2,h3,h4,h5').length<=2)return node;
   node=node.parentElement;
  }
  return heading.parentElement?.parentElement||null;
 };
 const ref=findPanel(bulletin), panel=findPanel(worship);
 if(!ref||!panel||ref===panel||ref.contains(panel)||panel.contains(ref))return;
 const refRect=ref.getBoundingClientRect();
 if(refRect.width<150)return;
 panel.classList.add('hb-worship-matches-bulletin');
 // Set the same outside width (not just table content width), then align outer edges.
 if(Math.abs(panel.getBoundingClientRect().width-refRect.width)>1)
  panel.style.setProperty('width',Math.round(refRect.width)+'px','important');
 panel.style.setProperty('max-width','none','important');
 panel.style.setProperty('position','relative','important');
 const rect=panel.getBoundingClientRect();
 const mismatch=refRect.left-rect.left;
 if(Math.abs(mismatch)>1){
  const current=parseFloat(panel.style.left)||0;
  const target=Math.round(current+mismatch);
  if(Math.abs(target)<=150)panel.style.setProperty('left',target+'px','important');
 }
}
/* Correct the whole worship table panel, not its nested title strip. */
function hbExpandActualWorshipPanel(){
 if(!(!path()||path()==='home'||path()==='index'))return;
 const app=document.getElementById('app');if(!app)return;
 if(!document.getElementById('hb-worship-exact-width-v3')){
  const css=document.createElement('style');css.id='hb-worship-exact-width-v3';
  css.textContent=`
   html.hb-square-home #app .hb-worship-full-panel{box-sizing:border-box!important;max-width:none!important;min-width:0!important;border-radius:0!important}
   html.hb-square-home #app .hb-worship-full-panel *,
   html.hb-square-home #app .hb-calendar-all-square,
   html.hb-square-home #app .hb-calendar-all-square *,
   html.hb-square-home #app .hb-calendar-all-square *::before,
   html.hb-square-home #app .hb-calendar-all-square *::after{border-radius:0!important}
  `;
  document.head.append(css);
 }
 const nodes=[...app.querySelectorAll('h1,h2,h3,h4,h5,strong,div,span')];
 const heading=nodes.find(n=>n.children.length<4 && /^(예배시간|예배안내|예배시간안내)$/.test((n.textContent||'').replace(/\s+/g,''))&&!n.closest('.page-grid,.article,nav,footer'));
 if(!heading)return;
 let panel=null;
 for(let node=heading.parentElement,depth=0;node&&node!==app&&depth<12;node=node.parentElement,depth++){
  const text=(node.textContent||'').replace(/\s+/g,'');
  if(!text.includes('시편의예배')||!text.includes('금요'))continue;
  if(text.includes('월간교회일정')||text.includes('이번주교회주보'))break;
  const box=node.getBoundingClientRect();
  if(box.height>350&&box.width>150){panel=node;break}
 }
 if(!panel)return;
 panel.classList.add('hb-worship-full-panel');
 const viewer=app.querySelector('#hb-canonical-bulletin-viewer');
 const headingRow=app.querySelector('#hb-bulletin-heading-row');
 let ref=headingRow?.parentElement||viewer?.parentElement;
 if(!ref)return;
 const rect=ref.getBoundingClientRect();
 if(rect.width<230)return;
 const width=Math.round(rect.width);
 panel.style.setProperty('width',width+'px','important');
 panel.style.setProperty('max-width',width+'px','important');
 panel.style.setProperty('min-width','0','important');
 panel.style.setProperty('box-sizing','border-box','important');
 panel.style.setProperty('position','relative','important');
 const actual=panel.getBoundingClientRect();
 const current=parseFloat(panel.dataset.hbWorshipShift||'0')||0;
 const desired=Math.round(current+rect.left-actual.left);
 if(Math.abs(desired-current)>1){
  panel.dataset.hbWorshipShift=String(desired);
  panel.style.setProperty('transform','translateX('+desired+'px)','important');
 }
 const calTitle=nodes.find(n=>n.children.length<4&&(n.textContent||'').replace(/\s+/g,'')==='월간교회일정'&&!n.closest('.page-grid,.article'));
 if(calTitle){
  let c=calTitle.parentElement;
  for(let i=0;c&&c!==app&&i<9;i++,c=c.parentElement){
   const txt=(c.textContent||'').replace(/\s+/g,'');
   if(txt.includes('2026년')&&(/\d{2}\.\d{2}/.test(txt)||txt.includes('11.'))){c.classList.add('hb-calendar-all-square');break}
   if(txt.includes('이번주교회주보')||txt.includes('하늘바람교회영상'))break;
  }
 }
}

function hbFixWorshipOuterGeometry(){
 const page=location.hash.replace(/^#\/?/,'').split(/[?&]/)[0];
 if(page && page!=='home' && page!=='index')return;
 const app=document.getElementById('app');if(!app)return;
 if(!document.getElementById('hb-worship-frame-final-v6')){
  const css=document.createElement('style');css.id='hb-worship-frame-final-v6';
  css.textContent='#app .hb-worship-frame-final-v6,#app .hb-worship-frame-final-v6 *{border-radius:0!important}#app .hb-worship-frame-final-v6{box-sizing:border-box!important;max-width:none!important;overflow:visible!important}#app .hb-worship-frame-final-v6 table{width:100%!important;max-width:100%!important;border-radius:0!important}#app .hb-calendar-frame-final-v6,#app .hb-calendar-frame-final-v6 *{border-radius:0!important}';
  document.head.append(css);
 }
 const normalized=node=>(node?.textContent||'').replace(/\s+/g,'');
 const leaves=[...app.querySelectorAll('h1,h2,h3,h4,h5,strong,span,p,div,td,th')].filter(n=>n.children.length<=2);
 const title=leaves.find(n=>/^(예배시간|예배안내|예배시간안내)$/.test(normalized(n)));
 const first=leaves.find(n=>normalized(n).includes('시편의예배')&&normalized(n).length<85);
 const last=leaves.find(n=>normalized(n).includes('금요')&&normalized(n).length<85);
 if(!title&&!first)return;
 const hasOtherSections=node=>/월간교회일정|이번주교회주보|하늘바람교회영상/.test(normalized(node));
 const ancestors=node=>{
  const arr=[];
  for(let n=node?.parentElement,depth=0;n&&n!==app&&depth<16;n=n.parentElement,depth++){
   if(hasOtherSections(n))break;
   const rect=n.getBoundingClientRect();
   if(rect.width>180&&rect.width<window.innerWidth+10&&rect.height>35)arr.push(n);
  }
  return arr;
 };
 const headerCandidates=ancestors(title);
 const rowCandidates=ancestors(first);
 // Prefer an outer wrapper containing the title, the first service, and the final service.
 const common=headerCandidates.filter(n=>n.contains(first)&&(!last||n.contains(last))&&n.getBoundingClientRect().height>280);
 let targets=common.length?[common[common.length-1]]:[];
 if(!targets.length){
  // Some versions have a separate heading and table; expand both, not just heading.
  const outerHeader=headerCandidates.find(n=>{let r=n.getBoundingClientRect();return r.height>=45&&r.height<=180&&r.width>=200});
  const outerRows=rowCandidates.filter(n=>(!last||n.contains(last))&&n.getBoundingClientRect().height>=250);
  const outerBody=outerRows.length?outerRows[outerRows.length-1]:null;
  targets=[outerHeader,outerBody].filter(Boolean);
 }
 if(!targets.length)return;
 const bulletin=app.querySelector('#hb-canonical-bulletin-viewer');
 let ref=bulletin?.closest('section,article,[class*="bulletin"]');
 if(!ref)ref=app.querySelector('#hb-bulletin-heading-row')?.parentElement;
 const rr=ref?.getBoundingClientRect();
 // The home bulletin frame has ~5% screen gutters; use it rather than header padding.
 const inset=window.innerWidth<=700?Math.max(16,Math.round(window.innerWidth*.053)):Math.max(16,Math.round((window.innerWidth-1160)/2));
 const left=rr&&rr.width>=window.innerWidth*.7&&rr.width<=window.innerWidth?rr.left:inset;
 const width=rr&&rr.width>=window.innerWidth*.7&&rr.width<=window.innerWidth?rr.width:window.innerWidth-2*inset;
 for(const panel of targets){
  panel.classList.add('hb-worship-frame-final-v6');
  panel.style.setProperty('width',Math.round(width)+'px','important');
  panel.style.setProperty('min-width','0','important');
  panel.style.setProperty('max-width','none','important');
  panel.style.setProperty('box-sizing','border-box','important');
  panel.style.setProperty('position','relative','important');
  panel.style.setProperty('transform','none','important');
  panel.style.setProperty('left','0px','important');
  const actual=panel.getBoundingClientRect();
  panel.style.setProperty('left',Math.round(left-actual.left)+'px','important');
 }
 const cal=leaves.find(n=>/^(월간교회일정|교회일정)$/.test(normalized(n)));
 if(cal){
  for(let node=cal.parentElement,depth=0;node&&node!==app&&depth<13;node=node.parentElement,depth++){
   const t=normalized(node);
   if(/예배시간|이번주교회주보/.test(t))break;
   if(node.getBoundingClientRect().height>300)node.classList.add('hb-calendar-frame-final-v6');
  }
 }
}

function hbReplaceWorshipWithFreshTable(){
 const route=location.hash.replace(/^#\/?/,'').split(/[?&]/)[0];
 if(route&&route!=='home'&&route!=='index')return;
 const app=document.getElementById('app');if(!app)return;
 const norm=n=>(n?.textContent||'').replace(/\s+/g,'');
 const getLeaf=(re)=>[...app.querySelectorAll('h1,h2,h3,h4,h5,strong,span,div,td,p')]
   .find(el=>el.children.length<=3&&re.test(norm(el))&&!el.closest('#hb-new-worship-2026,nav,footer,.page-grid,.article'));
 const heading=getLeaf(/^(예배시간|예배시간안내|예배안내)$/);
 const first=getLeaf(/시편의예배.{0,20}클래식|시편의예배/);
 const last=getLeaf(/금요.{0,15}강청기도회|금요.{0,15}강청/);
 if(!heading||!first||!last)return;
 const containsOther=n=>/월간교회일정|이번주교회주보|언론속하늘바람교회/.test(norm(n));
 const ancestors=(node)=>{
  const out=[];
  for(let parent=node.parentElement,i=0;parent&&parent!==app&&i<14;parent=parent.parentElement,i++){
   if(containsOther(parent))break;
   out.push(parent);
  }
  return out;
 };
 const shared=ancestors(heading).filter(node=>node.contains(first)&&node.contains(last)&&node.getBoundingClientRect().height>280);
 const calendarPattern=/월간\s*교회일정|교회\s*일정|2026년\s*11월/;
 const includesCalendar=(node)=>!!node && (calendarPattern.test(node.textContent||'') ||
    !!node.querySelector('[class*="calendar"],[id*="calendar"]'));
 // A previous version hid a shared parent, accidentally taking the calendar with it.
 for(const section of app.querySelectorAll('[style*="display: none"],[style*="display:none"]')){
  if(section.id==='hb-new-worship-2026')continue;
  if(includesCalendar(section)&&/예배시간|시편의 예배/.test(section.textContent||'')){
   section.style.removeProperty('display');
  }
 }
 const root=shared.find(n=>!includesCalendar(n))||null;
 if(!root){
  // On older builds the blue heading and the table body are siblings.
  const headingBox=ancestors(heading).find(n=>n.getBoundingClientRect().height>40&&n.getBoundingClientRect().height<200&&n.getBoundingClientRect().width>170);
  const rowBox=ancestors(first).find(n=>n.contains(last)&&n.getBoundingClientRect().height>280);
  if(!headingBox||!rowBox||headingBox.contains(rowBox)||rowBox.contains(headingBox))return;
  // Never hide any container that includes the monthly calendar or event list.
  if(includesCalendar(headingBox)||includesCalendar(rowBox))return;
  if(!document.getElementById('hb-new-worship-2026')){
   const section=document.createElement('section');section.id='hb-new-worship-2026';
   headingBox.parentElement.insertBefore(section,headingBox);
  }
  headingBox.style.setProperty('display','none','important');
  rowBox.style.setProperty('display','none','important');
 }else{
  if(!document.getElementById('hb-new-worship-2026')){
   const section=document.createElement('section');section.id='hb-new-worship-2026';
   root.parentElement.insertBefore(section,root);
  }
  root.style.setProperty('display','none','important');
 }
 let fresh=document.getElementById('hb-new-worship-2026');
 if(!fresh)return;
 if(!document.getElementById('hb-new-worship-style-2026')){
  const style=document.createElement('style');style.id='hb-new-worship-style-2026';
  style.textContent=`
   #app #hb-new-worship-2026{box-sizing:border-box!important;position:relative!important;display:block!important;max-width:none!important;margin:16px 0!important;padding:0!important;background:#fff!important;border:1px solid #dce6ed!important;border-radius:0!important;overflow:hidden!important}
   #app #hb-new-worship-2026 .hb-new-worship-title{display:flex!important;justify-content:center!important;align-items:center!important;text-align:center!important;min-height:58px!important;background:#e9f3fa!important;color:#244967!important;font-size:clamp(22px,3vw,29px)!important;font-weight:800!important;line-height:1.35!important;padding:12px!important;box-sizing:border-box!important}
   #app #hb-new-worship-2026 .hb-new-worship-row{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;min-height:56px!important;border-top:1px solid #e4ebf0!important}
   #app #hb-new-worship-2026 .hb-new-worship-cell{box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:center!important;text-align:center!important;min-width:0!important;padding:8px 9px!important;font-size:clamp(14px,2.6vw,18px)!important;line-height:1.5!important;color:#465969!important;word-break:keep-all!important;overflow-wrap:break-word!important}
   #app #hb-new-worship-2026 .hb-new-worship-cell+div{border-left:1px solid #e4ebf0!important}
   #app #hb-new-worship-2026,#app #hb-new-worship-2026 *{border-radius:0!important;box-shadow:none!important}
   @media(max-width:700px){#app #hb-new-worship-2026 .hb-new-worship-row{min-height:54px!important}#app #hb-new-worship-2026 .hb-new-worship-title{min-height:56px!important}}
  `;
  document.head.append(style);
 }
 if(!fresh.dataset.hbBuilt){
  const rows=[
   ['시편의 예배 (클래식)','주일 오전 8:30'],
   ['다윗의 예배 (모던)','주일 오전 11:00'],
   ['시끄러운 234스몰 예배','주일 오후 1:00'],
   ['더 설레임 예배 (청소년·청년)','주일 오후 1:00'],
   ['어린이 예배 (유치부·초등부)','주일 오전 11:00'],
   ['새벽예배','월~금 오전 5:30'],
   ['수요·성경예배','수요일 오후 7:30'],
   ['금요·강청기도회','금요일 오후 8:30']
  ];
  const title=document.createElement('h2');title.className='hb-new-worship-title';title.textContent='예배시간 안내';
  fresh.append(title);
  for(const row of rows){
   const line=document.createElement('div');line.className='hb-new-worship-row';
   for(const t of row){const cell=document.createElement('div');cell.className='hb-new-worship-cell';cell.textContent=t;line.append(cell)}
   fresh.append(line);
  }
  fresh.dataset.hbBuilt='1';
 }
 const bulletin=app.querySelector('#hb-canonical-bulletin-viewer');
 const possible=bulletin?.closest('section,article,[class*="bulletin"]');
 const bb=possible?.getBoundingClientRect();
 const viewport=document.documentElement.clientWidth||window.innerWidth;
 const gutter=Math.max(16,Math.round(viewport*.053));
 const valid=bb&&bb.width>viewport*.7&&bb.width<=viewport&&bb.left>=0;
 const width=Math.round(valid?bb.width:viewport-2*gutter);
 const left=valid?bb.left:gutter;
 if(width<240)return;
 // Geometry uses an actual bounding box, independent of the original narrow wrapper.
 const previous=fresh.getBoundingClientRect();
 const currentOffset=Number(fresh.dataset.hbOffset||0);
 const correction=Math.round(left-previous.left);
 const nextOffset=currentOffset+correction;
 fresh.style.setProperty('width',width+'px','important');
 if(Math.abs(correction)>1&&Math.abs(nextOffset)<viewport){
  fresh.dataset.hbOffset=String(nextOffset);
  fresh.style.setProperty('left',nextOffset+'px','important');
 }
}
/* Keep the replacement schedule; suppress only the duplicate legacy schedule. */
function hbRemoveDuplicateOldWorship(){
 const page=path();if(page&&page!=='home'&&page!=='index')return;
 const app=document.getElementById('app');
 const fresh=app?.querySelector('#hb-new-worship-2026[data-hb-built="1"]');
 if(!fresh)return;
 const tidy=t=>(t||'').replace(/\s+/g,'').trim();
 const all=[...app.querySelectorAll('h1,h2,h3,h4,h5,strong,span,div,p,th,td')].filter(el=>!el.closest('#hb-new-worship-2026'));
 const isHeading=el=>/^(예배시간|예배시간안내|예배안내)$/.test(tidy(el.textContent));
 const heading=all.find(el=>isHeading(el)&&![...el.children].some(isHeading));
 if(!heading)return;
 const labels=['시편의예배','다윗의예배','새벽예배','금요'];
 const isCalendar=n=>/월간교회일정/.test(tidy(n?.textContent))||
  !!n?.querySelector('[data-hb-calendar-schedule],#hb-missionbridge-calendar-2026');
 let box=null;
 for(let node=heading.parentElement,i=0;node&&node!==app&&i<12;node=node.parentElement,i++){
  if(isCalendar(node))break;
  const t=tidy(node.textContent);
  if(labels.every(label=>t.includes(label))){box=node;break}
 }
 if(box){
  box.classList.add('hb-legacy-worship-hidden');
  box.style.setProperty('display','none','important');
 }else{
  // Older layout: heading bar and rows occupy two separate sibling wrappers.
  const service=all.find(el=>tidy(el.textContent).startsWith('시편의예배')&&tidy(el.textContent).length<90);
  if(!service)return;
  let rows=null;
  for(let node=service.parentElement,i=0;node&&node!==app&&i<12;node=node.parentElement,i++){
   if(isCalendar(node))break;
   const t=tidy(node.textContent);
   if(labels.every(label=>t.includes(label))){rows=node;break}
  }
  if(!rows)return;
  let titleBox=heading.parentElement;
  for(let i=0;i<5&&titleBox&&titleBox.parentElement!==rows.parentElement;i++){
   if(isCalendar(titleBox.parentElement))break;
   if(titleBox.parentElement?.contains(rows))break;
   titleBox=titleBox.parentElement;
  }
  if(titleBox && !titleBox.contains(rows) && !isCalendar(titleBox)){
   titleBox.classList.add('hb-legacy-worship-hidden');
   titleBox.style.setProperty('display','none','important');
  }
  rows.classList.add('hb-legacy-worship-hidden');
  rows.style.setProperty('display','none','important');
 }
 if(!document.getElementById('hb-legacy-worship-hide-css')){
  const css=document.createElement('style');css.id='hb-legacy-worship-hide-css';
  css.textContent='#app .hb-legacy-worship-hidden{display:none!important}';
  document.head.append(css);
 }
}
function hbUsePressHeadingTypography(){
 const route=path();
 if(route&&route!=='home'&&route!=='index')return;
 if(!document.getElementById('hb-press-matched-home-headings-v1')){
  const style=document.createElement('style');
  style.id='hb-press-matched-home-headings-v1';
  style.textContent=`
   html.hb-square-home #app #hb-press-preview .hb-press-head h2,
   html.hb-square-home #app .hb-press-matched-heading,
   html.hb-square-home #app #hb-new-worship-2026 .hb-new-worship-title{
     font-family:inherit!important;
     font-size:clamp(22px,3vw,29px)!important;
     font-weight:800!important;
     line-height:1.35!important;
     letter-spacing:-.025em!important;
     color:#244967!important;
     word-break:keep-all!important;
     text-align:center!important;
     text-transform:none!important;
   }
   html.hb-square-home #app .hb-press-matched-heading{
     margin:0!important;
     width:100%!important;
     min-width:0!important;
   }`;
  document.head.append(style);
 }
 const match=/^(?:이번주교회주보|이번주교회정보|예배시간|예배시간안내|예배안내|월간교회일정|교회일정)$/;
 const headings=document.querySelectorAll('#app h1,#app h2,#app h3,#app h4,#app h5,#app [class*="title"],#app strong');
 for(const heading of headings){
  if(heading.closest('#hb-press-preview,.page-grid,.article,nav,footer'))continue;
  const normalized=(heading.textContent||'').replace(/\s+/g,'').trim();
  if(!match.test(normalized))continue;
  if([...heading.children].some(child=>match.test((child.textContent||'').replace(/\s+/g,'').trim())))continue;
  heading.classList.add('hb-press-matched-heading');
 }
}
function hbMonthlyTitleAndControls(){
 const p=location.hash.replace(/^#\/?/,'').split(/[?&]/)[0];
 if(p&&p!=='home'&&p!=='index')return;
 const root=document.getElementById('app');if(!root)return;
 if(!document.getElementById('hb-monthly-head-layout-2026')){
  const style=document.createElement('style');style.id='hb-monthly-head-layout-2026';
  style.textContent=`
   #app .hb-monthly-title-row-unified{
     width:100%!important;display:flex!important;flex-direction:column!important;
     align-items:center!important;justify-content:center!important;
     gap:10px!important;box-sizing:border-box!important;
     padding:14px 12px 12px!important;text-align:center!important;
   }
   #app .hb-monthly-title-row-unified .hb-monthly-title-unified{
     display:block!important;width:100%!important;flex:0 0 auto!important;
     margin:0!important;padding:0!important;
     font-family:inherit!important;font-size:clamp(22px,3vw,29px)!important;
     font-weight:800!important;line-height:1.35!important;
     letter-spacing:-.025em!important;color:#244967!important;
     text-align:center!important;word-break:keep-all!important;
   }
   #app .hb-monthly-title-row-unified .hb-monthly-controls-unified{
     display:grid!important;grid-template-columns:34px minmax(0,1fr) 34px!important;align-items:center!important;
     justify-content:space-between!important;gap:8px!important;
     width:100%!important;max-width:100%!important;
     margin:0 auto!important;padding:0!important;
     position:static!important;transform:none!important;
   }
   #app .hb-monthly-controls-unified button{
     position:static!important;transform:none!important;
     flex:0 0 auto!important;border-radius:0!important;
     width:34px!important;height:34px!important;min-width:34px!important;
     padding:0!important;
   }
   /* Keep previous month, live month label, next month on one centered line. */
   #app .hb-monthly-controls-unified>button:first-of-type{order:0!important;grid-column:1!important;grid-row:1!important;justify-self:start!important;margin:0!important}
   #app .hb-monthly-controls-unified>button:last-of-type{order:2!important;grid-column:3!important;grid-row:1!important;justify-self:end!important;margin:0!important}
   #app .hb-monthly-controls-unified>strong,
   #app .hb-monthly-controls-unified>span,
   #app .hb-monthly-controls-unified>[class*="month"],
   #app .hb-monthly-controls-unified>[class*="date"]{
     order:1!important;grid-column:2!important;grid-row:1!important;justify-self:stretch!important;text-align:center!important;
     font-weight:750!important;min-width:0!important;margin:0!important;
   }
   @media(max-width:700px){
    #app .hb-monthly-title-row-unified{padding:12px 8px!important;gap:9px!important}
    #app .hb-monthly-controls-unified{gap:9px!important}
   }
   /* Square the actual calendar header and its enclosing card, even when the 
      outer panel does not match the legacy calendar class selector. */
   #app .hb-monthly-rect-frame,
   #app .hb-monthly-rect-frame *,
   #app .hb-monthly-rect-frame *::before,
   #app .hb-monthly-rect-frame *::after,
   #app .hb-monthly-title-row-unified,
   #app .hb-monthly-title-row-unified *,
   #app .hb-monthly-title-row-unified *::before,
   #app .hb-monthly-title-row-unified *::after{
     border-radius:0!important;
   }
   /* Rectangular monthly schedule, with breathing room above and below. */
   #app .hb-monthly-square-panel,
   #app .hb-monthly-square-panel *,
   #app .hb-monthly-square-panel *::before,
   #app .hb-monthly-square-panel *::after{
     border-radius:0!important;
   }
   #app .hb-monthly-square-panel{
     box-sizing:border-box!important;
     margin-top:22px!important;margin-bottom:26px!important;
     overflow:hidden!important;
   }
   #app .hb-monthly-square-panel .hb-monthly-title-row-unified{
     padding:20px 12px 18px!important;gap:14px!important;
   }
   #app .hb-monthly-square-panel .hb-monthly-controls-unified{
     margin-top:2px!important;margin-bottom:3px!important;
   }
   @media(max-width:700px){
     #app .hb-monthly-square-panel{margin-top:18px!important;margin-bottom:22px!important}
     #app .hb-monthly-square-panel .hb-monthly-title-row-unified{
       padding:17px 8px 16px!important;gap:12px!important;
     }
   }
  `;
  document.head.append(style);
 }
 const text=n=>(n?.textContent||'').replace(/\s+/g,'').trim();
 const heading=[...root.querySelectorAll('h1,h2,h3,h4,h5,strong,[class*="title"]')]
  .find(n=>/^(월간교회일정|교회일정)$/.test(text(n))&&!n.closest('nav,footer,.page-grid,.article'));
 if(!heading)return;
 let header=heading.parentElement;
 for(let depth=0;header&&header!==root&&depth<5;header=header.parentElement,depth++){
  if(header.querySelectorAll('button').length>=2 && /20\d{2}년\s*\d{1,2}월/.test(header.textContent||''))break;
 }
 if(!header||header===root)return;
 // Apply rectangular corners to the closest self-contained calendar panel.
 // Never mark an ancestor also containing the worship table or weekly bulletin.
 for(let node=heading.parentElement,depth=0;node&&node!==root&&depth<8;node=node.parentElement,depth++){
  const label=(node.textContent||'').replace(/\s+/g,'');
  if(label.includes('이번주교회주보')||label.includes('시편의예배')||
     node.querySelector('#hb-new-worship-2026,#hb-canonical-bulletin-viewer,#hb-home-naver-blog,#hb-press-preview'))break;
  node.classList.add('hb-monthly-rect-frame');
 }
 heading.classList.add('hb-monthly-title-unified');
 header.classList.add('hb-monthly-title-row-unified');
 // Select the calendar panel, not the header alone; avoid swallowing adjacent worship/notice sections.
 let panel=header.parentElement;
 for(let depth=0;panel&&panel!==root&&depth<5;panel=panel.parentElement,depth++){
  const content=(panel.textContent||'').replace(/\s+/g,'');
  if(content.includes('예배시간안내')||content.includes('이번주교회주보'))break;
  if(panel.querySelectorAll('button').length>=2 &&
     (panel.querySelector('table,[class*="calendar"],[class*="day-grid"],[class*="event"]')||
      panel.querySelectorAll('[role="gridcell"]').length>=7)){
   panel.classList.add('hb-monthly-square-panel');
   break;
  }
 }
 // Use existing monthly controls, keeping their click handlers and displayed date.
 const children=[...header.children].filter(n=>n!==heading);
 let nav=children.find(n=>n.querySelectorAll('button').length>=2 && /20\d{2}년/.test(n.textContent||''));
 if(!nav){
  nav=header.querySelector('.hb-monthly-controls-unified');
 }
 if(!nav){
  nav=document.createElement('div');
  nav.className='hb-monthly-controls-unified';
  const other=[...header.children].filter(n=>n!==heading);
  for(const child of other)nav.appendChild(child);
  header.appendChild(nav);
 }else nav.classList.add('hb-monthly-controls-unified');
 if(nav.contains(heading)){
  nav.classList.remove('hb-monthly-controls-unified');
  return;
 }
}
function hbMatchWorshipCalendarHeadingSize(){
 const route=path();if(route&&route!=='home'&&route!=='index')return;
 const app=document.getElementById('app');if(!app)return;
 // Use the live "하늘바람교회 영상" heading as the only typography reference.
 const video=app.querySelector('.home-video-six-header h2')||
  [...app.querySelectorAll('h2,h3,h4')].find(n=>(n.textContent||'').replace(/\s+/g,'').trim()==='하늘바람교회영상');
 const measured=video?parseFloat(getComputedStyle(video).fontSize):NaN;
 const fallback=window.innerWidth<=700?21:24;
 const size=(Number.isFinite(measured)&&measured>12&&measured<45?measured:fallback)+'px';
 const norm=n=>(n?.textContent||'').replace(/\s+/g,'').trim();
 const exact=/^(이번주교회주보|이번주교회정보|예배시간|예배시간안내|예배안내|월간교회일정|교회일정|언론속하늘바람교회|하늘바람교회블로그최신글|하늘바람교회카페포토갤러리)$/;
 const titles=[...app.querySelectorAll('h1,h2,h3,h4,h5,strong,[class*="title"],#hb-new-worship-2026 .hb-new-worship-title')];
 for(const el of titles){
  if(el.closest('nav,footer,.article,.page-grid'))continue;
  if(!exact.test(norm(el)))continue;
  if([...el.children].some(child=>exact.test(norm(child))))continue;
  const desired=size;
  if(el.style.getPropertyValue('font-size')!==desired||el.style.getPropertyPriority('font-size')!=='important')
   el.style.setProperty('font-size',desired,'important');
  if(el.style.getPropertyValue('text-align')!=='center')
   el.style.setProperty('text-align','center','important');
 }
}
function hbReorderMainSections(){
 const p=path();if(p&&p!=='home'&&p!=='index')return;
 const app=document.getElementById('app');if(!app)return;
 const press=app.querySelector('#hb-press-preview');
 const viewer=app.querySelector('#hb-canonical-bulletin-viewer');
 const heading=app.querySelector('#hb-bulletin-heading-row');
 const worship=app.querySelector('#hb-new-worship-2026[data-hb-built="1"]');
 const poster=document.querySelector('.hb-mbmc-footer-banner')||document.querySelector('#hb-vision-2027');
 // Move the existing weekly bulletin with its handlers as a whole, without taking
 // the calendar, blog, or another unrelated section along.
 if(viewer&&heading&&worship){
  const candidates=[];
  for(let n=viewer.parentElement,depth=0;n&&n!==app&&depth<9;n=n.parentElement,depth++){
   if(!n.contains(heading))continue;
   if(n.contains(worship)||n.querySelector('#hb-press-preview,#hb-home-naver-blog,#hb-home-cafe-preview'))break;
   if(/월간\s*교회일정|하늘바람교회\s*영상/.test(n.textContent||''))break;
   if(n.matches('section,article,.card,[class*="bulletin"]'))candidates.push(n);
  }
  const bulletin=candidates[0];
  if(bulletin&&!bulletin.contains(worship)&&!worship.contains(bulletin)&&bulletin.nextElementSibling!==worship){
   // Weekly bulletin first, worship information immediately below.
   worship.insertAdjacentElement('beforebegin',bulletin);
  }
 }
 // Keep lower media sections outside the two-column worship/calendar grid.
 const content=app.querySelector('.home-content.container');
 if(content){
  let lower=content.querySelector(':scope > #hb-lower-media-stack');
  const banners=[...app.querySelectorAll('#hb-vision-2027,.hb-mbmc-footer-banner')].filter(n=>!n.closest('footer'));
  const items=[press,...banners].filter(Boolean);
  if(items.length){
   if(!lower){lower=document.createElement('div');lower.id='hb-lower-media-stack';content.append(lower);}
   for(const item of items){if(item.parentElement!==lower)lower.append(item);}
   if(content.lastElementChild!==lower)content.append(lower);
  }
 }
 if(!document.getElementById('hb-lower-media-alignment')){
  const css=document.createElement('style');css.id='hb-lower-media-alignment';
  css.textContent=`
   html #app #hb-lower-media-stack{display:flex!important;flex-direction:column!important;align-items:stretch!important;box-sizing:border-box!important;width:100%!important;max-width:1160px!important;margin:0 auto!important;position:static!important;transform:none!important;grid-column:1/-1!important;gap:16px}
   html.hb-square-home #app #hb-lower-media-stack>#hb-press-preview,html.hb-square-home #app #hb-lower-media-stack>.hb-mbmc-footer-banner,html.hb-square-home #app #hb-lower-media-stack>#hb-vision-2027{box-sizing:border-box!important;width:100%!important;max-width:100%!important;min-width:0!important;left:auto!important;right:auto!important;transform:none!important;position:relative!important;margin-left:0!important;margin-right:0!important;border-radius:0!important;align-self:stretch!important}
   html #app #hb-lower-media-stack>.hb-mbmc-footer-banner img,html #app #hb-lower-media-stack>#hb-vision-2027 img{display:block!important;width:100%!important;max-width:100%!important;height:auto!important}
   @media(min-width:900px){html.hb-square-home #app #hb-lower-media-stack{width:var(--hb-desktop-video-width,100%)!important;max-width:none!important}}
  `;
  document.head.append(css);
 }
}
function hbAlignHomeBlogCafeToBulletin(){
 const p=path();if(p&&p!=='home'&&p!=='index')return;
 const app=document.getElementById('app');if(!app)return;
 if(!document.getElementById('hb-home-social-wide-20261129')){
  const style=document.createElement('style');style.id='hb-home-social-wide-20261129';
  style.textContent=`
   #app #hb-home-naver-blog,
   #app #hb-home-cafe-preview{
     box-sizing:border-box!important;
     width:min(1160px,calc(100vw - 32px))!important;
     max-width:none!important;
     min-width:0!important;
     position:relative!important;
     left:50%!important;
     transform:translateX(-50%)!important;
     margin-left:0!important;margin-right:0!important;
     border-radius:0!important;
   }
   #app #hb-home-naver-blog .hb-blog-cards,
   #app #hb-home-naver-blog .hb-blog-cards>a,
   #app #hb-home-cafe-preview>a{
     width:100%!important;max-width:none!important;
     box-sizing:border-box!important;border-radius:0!important;
   }
   #app #hb-home-naver-blog .hb-blog-cards>a img,
   #app #hb-home-cafe-preview>a span:last-child{
     border-radius:0!important;
   }
   @media(max-width:700px){
    #app #hb-home-naver-blog,#app #hb-home-cafe-preview{
     padding-left:0!important;padding-right:0!important;
    }
   }
  `;
  document.head.append(style);
 }
}

function hbAlignCalendarDetailsToGrid(){
 const route=path();if(route&&route!=='home'&&route!=='index')return;
 const host=document.getElementById('hbSharedHomeCalendar');
 if(!host)return;
 /* Remove the old per-card measured offsets. They skipped short and date-range events.
    The calendar and its event list now share a single full-width CSS layout. */
 for(const card of host.querySelectorAll('.hb-calendar-detail-edge-aligned')){
  for(const prop of ['width','max-width','position','left','box-sizing'])card.style.removeProperty(prop);
  card.classList.remove('hb-calendar-detail-edge-aligned');
 }
 if(document.getElementById('hb-calendar-detail-rectangles'))return;
 const css=document.createElement('style');css.id='hb-calendar-detail-rectangles';
 css.textContent=`
  html #app #hbSharedHomeCalendar .hc-weekdays,
  html #app #hbSharedHomeCalendar .hb-cal-days,
  html #app #hbSharedHomeCalendar .hb-calendar-events{
   box-sizing:border-box!important;width:100%!important;max-width:100%!important;min-width:0!important;
   margin-left:0!important;margin-right:0!important;padding-left:0!important;padding-right:0!important;
   position:static!important;transform:none!important;
  }
  html #app #hbSharedHomeCalendar .hb-calendar-events{
   display:grid!important;grid-template-columns:minmax(0,1fr)!important;
   gap:8px!important;padding-top:12px!important;padding-bottom:12px!important;
   justify-items:stretch!important;
  }
  html #app #hbSharedHomeCalendar .hb-calendar-events>a.hb-calendar-event{
   box-sizing:border-box!important;display:flex!important;align-items:center!important;
   width:100%!important;max-width:100%!important;min-width:0!important;
   margin:0!important;position:static!important;left:auto!important;right:auto!important;transform:none!important;
   border-radius:0!important;padding:12px!important;gap:12px!important;justify-self:stretch!important;
  }
  html #app #hbSharedHomeCalendar .hb-calendar-event>b{
   flex:0 0 55px!important;min-width:55px!important;overflow-wrap:anywhere;
  }
  html #app #hbSharedHomeCalendar .hb-calendar-event>span{flex:1 1 0!important;min-width:0!important}
  html #app #hbSharedHomeCalendar .hb-calendar-event small:empty{display:none!important}
 `;
 document.head.append(css);
}
/* Keep the actual blog, cafe and video header groups equally compact. */
function hbTightenBlogCafeGaps(){
 if(path()&&path()!=='home'&&path()!=='index')return;
 if(document.getElementById('hb-compact-blog-cafe-spacing-20261129'))return;
 const css=document.createElement('style');
 css.id='hb-compact-blog-cafe-spacing-20261129';
 css.textContent=`
   html.hb-square-home #app #hb-home-naver-blog .hb-blog-heading,
   html.hb-square-home #app #hb-home-cafe-preview .hb-cafe-heading,
   html.hb-square-home #app .home-video-six.hb-home-video-aligned .home-video-six-header{
     box-sizing:border-box!important;padding:0!important;margin:0 0 20px!important;gap:0!important;
   }
   html.hb-square-home #app #hb-home-naver-blog .hb-blog-heading h2,
   html.hb-square-home #app #hb-home-cafe-preview .hb-cafe-heading h2,
   html.hb-square-home #app .home-video-six.hb-home-video-aligned .home-video-six-header h2{
     margin:0!important;padding-bottom:5px!important;line-height:1.25!important;
   }
   html.hb-square-home #app #hb-home-naver-blog .hb-blog-heading h2::after,
   html.hb-square-home #app #hb-home-cafe-preview .hb-cafe-heading h2::after,
   html.hb-square-home #app .home-video-six.hb-home-video-aligned .home-video-six-header h2::after{bottom:0!important}
   html.hb-square-home #app #hb-home-naver-blog .hb-blog-heading p,
   html.hb-square-home #app #hb-home-cafe-preview .hb-cafe-heading p,
   html.hb-square-home #app .home-video-six.hb-home-video-aligned .home-video-six-header p{
     margin:9px 0 0!important;padding:0!important;line-height:1.55!important;
   }
   html.hb-square-home #app #hb-home-naver-blog .hb-blog-cards,
   html.hb-square-home #app #hb-home-cafe-preview>a,
   html.hb-square-home #app .home-video-six.hb-home-video-aligned .home-video-six-grid{margin-top:0!important;padding-top:0!important}
   /* Keep the cafe card's internal content padding; only reduce its external gap. */
   html.hb-square-home #app #hb-home-cafe-preview>a{padding-top:22px!important;padding-bottom:22px!important;min-height:0!important;height:auto!important;gap:18px!important}
   html.hb-square-home #app #hb-home-cafe-preview>a>span:last-child{padding:9px 12px!important;line-height:1.4!important;font-size:16px!important;min-height:40px!important;height:auto!important;max-height:none!important;border-radius:0!important}
   html.hb-square-home #app #hb-home-naver-blog{padding-top:18px!important;padding-bottom:0!important;margin-bottom:36px!important}
   html.hb-square-home #app #hb-home-cafe-preview{padding-top:0!important;margin-top:0!important;padding-bottom:0!important;margin-bottom:36px!important}
   html.hb-square-home #app .home-video-six.hb-home-video-aligned{padding-top:0!important;margin-top:0!important}
   html.hb-square-home #app #hb-new-worship-2026 .hb-new-worship-cell{font-size:clamp(12px,2.2vw,15px)!important;line-height:1.5!important}
   html.hb-square-home #app .hb-monthly-controls-unified>span,html.hb-square-home #app .hb-monthly-controls-unified>[class*="month"],html.hb-square-home #app .hb-monthly-controls-unified>[class*="date"]{font-size:14px!important}
   /* Match the existing weekly bulletin panel background (#f6f9fd). */
   html.hb-square-home #app #hb-new-worship-2026,
   html.hb-square-home #app #hb-new-worship-2026 .hb-new-worship-title,
   html.hb-square-home #app .hb-monthly-square-panel,
   html.hb-square-home #app .hb-monthly-title-row-unified{background:#f6f9fd!important;border-radius:0!important}
   @media(min-width:900px){html.hb-square-home #app #hb-home-cafe-preview>a{padding-top:16px!important}}
   @media(max-width:700px){
     html.hb-square-home #app #hb-home-naver-blog .hb-blog-heading,
     html.hb-square-home #app #hb-home-cafe-preview .hb-cafe-heading,
     html.hb-square-home #app .home-video-six.hb-home-video-aligned .home-video-six-header{margin-bottom:18px!important}
     html.hb-square-home #app #hb-home-cafe-preview{padding-top:0!important;margin-top:0!important}
   }
 `;
 document.head.append(css);
}
/* All homepage section headings follow the existing video heading treatment. */
function hbHomeVideoTitleStyle(){
 const route=path();if(route&&route!=='home'&&route!=='index')return;
 const app=document.getElementById('app');if(!app)return;
 const reference=app.querySelector('.home-video-six-header h2');
 const titlePattern=/^(이번주교회주보|이번주교회정보|예배시간|예배시간안내|예배안내|월간교회일정|교회일정|언론속하늘바람교회|하늘바람교회블로그최신글|하늘바람교회카페포토갤러리|하늘바람교회영상)$/;
 const norm=el=>(el?.textContent||'').replace(/\s+/g,'').trim();
 for(const el of app.querySelectorAll('h1,h2,h3,h4,h5,strong,.hb-monthly-title-unified')){
  if(el.closest('nav,footer,.article,.page-grid')||!titlePattern.test(norm(el))||[...el.children].some(c=>titlePattern.test(norm(c))))continue;
  el.classList.add('hb-home-video-style-title');
  if(reference&&el!==reference){
   const size=getComputedStyle(reference).fontSize;
   if(el.style.getPropertyValue('font-size')!==size)el.style.setProperty('font-size',size,'important');
  }
 }
 const viewer=app.querySelector('#hb-canonical-bulletin-viewer');
 const bulletinRow=app.querySelector('#hb-bulletin-heading-row');
 if(viewer&&bulletinRow){
  for(let n=viewer.parentElement;n&&n!==app;n=n.parentElement){
   if(n.contains(bulletinRow)){
    if(!n.querySelector('#hb-new-worship-2026,#hbSharedHomeCalendar,.home-video-six'))n.classList.add('hb-home-bulletin-title-panel');
    break;
   }
  }
 }
 if(document.getElementById('hb-video-heading-uniform-v1'))return;
 const css=document.createElement('style');css.id='hb-video-heading-uniform-v1';
 css.textContent=`
  html #app .hb-home-video-style-title{
   position:relative!important;display:block!important;width:fit-content!important;max-width:100%!important;
   margin:0 auto!important;padding:0 0 5px!important;min-height:0!important;height:auto!important;
   background:transparent!important;border:0!important;color:#314e66!important;font-weight:800!important;
   line-height:1.25!important;letter-spacing:-.025em!important;text-align:center!important;word-break:keep-all!important;
  }
  html #app .hb-home-video-style-title::after{
   content:""!important;position:absolute!important;left:50%!important;bottom:0!important;width:var(--hb-monthly-reference-underline,64px)!important;height:2px!important;
   background:#90aab8!important;opacity:.43!important;transform:translateX(-50%) rotate(-1.1deg)!important;
   border-radius:40% 60% 55% 45%!important;pointer-events:none!important;
  }
  html #app .hb-home-bulletin-title-panel,
  html #app #hb-new-worship-2026,
  html #app #hbSharedHomeCalendar,
  html #app .hb-monthly-square-panel:has(>.hc-heading){
   background:#fff!important;border:0!important;box-shadow:none!important;overflow:visible!important;
  }
  html #app .hb-home-bulletin-title-panel #hb-bulletin-heading-row{
   position:relative!important;display:flex!important;justify-content:center!important;align-items:center!important;
   background:#fff!important;border:0!important;height:auto!important;min-height:0!important;max-height:none!important;
   padding:0 34px!important;margin:0 0 18px!important;
  }
  html #app .hb-home-bulletin-title-panel #hb-bulletin-heading-row h2{flex:0 1 auto!important}
  html #app .hb-home-bulletin-title-panel #hb-bulletin-actions{
   position:absolute!important;right:0!important;top:50%!important;transform:translateY(-50%)!important;
  }
  html #app .hb-home-bulletin-title-panel #hb-canonical-bulletin-viewer{
   background:#f6f9fd!important;border:1px solid #dce6ed!important;box-sizing:border-box!important;margin-top:18px!important;
  }
  html #app #hb-new-worship-2026>.hb-new-worship-title{
   display:block!important;background:transparent!important;min-height:0!important;margin:0 auto 18px!important;padding:0 0 5px!important;
  }
  html #app #hb-new-worship-2026>.hb-new-worship-row{
   background:#f6f9fd!important;border-left:1px solid #dce6ed!important;border-right:1px solid #dce6ed!important;
  }
  html #app #hb-new-worship-2026>.hb-new-worship-row:last-child{border-bottom:1px solid #dce6ed!important}
  html #app .home-bottom #hbSharedHomeCalendar .hc-heading,
  html #app #hbSharedHomeCalendar .hc-heading,
  html #app .home-bottom .hc-heading.hb-monthly-title-row-unified{
   display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;
   align-items:center!important;justify-content:flex-start!important;gap:18px!important;
   height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important;
   box-sizing:border-box!important;width:100%!important;padding:0 0 12px!important;margin:0!important;
   background:#fff!important;background-color:#fff!important;border:0!important;
  }
  html #app #hbSharedHomeCalendar .hc-switch,
  html #app .home-bottom .hc-heading .hb-monthly-controls-unified{
   display:grid!important;grid-template-columns:34px minmax(0,1fr) 34px!important;
   align-items:center!important;gap:8px!important;width:100%!important;max-width:none!important;
   height:auto!important;min-height:34px!important;max-height:none!important;
   margin:0!important;padding:0 8px!important;box-sizing:border-box!important;overflow:visible!important;
  }
  html #app #hbSharedHomeCalendar .hc-switch>button:first-of-type{grid-column:1!important;grid-row:1!important;justify-self:start!important}
  html #app #hbSharedHomeCalendar .hc-switch>button:last-of-type{grid-column:3!important;grid-row:1!important;justify-self:end!important}
  html #app #hbSharedHomeCalendar .hc-switch>strong{grid-column:2!important;grid-row:1!important;text-align:center!important;font-size:14px!important;min-width:0!important}
  html #app #hbSharedHomeCalendar .hc-weekdays,html #app #hbSharedHomeCalendar .hb-cal-days{background:#f6f9fd!important}
  html #app #hb-press-preview .hb-press-head{background:transparent!important;border:0!important}
 `;
 document.head.append(css);
}
/* Match the actual home bulletin and both versions of the worship table to the calendar. */
function hbMatchInfoPanelsToCalendar(){
 const route=path();if(route&&route!=='home'&&route!=='index')return;
 const app=document.getElementById('app');if(!app)return;
 const ref=app.querySelector('#hbSharedHomeCalendar .hc-heading>strong')||app.querySelector('.home-video-six-header h2');
 const size=ref?getComputedStyle(ref).fontSize:'21px';
 const viewer=app.querySelector('#hb-canonical-bulletin-viewer');
 const row=app.querySelector('#hb-bulletin-heading-row');
 const bulletin=viewer?.closest('.hb-book-section')||row?.closest('.hb-book-section');
 if(bulletin)bulletin.classList.add('hb-calendar-style-bulletin');
 if(row){
  row.classList.add('hb-calendar-style-info-header');
  const h=row.querySelector('h2,h3');if(h){h.classList.add('hb-calendar-style-info-title');h.style.setProperty('font-size',size,'important')}
 }
 for(const h of app.querySelectorAll('.home-bottom .list-title,#hb-new-worship-2026>.hb-new-worship-title')){
  if(!/^(예배시간|예배시간안내|예배안내)$/.test((h.textContent||'').replace(/\s+/g,'')))continue;
  h.classList.add('hb-calendar-style-info-title');
  h.style.setProperty('font-size',size,'important');
  h.parentElement.classList.add('hb-calendar-style-worship');
 }
 if(document.getElementById('hb-calendar-style-info-panels-v2'))return;
 const css=document.createElement('style');css.id='hb-calendar-style-info-panels-v2';
 css.textContent=`
  html.hb-square-home #app .hb-book-section.hb-calendar-style-bulletin,
  html.hb-square-home #app .home-bottom .hb-calendar-style-worship,
  html.hb-square-home #app #hb-new-worship-2026.hb-calendar-style-worship{
   background:#fff!important;background-color:#fff!important;border:0!important;box-shadow:none!important;
   padding:0!important;overflow:visible!important;border-radius:0!important;height:auto!important;min-height:0!important;max-height:none!important;
  }
  /* Leave a deliberate section gap after the bulletin, without changing its width. */
  html.hb-square-home #app #hb-new-worship-2026.hb-calendar-style-worship,
  html.hb-square-home #app .home-bottom>.hb-calendar-style-worship{
   margin-top:36px!important;
  }
  html.hb-square-home #app .hb-book-section.hb-calendar-style-bulletin{margin-bottom:0!important}
  html.hb-square-home #app .hb-book-section .hb-book-heading{
   background:transparent!important;border:0!important;padding:0!important;margin:0!important;
  }
  html.hb-square-home #app .hb-book-section #hb-bulletin-heading-row.hb-calendar-style-info-header{
   display:flex!important;position:relative!important;justify-content:center!important;align-items:center!important;
   padding:0 34px!important;margin:0 0 18px!important;background:#fff!important;border:0!important;
   height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important;
  }
  html.hb-square-home #app .hb-calendar-style-info-header #hb-bulletin-actions{
   position:absolute!important;right:0!important;top:50%!important;transform:translateY(-50%)!important;
  }
  html.hb-square-home #app .hb-book-section #hb-bulletin-heading-row .hb-calendar-style-info-title,
  html.hb-square-home #app .home-bottom .list-title.hb-calendar-style-info-title,
  html.hb-square-home #app #hb-new-worship-2026>.hb-calendar-style-info-title{
   display:block!important;position:relative!important;width:fit-content!important;max-width:100%!important;
   flex:0 1 auto!important;margin:0 auto!important;padding:0 0 5px!important;text-align:center!important;
   background:transparent!important;background-color:transparent!important;border:0!important;
   color:#314e66!important;font-weight:800!important;line-height:1.25!important;letter-spacing:-.025em!important;
   height:auto!important;min-height:0!important;max-height:none!important;box-sizing:border-box!important;
  }
  html.hb-square-home #app .home-bottom .list-title.hb-calendar-style-info-title,
  html.hb-square-home #app #hb-new-worship-2026>.hb-calendar-style-info-title{margin-bottom:18px!important}
  html.hb-square-home #app .hb-calendar-style-info-title::after{
   content:""!important;position:absolute!important;left:50%!important;bottom:0!important;width:var(--hb-monthly-reference-underline,64px)!important;height:2px!important;
   background:#90aab8!important;opacity:.43!important;transform:translateX(-50%) rotate(-1.1deg)!important;pointer-events:none!important;
  }
  html.hb-square-home #app .hb-book-section #hb-canonical-bulletin-viewer{
   background:#f6f9fd!important;border:1px solid #dce6ed!important;box-sizing:border-box!important;margin:0!important;padding:0 0 14px!important;
  }
  html.hb-square-home #app .hb-book-section #hb-canonical-bulletin-viewer>p{
   margin:10px 10px 0!important;padding:0!important;
  }
  html.hb-square-home #app .home-bottom .hb-calendar-style-worship>table.schedule{
   width:100%!important;background:#f6f9fd!important;border:1px solid #dce6ed!important;border-collapse:collapse!important;
  }
  html.hb-square-home #app .home-bottom .hb-calendar-style-worship>table.schedule td{
   background:#f6f9fd!important;border:1px solid #e4ebf0!important;text-align:center!important;
   font-size:clamp(12px,2.2vw,15px)!important;padding:10px 8px!important;line-height:1.5!important;
  }
  html.hb-square-home #app #hb-new-worship-2026>.hb-new-worship-row{background:#f6f9fd!important}
 `;
 document.head.append(css);
}
/* Use the previous monthly-calendar underline (46% of its heading width)
   as the single responsive length for every homepage section heading. */
function hbMatchUnderlineToPreviousCalendar(){
 const route=path();if(route&&route!=='home'&&route!=='index')return;
 const app=document.getElementById('app');if(!app)return;
 const heading=app.querySelector('#hbSharedHomeCalendar .hb-monthly-title-unified')||
   app.querySelector('#hbSharedHomeCalendar .hc-heading>strong')||
   app.querySelector('.hb-monthly-title-unified');
 if(!heading)return;
 const width=heading.getBoundingClientRect().width;
 if(!Number.isFinite(width)||width<=0)return;
 const length=(Math.round(width*.46*10)/10)+'px';
 if(app.style.getPropertyValue('--hb-monthly-reference-underline')!==length)
  app.style.setProperty('--hb-monthly-reference-underline',length);
}
/* A single vertical rhythm for every major homepage section.
   Use padding rather than adjoining margins, which collapse differently in grid and block layouts. */
function hbUnifiedHomeSectionRhythm(){
 const route=path();if(route&&route!=='home'&&route!=='index')return;
 if(document.getElementById('hb-home-section-rhythm-20261129'))return;
 const css=document.createElement('style');css.id='hb-home-section-rhythm-20261129';
 css.textContent=`
  html.hb-square-home #app{
   --hb-section-gap:56px;
   --hb-heading-content-gap:20px;
  }
  html.hb-square-home #app>.home-content.container{
   padding-top:0!important;
  }
  html.hb-square-home #app #hb-home-naver-blog,
  html.hb-square-home #app #hb-home-cafe-preview,
  html.hb-square-home #app .home-video-six.hb-home-video-aligned,
  html.hb-square-home #app .hb-book-section.hb-calendar-style-bulletin,
  html.hb-square-home #app .home-bottom>.hb-calendar-style-worship,
  html.hb-square-home #app #hb-new-worship-2026.hb-calendar-style-worship,
  html.hb-square-home #app #hbSharedHomeCalendar.hb-shared-calendar,
  html.hb-square-home #app #hbSharedHomeCalendar.hb-monthly-square-panel,
  html.hb-square-home #app #hb-press-preview{
   margin-top:0!important;margin-bottom:0!important;
   padding-top:var(--hb-section-gap)!important;padding-bottom:0!important;
   box-sizing:border-box!important;
  }
  html.hb-square-home #app .home-video-six.hb-home-video-aligned{
   border-bottom:0!important;
  }
  html.hb-square-home #app .home-bottom{
   margin-top:0!important;margin-bottom:0!important;
   padding-top:0!important;padding-bottom:0!important;row-gap:0!important;
   align-items:start!important;
  }
  html.hb-square-home #app #hb-home-naver-blog .hb-blog-heading,
  html.hb-square-home #app #hb-home-cafe-preview .hb-cafe-heading,
  html.hb-square-home #app .home-video-six.hb-home-video-aligned .home-video-six-header,
  html.hb-square-home #app .hb-book-section #hb-bulletin-heading-row.hb-calendar-style-info-header,
  html.hb-square-home #app .home-bottom .list-title.hb-calendar-style-info-title,
  html.hb-square-home #app #hb-new-worship-2026>.hb-calendar-style-info-title{
   margin-bottom:var(--hb-heading-content-gap)!important;
  }
  html.hb-square-home #app #hbSharedHomeCalendar .hc-heading{
   gap:var(--hb-heading-content-gap)!important;
  }
  @media(max-width:700px){
   html.hb-square-home #app{--hb-section-gap:44px;--hb-heading-content-gap:18px}
  }
 `;
 document.head.append(css);
}
function hbForceSquareCalendarCorners(){
 const route=path();if(route&&route!=='home'&&route!=='index')return;
 const app=document.getElementById('app');if(!app)return;
 const norm=n=>(n?.textContent||'').replace(/\s+/g,'').trim();
 const heading=[...app.querySelectorAll('h1,h2,h3,h4,h5,strong,span,[class*="title"]')]
  .find(el=>/^(월간교회일정|교회일정)$/.test(norm(el)) &&
    !el.closest('nav,footer,.article,.page-grid') &&
    ![...el.children].some(x=>/^(월간교회일정|교회일정)$/.test(norm(x))));
 if(!heading)return;
 const safe=n=>!n.querySelector('#hb-new-worship-2026,#hb-canonical-bulletin-viewer,#hb-home-naver-blog,#hb-home-cafe-preview,#hb-press-preview') &&
  !/이번주교회주보|예배시간안내|언론속하늘바람교회/.test(norm(n));
 const ancestors=[];
 for(let n=heading.parentElement,i=0;n&&n!==app&&i<12;n=n.parentElement,i++){
  if(!safe(n))break;
  ancestors.push(n);
 }
 if(!ancestors.length)return;
 // Choose the outer calendar box, including the monthly grid and event details, 
 // rather than the small title wrapper which earlier patches selected.
 const calendarHints='table,[role="grid"],[role="gridcell"],[class*="calendar"],[class*="month"],[class*="day-grid"]';
 const region=ancestors.filter(n=>n.querySelector(calendarHints) &&
  n.getBoundingClientRect().height>230).pop()||
  ancestors.filter(n=>n.getBoundingClientRect().height>250).pop()||
  ancestors[ancestors.length-1];
 if(!region)return;
 const all=[region,...region.querySelectorAll('*')];
 for(const el of all){
  if(el.style.getPropertyValue('border-radius')!=='0px'||
     el.style.getPropertyPriority('border-radius')!=='important')
    el.style.setProperty('border-radius','0px','important');
 }
 // Include the outer parent if its frame is the same calendar card.
 const parent=region.parentElement;
 if(parent&&parent!==app&&safe(parent) &&
    Math.abs(parent.getBoundingClientRect().width-region.getBoundingClientRect().width)<8 &&
    parent.getBoundingClientRect().height-region.getBoundingClientRect().height<90)
  parent.style.setProperty('border-radius','0px','important');
}
/* Place the church vision at the bottom of the site, outside the cafe card. */
function hbFooterVision(){
 if(!document.getElementById('hb-footer-missionbridge-square')){
  const css=document.createElement('style');css.id='hb-footer-missionbridge-square';
  css.textContent=`
   html body footer.hb-footer.hb-footer-accounts-only .hb-footer-brandline{align-items:center!important}
   html body footer.hb-footer.hb-footer-accounts-only .hb-footer-brandline a.hb-footer-missionbridge{border-radius:0!important;box-shadow:none!important;box-sizing:border-box!important;min-height:0!important;padding:3px 6px!important;align-items:center!important;justify-content:center!important;overflow:hidden!important}
   html body footer.hb-footer.hb-footer-accounts-only .hb-footer-brandline a.hb-footer-missionbridge img{border-radius:0!important;box-shadow:none!important;display:block!important;width:100%!important;height:100%!important;max-height:100%!important;object-fit:contain!important}
  `;
  document.head.append(css);
 }
 const footer=document.querySelector('footer.hb-footer');
 if(!footer)return;
 const brand=footer.querySelector('.hb-footer-brandline');
 const church=brand?.querySelector('.hb-footer-church-logo');
 const mission=brand?.querySelector('a.hb-footer-missionbridge');
 if(church&&mission){
  const align=()=>{
   const height=church.getBoundingClientRect().height;
   if(height>0&&mission.style.getPropertyValue('height')!==height+'px')
    mission.style.setProperty('height',height+'px','important');
  };
  align();
  if(!church.dataset.hbLogoHeightSync){
   church.dataset.hbLogoHeightSync='1';
   church.addEventListener('load',align);
   if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(align);observer.observe(church);}
  }
 }
 if(footer.querySelector('#hb-footer-church-vision'))return;
 const p=document.createElement('p');p.id='hb-footer-church-vision';
 for(const line of ['12 교회를 세우고, 300명의 선교사를 파송하고,','5000명을 먹이는 하나님이 일하시는 교회']){
  const span=document.createElement('span');span.textContent=line;span.style.cssText='display:block;white-space:nowrap;text-align:center';p.append(span);
 }
 p.style.cssText='box-sizing:border-box;max-width:1160px;margin:18px auto 0;padding:12px 0 0;border-top:1px solid rgba(255,255,255,.16);text-align:center;color:#d6e2ef;font-size:clamp(10px,3.2vw,13px);line-height:1.7;word-break:keep-all';
 footer.append(p);
 const visionStyle=document.createElement('style');
 visionStyle.id='hb-footer-vision-desktop-style';
 visionStyle.textContent='@media (min-width: 900px){#hb-footer-church-vision{width:calc(100% - 32px);max-width:1160px!important;text-align:center!important;white-space:nowrap}#hb-footer-church-vision>span{display:inline!important}#hb-footer-church-vision>span+span::before{content:" "}}';
 document.head.append(visionStyle);
}
/* Keep Hamom Contents footer credit in the same regular weight as nearby footer copy. */
function hbNormalizeFooterCredit(){
 const root=document.querySelector('footer')||document.querySelector('#footer,.site-footer');
 if(!root)return;
 const matcher=/홈페이지\s*[·ㆍ/]\s*프로그램\s*[·ㆍ/]\s*홍보\s*하맘컨텐츠\s*1660[-–]1195/;
 const els=[...root.querySelectorAll('a,strong,b,span,p,small,div')];
 for(const el of els){
  if(el.querySelector('[data-hb-footer-credit-regular]'))continue;
  const txt=(el.textContent||'').trim();
  if(!matcher.test(txt))continue;
  // Prefer the innermost element so nearby footer text is unaffected.
  if([...el.children].some(child=>matcher.test(child.textContent||'')))continue;
  el.style.setProperty('font-weight','400','important');
  for(const bold of el.querySelectorAll('b,strong'))bold.style.setProperty('font-weight','400','important');
  el.dataset.hbFooterCreditRegular='1';
 }
}
/* Compact fixed page-bottom navigation. */
function hbScrollBottomButton(){
 if(document.getElementById('hb-scroll-bottom-button'))return;
 const b=document.createElement('button');
 b.id='hb-scroll-bottom-button';b.type='button';b.title='맨 아래로 이동';b.setAttribute('aria-label','맨 아래로 이동');
 b.innerHTML='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
 b.style.cssText='position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom, 0px));width:38px;height:38px;display:grid;place-items:center;padding:0;border:1px solid rgba(255,255,255,.65);border-radius:50%;background:#203c5b;color:white;box-shadow:0 2px 8px rgba(0,0,0,.16);cursor:pointer;z-index:1000';
 b.addEventListener('click',()=>{const root=document.scrollingElement||document.documentElement;window.scrollTo({top:root.scrollHeight,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
 document.body.append(b);
}
/* Desktop social cards share the actual video grid edges. */
function hbDesktopSocialVideoEdges(){
 const app=document.getElementById('app');if(!app)return;
 const grid=app.querySelector('.home-video-six-grid');
 if(!grid)return;
 if(!document.getElementById('hb-desktop-social-video-edges')){
  const css=document.createElement('style');css.id='hb-desktop-social-video-edges';
  css.textContent=`
   @media(min-width:900px){
    html.hb-square-home #app #hb-home-naver-blog,html.hb-square-home #app #hb-home-cafe-preview{
     box-sizing:border-box!important;width:var(--hb-desktop-video-width,100%)!important;max-width:none!important;
     padding-left:0!important;padding-right:0!important;
     position:relative!important;left:50%!important;transform:translateX(-50%)!important;margin-left:0!important;margin-right:0!important;
    }
    html.hb-square-home #app #hb-home-naver-blog .hb-blog-cards,html.hb-square-home #app #hb-home-naver-blog .hb-blog-cards>a,html.hb-square-home #app #hb-home-cafe-preview>a{
     box-sizing:border-box!important;width:100%!important;max-width:none!important;margin-left:0!important;margin-right:0!important;
    }
    html.hb-square-home #app #hb-home-cafe-preview>a{padding-left:0!important;padding-right:0!important;}
    html.hb-square-home #app #hb-home-cafe-preview>a>span:last-child{box-sizing:border-box!important;width:100%!important;max-width:none!important;margin-left:0!important;margin-right:0!important;align-self:stretch!important;padding:14px 12px!important;border-radius:0!important;}
   }`;
  document.head.append(css);
 }
 const align=()=>{const rect=grid.getBoundingClientRect();if(rect.width>0){const w=rect.width+'px';if(app.style.getPropertyValue('--hb-desktop-video-width')!==w)app.style.setProperty('--hb-desktop-video-width',w);}};
 align();
 if(!grid.dataset.hbDesktopEdgeObserver&&typeof ResizeObserver==='function'){grid.dataset.hbDesktopEdgeObserver='1';new ResizeObserver(align).observe(grid);}
}
function hbHomeFeaturedVideo(){
 const route=path();if(route&&route!=='home'&&route!=='index')return;
 const blog=document.getElementById('hb-home-naver-blog'),cafe=document.getElementById('hb-home-cafe-preview');
 if(!blog||!cafe)return;
 let section=document.getElementById('hb-home-featured-video');
 if(!section){
  section=document.createElement('section');section.id='hb-home-featured-video';section.setAttribute('aria-label','하늘바람교회 영상');
  const preview=document.createElement('button');preview.type='button';preview.className='hb-featured-video-preview';preview.setAttribute('aria-label','숨겨진 보물을 찾으라 영상 재생');preview.style.cssText='position:relative;display:block;width:100%;aspect-ratio:16/9;padding:0;border:0;background:#203c5b;overflow:hidden;cursor:pointer;border-radius:0';
  const image=document.createElement('img');image.src='https://i.ytimg.com/vi/FNmJRjcvtfI/maxresdefault.jpg';image.alt='숨겨진 보물을 찾으라! 바랄 수 없는 중에 바라는 왕의 영광';image.loading='lazy';image.style.cssText='display:block;width:100%;height:100%;object-fit:cover';image.onerror=()=>{image.onerror=null;image.src='https://i.ytimg.com/vi/FNmJRjcvtfI/hqdefault.jpg'};
  const play=document.createElement('span');play.setAttribute('aria-hidden','true');play.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:64px;height:64px;border:1px solid rgba(255,255,255,.85);border-radius:50%;display:grid;place-items:center;background:rgba(30,56,85,.78);color:white;box-shadow:0 4px 18px #0003';play.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
  preview.append(image,play);section.append(preview);
  preview.addEventListener('click',()=>{
   const frame=document.createElement('iframe');frame.src='https://www.youtube.com/embed/FNmJRjcvtfI?autoplay=1&rel=0&controls=0&playsinline=1';frame.title='하늘바람교회 영상';frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';frame.style.cssText='display:block;width:100%;aspect-ratio:16/9;height:auto;border:0';preview.replaceWith(frame);
  },{once:true});
  const css=document.createElement('style');css.textContent=`
   #app #hb-home-featured-video{box-sizing:border-box;width:min(1160px,calc(100vw - 40px));max-width:100%;margin:32px auto 32px;padding:0;position:relative}
   @media(min-width:900px){#app #hb-home-featured-video{margin-bottom:48px}}
   @media(min-width:900px){html.hb-square-home #app #hb-home-featured-video{width:var(--hb-desktop-video-width,100%);max-width:none;left:50%;transform:translateX(-50%);margin-left:0;margin-right:0}}
  `;section.append(css);
 }
 if(cafe.previousElementSibling!==section)cafe.before(section);
}
/* Desktop: use one viewport-centered axis, independent of nested layout offsets. */
function hbDesktopUnifiedAxis(){
 const app=document.getElementById('app');if(!app)return;
 const route=path();if(route&&route!=='home'&&route!=='index')return;
 const grid=app.querySelector('.home-video-six-grid');if(!grid)return;
 if(!document.getElementById('hb-desktop-unified-axis')){
  const css=document.createElement('style');css.id='hb-desktop-unified-axis';
  css.textContent=`
   @media(min-width:900px){
    html.hb-square-home #app #hb-home-naver-blog,html.hb-square-home #app #hb-home-cafe-preview,html.hb-square-home #app #hb-home-featured-video,html.hb-square-home #app #hb-lower-media-stack{
      box-sizing:border-box!important;width:var(--hb-desktop-video-width,1160px)!important;max-width:calc(100vw - 48px)!important;
      position:relative!important;left:var(--hb-axis-shift,0px)!important;right:auto!important;transform:none!important;margin-left:0!important;margin-right:0!important;
      padding-left:0!important;padding-right:0!important;
    }
   }`;
  document.head.append(css);
 }
 const align=()=>{
  if(innerWidth<900)return;
  const center=document.documentElement.clientWidth/2;
  for(const el of app.querySelectorAll('#hb-home-naver-blog,#hb-home-cafe-preview,#hb-home-featured-video,#hb-lower-media-stack')){
   const rect=el.getBoundingClientRect();if(!rect.width)continue;
   const old=parseFloat(el.style.getPropertyValue('--hb-axis-shift'))||0;
   const shift=Math.round((old+center-(rect.left+rect.width/2))*100)/100;
   if(Math.abs(shift-old)>.5)el.style.setProperty('--hb-axis-shift',shift+'px');
  }
 };
 align();
 if(!grid.dataset.hbAxisObserver&&typeof ResizeObserver==='function'){grid.dataset.hbAxisObserver='1';new ResizeObserver(align).observe(grid);}
}
let q=false;function run(){if(q)return;q=true;requestAnimationFrame(()=>{q=false;apply();hbNewFamilyNotice();hbAddBandToSNS();hbAddChurchChatToSNS();hbUnifyHomeSectionHeaders();hbMinimalSketchHeadings();hbEditorialHomeStyling();hbSquareHomeCards();hbAlignHomeContentEdges();hbVideoAlignedMobileEdges();hbSquareHomeButtons();hbCenteredPressBulletinTitles();hbSquareWorshipAndCalendar();hbUnifyInformationHeadings();hbReplaceWorshipWithFreshTable();hbRemoveDuplicateOldWorship();hbUsePressHeadingTypography();hbMonthlyTitleAndControls();hbMatchWorshipCalendarHeadingSize();hbReorderMainSections();hbAlignHomeBlogCafeToBulletin();hbAlignCalendarDetailsToGrid();hbTightenBlogCafeGaps();hbHomeVideoTitleStyle();hbMatchInfoPanelsToCalendar();hbMatchUnderlineToPreviousCalendar();hbForceSquareCalendarCorners();hbUnifiedHomeSectionRhythm();hbFooterVision();hbNormalizeFooterCredit();hbScrollBottomButton();hbDesktopSocialVideoEdges();hbHomeFeaturedVideo();hbDesktopUnifiedAxis()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();window.addEventListener('hashchange',run);window.addEventListener('resize',run);
new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true});
})();