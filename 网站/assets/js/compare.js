/* 对比系统 */
(function(){
  const QP = window.QP;
  let DATA = [], byId = {};
  const $ = s => document.querySelector(s);

  const rows = [
    ['year','年代'], ['designer','设计者'], ['org','生产机构'], ['country','国家/地区'],
    ['production','生产模式'], ['action','发火/自动原理'], ['caliber','口径'], ['feed','供弹'],
    ['capacity','容量'], ['length','全长'], ['weight','重量'], ['velocity','初速'],
    ['range','有效射程'], ['collection','收藏类型'], ['confidence','置信度']
  ];

  function val(f, key){
    if(key==='designer') return (f.designer_names||[]).join(' / ') || '—';
    if(key==='production') return QP.productionLabel[f.production_mode]||f.production_mode;
    if(key==='action') return QP.actionLabel[f.action]||f.action;
    if(key==='collection') return QP.collectionLabel[f.collection_type]||f.collection_type;
    return f[key] || '—';
  }

  function num(v){
    const m = String(v||'').replace(/,/g,'').match(/\d+(\.\d+)?/);
    return m ? parseFloat(m[0]) : null;
  }

  function render(){
    const ids = QP.getTray();
    const items = ids.map(id => byId[id]).filter(Boolean);
    const wrap = $('#compareWrap');
    if(!items.length){
      wrap.innerHTML = `<div class="compare-empty"><div class="kicker" style="justify-content:center">COMPARE TRAY EMPTY</div><h2 class="display" style="font-size:32px;margin:10px 0">还没有选择藏品</h2><p>在图集里点“+ 对比”，最多选 4 件。这里会按年代、设计者、生产模式、口径、重量、初速等字段并排比较。</p><p><a class="badge brass" style="padding:8px 12px" href="atlas.html">去图集选择 →</a></p></div>`;
      return;
    }
    let html = `<div class="lineage-strip">对比 ${items.length} 件 · 点表头下方“×”可移除</div>`;
    html += `<table class="compare-table"><thead><tr><th>字段</th>${items.map(f=>`<th><a href="collection/${f.id}/index.html">${QP.escape(f.name)}</a><br><button class="chip" data-rm="${f.id}" style="margin-top:4px">× 移除</button></th>`).join('')}</tr></thead><tbody>`;
    rows.forEach(([key,label]) => {
      html += `<tr><th>${label}</th>${items.map(f=>{
        let cell = QP.escape(String(val(f,key)));
        if(['weight','length','velocity','range'].includes(key)){
          const n = num(val(f,key));
          if(n != null){
            const all = items.map(x=>num(val(x,key))).filter(x=>x!=null);
            const max = Math.max(...all), min = Math.min(...all);
            if(all.length>1 && n===max) cell = `<span class="best">${cell}</span>`;
            if(all.length>1 && n===min) cell += ` <span class="tiny muted">最小</span>`;
            if(max>0){
              const pct = Math.max(4, Math.round(n/max*100));
              cell += `<div class="bar-compare"><i style="width:${pct}%"></i></div>`;
            }
          }
        }
        return `<td>${cell}</td>`;
      }).join('')}</tr>`;
    });
    html += `</tbody></table>`;
    wrap.innerHTML = html;
    wrap.querySelectorAll('[data-rm]').forEach(b => b.addEventListener('click', () => {
      QP.setTray(QP.getTray().filter(x=>x!==b.dataset.rm));
      render();
    }));
  }

  document.addEventListener('DOMContentLoaded', async () => {
    DATA = await QP.loadData('assets/data/firearms.json','__DATA_FIREARMS__');
    byId = Object.fromEntries(DATA.map(f=>[f.id,f]));
    window.QP_DATA = {byId};
    QP.renderTray();
    render();
    document.addEventListener('qp:tray', render);
  });
})();
