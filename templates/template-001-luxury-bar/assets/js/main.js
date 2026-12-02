// T001 main.js — 手機選單 / 吸頂 / 酒單切換 / 引言輪播 / 表單假送出 / 回頂部 / 進場動畫
(function(){
  const head=document.querySelector('.site-head');
  const toTop=document.getElementById('toTop');
  window.addEventListener('scroll',()=>{
    const y=window.scrollY;
    if(head) head.classList.toggle('scrolled',y>30);
    if(toTop) toTop.style.display=y>600?'block':'none';
  },{passive:true});
  if(toTop) toTop.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});

  const burger=document.getElementById('burger');
  const drawer=document.getElementById('drawer');
  if(burger&&drawer){
    burger.onclick=()=>drawer.classList.add('open');
    drawer.querySelector('.drawer-bg').onclick=()=>drawer.classList.remove('open');
    drawer.querySelector('.drawer-close').onclick=()=>drawer.classList.remove('open');
    drawer.querySelectorAll('a').forEach(a=>a.onclick=()=>drawer.classList.remove('open'));
  }

  const loader=document.getElementById('loader');
  window.addEventListener('load',()=>setTimeout(()=>loader&&loader.classList.add('done'),500));
  setTimeout(()=>loader&&loader.classList.add('done'),2200);

  // 酒單切換
  const tabs=document.querySelectorAll('.menu-tabs button');
  const dishes=document.querySelectorAll('.dish');
  tabs.forEach(b=>b.onclick=()=>{
    tabs.forEach(x=>x.classList.remove('active')); b.classList.add('active');
    const c=b.dataset.cat;
    dishes.forEach(d=>d.style.display=(c==='all'||d.dataset.cat===c)?'grid':'none');
  });

  // 引言輪播
  const quotes=[
    {t:'「坐在吧台看他搖雪克杯，比看電影還療癒。那杯煙燻楓糖，我到現在還記得。」',w:'常客 · 陳小姐 — 回訪 12 次'},
    {t:'「包場求婚那晚，燈光、音樂、酒都剛剛好。她說好，全場都在鼓掌。」',w:'包場客人 · 林先生 — 2026 春'},
    {t:'「不勸酒、不吵雜，想安靜喝一杯，這裡是信義少數能做到的。」',w:'威士忌同好 · Ken — 每月報到'}
  ];
  let qi=0; const qT=document.getElementById('qText'), qW=document.getElementById('qWho'), dots=document.getElementById('qDots');
  function showQ(i){
    qi=i; if(!qT) return;
    qT.style.opacity=0; setTimeout(()=>{ qT.textContent=quotes[qi].t; qW.textContent=quotes[qi].w; qT.style.opacity=1; },200);
    if(dots) dots.querySelectorAll('button').forEach((d,idx)=>d.classList.toggle('active',idx===qi));
  }
  if(dots){ dots.innerHTML=quotes.map((_,i)=>`<button aria-label="評價${i+1}"></button>`).join(''); dots.querySelectorAll('button').forEach((d,i)=>d.onclick=()=>showQ(i)); }
  setInterval(()=>showQ((qi+1)%quotes.length),5200);

  // 表單假送出
  document.querySelectorAll('form[data-fake]').forEach(f=>f.addEventListener('submit',e=>{
    e.preventDefault();
    const btn=f.querySelector('button[type=submit]'); const old=btn?btn.textContent:'';
    if(btn){ btn.textContent='預約送出中…'; btn.disabled=true; }
    setTimeout(()=>{
      const msg=document.createElement('p'); msg.style.cssText='color:#eed9a3;font-size:14px;margin:10px 0 0';
      msg.textContent='已收到您的訂位需求，我們將於營業時間內以電話確認（示範用，不會真的送出）。';
      f.appendChild(msg);
      if(btn){ btn.textContent='已收到 ✓'; }
    },800);
  }));

  // 進場動畫
  const io=new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target);} }),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
})();
