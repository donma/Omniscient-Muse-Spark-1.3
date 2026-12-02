function getTemplateTags(template) {
  if (Array.isArray(template.tags)) {
    return template.tags;
  }
  if (template.tags && typeof template.tags === 'object') {
    return Object.values(template.tags).flat().filter(Boolean);
  }
  return [];
}

const FALLBACK_DATA = [
  {
    "id": "template-001",
    "slug": "luxury-bar",
    "name": "微醺黑金 · Luxury Bar",
    "description": "黑金沉浸式酒吧網站示範資料。",
    "industryCategory": "餐飲甜點",
    "colorTheme": "黑金低光源",
    "backgroundMode": "dark",
    "layoutType": "大圖沉浸式 Hero",
    "previewImage": "assets/img/previews/template-001.jpg",
    "demoUrl": "templates/template-001-luxury-bar/index.html",
    "zipUrl": "downloads/template-001-luxury-bar.zip",
    "hasZip": false,
    "promptUrl": "templates/template-001-luxury-bar/prompt.md",
    "pageCount": 12,
    "imageRich": true,
    "tags": ["餐飲甜點", "深色底", "大圖沉浸式 Hero"]
  },
  {
    "id": "template-006",
    "slug": "ai-saas",
    "name": "流線智能 · AI SaaS",
    "description": "深色 Bento SaaS 示範資料。",
    "industryCategory": "科技商務",
    "colorTheme": "深色科技漸層",
    "backgroundMode": "dark",
    "layoutType": "Bento Grid 現代資訊版",
    "previewImage": "assets/img/previews/template-006.jpg",
    "demoUrl": "templates/template-006-ai-saas/index.html",
    "zipUrl": "downloads/template-006-ai-saas.zip",
    "hasZip": false,
    "promptUrl": "templates/template-006-ai-saas/prompt.md",
    "pageCount": 12,
    "imageRich": true,
    "tags": ["科技商務", "深色底", "Bento Grid"]
  },
  {
    "id": "template-013",
    "slug": "beauty-studio",
    "name": "奶茶肌 · Beauty Studio",
    "description": "奶茶色美業示範資料。",
    "industryCategory": "美妝美業",
    "colorTheme": "奶茶柔和",
    "backgroundMode": "light",
    "layoutType": "左右分割 Split Layout",
    "previewImage": "assets/img/previews/template-013.jpg",
    "demoUrl": "templates/template-013-beauty-studio/index.html",
    "zipUrl": "downloads/template-013-beauty-studio.zip",
    "hasZip": false,
    "promptUrl": "templates/template-013-beauty-studio/prompt.md",
    "pageCount": 12,
    "imageRich": true,
    "tags": ["美妝美業", "淺色底", "左右分割"]
  }
];

let ALL_TEMPLATES = [];
if (typeof TEMPLATES_DATA !== 'undefined' && Array.isArray(TEMPLATES_DATA) && TEMPLATES_DATA.length) {
  ALL_TEMPLATES = TEMPLATES_DATA;
} else {
  ALL_TEMPLATES = FALLBACK_DATA;
}

const state = { industry: '全部', bg: '全部', layout: '全部', q: '', view: 'grid' };

function uniq(arr){ return [...new Set(arr)]; }

function initFilters(){
  const industries = uniq(ALL_TEMPLATES.map(t=>t.industryCategory).filter(Boolean));
  const layouts = uniq(ALL_TEMPLATES.map(t=>t.layoutType).filter(Boolean));
  const indWrap = document.getElementById('f-industry');
  const layWrap = document.getElementById('f-layout');
  const bgWrap = document.getElementById('f-bg');
  if(indWrap){
    indWrap.innerHTML = ['全部',...industries].map(v=>`<button class="fbtn${state.industry===v?' active':''}" data-g="industry" data-v="${v}">${v}</button>`).join('');
  }
  if(layWrap){
    layWrap.innerHTML = ['全部',...layouts].map(v=>`<button class="fbtn${state.layout===v?' active':''}" data-g="layout" data-v="${v}">${v}</button>`).join('');
  }
  if(bgWrap){
    bgWrap.innerHTML = ['全部','深色底','淺色底'].map(v=>{
      const val = v==='全部'?'全部':(v==='深色底'?'dark':'light');
      const active = state.bg===val || (state.bg==='全部'&&v==='全部');
      return `<button class="fbtn${active?' active':''}" data-g="bg" data-v="${val}" data-label="${v}">${v}</button>`;
    }).join('');
  }
  document.querySelectorAll('.fbtn').forEach(b=>{
    b.onclick = ()=>{
      const g=b.dataset.g, v=b.dataset.v;
      state[g]=v;
      initFilters(); render();
    };
  });
}

