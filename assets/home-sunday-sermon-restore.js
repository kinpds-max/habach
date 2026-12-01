(()=>{'use strict';
const types={'교회영상':'sermon-6','주일설교':'sermon-1','새벽설교':'sermon-8','수요설교':'sermon-2','금요설교':'sermon-7','찬양영상':'sermon-4'};
const officialKey=k=>k==='sermon-7'?'friday-evening':k;
let feed={},rows={},queued=false,seq=0;
const videoId=id=>typeof id==='string'&&/^[A-Za-z0-9_-]{11}$/.test(id);
const date=v=>{const m=String(v?.title||'').match(/(20\d{2})\s*[.\-년]\s*(\d{1,2})\s*[.\-월]\s*(\d{1,2})/);return m?m[1]+'-'+m[2].padStart(2,'0')+'-'+m[3].padStart(2,'0'):''};
const day=t=>{const d=new Date(t);return Number.isFinite(+d)?new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(d):''};
const valid=(k,v)=>v&&videoId(v.id)&&typeof v.title==='string'&&v.title.trim()&&(k!=='sermon-7'||(/금요\s*(?:강청\s*기도회|철야|예배|설교|기도회)|철야\s*(?:기도회|예배)/.test(v.title)&&!/새벽/.test(v.title)));
function choose(key,label){
 const candidates=(feed[officialKey(key)]||[]).filter(v=>valid(key,v)).slice().sort((a,b)=>date(b).localeCompare(date(a)));
 const official=candidates[0],row=rows[key];if(!row)return official;
 const known=candidates.find(v=>v.id===row.youtube_id);
 // Reject conflicting automated classifications, but retain explicit administrator selections.
 const manual=row.title===label||(+new Date(row.published_at)-+new Date(row.created_at)>60000);
 const conflict=Object.values(types).some(k=>k!==key&&(feed[officialKey(k)]||[]).some(v=>v.id===row.youtube_id));
 if(conflict&&!known&&!manual)return official;
 if(!manual&&!official)return row.title===label?{id:row.youtube_id,title:row.title}:undefined;
 if(known&&official&&known.id===official.id)return official;
 if(!manual&&official&&date(official)>=date(row))return official;
 if(manual&&official&&date(official)>day(row.published_at))return official;
 return {id:row.youtube_id,title:known?.title||row.title||label};
}
function apply(){
 if(!/^#\/?(?:home|index)?$/.test(location.hash||'#'))return;
 const labels=document.querySelectorAll('#app .home-six-item .home-six-label strong');
 for(const heading of labels){
  const label=heading.textContent.trim(),key=types[label];if(!key)continue;
  const latest=choose(key,label);
  if(!latest)continue;
  const box=heading.closest('.home-six-item');
  if(!box)continue;
  let card=box.querySelector('a.sermon-album-card');
  if(!card){
   card=document.createElement('a');
   card.className='sermon-album-card home-six-card';
   card.target='_blank';card.rel='noopener noreferrer';
   box.appendChild(card);
  }
  card.href='https://www.youtube.com/watch?v='+latest.id;
  card.dataset.video=latest.id;card.dataset.title=latest.title;
  card.target='_blank';card.rel='noopener noreferrer';
  let thumb=card.querySelector('.sermon-album-thumb');
  if(!thumb){thumb=document.createElement('span');thumb.className='sermon-album-thumb';card.prepend(thumb)}
  let img=thumb.querySelector('img');
  if(!img){img=document.createElement('img');img.loading='lazy';thumb.prepend(img)}
  if(!img.src.includes('/'+latest.id+'/'))img.src='https://i.ytimg.com/vi/'+latest.id+'/hqdefault.jpg';
  img.alt=latest.title+' 미리보기';
  if(!thumb.querySelector('i')){const icon=document.createElement('i');icon.setAttribute('aria-hidden','true');icon.textContent='▶';thumb.append(icon)}
  let copy=card.querySelector('.sermon-album-copy');
  if(!copy){copy=document.createElement('span');copy.className='sermon-album-copy';card.append(copy)}
  let titleNode=copy.querySelector('strong');
  if(!titleNode){titleNode=document.createElement('strong');copy.append(titleNode)}
  if(titleNode.textContent!==latest.title)titleNode.textContent=latest.title;
 }
}
function queue(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;apply()})}
async function refresh(){
 const token=++seq;
 const official=fetch('/assets/official-video-albums.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()});
 const database=(async()=>{
 const cfg=window.HABACH_CONFIG||{};if(!window.supabase||!cfg.supabaseUrl||!cfg.supabasePublishableKey)throw Error('database unavailable');
 const sb=window.supabase.createClient(cfg.supabaseUrl,cfg.supabasePublishableKey);
 const pairs=await Promise.all(Object.values(types).map(async key=>{const {data,error}=await sb.from('church_posts').select('youtube_id,title,published_at,created_at').eq('section_key',key).eq('published',true).not('youtube_id','is',null).order('published_at',{ascending:false}).limit(1);return [key,error?null:data?.[0]||null]}));
 return Object.fromEntries(pairs.filter(([k,v])=>v&&videoId(v.youtube_id)));
 })();
 const [f,d]=await Promise.allSettled([official,database]);if(token!==seq)return;
 if(f.status==='fulfilled')feed=f.value;
 if(d.status==='fulfilled')rows={...rows,...d.value};
 queue();
}

refresh();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
addEventListener('hashchange',()=>{queue();refresh()});
new MutationObserver(queue).observe(document.getElementById('app')||document.documentElement,{childList:true,subtree:true});
})();