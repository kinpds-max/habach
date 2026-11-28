(()=>{'use strict';
const API='https://veghdecosrimscedkrdo.supabase.co/functions/v1/habach-bulletin-upload';
let latest=null,allBulletins=[],inflight=null,scheduled=false;
const page=()=>location.hash.replace(/^#\/?/,'').split(/[?&]/)[0];
async function load(){
 if(inflight)return inflight;
 inflight=fetch(API,{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('주보 API '+r.status);return r.json()}).then(data=>{
  const rows=(data.bulletins||[]).filter(v=>Array.isArray(v.image_urls)&&v.image_urls.length);
  rows.sort((a,b)=>String(b.bulletin_date||'').localeCompare(String(a.bulletin_date||''))||String(b.created_at||'').localeCompare(String(a.created_at||'')));
  const history={id:'archive-20261025',bulletin_date:'2026-10-25',title:'2026년 10월 25일 교회 주보',image_urls:[
  'https://files.mallary.ai/uploads/900/chatgpt_1793441710393_49871ef90359295e.jpg',
  'https://files.mallary.ai/uploads/900/chatgpt_1793441713476_eed03a6645c3857b.jpg',
  'https://files.mallary.ai/uploads/900/chatgpt_1793441718789_f40aec5ec4270029.jpg']};
  if(!rows.some(e=>e.bulletin_date==='2026-10-25'))rows.push(history);
  rows.sort((a,b)=>String(b.bulletin_date||'').localeCompare(String(a.bulletin_date||'')));
  allBulletins=rows;latest=rows.find(e=>e.id!=='archive-20261025')||rows[0]||null;update();return latest;
 }).catch(e=>{console.warn('Latest bulletin synchronization:',e);return null}).finally(()=>{inflight=null});
 return inflight;
}
function createViewer(id){
 const viewer=document.createElement('section');viewer.id=id;viewer.className='hb-synced-bulletin-viewer';
 const link=document.createElement('a');link.target='_blank';link.rel='noopener noreferrer';link.className='hb-synced-bulletin-image-link';
 const image=document.createElement('img');image.loading='lazy';image.style.cssText='display:block;width:100%;height:auto;max-height:1200px;object-fit:contain;border-radius:10px';link.append(image);
 const caption=document.createElement('p');caption.className='hb-synced-bulletin-title';
 const controls=document.createElement('div');controls.className='hb-synced-bulletin-controls';
 const prev=document.createElement('button');prev.type='button';prev.textContent='‹ 이전';
 const counter=document.createElement('span');
 const next=document.createElement('button');next.type='button';next.textContent='다음 ›';
 controls.append(prev,counter,next);viewer.append(caption,link,controls);return viewer;
}
function bind(viewer,entry){
 const pages=entry.image_urls;
 const key=String(entry.id||entry.bulletin_date)+'-'+pages.join('|');
 if(viewer.dataset.syncedKey===key)return;
 viewer.dataset.syncedKey=key;
 const title=entry.title||String(entry.bulletin_date||'')+' 교회 주보';
 const img=viewer.querySelector('img'),link=viewer.querySelector('a'),caption=viewer.querySelector('.hb-synced-bulletin-title');
 const buttons=viewer.querySelectorAll('button'),counter=viewer.querySelector('.hb-synced-bulletin-controls span');
 let position=0;
 function show(index){position=(index+pages.length)%pages.length;img.src=pages[position];img.alt=title+' '+(position+1)+'쪽';link.href=pages[position];counter.textContent=(position+1)+' / '+pages.length+'쪽';}
 caption.textContent=title;
 buttons[0].onclick=()=>show(position-1);buttons[1].onclick=()=>show(position+1);show(0);
}
function update(){
 if(!latest)return;
 const route=page();
 if(route==='index'||route===''||route==='home'){
  const canonical=document.getElementById('hb-canonical-bulletin-viewer');
  if(canonical){
   // Preserve the homepage's existing viewer controls while synchronizing its pages.
   const a=canonical.querySelector('a[href]'),img=a?.querySelector('img');
   const buttons=canonical.querySelectorAll('button'),counter=canonical.querySelector('button')?.parentElement?.querySelector('span');
   if(a&&img&&buttons.length>=2){
    const key=String(latest.id)+'-'+latest.image_urls.join('|');
    if(canonical.dataset.syncedKey!==key){
     canonical.dataset.syncedKey=key;let i=0;const pages=latest.image_urls;
     function show(n){i=(n+pages.length)%pages.length;img.src=pages[i];a.href=pages[i];img.alt=(latest.title||'교회 주보')+' '+(i+1)+'쪽';if(counter)counter.textContent=(i+1)+' / '+pages.length+'쪽';}
     buttons[0].onclick=()=>show(i-1);buttons[buttons.length-1].onclick=()=>show(i+1);show(0);
    }
   }
  }else{
   const heading=[...document.querySelectorAll('h2,h3')].find(h=>/이번\s*주\s*교회\s*주보/.test(h.textContent||''));
   if(heading){let v=document.getElementById('hb-home-synced-bulletin');if(!v){v=createViewer('hb-home-synced-bulletin');heading.insertAdjacentElement('afterend',v)}bind(v,latest)}
  }
 }
 if(route==='news-2'){
  const article=document.querySelector('#app article.article');if(!article)return;
  // Mount relative to the stable page title, never a heading added by another asynchronous script.
  const pageTitle=article.querySelector('.article-title');
  if(!pageTitle)return;
  let viewer=article.querySelector('#hb-community-synced-bulletin');
  if(!viewer){viewer=document.createElement('section');viewer.id='hb-community-synced-bulletin';pageTitle.insertAdjacentElement('afterend',viewer)}
  const signature=allBulletins.map(e=>String(e.id||e.bulletin_date)+':'+e.image_urls.join('|')).join('~');
  if(viewer.dataset.collectionKey!==signature){
   viewer.dataset.collectionKey=signature;
   viewer.replaceChildren();
   const intro=document.createElement('p');
   intro.className='hb-bulletin-history-intro';
   intro.textContent='주보는 업로드된 순서대로 최신 날짜부터 확인할 수 있습니다. 각 주보를 펼치면 모든 페이지를 볼 수 있습니다.';
   viewer.append(intro);
   allBulletins.forEach((entry,index)=>{
    const item=document.createElement('details');
    item.className='hb-bulletin-history-entry';
    item.open=index===0;
    item.dataset.bulletinId=String(entry.id||entry.bulletin_date);
    const summary=document.createElement('summary');
    const date=String(entry.bulletin_date||'').replace(/-/g,'.');
    const title=entry.title&&entry.title.trim()?entry.title.trim():date+' 교회 주보';
    const label=document.createElement('span');
    label.className='hb-bulletin-history-heading';
    label.textContent=title;
    const pageCount=document.createElement('span');
    pageCount.className='hb-bulletin-history-count';
    pageCount.textContent=entry.image_urls.length+'쪽'+(index===0?' · 최신 주보':'');
    summary.append(label,pageCount);
    const content=createViewer('hb-bulletin-history-pages-'+index);
    content.removeAttribute('id');
    content.classList.add('hb-bulletin-history-pages');
    bind(content,entry);
    item.append(summary,content);
    viewer.append(item);
   });
  }
  // Supersede duplicate legacy/static bulletin displays while preserving other board controls.
  for(const el of article.querySelectorAll('#hb-bulletin-20261025,#hb-community-single-bulletin-viewer,#hb-community-uploaded-bulletin,#hb-november-first-bulletin,.hb-book-section,.hb-book-reader')){
   if(!viewer.contains(el))el.remove();
  }
  // Keep the bulletin board upload action, but hide old hard-coded image galleries.
  for(const el of article.querySelectorAll('section,div')){
   if(el===viewer||el.contains(viewer)||viewer.contains(el))continue;
   if(el.querySelectorAll('img').length>=2 && /주보/.test((el.textContent||'')+' '+(el.getAttribute('id')||''))){
    if(!el.querySelector('input,textarea'))el.style.setProperty('display','none','important');
   }
  }
 }
}
const style=document.createElement('style');style.textContent='#app .hb-synced-bulletin-viewer{margin:15px 0 25px;padding:12px;border:1px solid #dce7f0;border-radius:14px;background:#f7fafd}#app .hb-synced-bulletin-title{font-weight:800;color:#2e5570;margin:0 0 12px}#app .hb-synced-bulletin-controls{display:flex;justify-content:center;align-items:center;gap:12px;margin-top:12px}#app .hb-synced-bulletin-controls button{background:white;border:1px solid #cbdce9;border-radius:8px;padding:9px 15px;color:#315779;font-weight:700;cursor:pointer}';style.textContent+='#app .hb-community-bulletin-two-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important;align-items:start}#app .hb-community-bulletin-two-grid a{display:block;width:100%;min-width:0;border:1px solid #d9e4ed;border-radius:10px;overflow:hidden;background:#fff}#app .hb-community-bulletin-two-grid img{display:block;width:100%;height:auto;object-fit:contain} @media(max-width:600px){#app .hb-community-bulletin-two-grid{gap:8px!important}}';style.textContent+='#app #hb-community-synced-bulletin .hb-bulletin-history-intro{margin:12px 0 18px;color:#688398;font-size:14px;line-height:1.7}#app .hb-bulletin-history-entry{border:1px solid #dce7f0;border-radius:0;margin:0 0 12px;background:#fff}#app .hb-bulletin-history-entry>summary{display:flex;gap:12px;justify-content:space-between;align-items:center;padding:16px 14px;cursor:pointer;list-style:none;color:#294f69;font-weight:800;word-break:keep-all}#app .hb-bulletin-history-entry>summary::-webkit-details-marker{display:none}#app .hb-bulletin-history-entry>summary:after{content:"▾";font-size:16px;margin-left:4px}#app .hb-bulletin-history-entry[open]>summary:after{content:"▴"}#app .hb-bulletin-history-heading{flex:1;min-width:0}#app .hb-bulletin-history-count{white-space:nowrap;font-size:12px;color:#7992a5;font-weight:600}#app .hb-bulletin-history-pages{border:0;border-top:1px solid #e7eef3;background:#f7fafd;padding:12px;margin:0;border-radius:0}#app .hb-bulletin-history-pages img,#app .hb-bulletin-history-pages button{border-radius:0!important}@media(max-width:600px){#app .hb-bulletin-history-entry>summary{padding:12px 10px;gap:7px}#app .hb-bulletin-history-count{font-size:11px}#app .hb-bulletin-history-pages{padding:8px}}';
style.textContent+='#app #hb-community-synced-bulletin{border:0!important;background:transparent!important;padding:0!important}#app .hb-bulletin-archive-slide{margin:16px 0 28px;padding:16px;border:1px solid #dce7f0;border-radius:14px;background:#f7fafd}#app .hb-bulletin-archive-slide .hb-synced-bulletin-image-link{display:block;width:100%}#app .hb-bulletin-archive-slide img{display:block;width:100%;height:auto;max-height:none;object-fit:contain}';document.head.append(style);
function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;update()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load);else load();
window.addEventListener('hashchange',()=>{schedule();load()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)load()});
new MutationObserver(schedule).observe(document.getElementById('app')||document.documentElement,{childList:true,subtree:true});
setInterval(()=>{if(!document.hidden)load()},60000);
})();