function matches(t){
  if(state.industry!=='全部' && t.industryCategory!==state.industry) return false;
  if(state.bg!=='全部' && t.backgroundMode!==state.bg) return false;
  if(state.layout!=='全部' && t.layoutType!==state.layout) return false;
  if(state.q){
    const q=state.q.toLowerCase();
    const hay=[t.name,t.description,t.industry,t.industryCategory,t.colorTheme,t.layoutType,...getTemplateTags(t)].join(' ').toLowerCase();
    if(!hay.includes(q)) return false;
  }
  return true;
}

function fallbackPreview(t){
  const map={
    'template-001':'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1200&auto=format&fit=crop',
    'template-006':'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop',
    'template-013':'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1200&auto=format&fit=crop',
    'template-019':'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1200&auto=format&fit=crop'
  };
  return map[t.id] || ('https://picsum.photos/seed/'+t.id+'/800/500');
}

function render(){
  const grid=document.getElementById('cards');
  if(!grid) return;
  const list=ALL_TEMPLATES.filter(matches);
  document.getElementById('resultCount').textContent=`共 ${list.length} 套 · 每套 12 頁 · 合計 ${list.length*12} 頁`;
  document.getElementById('statTotal').textContent=ALL_TEMPLATES.length;
  document.getElementById('statDark').textContent=ALL_TEMPLATES.filter(t=>t.backgroundMode==='dark').length;
  document.getElementById('statLight').textContent=ALL_TEMPLATES.filter(t=>t.backgroundMode==='light').length;
  grid.className='grid'+(state.view==='list'?' list':'');
  grid.innerHTML=list.map(t=>{
    const tags=getTemplateTags(t);
    const shown=tags.slice(0,4).map(x=>`<span>${x}</span>`).join('');
    const bgLabel=t.backgroundMode==='dark'?'深色底':'淺色底';
    return `<article class="card">
      <div class="card-media">
        <img src="${t.previewImage}" alt="${t.name} 預覽圖" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'" />
        <div class="fallback" style="display:none"><div><b>${t.name}</b><span>${t.layoutType} · ${t.colorTheme}</span></div></div>
        <div class="badges"><span class="badge">${t.id.replace('template-','T')}</span><span class="badge">${bgLabel}</span><span class="badge light">12 Pages</span></div>
      </div>
      <div class="card-body">
        <div class="card-kicker">${t.industryCategory} · ${t.colorTheme}</div>
        <h3>${t.name}</h3>
        <p class="desc">${t.description||''}</p>
        <div class="meta"><span>${t.layoutType||''}</span>${shown}</div>
        <div class="card-foot">
          <a class="mini-btn primary" href="${t.demoUrl}">預覽網站</a>
          <a class="mini-btn" href="template-detail.html?id=${t.id}">查看詳情</a>
          <a class="mini-btn" href="${t.promptUrl}">查看 Prompt</a>
          <span class="mini-btn disabled">ZIP 待打包</span>
        </div>
      </div>
    </article>`;
  }).join('') || '<p style="color:#6b635b">沒有符合條件的樣板，請放寬篩選。</p>';
}

document.addEventListener('DOMContentLoaded', ()=>{
  initFilters(); render();
  const q=document.getElementById('q');
  if(q) q.addEventListener('input', e=>{ state.q=e.target.value.trim(); render(); });
  document.querySelectorAll('.seg button').forEach(b=>{
    b.onclick=()=>{
      document.querySelectorAll('.seg button').forEach(x=>x.classList.remove('active'));
      b.classList.add('active'); state.view=b.dataset.view; render();
    };
  });
  const ham=document.getElementById('ham');
  const drawer=document.getElementById('drawer');
  if(ham&&drawer){
    ham.onclick=()=>drawer.classList.add('open');
    drawer.querySelector('.drawer-bg').onclick=()=>drawer.classList.remove('open');
    drawer.querySelector('.drawer-close').onclick=()=>drawer.classList.remove('open');
  }
});
