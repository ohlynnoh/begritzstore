// Lucian UX/UI Prompt #019 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#019
(()=>{
let cleanup=()=>{};
window.cleanupReadingTools=()=>cleanup();
const topics=[['music','音樂與創作',/歌曲|唱歌|創作|作詞|作曲|錄音|旋律|Demo|翻唱|音樂/i],['members','成員相處',/哥哥|成員|DOHA|CHAN|LUBIN|SINI|TAEBUM|相處|初印象/i],['life','生活與興趣',/喜歡|習慣|運動|遊戲|吃|食|穿|衣|睡|興趣|寵物|電影|旅行/i]];
const check='<i aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.4l3 3 6-6.4"/></svg></i>';
window.mountReadingTools=()=>{
cleanup();const main=document.querySelector('#main'),search=main.querySelector('#qa-search');if(!search)return;
const route=location.hash.split('?')[0],isSpace=route.startsWith('#/space/'),key='begritz-reading-v1:'+route;
const sessions=[...main.querySelectorAll('[data-record-id]')],dates=[...main.querySelectorAll('[data-space-date]')];
if(!sessions.length)return;
let saved=null;try{saved=JSON.parse(localStorage.getItem(key)||'null')}catch{}
const selectedMembers=new Set(saved?.members||[]),selectedTopics=new Set(saved?.topics||[]);
let ready=false,timer,raf;
const bar=document.createElement('section');bar.className='reading-tools';bar.setAttribute('aria-label','閱讀工具');
bar.innerHTML='<div class="reading-actions"><button type="button" class="reading-reset">清除閱讀記錄</button></div><p class="reading-status" role="status"></p>';
search.closest('label').before(bar);
const status=bar.querySelector('.reading-status');
const chips=[];
if(isSpace){const filters=document.createElement('div');filters.className='ux u019 reading-filters';
const addGroup=(title,values,selection)=>{const field=document.createElement('fieldset');field.innerHTML='<legend>'+title+'</legend>';const list=document.createElement('div');list.className='u019-list';field.append(list);for(const [id,label] of values){const b=document.createElement('button');b.type='button';b.className='u019-chip';b.setAttribute('aria-pressed',String(selection.has(id)));b.innerHTML=check;b.append(document.createTextNode(label));b.onclick=()=>{selection.has(id)?selection.delete(id):selection.add(id);b.setAttribute('aria-pressed',String(selection.has(id)));filter();save();};list.append(b);chips.push([b,selection,id]);}filters.append(field);};
addGroup('成員（可多選）',window.BEGRITZ_DATA.members.map(m=>[m.id,spaceName(m)+' '+m.heart]),selectedMembers);
addGroup('主題（可多選）',topics.map(t=>[t[0],t[1]]),selectedTopics);
const hint=document.createElement('p');hint.className='reading-filter-note';hint.textContent='同列選項符合任一項即可；成員與主題會交叉篩選。主題依問答關鍵字比對。';filters.append(hint);
const clear=document.createElement('button');clear.type='button';clear.className='reading-clear';clear.textContent='清除篩選';clear.onclick=()=>{selectedMembers.clear();selectedTopics.clear();chips.forEach(([b])=>b.setAttribute('aria-pressed','false'));search.value='';search.dispatchEvent(new Event('input',{bubbles:true}));};filters.append(clear);bar.append(filters);}
function filter(){const query=search.value.trim().toLowerCase();let total=0;for(const session of sessions){const r=window.BEGRITZ_DATA.records.find(r=>r.id===session.dataset.recordId);const memberOK=!isSpace||!selectedMembers.size||r.members.some(m=>selectedMembers.has(m));let hits=0;for(const q of session.querySelectorAll('[data-qa-question]')){const text=q.textContent;const topicOK=!isSpace||!selectedTopics.size||topics.some(([id,,re])=>selectedTopics.has(id)&&re.test(text));const match=memberOK&&topicOK&&(!query||text.toLowerCase().includes(query));q.dataset.readingMatch=String(match);if(match)hits++;}total+=hits;}window.refreshArchiveQA?.();main.querySelector('#qa-empty').hidden=total>0;status.textContent=(isSpace?'符合 '+total+' 則問答。':'')+' 閱讀進度僅儲存在此瀏覽器。';}
function save(){if(!ready)return;const open=sessions.map(s=>({id:s.dataset.recordId,questions:[...s.querySelectorAll('[data-qa-question]')].flatMap((q,i)=>q.classList.contains('open')?[i]:[])}));const data={y:window.scrollY,query:search.value,members:[...selectedMembers],topics:[...selectedTopics],dates:dates.filter(d=>d.classList.contains('open')).map(d=>d.querySelector('[data-record-id]')?.dataset.recordId),open};try{localStorage.setItem(key,JSON.stringify(data))}catch{status.textContent='此瀏覽器無法儲存閱讀進度。';}}
const schedule=()=>{clearTimeout(timer);timer=setTimeout(save,180);};
const input=()=>{filter();schedule();};search.addEventListener('input',input);main.addEventListener('click',schedule);window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('pagehide',save);
bar.querySelector('.reading-reset').onclick=()=>{saved=null;ready=false;try{localStorage.removeItem(key)}catch{};selectedMembers.clear();selectedTopics.clear();chips.forEach(([b])=>b.setAttribute('aria-pressed','false'));search.value='';search.dispatchEvent(new Event('input',{bubbles:true}));for(const d of main.querySelectorAll('.u424-it'))d.archiveSetOpen?.(false);window.scrollTo(0,0);ready=true;status.textContent='已清除這一頁的閱讀記錄。';};
// Restore synchronously after native accordion controls have mounted; scroll after layout.
if(saved&&!location.hash.includes('?')){main.classList.add('reading-restoring');search.value=saved.query||'';search.dispatchEvent(new Event('input',{bubbles:true}));for(const d of dates)d.archiveSetOpen?.(saved.dates?.includes(d.querySelector('[data-record-id]')?.dataset.recordId)||false);for(const s of sessions){const old=saved.open?.find(x=>x.id===s.dataset.recordId);[...s.querySelectorAll('[data-qa-question]')].forEach((q,i)=>q.archiveSetOpen?.(old?.questions?.includes(i)||false));}}
filter();raf=requestAnimationFrame(()=>{if(saved&&!location.hash.includes('?')){void main.offsetHeight;window.scrollTo({top:saved.y||0,behavior:'instant'});main.classList.remove('reading-restoring');status.textContent='已接續上次閱讀位置。'+status.textContent;}ready=true;});
cleanup=()=>{save();cancelAnimationFrame(raf);clearTimeout(timer);search.removeEventListener('input',input);main.removeEventListener('click',schedule);window.removeEventListener('scroll',schedule);window.removeEventListener('pagehide',save);document.documentElement.classList.remove('reading-focused');cleanup=()=>{};};
};
})();
