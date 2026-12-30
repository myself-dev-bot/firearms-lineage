/* 设计谱系 SVG */
(function(){
  const QP = window.QP;
  let LINEAGES = [], byId = {}, scale = 1, tx = 0, ty = 0;
  const $ = s => document.querySelector(s);

  function layout(l){
    const nodes = l.nodes.filter(id => byId[id]);
    const edges = (l.edges||[]).filter(([a,b]) => byId[a] && byId[b]);
    const incoming = {};
    nodes.forEach(n => incoming[n] = 0);
    edges.forEach(([a,b]) => { if(incoming[b] != null) incoming[b]++; });
    const depth = {};
    const roots = nodes.filter(n => incoming[n] === 0);
    roots.forEach(n => depth[n] = 0);
    let changed = true, guard = 0;
    while(changed && guard++ < 20){
      changed = false;
      edges.forEach(([a,b]) => {
        if(depth[a] != null && (depth[b] == null || depth[b] < depth[a]+1)){
          depth[b] = depth[a]+1; changed = true;
        }
      });
    }
    nodes.forEach(n => { if(depth[n] == null) depth[n] = 0; });
    const groups = {};
    nodes.forEach(n => { (groups[depth[n]] = groups[depth[n]] || []).push(n); });
    const maxDepth = Math.max(0, ...Object.keys(groups).map(Number));
    const maxCount = Math.max(1, ...Object.values(groups).map(g => g.length));
    const width = 80 + maxDepth*220 + 180;
    const height = Math.max(260, 80 + maxCount*72);
    const pos = {};
    Object.entries(groups).forEach(([d, arr]) => {
      const x = 80 + Number(d)*220;
      const total = arr.length;
      arr.forEach((id, i) => {
        const y = 80 + (height - 120) * ((i+0.5)/total);
        pos[id] = {x,y};
      });
    });
    return {nodes, edges, pos, width, height, maxDepth};
  }

  function nodeLabel(id){
    const f = byId[id];
    return f ? f.name : id;
  }

  function render(){
    const svg = $('#lineageSvg');
    let offsetY = 0;
    const groups = [];
    LINEAGES.forEach((l, li) => {
      const L = layout(l);
      const g = [];
      g.push(`<g transform="translate(0,${offsetY})">`);
      g.push(`<text x="40" y="34" fill="${l.color}" font-family="var(--mono)" font-size="10" letter-spacing="2">0${li+1} / ${QP.escape(l.en)}</text>`);
      g.push(`<text x="40" y="58" fill="#ece5d6" font-family="var(--serif)" font-size="20">${QP.escape(l.name)}</text>`);
      g.push(`<text x="${L.width-20}" y="34" text-anchor="end" fill="#96917f" font-family="var(--mono)" font-size="9">${L.nodes.length} NODES · ${L.edges.length} LINKS</text>`);
      // edges
      L.edges.forEach(([a,b,label]) => {
        const p = L.pos[a], c = L.pos[b];
        if(!p || !c) return;
        const mx = (p.x + c.x)/2;
        g.push(`<path d="M${p.x+14},${p.y} C${mx},${p.y} ${mx},${c.y} ${c.x-14},${c.y}" fill="none" stroke="${l.color}" stroke-opacity=".45" stroke-width="1.1"/>`);
        if(label){
          g.push(`<text x="${mx}" y="${(p.y+c.y)/2-5}" text-anchor="middle" fill="#716d5f" font-family="var(--mono)" font-size="7.5">${QP.escape(label)}</text>`);
        }
      });
      // nodes
      L.nodes.forEach(id => {
        const p = L.pos[id]; if(!p) return;
        const f = byId[id];
        g.push(`<g class="lineage-node" data-id="${QP.escape(id)}" style="cursor:pointer">`);
        g.push(`<circle cx="${p.x}" cy="${p.y}" r="9" fill="${l.color}" fill-opacity=".18" stroke="${l.color}" stroke-width="1.4"/>`);
        g.push(`<circle cx="${p.x}" cy="${p.y}" r="3" fill="${l.color}"/>`);
        g.push(`<text x="${p.x}" y="${p.y+24}" text-anchor="middle" fill="#cfc7b5" font-family="var(--sans)" font-size="10">${QP.escape(nodeLabel(id))}</text>`);
        if(f) g.push(`<text x="${p.x}" y="${p.y+37}" text-anchor="middle" fill="#716d5f" font-family="var(--mono)" font-size="7.5">${QP.escape(f.year)}</text>`);
        g.push(`</g>`);
      });
      g.push(`</g>`);
      groups.push(g.join(''));
      offsetY += L.height + 40;
    });
    svg.setAttribute('viewBox', `0 0 1200 ${offsetY}`);
    svg.setAttribute('height', Math.max(600, offsetY));
    svg.innerHTML = `<g id="lineageZoom">${groups.join('')}</g>`;
    applyTransform();
    svg.querySelectorAll('.lineage-node').forEach(n => {
      n.addEventListener('click', () => select(n.dataset.id));
    });
  }

  function applyTransform(){
    const z = document.getElementById('lineageZoom');
    if(z) z.setAttribute('transform', `translate(${tx},${ty}) scale(${scale})`);
  }

  function select(id){
    const f = byId[id]; if(!f) return;
    const panel = $('#lineagePanel');
    const designers = (f.designer_names||[]).join(' / ') || f.org;
    panel.innerHTML = `<div class="kicker">SPECIMEN</div>
      <h3>${QP.escape(f.name)}</h3>
      <div class="en">${QP.escape(f.en)} · ${QP.escape(f.year)}</div>
      <p>${QP.escape(f.summary)}</p>
      <table class="spec-table" style="margin:8px 0"> 
        <tr><th>设计者</th><td>${QP.escape(designers)}</td></tr>
        <tr><th>生产模式</th><td>${QP.escape(QP.productionLabel[f.production_mode]||f.production_mode)}</td></tr>
        <tr><th>发火/自动</th><td>${QP.escape(QP.actionLabel[f.action]||f.action)}</td></tr>
        <tr><th>口径</th><td>${QP.escape(f.caliber)}</td></tr>
      </table>
      <a class="badge brass" style="padding:7px 9px" href="collection/${f.id}/index.html">打开藏品页 →</a>`;
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const [lRes, fRes] = await Promise.all([
      QP.loadData('assets/data/lineages.json', '__DATA_LINEAGES__'),
      QP.loadData('assets/data/firearms.json', '__DATA_FIREARMS__')
    ]);
    LINEAGES = lRes; byId = Object.fromEntries(fRes.map(f=>[f.id,f]));
    render();
    $('#zoomIn').addEventListener('click', () => { scale=Math.min(2.5,scale*1.15); applyTransform(); });
    $('#zoomOut').addEventListener('click', () => { scale=Math.max(.5,scale/1.15); applyTransform(); });
    $('#zoomReset').addEventListener('click', () => { scale=1; tx=0; ty=0; applyTransform(); });
    // drag
    const svg = $('#lineageSvg'); let drag=null;
    svg.addEventListener('mousedown', e => { drag={x:e.clientX,y:e.clientY,tx,ty}; svg.style.cursor='grabbing'; });
    window.addEventListener('mousemove', e => { if(!drag) return; tx=drag.tx+(e.clientX-drag.x); ty=drag.ty+(e.clientY-drag.y); applyTransform(); });
    window.addEventListener('mouseup', () => { drag=null; svg.style.cursor='grab'; });
    const first = LINEAGES[0]?.nodes?.[0]; if(first) select(first);
  });
})();
