/* ============================================================
   FORM ATELIER — gallery app
   ============================================================ */
(function(){
  const grid=document.getElementById('grid');
  const filterbar=document.getElementById('filterbar');
  const viewer=document.getElementById('viewer');
  const stage=document.getElementById('stage');
  const vTitle=document.getElementById('viewerTitle');
  document.getElementById('countMeta').textContent=`${FORMS.length} interfaces`;

  const CATS={all:'All',luxury:'Luxury',futuristic:'Futuristic',minimal:'Minimal',upload:'File upload',multistep:'Multi-step'};
  let activeCat='all';
  let current=0;

  // build filter buttons
  Object.entries(CATS).forEach(([k,label])=>{
    const count=k==='all'?FORMS.length:FORMS.filter(f=>f.cat===k).length;
    const b=document.createElement('button');
    b.textContent=`${label}`;
    b.dataset.cat=k;
    if(k==='all')b.classList.add('on');
    b.onclick=()=>{activeCat=k;[...filterbar.children].forEach(c=>c.classList.toggle('on',c===b));renderGrid();};
    filterbar.appendChild(b);
  });

  function renderGrid(){
    grid.innerHTML='';
    const list=FORMS.filter(f=>activeCat==='all'||f.cat===activeCat);
    list.forEach((form)=>{
      const realIndex=FORMS.indexOf(form);
      const t=form.card;
      const card=document.createElement('article');
      card.className='card';
      card.style.color=t.fg;
      card.innerHTML=`
        <div class="cardbg" style="background:${t.bg}"></div>
        <span class="num">${String(realIndex+1).padStart(2,'0')}</span>
        <span class="tag" style="background:${hexA(t.accent,.16)};color:${t.accent}">${CATS[form.cat]}</span>
        <h3>${form.title}</h3>
        <p>${form.desc}</p>
        <span class="open">Open demo <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
      card.onclick=()=>openForm(realIndex);
      card.tabIndex=0;
      card.setAttribute('role','button');
      card.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openForm(realIndex);}};
      grid.appendChild(card);
    });
  }

  function hexA(hex,a){
    const h=hex.replace('#','');
    const r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);
    return `rgba(${r},${g},${b},${a})`;
  }

  function openForm(i){
    current=i;
    const form=FORMS[i];
    stage.innerHTML='';
    vTitle.textContent=`${String(i+1).padStart(2,'0')} · ${form.title}`;
    const mount=document.createElement('div');
    mount.style.width='100%';
    mount.style.display='flex';
    mount.style.justifyContent='center';
    stage.appendChild(mount);
    form.render(mount);
    viewer.classList.add('open');
    document.body.style.overflow='hidden';
    stage.scrollTop=0;
  }

  function nav(dir){
    let n=current+dir;
    if(n<0)n=FORMS.length-1;
    if(n>=FORMS.length)n=0;
    openForm(n);
  }

  function closeViewer(){
    viewer.classList.remove('open');
    document.body.style.overflow='';
    stage.innerHTML='';
  }

  document.getElementById('nextBtn').onclick=()=>nav(1);
  document.getElementById('prevBtn').onclick=()=>nav(-1);
  document.getElementById('closeBtn').onclick=closeViewer;

  document.addEventListener('keydown',e=>{
    if(!viewer.classList.contains('open'))return;
    if(e.key==='Escape')closeViewer();
    if(e.key==='ArrowRight')nav(1);
    if(e.key==='ArrowLeft')nav(-1);
  });

  // close on backdrop click (stage area outside the form card)
  stage.addEventListener('click',e=>{if(e.target===stage)closeViewer();});

  renderGrid();
})();
