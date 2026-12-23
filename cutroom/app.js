'use strict';
const $=id=>document.getElementById(id);
const all=q=>Array.from(document.querySelectorAll(q));
const pressed=(e,on)=>e.setAttribute('aria-pressed',String(on));
function choose(group,i){all('#'+group+' button').forEach((b,j)=>pressed(b,i===j))}
function drawSteps(defs){
  $('steps').innerHTML=defs.map((s,i)=>`<button class="step"><span class="number">0${i+1}</span><span><b>${s[0]}</b><small>${s[1]}</small></span><svg aria-hidden="true"><use href="#forward"/></svg></button>`).join('');
  function step(i){
    choose('steps',i);
    const [,,path,source,note]=defs[i];
    $('path').textContent=path;$('snippet').textContent=source;$('note').textContent=note;
  }
  all('.step').forEach((el,i)=>el.onclick=()=>step(i));step(0);
  $('copy').onclick=async()=>{
    try{await navigator.clipboard.writeText($('snippet').textContent);$('copy').textContent='已复制'}
    catch{const r=document.createRange();r.selectNodeContents($('snippet'));getSelection().removeAllRanges();getSelection().addRange(r);$('copy').textContent='已选中'}
    setTimeout(()=>$('copy').textContent='复制代码',1500)
  }
}
function gallery(cards,select){
  $('gallery').innerHTML=cards.map(([img,title,sub])=>`<button><img src="${img}" alt=""><span><b>${title}</b><small>${sub}</small></span></button>`).join('');
  all('#gallery button').forEach((b,i)=>b.onclick=()=>{
    choose('gallery',i);select(i);
    $('gallery').scrollLeft=b.offsetLeft-$('gallery').offsetLeft-16
  });
  choose('gallery',0);select(0)
}
function bars(target,items,scale=100){
  $(target).innerHTML=items.map(([name,n,val,light])=>`<div class="barRow"><span>${name}</span><span class="bar"><i class="${light?'pale':''}" style="width:${n*100/scale}%"></i></span><strong>${val}</strong></div>`).join('')
}
function highlight(){
  let i=window.innerHeight+scrollY>=document.documentElement.scrollHeight-12?2:$('results').getBoundingClientRect().top<120?2:$('build').getBoundingClientRect().top<120?1:0;
  all('nav a').forEach((a,j)=>a.classList.toggle('active',i===j))
}
window.addEventListener('scroll',highlight,{passive:true});
window.addEventListener('load',highlight);
const items=archive.examples, movie=$('movie');
let item,hit,index,original=true;
const introductions={
  safari:'同一处鸟巢，亲鸟衔着食物落下，喂过雏鸟后又抬头张望。试着找出其中一个动作。',
  interview:'这段访谈从企业管理谈到制造成本和海外投资。选择一个问题，听记者提问和曹德旺的完整回答。',
  recipe:'从切豆腐、备牛肉到勾芡出锅，先看整道菜的做法，再选择想单独回看的步骤。',
  tokyo:'镜头始终对着涩谷路口。留意车流、人群和广告屏在同一画面里的变化。',
  kitchen:'从量水煮饭到下锅翻炒，先看完整过程，再选出想回看的动作。'
};
function stamp(s,ms=false){
  const t=Math.round(s*1000);
  return [Math.floor(t/60000),Math.floor(t/1000)%60].map(n=>String(n).padStart(2,'0')).join(':')+(ms?'.'+String(t%1000).padStart(3,'0'):'')
}
const start=()=>hit.range.startMs/1000;
const end=()=>hit.range.endMs/1000;
function updateCaption(){
  const time=movie.currentTime+(original?0:start());
  const cue=item.captions?.findLast(c=>c[0]<=time);
  const show=cue?.[1] && $('cc').getAttribute('aria-pressed')==='true';
  $('caption').hidden=!show;
  $('caption').textContent=show?cue[1]:'';
}
$('cc').onclick=()=>{pressed($('cc'),$('cc').getAttribute('aria-pressed')!=='true');updateCaption()};
const duration=()=>Number.isFinite(movie.duration)?movie.duration:original?item.duration:end()-start();
function sync(){
  updateCaption();
  const t=movie.currentTime||0;
  $('elapsed').textContent=stamp(t);$('total').textContent=stamp(duration());
  $('seek').value=Math.round(1000*t/duration());
  $('cursor').style.left=Math.min(99.7,100*(original?t:Math.min(end(),t+start()))/item.duration)+'%';
  $('play').hidden=!movie.paused;
  $('toggle').innerHTML=movie.paused?$('play').innerHTML:'<svg viewBox="0 0 24 24"><path d="M8 5v14m8-14v14" style="stroke-width:4"/></svg>';
}
function play(){movie.play().catch(e=>{if(e.name!=='AbortError')$('problem').hidden=false})}
function video(full,at=0,go=false){
  movie.pause();original=full;
  choose('versions',full?0:1);$('problem').hidden=true;
  $('badge').textContent=(full?'原片':'成片')+' · '+(item.lines?'现场原声':'无声画面');
  $('audio').hidden=!item.lines;$('cc').hidden=!item.captions;
  movie.setAttribute('aria-label',item.title+' · '+(full?'原片':'成片'));
  movie.poster=full?'stills/source-'+item.key+'.jpg':'stills/'+item.key+index+'.jpg?v=2';
  const next=full?'clips/source-'+item.key+'.mp4?v=2':$('save').getAttribute('href');
  movie.preload=go?'auto':'metadata';
  const changed=movie.getAttribute('src')!==next || movie.error;
  if(changed)movie.src=next;
  if(at || !changed)movie.currentTime=at;
  sync();if(go)play()
}
function query(i,go=true){
  index=i;hit=item.results[i];choose('queries',i);
  $('region').hidden=$('jump').hidden=$('save').hidden=false;
  $('playLabel').textContent='播放成片';
  $('mark').textContent='成片在原片中的位置';
  $('region').style.left=100*start()/item.duration+'%';
  $('region').style.width=100*(end()-start())/item.duration+'%';
  $('timecode').textContent=stamp(start(),true)+' – '+stamp(end(),true);
  $('match').textContent=hit.frame?'画面命中 · '+stamp(hit.frame/1000,true):(item.key==='interview'?'完整问答':'完整步骤')+' · '+stamp(start(),true);
  $('quote').textContent=hit.note || 'Chinese-CLIP 将描述与视频帧做相似度匹配，再按命中位置截取片段。';
  $('jump').textContent=hit.frame?'定位到命中画面 →':'在原片中从头听这段 →';
  $('length').textContent=(end()-start()).toFixed(2)+' s';
  $('save').href='clips/'+item.key+i+'.mp4?v=2';$('save').download=item.title+'-'+hit.q+'.mp4';
  video(false,0,go)
}
function change(i){
  item=items[i];$('title').textContent=item.title;
  $('kind').textContent=item.lines?'段落检索':'视觉检索';
  $('strip').style.backgroundImage='url(stills/'+item.key+'-film.jpg?v=2)';
  $('end').textContent=stamp(item.duration,true);
  $('queries').innerHTML=item.queries.map((s,n)=>`<button class="question"><span>0${n+1}</span>${s}<svg><use href="#forward"/></svg></button>`).join('');
  all('.question').forEach((b,j)=>b.onclick=()=>query(j));
  index=-1;hit=null;choose('queries',-1);
  $('region').hidden=$('jump').hidden=$('save').hidden=true;
  $('save').removeAttribute('href');
  $('mark').textContent='原片全长';
  $('timecode').textContent='00:00 – '+stamp(item.duration);
  $('match').textContent='原片简介';
  $('length').textContent=stamp(item.duration);
  $('quote').textContent=introductions[item.key];
  $('playLabel').textContent='播放第一条成片';
  video(true)
}
movie.onerror=()=>{$('problem').hidden=false};
['play','pause','loadedmetadata','timeupdate','ended','seeked'].forEach(n=>movie.addEventListener(n,sync));
movie.onclick=$('play').onclick=$('toggle').onclick=()=>movie.paused?play():movie.pause();
$('seek').oninput=e=>{movie.currentTime=duration()*e.target.value/1000};
$('audio').onclick=()=>{movie.muted=!movie.muted;$('audio').style.opacity=movie.muted?.45:1;$('audio').ariaLabel=movie.muted?'取消静音':'静音'};
$('full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else if($('player').requestFullscreen)$('player').requestFullscreen();else if(movie.webkitEnterFullscreen)movie.webkitEnterFullscreen()};
all('#versions button').forEach((b,i)=>b.onclick=()=>{
  if(i===0 && !original)video(true,0,!movie.paused);
  if(i===1 && original)query(hit?index:0);
});
$('playClip').onclick=()=>query(hit?index:0);
$('jump').onclick=()=>video(true,hit.frame?hit.frame/1000:start(),true);
$('strip').onclick=e=>{
 const box=$('strip').getBoundingClientRect(),t=e.detail?Math.max(0,Math.min(1,(e.clientX-box.left)/box.width))*item.duration:(hit?start():0);
 video(true,t,true)
};
gallery(items.map(it=>['stills/'+it.key+'0.jpg?v=2',it.kind,stamp(it.duration)+' · '+(it.lines?'原声':'画面')]),change);
const trace=archive.agent.results;
const names={find_segments:'检索片段',read_context:'核对上下文',get_video_duration:'核算时长',submit_edit_plan:'提交草稿','submit_edit_plan:rejected':'草稿被拒'};
$('task').innerHTML=trace.map(r=>`<option value="${r.Task}">#${String(r.Task).padStart(2,'0')} · ${r.NoEvidence?'无匹配':r.Selected.length>1?'双段组合':'单段定位'}　${r.prompt.slice(0,13)}…</option>`).join('');
function showTask(id){
  const r=trace[Number(id)-1];$('task').value=r.Task;
  $('request').textContent=r.prompt;
  $('tools').innerHTML=r.Tools.map((t,i)=>`<span title="${t}">${i+1}　${names[t]}</span>`).join('');
  $('picked').innerHTML='<b>'+r.Calls+' 次模型请求 · '+(r.NoEvidence?'证据不足，未提交草稿':'选中 '+r.Selected.join(' → '))+'</b>'+r.citations.map(c=>'<p>'+c+'</p>').join('')
}
$('task').onchange=e=>showTask(e.target.value);showTask(12);
$('seeTask').onclick=()=>{showTask(20);$('task').focus({preventScroll:true});$('task').closest('.trace').scrollIntoView({block:'center'})};
const hitTable=[['原关键词',36,2],['纯向量',31,25],['原关键词 + 向量',36,25],['BM25',36,28],['BM25 + 向量',36,31]];
function rank(i){
  choose('ranking',i);bars('hits',hitTable.map((a,j)=>{const n=i?a[i]:a[1]+a[2],rate=100*n/(i?36:72);return [a[0],rate,rate.toFixed(1)+'%',j!==2]}))
}
all('#ranking button').forEach((b,i)=>b.onclick=()=>rank(i));rank(0);
bars('stop',[['改动前',12,'12 次',true],['改动后',3,'3 次']],12);
$('credits').innerHTML=items.map(it=>'<p><strong>'+it.title+'</strong><br>'+it.parts.map(([id,s,len])=>{
 const a=archive.sources[id];const license=a.license.startsWith('CC BY-SA')?'by-sa/2.0/':a.license.startsWith('CC BY')?'by/3.0/':null;
 const href=license?'https://creativecommons.org/licenses/'+license:a.license.startsWith('CC0')?'https://creativecommons.org/publicdomain/zero/1.0/':a.page+'#Licensing';
 return `<a href="${a.page}" target="_blank" rel="noopener">${a.author} ↗</a>　${s}–${Number((s+len).toFixed(2))} s　<a href="${href}" target="_blank" rel="noopener">${a.license}</a>`
}).join('<br>')+'</p>').join('');
drawSteps(codeExamples);

function showCredits(){
 if(location.hash==='#creditsLink') $('creditsLink').open=true;
}
window.addEventListener('hashchange',showCredits);
showCredits();
