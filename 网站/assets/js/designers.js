/* 设计者索引 / 矩阵 */
(function(){
  const QP = window.QP;
  let DESIGNERS = [], FIREARMS = [], MECHS = {}, byId = {};
  const state = {q:'', type:new Set()};
  const $ = s => document.querySelector(s);

  const FAMILIES = ['点火','闭锁/装填','自动','弹药/推进','布局'];

  function familyOf(action){
    const m = MECHS[action];
    if(!m) return '其他';
    if(m.family.includes('点火')) return '点火';
    if(m.family.includes('闭锁') || m.family.includes('装填') || m.family.includes('供弹')) return '闭锁/装填';
    if(m.family.includes('自动')) return '自动';
    if(m.family.includes('弹药') || m.family.includes('推进')) return '弹药/推进';
    if(m.family.includes('布局')) return '布局';
    return '其他';
  }

  function matches(d){
    if(state.q){
      const q=state.q.toLowerCase();
      if(![d.name,d.en,d.country,d.bio].join(' ').toLowerCase().includes(q)) return false;
    }
    if(state.type.size && !state.type.has(d.type)) return false;
    return true;
  }

  function render(){
    // matrix
    const rows = DESIGNERS.filter(matches);
    let html = `<table class="matrix"><thead><tr><th class="row">设计者 / 机构</th>${FAMILIES.map(f=>`<th>${f}</th>`).join('')}<th>合计</th></tr></thead><tbody>`;
    rows.forEach(d => {
      const counts = Object.fromEntries(FAMILIES.map(f=>[f,0]));
      let total=0;
      FIREARMS.filter(f=>(f.designer_ids||[]).includes(d.id)).forEach(f=>{
        const fam=familyOf(f.action); if(counts[fam]!=null){counts[fam]++; total++;}
      });
      html += `<tr><th class="row"><a href="${d.id}.html" style="color:var(--brass-2)">${QP.escape(d.name)}</a><br><span class="tiny muted">${QP.escape(QP.designerTypeLabel[d.type]||d.type)}</span></th>`;
      FAMILIES.forEach(f=>{
        const n=counts[f];
        html += `<td class="${n?'hit':''}">${n?`<a href="${d.id}.html">${n}</a>`:'·'}</td>`;
      });
      html += `<td class="${total?'hit':''}">${total||'·'}</td></tr>`;
    });
    html += `</tbody></table>`;
    $('#matrix').innerHTML = html;

    // cards
    const grid = $('#designerGrid');
    grid.innerHTML = rows.length ? rows.map(d => {
      const keys = (d.key_designs||[]).map(id=>{
        const f=byId[id];
        return f?`<a href="../collection/${f.id}/index.html">${QP.escape(f.name)}</a>`:'';
      }).join('');
      return `<article class="designer-card">
        <div class="top"><div><h3><a href="${d.id}.html">${QP.escape(d.name)}</a></h3><div class="en">${QP.escape(d.en)} · ${QP.escape(d.life)}</div></div>
        <span class="badge ${d.type==='individual'?'red':d.type==='arsenal'?'sage':'brass'}">${QP.escape(QP.designerTypeLabel[d.type]||d.type)}</span></div>
        <p>${QP.escape(d.bio)}</p>
        <div class="keys">${keys||'<span class="tiny muted">暂无关联藏品</span>'}</div>
      </article>`;
    }).join('') : '<div class="empty-state">没有符合条件的设计者。</div>';
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const [dRes,fRes,mRes] = await Promise.all([
      QP.loadData('../assets/data/designers.json','__DATA_DESIGNERS__'),
      QP.loadData('../assets/data/firearms.json','__DATA_FIREARMS__'),
      QP.loadData('../assets/data/mechanisms.json','__DATA_MECHANISMS__')
    ]);
    DESIGNERS=dRes; FIREARMS=fRes; byId=Object.fromEntries(fRes.map(f=>[f.id,f]));
    mRes.forEach(m=>MECHS[m.id]=m);
    document.querySelectorAll('.chip[data-type]').forEach(el=>{
      el.addEventListener('click',()=>{
        const t=el.dataset.type;
        if(state.type.has(t)) state.type.delete(t); else state.type.add(t);
        el.classList.toggle('on',state.type.has(t)); render();
      });
    });
    $('#dSearch').addEventListener('input',e=>{state.q=e.target.value.trim();render();});
    render();
  });
})();
