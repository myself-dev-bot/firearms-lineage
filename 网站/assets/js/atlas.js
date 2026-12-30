/* 多维图集 */
(function(){
  const QP = window.QP;
  let FIREARMS = [], DESIGNERS = {}, byId = {};
  const state = {q:'', cat:new Set(), mode:new Set(), coll:new Set(), action:'', dtype:new Set(), country:'', conf:new Set(), yMin:1000, yMax:2030, sort:'year'};
  let listView = false;

  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];

  function labels(){
    return {
      cat: QP.categoryLabel, mode: QP.productionLabel, coll: QP.collectionLabel,
      dtype: QP.designerTypeLabel, conf: {high:'high',medium:'medium',low:'low'}
    };
  }

  function designerTypes(f){
    return [...new Set((f.designer_ids||[]).map(id => DESIGNERS[id]?.type).filter(Boolean))];
  }

  function matches(f){
    const y = QP.yearNum(f.year) || 0;
    if(state.q){
      const q = state.q.toLowerCase();
      const hay = [f.name,f.en,f.org,f.country,f.caliber,f.summary,(f.designer_names||[]).join(' ')].join(' ').toLowerCase();
      if(!hay.includes(q)) return false;
    }
    if(state.cat.size && !state.cat.has(f.category)) return false;
    if(state.mode.size && !state.mode.has(f.production_mode)) return false;
    if(state.coll.size && !state.coll.has(f.collection_type)) return false;
    if(state.action && f.action !== state.action) return false;
    if(state.conf.size && !state.conf.has(f.confidence)) return false;
    if(state.country && f.country !== state.country) return false;
    if(state.dtype.size){
      const ts = designerTypes(f);
      if(!ts.some(t => state.dtype.has(t))) return false;
    }
    if(y && (y < state.yMin || y > state.yMax)) return false;
    return true;
  }

  function card(f){
    const img = f.image ? `<img src="${QP.escape(f.image)}" alt="${QP.escape(f.name)}" loading="lazy">` : `<div class="empty-thumb" style="height:100%;display:flex;align-items:center;justify-content:center;color:var(--muted);font-family:var(--mono);font-size:9px">原图暂缺</div>`;
    const dnames = (f.designer_names||[]).slice(0,2).join(' / ') || f.org;
    return `<article class="specimen-card" data-id="${QP.escape(f.id)}">
      <a class="thumb" href="collection/${QP.escape(f.id)}/index.html">${img}<span class="num">${QP.escape(f.year)}</span></a>
      <div class="body">
        <div class="meta">
          <span class="badge brass">${QP.escape(QP.categoryLabel[f.category]||f.category)}</span>
          <span class="badge">${QP.escape(QP.productionLabel[f.production_mode]||f.production_mode)}</span>
          <span class="badge ${f.confidence==='low'?'red':''}">${QP.escape(f.confidence)}</span>
        </div>
        <h3><a href="collection/${QP.escape(f.id)}/index.html">${QP.escape(f.name)}<span>${QP.escape(f.en)}</span></a></h3>
        <p>${QP.escape(f.summary)}</p>
        <div class="foot"><span>${QP.escape(dnames)}</span><button class="add" data-add="${QP.escape(f.id)}">+ 对比</button></div>
      </div>
    </article>`;
  }

  function render(){
    const list = FIREARMS.filter(matches).sort((a,b) => {
      if(state.sort === 'name') return a.name.localeCompare(b.name,'zh');
      if(state.sort === 'weight') return (parseFloat(String(a.weight).replace(/[^\d.]/g,''))||999) - (parseFloat(String(b.weight).replace(/[^\d.]/g,''))||999);
      if(state.sort === 'designer') return (a.designer_names?.[0]||'').localeCompare(b.designer_names?.[0]||'','zh');
      return (QP.yearNum(a.year)||0) - (QP.yearNum(b.year)||0);
    });
    $('#count').textContent = list.length + ' 件';
    const grid = $('#grid');
    grid.classList.toggle('list-view', listView);
    grid.innerHTML = list.length ? list.map(card).join('') : '<div class="empty-state">没有符合条件的藏品。试试减少筛选，或点“重置”。</div>';
    grid.querySelectorAll('[data-add]').forEach(b => {
      b.classList.toggle('on', QP.getTray().includes(b.dataset.add));
      b.addEventListener('click', e => {
        e.preventDefault();
        const on = QP.toggleTray(b.dataset.add);
        b.classList.toggle('on', on);
        b.textContent = on ? '已选' : '+ 对比';
      });
    });
    renderActive();
  }

  function activeChips(){
    const out = [];
    if(state.q) out.push(['q', '搜索：'+state.q]);
    state.cat.forEach(v => out.push(['cat:'+v, QP.categoryLabel[v]||v]));
    state.mode.forEach(v => out.push(['mode:'+v, QP.productionLabel[v]||v]));
    state.coll.forEach(v => out.push(['coll:'+v, QP.collectionLabel[v]||v]));
    state.dtype.forEach(v => out.push(['dtype:'+v, QP.designerTypeLabel[v]||v]));
    state.conf.forEach(v => out.push(['conf:'+v, v]));
    if(state.action) out.push(['action', QP.actionLabel[state.action]||state.action]);
    if(state.country) out.push(['country', state.country]);
    if(state.yMin > 1000 || state.yMax < 2030) out.push(['year', state.yMin+'–'+state.yMax]);
    return out;
  }
  function renderActive(){
    const wrap = $('#activeChips');
    const chips = activeChips();
    wrap.innerHTML = chips.map(([k,v]) => `<button class="chip on" data-clear="${QP.escape(k)}">${QP.escape(v)} ×</button>`).join('');
    wrap.querySelectorAll('[data-clear]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.clear;
      if(k === 'q'){ state.q=''; $('#q').value=''; }
      else if(k.startsWith('cat:')) state.cat.delete(k.slice(4));
      else if(k.startsWith('mode:')) state.mode.delete(k.slice(5));
      else if(k.startsWith('coll:')) state.coll.delete(k.slice(5));
      else if(k.startsWith('dtype:')) state.dtype.delete(k.slice(6));
      else if(k.startsWith('conf:')) state.conf.delete(k.slice(5));
      else if(k === 'action'){ state.action=''; $('#action').value=''; }
      else if(k === 'country'){ state.country=''; $('#country').value=''; }
      else if(k === 'year'){ state.yMin=1000; state.yMax=2030; $('#yMin').value=1000; $('#yMax').value=2030; }
      syncChips(); render();
    }));
  }

  function syncChips(){
    $$('.chip[data-filter]').forEach(el => {
      const [group,val] = el.dataset.filter.split(':');
      const on = group === 'cat' ? state.cat.has(val) : group === 'mode' ? state.mode.has(val) : group === 'coll' ? state.coll.has(val) : group === 'dtype' ? state.dtype.has(val) : group === 'conf' ? state.conf.has(val) : false;
      el.classList.toggle('on', on);
    });
  }

  function bindChips(){
    $$('.chip[data-filter]').forEach(el => {
      el.addEventListener('click', () => {
        const [group,val] = el.dataset.filter.split(':');
        const set = group === 'cat' ? state.cat : group === 'mode' ? state.mode : group === 'coll' ? state.coll : group === 'dtype' ? state.dtype : state.conf;
        if(set.has(val)) set.delete(val); else set.add(val);
        syncChips(); render();
      });
    });
  }

  function fillOptions(){
    const countries = [...new Set(FIREARMS.map(f => f.country).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'zh'));
    $('#country').innerHTML = '<option value="">全部国家/地区</option>' + countries.map(c => `<option value="${QP.escape(c)}">${QP.escape(c)}</option>`).join('');
    const actions = [...new Set(FIREARMS.map(f => f.action).filter(Boolean))].sort();
    $('#action').innerHTML = '<option value="">全部原理</option>' + actions.map(a => `<option value="${QP.escape(a)}">${QP.escape(QP.actionLabel[a]||a)}</option>`).join('');
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const [fRes, dRes] = await Promise.all([
      QP.loadData('assets/data/firearms.json', '__DATA_FIREARMS__'),
      QP.loadData('assets/data/designers.json', '__DATA_DESIGNERS__')
    ]);
    FIREARMS = fRes;
    dRes.forEach(d => DESIGNERS[d.id] = d);
    FIREARMS.forEach(f => { f.image = f.image || ''; });
    window.QP_DATA = {byId: Object.fromEntries(FIREARMS.map(f=>[f.id,f]))};
    QP.renderTray();
    fillOptions(); bindChips();

    $('#q').addEventListener('input', e => { state.q = e.target.value.trim(); render(); });
    const cf = $('#catFilter'); if(cf) cf.addEventListener('click', e => { if(e.target.dataset.cat){ const v=e.target.dataset.cat; state.cat.has(v)?state.cat.delete(v):state.cat.add(v); syncChips(); render(); }});
    $('#action').addEventListener('change', e => { state.action=e.target.value; render(); });
    $('#country').addEventListener('change', e => { state.country=e.target.value; render(); });
    $('#yMin').addEventListener('input', e => { state.yMin=parseInt(e.target.value)||1000; render(); });
    $('#yMax').addEventListener('input', e => { state.yMax=parseInt(e.target.value)||2030; render(); });
    $('#sort').addEventListener('change', e => { state.sort=e.target.value; render(); });
    $('#viewToggle').addEventListener('click', () => { listView=!listView; $('#viewToggle').textContent=listView?'卡片':'列表'; render(); });
    $('#randomBtn').addEventListener('click', () => {
      const f = QP.randomSpecimen(FIREARMS.filter(matches));
      if(f) location.href = `collection/${f.id}/index.html`;
    });
    $('#reset').addEventListener('click', () => {
      state.q=''; state.action=''; state.country=''; state.yMin=1000; state.yMax=2030;
      state.cat.clear(); state.mode.clear(); state.coll.clear(); state.dtype.clear(); state.conf.clear();
      $('#q').value=''; $('#action').value=''; $('#country').value=''; $('#yMin').value=1000; $('#yMax').value=2030;
      syncChips(); render();
    });
    render();
  });
})();
