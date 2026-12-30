/* 世界枪械设计谱系 · 基础交互 */
(function(){
  const QP = window.QP = window.QP || {};

  QP.escape = function(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  };
  QP.yearNum = function(y){
    const m = String(y||'').match(/-?\d{3,4}/);
    return m ? parseInt(m[0],10) : null;
  };
  QP.productionLabel = {
    state:'国家兵工厂', company:'私营公司', individual:'个人工程师',
    workshop:'小作坊', prototype:'原型 / 试验', improvised:'简易 / 抵抗组织'
  };
  QP.collectionLabel = {antique:'古物', military:'军用', curio:'特殊收藏', prototype:'原型', custom:'定制'};
  QP.categoryLabel = {
    origins:'火器起源', lock:'点火与闭锁', breech:'后装与定装', bolt:'无烟与栓动',
    auto:'自动与两次大战', assault:'突击步枪与冷战', curio:'特殊收藏', custom:'个人与小作坊'
  };
  QP.designerTypeLabel = {individual:'个人', workshop:'小作坊', company:'公司', arsenal:'国家兵工厂'};
  QP.actionLabel = {
    matchlock:'火绳', wheellock:'转轮点火', flintlock:'燧发', percussion:'击发',
    needlefire:'针发', breechblock:'后膛闭锁', lever:'杠杆连发', bolt:'旋转后拉',
    revolver:'转轮', blowback:'自由枪机', recoil:'枪管后坐', gas:'导气式',
    'roller-delayed':'滚柱延迟', caseless:'无壳弹', rocket:'火箭推进',
    electronic:'电子点火', bullpup:'无托布局'
  };

  // nav
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav-toggle');
  if(toggle && nav){
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }

  // compare tray
  const KEY = 'qp_compare_v1';
  QP.getTray = function(){
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch(e){ return []; }
  };
  QP.setTray = function(ids){
    const clean = [...new Set(ids)].slice(0, 4);
    localStorage.setItem(KEY, JSON.stringify(clean));
    renderTray();
    document.dispatchEvent(new CustomEvent('qp:tray', {detail: clean}));
  };
  QP.toggleTray = function(id){
    const t = QP.getTray();
    const i = t.indexOf(id);
    if(i >= 0) t.splice(i,1); else if(t.length < 4) t.push(id);
    QP.setTray(t);
    return t.includes(id);
  };
  QP.clearTray = function(){ QP.setTray([]); };

  function renderTray(){
    const ids = QP.getTray();
    const tray = document.getElementById('compareTray');
    const items = document.getElementById('trayItems');
    const count = document.getElementById('trayCount');
    if(count) count.textContent = ids.length;
    if(!tray || !items) return;
    if(!ids.length){ tray.classList.remove('open'); items.innerHTML=''; return; }
    tray.classList.add('open');
    items.innerHTML = ids.map(id => {
      const f = (window.QP_DATA && window.QP_DATA.byId[id]) || null;
      const name = f ? f.name : id;
      return `<span class="tray-item">${QP.escape(name)}<button data-remove="${QP.escape(id)}" aria-label="移除">×</button></span>`;
    }).join('');
    items.querySelectorAll('[data-remove]').forEach(b => {
      b.addEventListener('click', () => {
        const t = QP.getTray().filter(x => x !== b.dataset.remove);
        QP.setTray(t);
      });
    });
  }
  QP.renderTray = renderTray;
  document.addEventListener('DOMContentLoaded', renderTray);

  // lightbox
  let lb, lbImg, lbCap, lbIndex = 0, lbList = [], scale = 1, tx = 0, ty = 0, drag = null;
  function ensureLB(){
    if(lb) return;
    lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.innerHTML = '<div class="lb-zoom">滚轮缩放 · 拖动平移 · ←/→ 翻页 · Esc 关闭</div>'
      + '<button class="lb-close" aria-label="关闭">×</button>'
      + '<button class="lb-prev" aria-label="上一张">‹</button>'
      + '<img alt="">'
      + '<button class="lb-next" aria-label="下一张">›</button>'
      + '<div class="lb-cap"></div>';
    document.body.appendChild(lb);
    lbImg = lb.querySelector('img');
    lbCap = lb.querySelector('.lb-cap');
    lb.querySelector('.lb-close').addEventListener('click', closeLB);
    lb.querySelector('.lb-prev').addEventListener('click', e => {e.stopPropagation(); showLB(lbIndex-1);});
    lb.querySelector('.lb-next').addEventListener('click', e => {e.stopPropagation(); showLB(lbIndex+1);});
    lb.addEventListener('click', e => { if(e.target === lb) closeLB(); });
    lbImg.addEventListener('wheel', e => {
      e.preventDefault();
      scale = Math.min(6, Math.max(.6, scale * (e.deltaY < 0 ? 1.12 : .89)));
      applyTransform();
    }, {passive:false});
    lbImg.addEventListener('mousedown', e => { drag = {x:e.clientX, y:e.clientY, tx, ty}; lbImg.classList.add('dragging'); });
    window.addEventListener('mousemove', e => {
      if(!drag) return;
      tx = drag.tx + (e.clientX - drag.x);
      ty = drag.ty + (e.clientY - drag.y);
      applyTransform();
    });
    window.addEventListener('mouseup', () => { drag = null; if(lbImg) lbImg.classList.remove('dragging'); });
    document.addEventListener('keydown', e => {
      if(!lb.classList.contains('open')) return;
      if(e.key === 'Escape') closeLB();
      if(e.key === 'ArrowLeft') showLB(lbIndex-1);
      if(e.key === 'ArrowRight') showLB(lbIndex+1);
    });
  }
  function applyTransform(){ if(lbImg) lbImg.style.transform = `translate(${tx}px,${ty}px) scale(${scale})`; }
  function showLB(i){
    if(!lbList.length) return;
    if(i < 0) i = lbList.length - 1;
    if(i >= lbList.length) i = 0;
    lbIndex = i;
    const item = lbList[i];
    lbImg.src = item.src;
    lbCap.textContent = item.caption || '';
    scale = 1; tx = 0; ty = 0; applyTransform();
  }
  function closeLB(){ lb.classList.remove('open'); document.body.style.overflow = ''; lbImg.src=''; }
  QP.lightbox = function(list, i){
    ensureLB();
    lbList = list || [];
    if(!lbList.length) return;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    showLB(i || 0);
  };

  // generic gallery binding: .gallery-item with data-src / data-caption
  document.addEventListener('click', e => {
    const el = e.target.closest('.gallery-item');
    if(!el) return;
    const group = el.closest('[data-gallery]');
    if(group){
      const items = [...group.querySelectorAll('.gallery-item')].map(x => ({
        src: x.dataset.full || x.querySelector('img')?.src,
        caption: x.dataset.caption || x.querySelector('.cap b')?.textContent || ''
      }));
      QP.lightbox(items, [...group.querySelectorAll('.gallery-item')].indexOf(el));
    } else {
      QP.lightbox([{src: el.dataset.full || el.querySelector('img')?.src, caption: el.dataset.caption || ''}], 0);
    }
  });

  // random specimen
  QP.randomSpecimen = function(items){
    if(!items || !items.length) return null;
    return items[Math.floor(Math.random()*items.length)];
  };

  // data loader: file:// 下用内嵌数据脚本，http(s) 下用 fetch
  QP.loadData = async function(path, g){
    if (window[g]) return window[g];
    const r = await fetch(path);
    if (!r.ok) throw new Error('无法加载 ' + path);
    return await r.json();
  };
})();
