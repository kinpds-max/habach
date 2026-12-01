(()=>{'use strict';
const isHome=()=>!location.hash||/^#\/?(?:home|index)?$/.test(location.hash);
const exact=t=>/^(?:새벽기도|새벽설교|새벽예배)$/.test(String(t||'').replace(/\s+/g,''));
let latest=null,pressItems=[],queued=false;
const css=document.createElement('style');css.textContent=
'#hb-press-preview{width:min(1160px,calc(100vw - 32px))!important;max-width:1160px!important;margin:28px auto!important;padding:22px 18px 26px;background:#f7fafc;border:1px solid #e2eaf2;border-radius:0!important;box-sizing:border-box;position:relative;left:50%;transform:translateX(-50%)}'+
'#hb-press-preview .hb-press-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px;flex-wrap:wrap}'+
'#hb-press-preview h2{margin:0;font-size:clamp(22px,3vw,29px);color:#244967}'+
'#hb-press-preview .hb-press-all{font-size:14px;font-weight:750;text-decoration:none;color:#2875ab}'+
'#hb-press-preview .hb-press-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}'+
'#hb-press-preview .hb-press-item{display:flex;flex-direction:column;gap:8px;padding:19px;background:#fff;border:1px solid #dce7ef;border-radius:0;text-decoration:none;min-width:0;box-shadow:none}'+
'#hb-press-preview .hb-press-meta{font-size:12px;color:#6e8498;font-weight:700}'+
'#hb-press-preview .hb-press-title{font-size:16px;font-weight:800;color:#294c67;line-height:1.5;word-break:keep-all}'+
'#hb-press-preview .hb-press-desc{font-size:12px;color:#758a9c;line-height:1.6}'+
'#hb-press-preview .hb-press-open{font-size:12px;color:#2d77a7;font-weight:750;margin-top:auto}'+
'@media(max-width:720px){#hb-press-preview .hb-press-list{grid-template-columns:repeat(2,minmax(0,1fr))}}'+
'@media(max-width:490px){#hb-press-preview .hb-press-list{grid-template-columns:1fr}#hb-press-preview{margin:18px auto!important;padding:18px 12px!important}}';
css.textContent+='#hb-press-preview summary::-webkit-details-marker{display:none}#hb-press-preview summary{list-style:none}#hb-press-preview summary>img{min-width:0}@media(max-width:490px){#hb-press-preview summary{gap:12px!important;padding:15px 2px!important}#hb-press-preview summary>img{width:112px!important;min-width:112px!important;aspect-ratio:4/3}#hb-press-preview .hb-press-head h2{font-size:clamp(21px,5vw,26px)}}';
document.head.append(css);
async function refreshData(){
 try{
  const r=await fetch('/assets/official-video-albums.json',{cache:'no-store'});
  if(r.ok){const data=await r.json();const items=Array.isArray(data['sermon-8'])?data['sermon-8']:[];const valid=items.find(v=>v&&/^[A-Za-z0-9_-]{11}$/.test(v.id)&&/새벽/.test(v.title||''));if(valid){latest=valid;queue();}}
 }catch(e){console.warn('최신 새벽예배 링크 조회 실패',e)}
 try{
  const r=await fetch('/assets/church-press.json',{cache:'no-store'});
  if(r.ok){pressItems=(await r.json()).sort((a,b)=>(b.date||'').localeCompare(a.date||''));queue();}
 }catch(e){console.warn('언론보도 조회 실패',e)}
}
function dawn(){
 if(!isHome()||!latest)return;
 const heading=[...document.querySelectorAll('#app .home-six-item .home-six-label strong')].find(x=>exact(x.textContent));
 const box=heading?.closest('.home-six-item');if(!box)return;
 let card=box.querySelector('a.sermon-album-card');
 if(!card){card=document.createElement('a');card.className='sermon-album-card home-six-card';box.append(card);}
 const id=latest.id;card.href='https://www.youtube.com/watch?v='+id;card.target='_blank';card.rel='noopener noreferrer';card.dataset.video=id;card.dataset.title=latest.title;
 let thumb=card.querySelector('.sermon-album-thumb');if(!thumb){thumb=document.createElement('span');thumb.className='sermon-album-thumb';card.prepend(thumb);}
 let img=thumb.querySelector('img');if(!img){img=document.createElement('img');img.loading='lazy';thumb.prepend(img);}
 const src='https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';if(img.getAttribute('src')!==src)img.src=src;img.removeAttribute('srcset');img.alt=latest.title;
 if(!thumb.querySelector('i')){const i=document.createElement('i');i.textContent='▶';i.setAttribute('aria-hidden','true');thumb.append(i);}
 let copy=card.querySelector('.sermon-album-copy');if(!copy){copy=document.createElement('span');copy.className='sermon-album-copy';card.append(copy);}
 let label=copy.querySelector('strong');if(!label){label=document.createElement('strong');copy.append(label);}if(label.textContent!==latest.title)label.textContent=latest.title;
}
function press(){
 if(!isHome()||!pressItems.length)return;
 const app=document.querySelector('#app');if(!app||!isHome())return;
 const signature=JSON.stringify(pressItems.map(x=>[x.title,x.date,x.image,x.contentStatus,x.body,(x.images||[]).join('|')]));
 const existing=app.querySelector('#hb-press-preview');
 if(existing&&existing.dataset.pressSignature===signature)return;
 if(existing)existing.remove();
 const section=document.createElement('section');section.id='hb-press-preview';section.setAttribute('aria-label','언론 속 하늘바람교회');
 section.dataset.pressSignature=signature;
 section.style.cssText='background:#fff;border:1px solid #dce6ef;box-shadow:none;width:min(1160px,calc(100vw - 32px));max-width:1160px;border-radius:0';
 const head=document.createElement('div');head.className='hb-press-head';
 const title=document.createElement('h2');title.textContent='언론 속 하늘바람교회';
 const all=document.createElement('a');all.className='hb-press-all';all.href='#/news-press';all.textContent='전체보기 →';
 head.append(title,all);section.append(head);
 const list=document.createElement('div');list.style.cssText='border-top:2px solid #315a79';
 pressItems.forEach((item,i)=>{
  const details=document.createElement('details');details.style.cssText='border-bottom:1px solid #e0e9f1;background:#fff';details.dataset.pressIndex=String(i);details.hidden=i>=4;
  const header=document.createElement('summary');header.style.cssText='display:flex;align-items:center;gap:16px;padding:16px 4px;cursor:pointer;color:#284f6d;min-width:0';

  const copy=document.createElement('span');copy.style.cssText='display:flex;flex-direction:column;gap:4px;min-width:0;flex:1';
  const strong=document.createElement('strong');strong.textContent=item.title;strong.style.cssText='font-size:clamp(15px,2.6vw,18px);line-height:1.5;word-break:keep-all;overflow-wrap:anywhere';
  const meta=document.createElement('small');meta.textContent=item.source+' · '+(item.date?item.date.replaceAll('-','.'):'원문 확인 필요');meta.style.cssText='color:#7890a3;font-size:clamp(12px,1.8vw,14px)';
  copy.append(strong,meta);
  if(item.image){const thumb=document.createElement('img');thumb.src=item.image;thumb.alt=item.imageAlt||item.title||'보도자료 사진';thumb.loading=i<4?'eager':'lazy';thumb.decoding='async';if(i<2)thumb.fetchPriority='high';thumb.onerror=()=>{thumb.onerror=null;thumb.style.background='#edf3f7';thumb.alt='기사 사진을 불러올 수 없습니다';};thumb.style.cssText='width:clamp(112px,22vw,174px);aspect-ratio:4/3;height:auto;border-radius:10px;object-fit:cover;flex:0 0 auto';header.append(thumb)}else if(item.contentStatus==='pending-source'){const placeholder=document.createElement('span');placeholder.textContent='📰';placeholder.setAttribute('aria-label','기사 이미지 미확보');placeholder.style.cssText='display:grid;place-items:center;background:#edf3f7;color:#58758a;font-size:36px;width:clamp(112px,22vw,174px);aspect-ratio:4/3;border-radius:10px;flex:0 0 auto';header.append(placeholder)}
  header.append(copy);
  const body=document.createElement('div');body.style.cssText='padding:14px 14px 22px;font-size:clamp(14px,2.1vw,16px);line-height:1.85;color:#435f72;background:#f8fbfe;min-width:0;overflow-wrap:anywhere';
  if(item.galleryTitle){const heading=document.createElement('h3');heading.textContent=item.galleryTitle;heading.style.cssText='margin:18px 0 14px;color:#244d69;font-size:clamp(16px,2.6vw,20px);font-weight:800';body.append(heading)}
  {const gallery=Array.isArray(item.images)&&item.images.length?item.images:(item.image?[item.image]:[]);gallery.forEach((src,i)=>{const fig=document.createElement('figure');fig.style.cssText='margin:12px auto 20px;max-width:680px';const img=document.createElement('img');img.src=src;img.alt=i===0?(item.imageAlt||item.title||'보도자료 사진'):(item.title||'보도자료 사진')+' 사진 '+(i+1);img.loading='lazy';img.style.cssText='display:block;width:100%;height:auto;object-fit:contain;border-radius:12px';fig.append(img);const text=Array.isArray(item.imageCaptions)?item.imageCaptions[i]:'';if(text){const cap=document.createElement('figcaption');cap.textContent=text;cap.style.cssText='margin:6px 0 0;text-align:center;color:#7890a3;font-size:12px';fig.append(cap)}body.append(fig)})}
  for(const paragraph of String(item.body||item.summary||'기사 내용을 준비 중입니다.').split(/\n\s*\n/)){
   const p=document.createElement('p');p.textContent=paragraph;p.style.cssText='margin:0 0 12px;white-space:pre-wrap';body.append(p);
  }
  if(/^https?:\/\//.test(item.url||'')){const original=document.createElement('a');original.href=item.url;original.target='_blank';original.rel='noopener noreferrer';original.textContent='기사 원문 보기 ↗';original.style.cssText='display:inline-block;margin-top:8px;color:#286e9e;font-weight:800;text-decoration:underline;text-underline-offset:3px';body.append(original);}
  details.append(header,body);list.append(details);
 });
 section.append(list);
 if(pressItems.length>4){
  const btn=document.createElement('button');
  btn.type='button';btn.className='hb-home-press-more';
  btn.style.cssText='display:block;margin:18px auto 0;padding:12px 24px;border:1px solid #b5ccdd;border-radius:10px;background:white;color:#275574;font-weight:800;cursor:pointer;min-height:44px';
  let visible=4;
  const render=()=>{
   list.querySelectorAll('details[data-press-index]').forEach(row=>{row.hidden=Number(row.dataset.pressIndex)>=visible});
   btn.textContent=visible>=pressItems.length?'접기 ▴':'보도자료 더보기 ('+(pressItems.length-visible)+'건) ▾';
  };
  btn.addEventListener('click',()=>{visible=visible>=pressItems.length?4:Math.min(pressItems.length,visible+4);render()});
  render();section.append(btn);
 }
 const headings=[...app.querySelectorAll('h2,h3,h4')];
 const schedule=headings.find(h=>/월간\s*교회일정|교회일정/.test(h.textContent||''));
 const bulletin=headings.find(h=>/이번\s*주\s*교회\s*주보/.test(h.textContent||''));
 const poster=document.querySelector('.hb-mbmc-footer-banner')||document.querySelector('#hb-vision-2027');
 if(poster&&app.contains(poster)){
  let insertion=poster;
  for(let node=poster.parentElement,depth=0;node&&node!==app&&depth<7;node=node.parentElement,depth++){
   if(node.querySelector('#hb-home-naver-blog,#hb-home-cafe-preview,#hb-new-worship-2026'))break;
   if(node.matches('section,.card,[class*="banner"]'))insertion=node;
  }
  insertion.insertAdjacentElement('beforebegin',section);
 }else{
  // If the footer poster lives outside #app, the end of #app is immediately above it.
  app.append(section);
 }
}
function apply(){
 const oldPreview=document.getElementById('hb-press-preview');
 if(!isHome()){
  if(oldPreview)oldPreview.remove();
  return;
 }
 // Home video cards are managed by home-sunday-sermon-restore.js.
 press();
}
function queue(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;apply()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{queue();refreshData()});else{queue();refreshData()}
window.addEventListener('hashchange',queue);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshData()});
new MutationObserver(queue).observe(document.getElementById('app')||document.documentElement,{childList:true,subtree:true});
})();