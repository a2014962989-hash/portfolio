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
const base='images/';
const src='images/';
const rows=archive.rows,keys=['cat','grass','fabric','wall','wood','perfume'];
const titles=['人像换头','帐篷换色','配饰替换','挂钟指针','静物替换','商品布景'];
const names=['戴圆框眼镜的橘猫','草地上的黄色帐篷','保留格纹与金属扣','把时间定在 10 点 10 分','从咖啡杯到青梨','一整颗与半颗无花果'];
const hints=['毛发与衣领','背景保护','纹理与角度','数字与位置','明暗与投影','失败案例'];
let index=0, route=1, view=0, row;
const art=$('art'),slider=$('split');
function split(){
  const v=+slider.value;
  art.style.setProperty('--pct',v+'%');
  $('leftTag').hidden=view===0&&v<19;$('rightTag').hidden=view!==0||v>81;
  slider.setAttribute('aria-valuetext','原图占 '+Math.round(v)+'%')
}
slider.oninput=split;
function box(el,rect){
 const [x,y,w,h]=rect;
 Object.assign(el.style,{left:x/row.width*100+'%',top:y/row.height*100+'%',width:w/row.width*100+'%',height:h/row.height*100+'%'})
}
function draw(){
 const mode=route?'planned':'direct',item=row[mode],file=base+row.case+'-'+mode;
 const [l,t,r,b]=row.box,ratio=view===2?(r-l)/(b-t):row.width/row.height;
 choose('view',view);choose('route',route);choose('gallery',index);
 art.style.setProperty('--ratio',ratio);art.style.setProperty('--size',Math.round(490*ratio)+'px');
 $('after').src=view===1?src+row.case+'-before.webp':file+(view===2?'-patch':'')+'.png';
 $('after').alt=names[index]+' · '+['合成结果','原图选区','模型图块','完整结果'][view];
 $('before').src=src+row.case+'-before.webp';
 $('before').hidden=$('divider').hidden=slider.hidden=view!==0;
 $('mask').hidden=$('box').hidden=view!==1;
 box($('mask'),row.rect);box($('box'),[l,t,r-l,b-t]);
 $('leftTag').textContent=['原图','蓝色选区','千问返回 · 未合成','最终成图'][view];
 split();
 $('took').textContent=item.total_s.toFixed(2)+' s';
 $('dims').textContent=row.width+'×'+row.height;
 $('download').href=file+'.png';$('download').download=row.case+'-'+mode+'.png';
 $('advice').hidden=!route;$('advice').open=false;
 $('plan').textContent=row.planned.advice;
 const reason=row.reason.replace(/[XY]/g,k=>row.labels[k]==='direct'?'直调方案':'双模型方案');
 const rate=(100*item.before_blend.over_8/item.before_blend.pixels).toFixed(1);
 $('status').textContent=['看这里 · '+hints[index],'实线内修改，虚线内取景','模型图块 · '+(r-l)+' × '+(b-t),'原尺寸合成 · 圈外逐像素核对'][view];
 $('reason').textContent=[reason,'蓝色矩形是实际选区。局绘把周围背景一起裁出，交给千问作为光照和纹理参考。切换到「模型返回」看它改了什么。',
 '按输入尺寸对齐后，图块中圈外有 '+rate+'% 的像素至少一个颜色通道变化超过 8 级。局绘会丢弃这些圈外改动。', '在选区内侧做平滑过渡，再贴回原图。此图有 '+item.after_blend.pixels.toLocaleString('zh-CN')+' 个圈外像素，全部与标准化原图一致。'][view]
}
function select(i){
 index=i;row=rows.find(r=>r.case===keys[i]);slider.value=50;
 $('name').textContent=names[i];$('prompt').textContent=row.prompt;draw()
}
function jump(i,which=0,model=1){
 route=model;view=which;select(i);
 const b=all('#gallery button')[i];$('gallery').scrollLeft=b.offsetLeft-$('gallery').offsetLeft-14;
 $('demo').scrollIntoView({block:'start'})
}
all('#route button').forEach((b,i)=>b.onclick=()=>{route=i;if(view===1)view=0;draw()});
all('#view button').forEach((b,i)=>b.onclick=()=>{view=i;slider.value=50;draw()});
$('rawDemo').onclick=()=>jump(1,2,0);
$('finalDemo').onclick=()=>jump(1,3,0);
$('problem').onclick=()=>jump(5);
$('next').onclick=()=>jump((index+1)%keys.length,0,route);
gallery(keys.map((k,i)=>['thumbs/'+k+'.jpg',titles[i],hints[i]]),select);
function band(i){
 choose('band',i);
 const pair=i?[5.97,3.57]:[5.712,.677];
 bars('bars',[['直接贴回',pair[0],pair[0],true],['内侧过渡',pair[1],pair[1]]],6)
}
all('#band button').forEach((b,i)=>b.onclick=()=>band(i));band(0);
drawSteps(codeExamples);
