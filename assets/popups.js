/* ============================================================
   FORM ATELIER — shared popup helpers (toasts + confirmations)
   ============================================================ */

// global toast — accent-themeable
function atelierToast({title,body,accent='#c9a24b',icon='check'}){
  let wrap=document.querySelector('.atelier-toast-wrap');
  if(!wrap){wrap=document.createElement('div');wrap.className='atelier-toast-wrap';document.body.appendChild(wrap);}
  const icons={
    check:`<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="9" stroke="${accent}" stroke-width="1.3"/><path d="M6 10.3l2.6 2.6L14 7.4" stroke="${accent}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    crown:`<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 6l3 3 4-5 4 5 3-3v9H3V6z" stroke="${accent}" stroke-width="1.3" stroke-linejoin="round"/></svg>`,
    lock:`<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="4" y="9" width="12" height="8" rx="1.5" stroke="${accent}" stroke-width="1.3"/><path d="M7 9V6.5a3 3 0 016 0V9" stroke="${accent}" stroke-width="1.3"/></svg>`
  };
  const t=document.createElement('div');
  t.className='atelier-toast';
  t.style.borderColor=accent.replace(')',',.4)').replace('rgb','rgba').replace('#','#');
  t.innerHTML=`<span class="ic">${icons[icon]||icons.check}</span><div><b>${title}</b><span>${body}</span></div>`;
  wrap.appendChild(t);
  requestAnimationFrame(()=>t.classList.add('in'));
  setTimeout(()=>{t.classList.remove('in');setTimeout(()=>t.remove(),450);},4200);
}

// confirmation popup that overlays a just-submitted form card
function confirmPop(cardEl,{title,body,accent='#c9a24b',bg='rgba(21,20,15,.85)',fg='#f0ebdd',icon='check',toast=null}){
  // ensure card is positioned
  const cs=getComputedStyle(cardEl);
  if(cs.position==='static')cardEl.style.position='relative';
  if(cs.overflow==='visible')cardEl.style.overflow='hidden';
  const icons={
    check:`<svg width="30" height="30" viewBox="0 0 30 30" fill="none"><path d="M8 15.5l4.5 4.5L22 9" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    crown:`<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M5 10l5 5 6-8 6 8 5-5v14H5V10z" stroke="${accent}" stroke-width="1.6" stroke-linejoin="round"/><circle cx="5" cy="9" r="1.6" fill="${accent}"/><circle cx="27" cy="9" r="1.6" fill="${accent}"/><circle cx="16" cy="6" r="1.6" fill="${accent}"/></svg>`,
    quill:`<svg width="30" height="30" viewBox="0 0 30 30" fill="none"><path d="M22 6C14 8 9 14 8 22l3-1c1-6 5-11 11-13z" stroke="${accent}" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 22l-2 2" stroke="${accent}" stroke-width="1.5" stroke-linecap="round"/></svg>`
  };
  const pop=document.createElement('div');
  pop.className='confirm-pop';
  pop.style.color=fg;
  pop.innerHTML=`<div class="veil" style="background:${bg}"></div>
    <div class="panel">
      <div class="seal" style="color:${accent};background:${accent.replace('#','rgba(').length?'rgba(201,162,75,.1)':''}">${icons[icon]||icons.check}</div>
      <h3 style="color:${fg}">${title}</h3>
      <p style="color:${fg}">${body}</p>
    </div>`;
  cardEl.appendChild(pop);
  requestAnimationFrame(()=>pop.classList.add('in'));
  if(toast)setTimeout(()=>atelierToast({...toast,accent}),500);
}

// wire a form so submit triggers a confirmation popup (instead of inline swap)
function wirePopSubmit(root,opts){
  const form=root.querySelector('form');
  const card=root.matches('[data-card]')?root:root.querySelector('[data-card]')||form;
  if(!form)return;
  form.addEventListener('submit',e=>{
    e.preventDefault();
    confirmPop(card,opts);
  });
}
