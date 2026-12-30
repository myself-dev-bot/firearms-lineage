/* 总图库 */
(function(){
  const QP = window.QP;
  let ITEMS=[];
  const state={cat:''};
  const $=s=>document.querySelector(s);

  function render(){
    const list=ITEMS.filter(x=>!state.cat || x.category===state.cat);
    let html='';
    list.forEach(group=>{
      if(!group.images || !group.images.length) return;
      html += `<section class="section" style="padding:30px 0"><div class="warp"><div class="section-head"><div><div class="index">${QP.escape(QP.categoryLabel[group.category]||group.category)}</div><h2 class="display" style="font-size:30px">${QP.escape(group.name)}</h2></div><p><a href="../collection/${group.id}/gallery.html" style="color:var(--brass-2)">进入藏品图页 →</a></p></div>`;
      html += `<div class="gallery-grid" data-gallery>`;
      group.images.forEach((img,i)=>{
        html += `<figure class="gallery-item" data-full="../assets/images/${QP.escape(img.file)}" data-caption="${QP.escape(img.title)} · ${QP.escape(group.name)}">
          <img src="../assets/images/${QP.escape(img.file)}" alt="${QP.escape(img.title)}" loading="lazy">
          <figcaption class="cap"><b>${QP.escape(img.title)}</b><span>${img.width}×${img.height}</span></figcaption></figure>`;
      });
      html += `</div></div></section>`;
    });
    $('#galleryWrap').innerHTML = html || '<div class="empty-state">暂无图片。</div>';
  }

  document.addEventListener('DOMContentLoaded', async ()=>{
    ITEMS=await QP.loadData('../assets/data/images.json', '__DATA_IMAGES__');
    document.querySelectorAll('.chip[data-cat]').forEach(el=>{
      el.addEventListener('click',()=>{
        const c=el.dataset.cat;
        state.cat = state.cat===c ? '' : c;
        document.querySelectorAll('.chip[data-cat]').forEach(x=>x.classList.toggle('on',x.dataset.cat===state.cat));
        render();
      });
    });
    render();
  });
})();
