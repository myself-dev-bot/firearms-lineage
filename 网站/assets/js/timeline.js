/* 时间轴与设计者年表 */
(function(){
  const QP = window.QP;
  let FIREARMS=[], DESIGNERS=[];
  const $ = s => document.querySelector(s);
  const MIN=1200, MAX=2030;

  function pct(y){ return Math.max(0, Math.min(100, (y-MIN)/(MAX-MIN)*100)); }

  function renderTimeline(){
    const el=$('#timeline');
    let html='<div class="axis"></div>';
    for(let y=1200;y<=2000;y+=100){
      html += `<div class="tick" style="left:${pct(y)}%"><span>${y}</span></div>`;
    }
    html += `<div class="tick" style="left:100%"><span>2030</span></div>`;
    FIREARMS.forEach((f,i)=>{
      const y=QP.yearNum(f.year); if(!y) return;
      const top=20+(i%3)*52;
      html += `<a class="t-item" href="collection/${f.id}/index.html" style="left:${pct(y)}%;top:${top}px" title="${QP.escape(f.name)} · ${QP.escape(f.year)}">
        <div class="dot"></div><div class="lbl">${QP.escape(f.name)}</div></a>`;
    });
    el.innerHTML=html;
  }

  function parseLife(s){
    const m=String(s||'').match(/(\d{4})\s*[–-]\s*(\d{4})?/);
    if(!m) return null;
    const a=parseInt(m[1],10), b=m[2]?parseInt(m[2],10):2026;
    return [a,Math.max(a+3,b)];
  }

  function renderGantt(){
    const wrap=$('#gantt');
    const rows=DESIGNERS.map(d=>({d, span:parseLife(d.life)})).filter(x=>x.span).sort((a,b)=>a.span[0]-b.span[0]);
    const min=Math.min(...rows.map(r=>r.span[0])), max=Math.max(...rows.map(r=>r.span[1]));
    const scale = 100/(max-min);
    let html='';
    rows.forEach(({d,span})=>{
      const left=(span[0]-min)*scale, width=Math.max(1.2,(span[1]-span[0])*scale);
      html += `<div class="gantt-row"><div class="name"><a href="designers/${d.id}.html" style="color:var(--ink-2)">${QP.escape(d.name)}</a></div>
        <div class="gantt-track"><div class="gantt-bar ${d.type}" style="left:${left}%;width:${width}%" title="${QP.escape(d.life)}"></div></div></div>`;
    });
    wrap.innerHTML=html;
  }

  document.addEventListener('DOMContentLoaded', async ()=>{
    const [fRes,dRes]=await Promise.all([
      QP.loadData('assets/data/firearms.json', '__DATA_FIREARMS__'),
      QP.loadData('assets/data/designers.json', '__DATA_DESIGNERS__')
    ]);
    FIREARMS=fRes; DESIGNERS=dRes;
    renderTimeline(); renderGantt();
  });
})();
