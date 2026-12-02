(function(){const b=document.getElementById('burger'),d=document.getElementById('drawer');if(b&&d){b.onclick=()=>d.classList.add('open');d.querySelector('.drawer-bg').onclick=()=>d.classList.remove('open');d.querySelector('.drawer-close').onclick=()=>d.classList.remove('open');}
const t=document.getElementById('toTop');addEventListener('scroll',()=>{t.style.display=scrollY>600?'block':'none'},{passive:true});t.onclick=()=>scrollTo({top:0,behavior:'smooth'});
document.querySelectorAll('form[data-fake]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const p=document.createElement('p');p.style.color='#6b4e3e';p.textContent='已收到預約諮詢，我們將以 Line/電話聯繫（示範）。';f.appendChild(p);}));
const l=document.getElementById('loader');if(l){setTimeout(()=>l.style.display='none',600);}})();
