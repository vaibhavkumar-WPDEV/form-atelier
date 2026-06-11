/* ============================================================
   FORM ATELIER — form registry
   Each form: {id,title,desc,cat,card:{...theme}, render(mount)}
   render() injects scoped HTML+CSS and wires interactivity.
   ============================================================ */

const FORMS = [];

/* ---------- shared tiny helpers ---------- */
function el(html){const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild;}
function scope(css){const s=document.createElement('style');s.textContent=css;return s;}
function uid(){return 'x'+Math.random().toString(36).slice(2,8);}

// generic multi-step controller
function wireSteps(root){
  const steps=[...root.querySelectorAll('[data-step]')];
  const bars=[...root.querySelectorAll('.steps li')];
  let i=0;
  const show=n=>{
    steps.forEach((s,k)=>s.style.display=k===n?'block':'none');
    bars.forEach((b,k)=>{b.classList.toggle('active',k===n);b.classList.toggle('done',k<n);});
    i=n; root.querySelector('[data-stage]')&&(root.querySelector('[data-stage]').textContent=`${n+1} / ${steps.length}`);
  };
  root.querySelectorAll('[data-next]').forEach(b=>b.onclick=()=>{if(i<steps.length-1)show(i+1);});
  root.querySelectorAll('[data-prev]').forEach(b=>b.onclick=()=>{if(i>0)show(i-1);});
  show(0);
  return {show};
}

// generic file-drop wiring (single or multi)
function wireDrop(root){
  root.querySelectorAll('.drop').forEach(drop=>{
    const input=drop.querySelector('input[type=file]');
    const list=drop.parentElement.querySelector('.filelist')||drop.nextElementSibling;
    const multi=input.hasAttribute('multiple');
    let files=[];
    const render=()=>{
      if(!list)return;
      list.innerHTML='';
      files.forEach((f,idx)=>{
        const it=el(`<div class="fileitem"><span>📄</span><span>${f.name}</span><span style="opacity:.5">${(f.size/1024).toFixed(0)}kb</span><span class="x" role="button" aria-label="Remove">×</span></div>`);
        it.querySelector('.x').onclick=()=>{files.splice(idx,1);render();};
        list.appendChild(it);
      });
    };
    const add=fl=>{const arr=[...fl];files=multi?[...files,...arr]:arr.slice(0,1);render();};
    drop.onclick=()=>input.click();
    input.onchange=()=>add(input.files);
    ['dragover','dragenter'].forEach(e=>drop.addEventListener(e,ev=>{ev.preventDefault();drop.classList.add('over');}));
    ['dragleave','drop'].forEach(e=>drop.addEventListener(e,ev=>{ev.preventDefault();drop.classList.remove('over');}));
    drop.addEventListener('drop',ev=>add(ev.dataTransfer.files));
  });
}

// success swap on submit
function wireSubmit(root,msg){
  const form=root.querySelector('form');
  if(!form)return;
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const card=form.closest('[data-card]')||form;
    const ok=el(`<div class="f-success"><svg width="56" height="56" viewBox="0 0 56 56" fill="none"><circle cx="28" cy="28" r="26" stroke="currentColor" stroke-width="1.5" opacity=".4"/><path d="M18 28.5l7 7 13-15" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><h3 style="font-size:1.4rem;margin-bottom:.5rem">${msg.title}</h3><p style="opacity:.7">${msg.body}</p></div>`);
    form.style.transition='opacity .3s';form.style.opacity='0';
    setTimeout(()=>{form.replaceWith(ok);},300);
  });
}

/* ════════════════════════════════════════════════════════
   LUXURY TIER
   ════════════════════════════════════════════════════════ */

/* 01 — Belgravia Private Client Enquiry (the hero piece) */
FORMS.push({
  id:'belgravia-enquiry', cat:'luxury',
  title:'Private Client Enquiry',
  desc:'Multi-step household mandate intake. Editorial serif, gold leaf detail.',
  card:{bg:'linear-gradient(150deg,#1a1714,#2c2620)',accent:'#c9a24b',fg:'#f3ede1'},
  render(mount){
    const css=`
    .lx1{--gold:#c9a24b;--ink:#241f1a;--cream:#f7f2e8;background:var(--cream);color:var(--ink);width:min(640px,100%);border-radius:4px;padding:clamp(2rem,5vw,3.5rem);box-shadow:0 40px 90px rgba(0,0,0,.5);font-family:'Inter',sans-serif}
    .lx1 .crest{text-align:center;margin-bottom:2rem}
    .lx1 .crest .mark{font-family:'Fraunces',serif;font-size:.7rem;letter-spacing:.5em;text-transform:uppercase;color:var(--gold);margin-bottom:.7rem}
    .lx1 .crest h2{font-family:'Fraunces',serif;font-weight:300;font-size:clamp(1.8rem,4vw,2.6rem);line-height:1.05}
    .lx1 .crest .rule{width:42px;height:1px;background:var(--gold);margin:1.2rem auto 0}
    .lx1 .steps li{background:rgba(36,31,26,.12)}
    .lx1{color:var(--ink)}
    .lx1 .steps{color:var(--gold)}
    .lx1 .f-label{color:#6b5f4f;font-family:'Inter',sans-serif;text-transform:uppercase;font-size:.68rem;letter-spacing:.14em}
    .lx1 input,.lx1 select,.lx1 textarea{background:transparent;border:none;border-bottom:1px solid rgba(36,31,26,.25);padding:.6rem 0;color:var(--ink);transition:border-color .3s}
    .lx1 input:focus,.lx1 select:focus,.lx1 textarea:focus{outline:none;border-bottom-color:var(--gold)}
    .lx1 select{cursor:pointer}
    .lx1 .row{display:grid;grid-template-columns:1fr 1fr;gap:1.4rem}
    .lx1 .chips{display:flex;flex-wrap:wrap;gap:.6rem}
    .lx1 .chip{padding:.55rem 1rem;border:1px solid rgba(36,31,26,.2);border-radius:2px;font-size:.85rem;cursor:pointer;transition:.2s;user-select:none}
    .lx1 .chip:hover{border-color:var(--gold)}
    .lx1 .chip input{display:none}
    .lx1 .chip:has(input:checked){background:var(--ink);color:var(--cream);border-color:var(--ink)}
    .lx1 .actions{display:flex;justify-content:space-between;margin-top:2.5rem;align-items:center}
    .lx1 .stagecount{font-family:'Fraunces',serif;font-style:italic;color:var(--gold);font-size:.9rem}
    .lx1 button.go{background:var(--ink);color:var(--cream);padding:.85rem 2rem;border-radius:2px;font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;transition:.3s}
    .lx1 button.go:hover{background:var(--gold);color:var(--ink)}
    .lx1 button.back{background:none;color:#6b5f4f;font-size:.78rem;letter-spacing:.1em;text-transform:uppercase}
    .lx1 .rangewrap output{font-family:'Fraunces',serif;color:var(--gold);min-width:3ch;text-align:right}
    .lx1 input[type=range]{accent-color:var(--gold)}
    @media(max-width:520px){.lx1 .row{grid-template-columns:1fr}}
    `;
    const f=el(`<div class="lx1" data-card>
      <div class="crest"><div class="mark">Belgravia & Co.</div><h2>Private Client Enquiry</h2><div class="rule"></div></div>
      <ul class="steps"><li></li><li></li><li></li></ul>
      <form>
        <div data-step>
          <div class="f-field"><label class="f-label">Your full name</label><input required placeholder="The Hon. Mrs. …"></div>
          <div class="row">
            <div class="f-field"><label class="f-label">Email</label><input type="email" required></div>
            <div class="f-field"><label class="f-label">Telephone</label><input type="tel"></div>
          </div>
          <div class="f-field"><label class="f-label">Principal residence</label>
            <select required><option value="">Select region</option><option>Mayfair / Belgravia</option><option>The Home Counties</option><option>Geneva / Gstaad</option><option>Monaco</option><option>Hamptons / Aspen</option><option>Other — international</option></select>
          </div>
        </div>
        <div data-step>
          <div class="f-field"><label class="f-label">Positions sought</label>
            <div class="chips">
              <label class="chip"><input type="checkbox">Estate Manager</label>
              <label class="chip"><input type="checkbox">Butler</label>
              <label class="chip"><input type="checkbox">Private Chef</label>
              <label class="chip"><input type="checkbox">Norland Nanny</label>
              <label class="chip"><input type="checkbox">Close Protection</label>
              <label class="chip"><input type="checkbox">Housekeeper</label>
            </div>
          </div>
          <div class="f-field"><label class="f-label">Household size (staff)</label>
            <div class="rangewrap"><input type="range" min="1" max="40" value="8" oninput="this.nextElementSibling.value=this.value"><output>8</output></div>
          </div>
          <div class="f-field"><label class="f-label">Start timeframe</label>
            <select><option>Immediately</option><option>Within the month</option><option>Next quarter</option><option>Exploratory</option></select>
          </div>
        </div>
        <div data-step>
          <div class="f-field"><label class="f-label">Brief on the mandate</label><textarea rows="4" placeholder="Tell us about the household, the role, and the qualities that matter most."></textarea></div>
          <div class="f-field"><label class="f-label">Discretion level</label>
            <select><option>Standard</option><option>Confidential — NDA required</option><option>Ultra-private — principal known publicly</option></select>
          </div>
        </div>
        <div class="actions">
          <button type="button" class="back" data-prev>Back</button>
          <span class="stagecount" data-stage>1 / 3</span>
          <button type="button" class="go" data-next>Continue</button>
          <button type="submit" class="go" style="display:none">Submit enquiry</button>
        </div>
      </form>
    </div>`);
    mount.append(scope(css),f);
    const ctl=wireSteps(f);
    // toggle submit/continue on last step
    const next=f.querySelector('[data-next]'),sub=f.querySelector('[type=submit]'),steps=[...f.querySelectorAll('[data-step]')];
    const obs=()=>{const last=steps[steps.length-1].style.display==='block';next.style.display=last?'none':'';sub.style.display=last?'':'none';};
    f.querySelectorAll('[data-next],[data-prev]').forEach(b=>b.addEventListener('click',()=>setTimeout(obs)));
    obs();
    wireSubmit(f,{title:'Enquiry received',body:'A senior consultant will respond within one business day, in confidence.'});
  }
});

/* 02 — Maison Reservation (restaurant / private dining) */
FORMS.push({
  id:'maison-reservation', cat:'luxury',
  title:'Private Dining Reservation',
  desc:'Date, covers, and menu preferences with an art-deco frame.',
  card:{bg:'linear-gradient(160deg,#0e1c1a,#16302c)',accent:'#d8b56a',fg:'#f0ebdd'},
  render(mount){
    const css=`
    .lx2{--g:#caa257;--dk:#0f1f1c;--pl:#f4efe2;background:var(--dk);color:var(--pl);width:min(560px,100%);padding:clamp(2rem,5vw,3.2rem);border:1px solid rgba(202,162,87,.3);position:relative;font-family:'Inter',sans-serif}
    .lx2::before,.lx2::after{content:"";position:absolute;width:18px;height:18px;border:1px solid var(--g)}
    .lx2::before{top:14px;left:14px;border-right:none;border-bottom:none}
    .lx2::after{bottom:14px;right:14px;border-left:none;border-top:none}
    .lx2 h2{font-family:'Cormorant Garamond',serif;font-weight:500;font-size:clamp(2rem,5vw,2.8rem);text-align:center;letter-spacing:.02em}
    .lx2 .sub{text-align:center;color:var(--g);font-size:.72rem;letter-spacing:.34em;text-transform:uppercase;margin:.4rem 0 2.2rem}
    .lx2 .f-label{color:#b9b09c;font-size:.7rem;letter-spacing:.12em;text-transform:uppercase}
    .lx2 input,.lx2 select{background:rgba(255,255,255,.03);border:1px solid rgba(202,162,87,.25);border-radius:2px;padding:.7rem .8rem;color:var(--pl)}
    .lx2 input:focus,.lx2 select:focus{outline:none;border-color:var(--g)}
    .lx2 .row{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
    .lx2 .covers{display:flex;align-items:center;gap:0;border:1px solid rgba(202,162,87,.25);border-radius:2px;overflow:hidden}
    .lx2 .covers button{width:46px;height:46px;color:var(--g);font-size:1.3rem;background:rgba(255,255,255,.02)}
    .lx2 .covers input{border:none;text-align:center;border-radius:0;border-left:1px solid rgba(202,162,87,.2);border-right:1px solid rgba(202,162,87,.2)}
    .lx2 button.submit{width:100%;margin-top:1.6rem;background:var(--g);color:var(--dk);padding:.9rem;font-size:.78rem;letter-spacing:.18em;text-transform:uppercase;font-weight:600;transition:.3s}
    .lx2 button.submit:hover{background:var(--pl)}
    @media(max-width:480px){.lx2 .row{grid-template-columns:1fr}}
    `;
    const f=el(`<div class="lx2" data-card>
      <h2>Le Maison Privé</h2><div class="sub">Reservations</div>
      <form>
        <div class="row">
          <div class="f-field"><label class="f-label">Date</label><input type="date" required></div>
          <div class="f-field"><label class="f-label">Sitting</label><select><option>Luncheon · 12:30</option><option>Dinner · 19:00</option><option>Dinner · 21:00</option></select></div>
        </div>
        <div class="f-field"><label class="f-label">Covers</label>
          <div class="covers"><button type="button" data-dec>−</button><input value="2" id="cov" readonly><button type="button" data-inc>+</button></div>
        </div>
        <div class="f-field"><label class="f-label">Name for the booking</label><input required></div>
        <div class="f-field"><label class="f-label">Dietary & menu notes</label><input placeholder="Tasting menu, allergies, sommelier pairing…"></div>
        <button class="submit" type="submit">Request the table</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    const cov=f.querySelector('#cov');
    f.querySelector('[data-inc]').onclick=()=>cov.value=Math.min(20,+cov.value+1);
    f.querySelector('[data-dec]').onclick=()=>cov.value=Math.max(1,+cov.value-1);
    wireSubmit(f,{title:'Table requested',body:'We will confirm availability by telephone shortly.'});
  }
});

/* 03 — Atelier Bespoke Order (couture / tailoring) */
FORMS.push({
  id:'atelier-bespoke', cat:'luxury',
  title:'Bespoke Commission',
  desc:'Measurement-led couture order. Soft ivory, hand-set type.',
  card:{bg:'linear-gradient(155deg,#221c1e,#3a2c30)',accent:'#caa3a8',fg:'#f4ece9'},
  render(mount){
    const css=`
    .lx3{--ros:#b07d83;--ink:#2a2225;--iv:#faf6f2;background:var(--iv);color:var(--ink);width:min(600px,100%);padding:clamp(2rem,5vw,3.4rem);font-family:'Inter',sans-serif;box-shadow:0 30px 80px rgba(0,0,0,.45)}
    .lx3 .top{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid rgba(42,34,37,.15);padding-bottom:1.2rem;margin-bottom:2rem}
    .lx3 .top h2{font-family:'DM Serif Display',serif;font-size:1.9rem}
    .lx3 .top span{font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;color:var(--ros)}
    .lx3 .f-label{font-size:.68rem;letter-spacing:.13em;text-transform:uppercase;color:#8a7176}
    .lx3 input,.lx3 select,.lx3 textarea{background:transparent;border:none;border-bottom:1px solid rgba(42,34,37,.2);padding:.55rem 0;color:var(--ink)}
    .lx3 input:focus,.lx3 select:focus,.lx3 textarea:focus{outline:none;border-bottom-color:var(--ros)}
    .lx3 .grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem}
    .lx3 .swatches{display:flex;gap:.7rem;flex-wrap:wrap;margin-top:.4rem}
    .lx3 .sw{width:38px;height:38px;border-radius:50%;cursor:pointer;border:2px solid transparent;transition:.2s;position:relative}
    .lx3 .sw input{display:none}
    .lx3 .sw:has(input:checked){border-color:var(--ink);transform:scale(1.1)}
    .lx3 button.submit{margin-top:2rem;background:var(--ink);color:var(--iv);padding:.85rem 2.4rem;font-size:.76rem;letter-spacing:.16em;text-transform:uppercase;transition:.3s}
    .lx3 button.submit:hover{background:var(--ros)}
    @media(max-width:480px){.lx3 .grid3{grid-template-columns:1fr 1fr}}
    `;
    const f=el(`<div class="lx3" data-card>
      <div class="top"><h2>Atelier Vionne</h2><span>Bespoke</span></div>
      <form>
        <div class="f-field"><label class="f-label">Full name</label><input required></div>
        <div class="f-field"><label class="f-label">Garment</label><select><option>Evening gown</option><option>Tailored suit</option><option>Bridal</option><option>Cocktail</option></select></div>
        <label class="f-label" style="display:block;margin-bottom:.2rem">Measurements (cm)</label>
        <div class="grid3" style="margin-bottom:1.4rem">
          <div class="f-field" style="margin:0"><input placeholder="Bust"></div>
          <div class="f-field" style="margin:0"><input placeholder="Waist"></div>
          <div class="f-field" style="margin:0"><input placeholder="Hip"></div>
        </div>
        <div class="f-field"><label class="f-label">Cloth palette</label>
          <div class="swatches">
            <label class="sw" style="background:#1a1a1a"><input type="radio" name="cl"></label>
            <label class="sw" style="background:#6b1f2a"><input type="radio" name="cl"></label>
            <label class="sw" style="background:#1f3a4d"><input type="radio" name="cl"></label>
            <label class="sw" style="background:#d4c5a3"><input type="radio" name="cl"></label>
            <label class="sw" style="background:#3d5043"><input type="radio" name="cl"></label>
            <label class="sw" style="background:#e8dfe0"><input type="radio" name="cl"></label>
          </div>
        </div>
        <div class="f-field"><label class="f-label">Occasion & notes</label><textarea rows="2"></textarea></div>
        <button class="submit" type="submit">Request a fitting</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wireSubmit(f,{title:'Commission noted',body:'Our première main will contact you to schedule your first fitting.'});
  }
});

/* 04 — Yacht Charter Brief */
FORMS.push({
  id:'yacht-charter', cat:'luxury',
  title:'Yacht Charter Brief',
  desc:'Multi-step charter request with route, guests, and provisioning.',
  card:{bg:'linear-gradient(160deg,#0a1824,#0f2b3d)',accent:'#8fb8c9',fg:'#eef4f6'},
  render(mount){
    const css=`
    .lx4{--aq:#5a93a8;--nv:#0c1f2c;--pa:#f3f7f8;background:var(--pa);color:var(--nv);width:min(620px,100%);padding:clamp(2rem,5vw,3.2rem);border-radius:3px;box-shadow:0 30px 80px rgba(0,0,0,.4);font-family:'Inter',sans-serif}
    .lx4 h2{font-family:'Cormorant Garamond',serif;font-weight:600;font-size:2.3rem;line-height:1}
    .lx4 .sub{color:var(--aq);font-size:.7rem;letter-spacing:.26em;text-transform:uppercase;margin:.3rem 0 1.8rem}
    .lx4 .steps li{background:rgba(12,31,44,.12)}.lx4 .steps{color:var(--aq)}
    .lx4 .f-label{font-size:.68rem;letter-spacing:.12em;text-transform:uppercase;color:#5e7686}
    .lx4 input,.lx4 select,.lx4 textarea{background:#fff;border:1px solid rgba(12,31,44,.15);border-radius:3px;padding:.7rem .8rem;color:var(--nv)}
    .lx4 input:focus,.lx4 select:focus{outline:none;border-color:var(--aq);box-shadow:0 0 0 3px rgba(90,147,168,.15)}
    .lx4 .row{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
    .lx4 .actions{display:flex;justify-content:space-between;margin-top:2rem;align-items:center}
    .lx4 .stagecount{color:var(--aq);font-weight:500;font-size:.85rem}
    .lx4 button.go{background:var(--nv);color:#fff;padding:.8rem 1.8rem;border-radius:3px;font-size:.76rem;letter-spacing:.12em;text-transform:uppercase;transition:.3s}
    .lx4 button.go:hover{background:var(--aq)}
    .lx4 button.back{color:#5e7686;font-size:.76rem;text-transform:uppercase;letter-spacing:.1em}
    @media(max-width:480px){.lx4 .row{grid-template-columns:1fr}}
    `;
    const f=el(`<div class="lx4" data-card>
      <h2>Azure Charters</h2><div class="sub">Private Yacht · Mediterranean & Caribbean</div>
      <ul class="steps"><li></li><li></li><li></li></ul>
      <form>
        <div data-step>
          <div class="row">
            <div class="f-field"><label class="f-label">Embark</label><input type="date"></div>
            <div class="f-field"><label class="f-label">Disembark</label><input type="date"></div>
          </div>
          <div class="f-field"><label class="f-label">Cruising ground</label><select><option>French Riviera</option><option>Amalfi & Capri</option><option>Greek Isles</option><option>British Virgin Islands</option><option>Croatia</option></select></div>
        </div>
        <div data-step>
          <div class="row">
            <div class="f-field"><label class="f-label">Guests</label><input type="number" min="1" value="6"></div>
            <div class="f-field"><label class="f-label">Cabins required</label><input type="number" min="1" value="3"></div>
          </div>
          <div class="f-field"><label class="f-label">Vessel preference</label><select><option>Sailing yacht</option><option>Motor yacht</option><option>Catamaran</option><option>Explorer / expedition</option></select></div>
        </div>
        <div data-step>
          <div class="f-field"><label class="f-label">Provisioning & crew notes</label><textarea rows="3" placeholder="Chef preferences, water toys, accessibility, celebrations…"></textarea></div>
          <div class="f-field"><label class="f-label">Lead contact email</label><input type="email" required></div>
        </div>
        <div class="actions">
          <button type="button" class="back" data-prev>Back</button>
          <span class="stagecount" data-stage>1 / 3</span>
          <button type="button" class="go" data-next>Next</button>
          <button type="submit" class="go" style="display:none">Send brief</button>
        </div>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wireSteps(f);
    const next=f.querySelector('[data-next]'),sub=f.querySelector('[type=submit]'),steps=[...f.querySelectorAll('[data-step]')];
    const obs=()=>{const last=steps[steps.length-1].style.display==='block';next.style.display=last?'none':'';sub.style.display=last?'':'none';};
    f.querySelectorAll('[data-next],[data-prev]').forEach(b=>b.addEventListener('click',()=>setTimeout(obs)));obs();
    wireSubmit(f,{title:'Brief delivered',body:'A charter broker will curate a shortlist of vessels for your dates.'});
  }
});

/* ════════════════════════════════════════════════════════
   FUTURISTIC TIER
   ════════════════════════════════════════════════════════ */

/* 05 — Neural Access Request */
FORMS.push({
  id:'neural-access', cat:'futuristic',
  title:'Neural Access Request',
  desc:'Glassmorphic onboarding with animated gradient mesh + OTP grid.',
  card:{bg:'linear-gradient(135deg,#0d0b1f,#1a1140 60%,#3b1d6e)',accent:'#8b5cf6',fg:'#ede9fe'},
  render(mount){
    const css=`
    .fx1{--vio:#8b5cf6;--cy:#22d3ee;position:relative;width:min(480px,100%);padding:clamp(2rem,5vw,3rem);border-radius:22px;background:rgba(20,16,40,.6);backdrop-filter:blur(24px);border:1px solid rgba(139,92,246,.25);box-shadow:0 0 60px rgba(139,92,246,.25);color:#ede9fe;overflow:hidden;font-family:'Space Grotesk',sans-serif}
    .fx1::before{content:"";position:absolute;inset:-40%;background:radial-gradient(circle at 30% 30%,rgba(139,92,246,.4),transparent 40%),radial-gradient(circle at 70% 70%,rgba(34,211,238,.3),transparent 40%);animation:swirl 14s linear infinite;z-index:-1}
    @keyframes swirl{to{transform:rotate(360deg)}}
    .fx1 .badge{display:inline-flex;align-items:center;gap:.5rem;font-size:.66rem;letter-spacing:.2em;text-transform:uppercase;color:var(--cy);border:1px solid rgba(34,211,238,.3);padding:.3rem .7rem;border-radius:100px;margin-bottom:1.4rem}
    .fx1 .dot{width:6px;height:6px;border-radius:50%;background:var(--cy);box-shadow:0 0 8px var(--cy);animation:pulse 1.6s infinite}
    @keyframes pulse{50%{opacity:.3}}
    .fx1 h2{font-size:1.7rem;font-weight:600;line-height:1.05;margin-bottom:.5rem}
    .fx1 .lede{font-size:.85rem;opacity:.6;margin-bottom:1.8rem}
    .fx1 .f-label{font-size:.7rem;letter-spacing:.08em;color:#b9a8e8;text-transform:uppercase}
    .fx1 input{background:rgba(255,255,255,.04);border:1px solid rgba(139,92,246,.2);border-radius:10px;padding:.75rem .9rem;color:#ede9fe;transition:.25s}
    .fx1 input:focus{outline:none;border-color:var(--vio);box-shadow:0 0 0 3px rgba(139,92,246,.2)}
    .fx1 .otp{display:flex;gap:.55rem}
    .fx1 .otp input{text-align:center;font-size:1.3rem;font-family:'JetBrains Mono',monospace;padding:.6rem 0}
    .fx1 button.submit{width:100%;margin-top:1.6rem;background:linear-gradient(90deg,var(--vio),var(--cy));color:#0d0b1f;padding:.9rem;border-radius:10px;font-weight:600;font-size:.85rem;letter-spacing:.04em;transition:.3s}
    .fx1 button.submit:hover{filter:brightness(1.15);box-shadow:0 0 30px rgba(139,92,246,.5)}
    `;
    const f=el(`<div class="fx1" data-card>
      <span class="badge"><span class="dot"></span>Secure channel</span>
      <h2>Request access</h2>
      <p class="lede">Authenticate to the neural workspace.</p>
      <form>
        <div class="f-field"><label class="f-label">Identity handle</label><input required placeholder="@operator"></div>
        <div class="f-field"><label class="f-label">Encrypted email</label><input type="email" required></div>
        <div class="f-field"><label class="f-label">Verification grid</label>
          <div class="otp">${[0,0,0,0].map(()=>'<input maxlength="1" inputmode="numeric">').join('')}</div>
        </div>
        <button class="submit" type="submit">Initialise session</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    const otp=[...f.querySelectorAll('.otp input')];
    otp.forEach((o,i)=>o.addEventListener('input',()=>{if(o.value&&otp[i+1])otp[i+1].focus();}));
    wireSubmit(f,{title:'Session active',body:'Access granted. Routing to the workspace…'});
  }
});

/* 06 — Holographic Product Config */
FORMS.push({
  id:'holo-config', cat:'futuristic',
  title:'Product Configurator',
  desc:'Build-your-own with live spec readout and neon range sliders.',
  card:{bg:'linear-gradient(140deg,#05131a,#06222e 60%,#0a3d4d)',accent:'#2dd4bf',fg:'#d1fae5'},
  render(mount){
    const css=`
    .fx2{--tl:#2dd4bf;--bg:#06181f;width:min(560px,100%);padding:clamp(2rem,5vw,3rem);border-radius:18px;background:var(--bg);border:1px solid rgba(45,212,191,.2);color:#d1faec;font-family:'Space Grotesk',sans-serif;box-shadow:0 0 50px rgba(45,212,191,.12)}
    .fx2 h2{font-size:1.6rem;font-weight:600;margin-bottom:.3rem}
    .fx2 .id{font-family:'JetBrains Mono',monospace;font-size:.7rem;color:var(--tl);opacity:.7;margin-bottom:1.8rem;letter-spacing:.1em}
    .fx2 .f-label{font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;color:#7dd3c4}
    .fx2 .opts{display:grid;grid-template-columns:repeat(3,1fr);gap:.6rem}
    .fx2 .opt{border:1px solid rgba(45,212,191,.25);border-radius:10px;padding:.8rem .5rem;text-align:center;cursor:pointer;transition:.2s;font-size:.85rem}
    .fx2 .opt:hover{border-color:var(--tl)}
    .fx2 .opt input{display:none}
    .fx2 .opt:has(input:checked){background:rgba(45,212,191,.12);border-color:var(--tl);box-shadow:0 0 18px rgba(45,212,191,.3)}
    .fx2 input[type=range]{accent-color:var(--tl)}
    .fx2 .readout{margin-top:1.8rem;border-top:1px solid rgba(45,212,191,.15);padding-top:1.2rem;font-family:'JetBrains Mono',monospace;font-size:.8rem;display:flex;justify-content:space-between}
    .fx2 .readout b{color:var(--tl);font-size:1.4rem;font-weight:500}
    .fx2 button.submit{width:100%;margin-top:1.4rem;background:var(--tl);color:var(--bg);padding:.9rem;border-radius:10px;font-weight:600;transition:.3s}
    .fx2 button.submit:hover{box-shadow:0 0 26px rgba(45,212,191,.5)}
    @media(max-width:440px){.fx2 .opts{grid-template-columns:1fr 1fr}}
    `;
    const f=el(`<div class="fx2" data-card>
      <h2>Configure // Aero-X</h2><div class="id">SKU-PENDING · build session</div>
      <form>
        <div class="f-field"><label class="f-label">Chassis</label>
          <div class="opts">
            <label class="opt"><input type="radio" name="ch" checked>Carbon</label>
            <label class="opt"><input type="radio" name="ch">Titanium</label>
            <label class="opt"><input type="radio" name="ch">Alloy</label>
          </div>
        </div>
        <div class="f-field"><label class="f-label">Range — battery (kWh)</label>
          <div class="rangewrap"><input type="range" min="40" max="120" value="80" id="r1" oninput="upd()"><output id="o1">80</output></div>
        </div>
        <div class="f-field"><label class="f-label">Finish</label>
          <div class="opts">
            <label class="opt"><input type="radio" name="fn" checked>Matte</label>
            <label class="opt"><input type="radio" name="fn">Gloss</label>
            <label class="opt"><input type="radio" name="fn">Chrome</label>
          </div>
        </div>
        <div class="readout"><span>Est. configuration</span><b id="price">$84,000</b></div>
        <button class="submit" type="submit">Reserve build slot</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    f.querySelector('#r1').addEventListener('input',e=>{
      f.querySelector('#o1').value=e.target.value;
      f.querySelector('#price').textContent='$'+(40000+e.target.value*550).toLocaleString();
    });
    wireSubmit(f,{title:'Build reserved',body:'Your configuration is locked. Production slot confirmed by email.'});
  }
});

/* 07 — Command Console / API key issue */
FORMS.push({
  id:'command-console', cat:'futuristic',
  title:'Developer Onboarding',
  desc:'Terminal-style key provisioning with scope toggles + copy field.',
  card:{bg:'linear-gradient(150deg,#0a0a0a,#111317)',accent:'#4ade80',fg:'#bbf7d0'},
  render(mount){
    const css=`
    .fx3{--grn:#4ade80;width:min(560px,100%);padding:0;border-radius:14px;background:#0c0e12;border:1px solid #1d2129;color:#cfd6e0;font-family:'JetBrains Mono',monospace;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.6)}
    .fx3 .bar{display:flex;align-items:center;gap:.5rem;padding:.8rem 1rem;background:#111419;border-bottom:1px solid #1d2129}
    .fx3 .bar i{width:11px;height:11px;border-radius:50%;display:block}
    .fx3 .bar .t{margin-left:.6rem;font-size:.72rem;opacity:.5}
    .fx3 .body{padding:1.8rem}
    .fx3 .prompt{color:var(--grn);font-size:.82rem;margin-bottom:1.4rem}
    .fx3 .prompt::before{content:"$ ";opacity:.6}
    .fx3 .f-label{font-size:.7rem;text-transform:uppercase;letter-spacing:.1em;color:#7e8896;font-family:'Space Grotesk',sans-serif}
    .fx3 input{background:#10131a;border:1px solid #232831;border-radius:8px;padding:.7rem .8rem;color:#cfd6e0;font-family:'JetBrains Mono',monospace;font-size:.85rem}
    .fx3 input:focus{outline:none;border-color:var(--grn)}
    .fx3 .scopes{display:flex;flex-direction:column;gap:.55rem}
    .fx3 .scope{display:flex;align-items:center;gap:.7rem;font-size:.82rem;cursor:pointer}
    .fx3 .toggle{width:38px;height:20px;border-radius:100px;background:#232831;position:relative;transition:.2s;flex-shrink:0}
    .fx3 .toggle::after{content:"";position:absolute;width:14px;height:14px;border-radius:50%;background:#5b6470;top:3px;left:3px;transition:.2s}
    .fx3 .scope input{display:none}
    .fx3 .scope input:checked+.toggle{background:rgba(74,222,128,.3)}
    .fx3 .scope input:checked+.toggle::after{left:21px;background:var(--grn)}
    .fx3 button.submit{width:100%;margin-top:1.6rem;background:var(--grn);color:#0c0e12;padding:.85rem;border-radius:8px;font-weight:700;font-family:'Space Grotesk',sans-serif;letter-spacing:.04em;transition:.2s}
    .fx3 button.submit:hover{box-shadow:0 0 24px rgba(74,222,128,.4)}
    `;
    const f=el(`<div class="fx3" data-card>
      <div class="bar"><i style="background:#ff5f56"></i><i style="background:#ffbd2e"></i><i style="background:#27c93f"></i><span class="t">provision — api key</span></div>
      <div class="body">
        <div class="prompt">generate new credential</div>
        <form>
          <div class="f-field"><label class="f-label">Project name</label><input required placeholder="prod-api-gateway"></div>
          <div class="f-field"><label class="f-label">Owner email</label><input type="email" required></div>
          <div class="f-field"><label class="f-label">Scopes</label>
            <div class="scopes">
              <label class="scope"><input type="checkbox" checked><span class="toggle"></span>read:data</label>
              <label class="scope"><input type="checkbox"><span class="toggle"></span>write:data</label>
              <label class="scope"><input type="checkbox"><span class="toggle"></span>admin:billing</label>
              <label class="scope"><input type="checkbox" checked><span class="toggle"></span>events:webhook</label>
            </div>
          </div>
          <button class="submit" type="submit">→ Generate key</button>
        </form>
      </div>
    </div>`);
    mount.append(scope(css),f);
    wireSubmit(f,{title:'sk_live_•••••••••• generated',body:'Store this key securely. It will not be shown again.'});
  }
});

/* 08 — Bio-scan Intake (health-tech) */
FORMS.push({
  id:'bioscan', cat:'futuristic',
  title:'Bio-Scan Intake',
  desc:'Sci-fi diagnostic form with animated scan ring and metric inputs.',
  card:{bg:'linear-gradient(145deg,#0a0f1f,#101a3a)',accent:'#60a5fa',fg:'#dbeafe'},
  render(mount){
    const css=`
    .fx4{--bl:#60a5fa;width:min(520px,100%);padding:clamp(2rem,5vw,3rem);border-radius:20px;background:radial-gradient(circle at 50% 0%,#142042,#0a0f1f);border:1px solid rgba(96,165,250,.2);color:#dbeafe;font-family:'Space Grotesk',sans-serif;text-align:center}
    .fx4 .ring{width:80px;height:80px;margin:0 auto 1.4rem;position:relative}
    .fx4 .ring svg{transform:rotate(-90deg)}
    .fx4 .ring circle{fill:none;stroke-width:3}
    .fx4 .ring .bg{stroke:rgba(96,165,250,.15)}
    .fx4 .ring .fg{stroke:var(--bl);stroke-dasharray:226;stroke-dashoffset:60;stroke-linecap:round;filter:drop-shadow(0 0 6px var(--bl));animation:scan 3s var(--ease) infinite alternate}
    @keyframes scan{to{stroke-dashoffset:200}}
    .fx4 .ring span{position:absolute;inset:0;display:grid;place-items:center;font-family:'JetBrains Mono',monospace;color:var(--bl);font-size:.8rem}
    .fx4 h2{font-size:1.5rem;font-weight:600}
    .fx4 .sub{font-size:.74rem;color:#93b8ec;letter-spacing:.18em;text-transform:uppercase;margin:.3rem 0 1.8rem}
    .fx4 form{text-align:left}
    .fx4 .f-label{font-size:.7rem;text-transform:uppercase;letter-spacing:.1em;color:#93b8ec}
    .fx4 input,.fx4 select{background:rgba(255,255,255,.04);border:1px solid rgba(96,165,250,.2);border-radius:10px;padding:.7rem .8rem;color:#dbeafe}
    .fx4 input:focus,.fx4 select:focus{outline:none;border-color:var(--bl);box-shadow:0 0 0 3px rgba(96,165,250,.2)}
    .fx4 .row{display:grid;grid-template-columns:1fr 1fr;gap:.9rem}
    .fx4 button.submit{width:100%;margin-top:1.4rem;background:var(--bl);color:#0a0f1f;padding:.85rem;border-radius:10px;font-weight:600;transition:.3s}
    .fx4 button.submit:hover{box-shadow:0 0 26px rgba(96,165,250,.5)}
    `;
    const f=el(`<div class="fx4" data-card>
      <div class="ring"><svg width="80" height="80" viewBox="0 0 80 80"><circle class="bg" cx="40" cy="40" r="36"/><circle class="fg" cx="40" cy="40" r="36"/></svg><span>SCAN</span></div>
      <h2>Pre-visit Intake</h2><div class="sub">Helix Diagnostics</div>
      <form>
        <div class="f-field"><label class="f-label">Patient name</label><input required></div>
        <div class="row">
          <div class="f-field"><label class="f-label">Age</label><input type="number"></div>
          <div class="f-field"><label class="f-label">Blood group</label><select><option>A+</option><option>O+</option><option>B+</option><option>AB+</option><option>A−</option><option>O−</option></select></div>
        </div>
        <div class="f-field"><label class="f-label">Primary concern</label><select><option>Routine screening</option><option>Cardiac</option><option>Metabolic</option><option>Neurological</option></select></div>
        <button class="submit" type="submit">Begin diagnostic</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wireSubmit(f,{title:'Intake complete',body:'Your diagnostic profile is queued. Arrive 10 minutes early.'});
  }
});

/* ════════════════════════════════════════════════════════
   MINIMAL / EDITORIAL TIER
   ════════════════════════════════════════════════════════ */

/* 09 — Studio Project Brief (editorial, type-led) */
FORMS.push({
  id:'studio-brief', cat:'minimal',
  title:'Studio Project Brief',
  desc:'Whitespace-forward intake with oversized serif numerals.',
  card:{bg:'#f4f3ee',accent:'#1a1a1a',fg:'#1a1a1a'},
  render(mount){
    const css=`
    .mn1{--ink:#1a1a1a;background:#f6f5f0;color:var(--ink);width:min(640px,100%);padding:clamp(2.4rem,6vw,4rem);font-family:'Inter',sans-serif}
    .mn1 .head{font-family:'Fraunces',serif;font-weight:300;font-size:clamp(2rem,5vw,3rem);line-height:1;margin-bottom:.6rem;letter-spacing:-.02em}
    .mn1 .head em{font-style:italic}
    .mn1 .intro{font-size:.92rem;opacity:.6;margin-bottom:2.6rem;max-width:44ch;line-height:1.6}
    .mn1 .q{display:flex;gap:1.2rem;align-items:baseline;border-top:1px solid rgba(26,26,26,.12);padding:1.6rem 0}
    .mn1 .q .n{font-family:'Fraunces',serif;font-size:1rem;opacity:.35;min-width:2ch}
    .mn1 .q .body{flex:1}
    .mn1 .q label{display:block;font-size:.95rem;margin-bottom:.6rem;font-weight:500}
    .mn1 input,.mn1 textarea,.mn1 select{background:transparent;border:none;border-bottom:1px solid rgba(26,26,26,.2);padding:.4rem 0;font-size:1rem;color:var(--ink)}
    .mn1 input:focus,.mn1 textarea:focus,.mn1 select:focus{outline:none;border-bottom-color:var(--ink)}
    .mn1 .pills{display:flex;flex-wrap:wrap;gap:.5rem}
    .mn1 .pill{font-size:.85rem;padding:.4rem .9rem;border:1px solid rgba(26,26,26,.22);border-radius:100px;cursor:pointer;transition:.2s}
    .mn1 .pill input{display:none}
    .mn1 .pill:has(input:checked){background:var(--ink);color:#f6f5f0}
    .mn1 button.submit{margin-top:2rem;background:var(--ink);color:#f6f5f0;padding:.9rem 2.4rem;font-size:.8rem;letter-spacing:.12em;text-transform:uppercase;transition:.3s}
    .mn1 button.submit:hover{opacity:.8}
    `;
    const f=el(`<div class="mn1" data-card>
      <div class="head">Let's make<br>something <em>good</em>.</div>
      <p class="intro">Tell us about the project. The more you share, the sharper our first response.</p>
      <form>
        <div class="q"><span class="n">01</span><div class="body"><label>Who are you?</label><input required placeholder="Name & company"></div></div>
        <div class="q"><span class="n">02</span><div class="body"><label>What do you need?</label>
          <div class="pills">
            <label class="pill"><input type="checkbox">Brand identity</label>
            <label class="pill"><input type="checkbox">Website</label>
            <label class="pill"><input type="checkbox">Packaging</label>
            <label class="pill"><input type="checkbox">Art direction</label>
          </div></div></div>
        <div class="q"><span class="n">03</span><div class="body"><label>Budget range</label><select><option>£5–15k</option><option>£15–40k</option><option>£40k+</option><option>Let's discuss</option></select></div></div>
        <div class="q"><span class="n">04</span><div class="body"><label>The brief, briefly.</label><textarea rows="2"></textarea></div></div>
        <button class="submit" type="submit">Send brief →</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wireSubmit(f,{title:'Brief received.',body:"We'll be in touch within two working days."});
  }
});

/* 10 — Newsletter / one-field elegant */
FORMS.push({
  id:'journal-subscribe', cat:'minimal',
  title:'Journal Subscription',
  desc:'Single-field signup with frequency choice and inline validation.',
  card:{bg:'#0f0f0f',accent:'#e8e6df',fg:'#e8e6df'},
  render(mount){
    const css=`
    .mn2{background:#111;color:#e8e6df;width:min(520px,100%);padding:clamp(2.4rem,6vw,3.6rem);border:1px solid #242424;font-family:'Inter',sans-serif;text-align:center}
    .mn2 .kick{font-size:.7rem;letter-spacing:.34em;text-transform:uppercase;opacity:.45;margin-bottom:1.4rem}
    .mn2 h2{font-family:'Fraunces',serif;font-weight:300;font-size:clamp(1.8rem,5vw,2.6rem);line-height:1.05;margin-bottom:1rem}
    .mn2 p{opacity:.55;font-size:.92rem;margin-bottom:2rem;line-height:1.6}
    .mn2 .freq{display:inline-flex;border:1px solid #2c2c2c;border-radius:100px;padding:.25rem;margin-bottom:1.4rem}
    .mn2 .freq label{font-size:.8rem;padding:.45rem 1.1rem;border-radius:100px;cursor:pointer;transition:.2s;opacity:.6}
    .mn2 .freq input{display:none}
    .mn2 .freq label:has(input:checked){background:#e8e6df;color:#111;opacity:1}
    .mn2 .inline{display:flex;border-bottom:1px solid #333;transition:.3s}
    .mn2 .inline:focus-within{border-bottom-color:#e8e6df}
    .mn2 .inline input{background:transparent;border:none;padding:.8rem 0;color:#e8e6df;font-size:1.05rem;text-align:left}
    .mn2 .inline input:focus{outline:none}
    .mn2 .inline button{white-space:nowrap;font-size:.8rem;letter-spacing:.1em;text-transform:uppercase;color:#e8e6df}
    .mn2 .inline button:hover{color:#fff}
    `;
    const f=el(`<div class="mn2" data-card>
      <div class="kick">The Quarterly</div>
      <h2>Read with us.</h2>
      <p>Long-form essays on design, craft, and the people behind both. No noise.</p>
      <form>
        <div class="freq">
          <label><input type="radio" name="fq" checked>Weekly</label>
          <label><input type="radio" name="fq">Monthly</label>
        </div>
        <div class="inline"><input type="email" required placeholder="your@email.com"><button type="submit">Subscribe</button></div>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wireSubmit(f,{title:"You're in.",body:'A welcome note is on its way to your inbox.'});
  }
});

/* 11 — Feedback / NPS with emoji scale */
FORMS.push({
  id:'feedback-nps', cat:'minimal',
  title:'Experience Feedback',
  desc:'Clean satisfaction survey with a 0–10 scale and reactive prompt.',
  card:{bg:'#fbfaf7',accent:'#e07856',fg:'#2a2a2a'},
  render(mount){
    const css=`
    .mn3{--ac:#dd6b48;background:#fcfbf8;color:#2a2a2a;width:min(560px,100%);padding:clamp(2.2rem,5vw,3.4rem);border-radius:16px;box-shadow:0 20px 50px rgba(0,0,0,.06);font-family:'Inter',sans-serif}
    .mn3 h2{font-size:1.5rem;font-weight:600;margin-bottom:.4rem}
    .mn3 .sub{opacity:.55;font-size:.92rem;margin-bottom:2rem}
    .mn3 .scale{display:flex;gap:.4rem;flex-wrap:wrap;margin-bottom:.6rem}
    .mn3 .scale label{flex:1;min-width:34px;aspect-ratio:1;display:grid;place-items:center;border:1px solid rgba(0,0,0,.12);border-radius:8px;cursor:pointer;font-weight:600;transition:.18s;font-size:.9rem}
    .mn3 .scale label:hover{border-color:var(--ac)}
    .mn3 .scale input{display:none}
    .mn3 .scale label:has(input:checked){background:var(--ac);color:#fff;border-color:var(--ac);transform:scale(1.08)}
    .mn3 .ends{display:flex;justify-content:space-between;font-size:.74rem;opacity:.5;margin-bottom:1.8rem}
    .mn3 .reactive{font-size:.95rem;font-weight:500;color:var(--ac);min-height:1.4rem;margin-bottom:1rem;transition:.3s}
    .mn3 textarea{background:#f5f3ee;border:1px solid rgba(0,0,0,.08);border-radius:10px;padding:.8rem;width:100%;color:#2a2a2a;resize:vertical}
    .mn3 textarea:focus{outline:none;border-color:var(--ac)}
    .mn3 .f-label{font-size:.8rem;margin-bottom:.5rem;display:block;font-weight:500}
    .mn3 button.submit{margin-top:1.4rem;background:#2a2a2a;color:#fff;padding:.85rem 2.2rem;border-radius:10px;font-size:.85rem;transition:.3s}
    .mn3 button.submit:hover{background:var(--ac)}
    `;
    const scale=Array.from({length:11},(_,n)=>`<label><input type="radio" name="nps" value="${n}">${n}</label>`).join('');
    const f=el(`<div class="mn3" data-card>
      <h2>How was it?</h2><p class="sub">How likely are you to recommend us to a friend or colleague?</p>
      <form>
        <div class="scale">${scale}</div>
        <div class="ends"><span>Not likely</span><span>Very likely</span></div>
        <div class="reactive" id="react">&nbsp;</div>
        <label class="f-label">What's the main reason for your score?</label>
        <textarea rows="3"></textarea>
        <button class="submit" type="submit">Send feedback</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    f.querySelectorAll('[name=nps]').forEach(r=>r.addEventListener('change',()=>{
      const v=+r.value,msg=v<=6?'Sorry to hear that — tell us what went wrong.':v<=8?'Thanks! What would make it a 10?':'Wonderful — what did you love most?';
      f.querySelector('#react').textContent=msg;
    }));
    wireSubmit(f,{title:'Thank you.',body:'Your feedback goes straight to the team.'});
  }
});

/* 12 — Booking calendar (minimal scheduling) */
FORMS.push({
  id:'consult-booking', cat:'minimal',
  title:'Consultation Booking',
  desc:'Date + timeslot picker with a quiet, confident palette.',
  card:{bg:'#f0efe9',accent:'#3b5e52',fg:'#23302b'},
  render(mount){
    const css=`
    .mn4{--gr:#3b5e52;background:#f3f2ec;color:#23302b;width:min(560px,100%);padding:clamp(2.2rem,5vw,3.2rem);border-radius:14px;font-family:'Inter',sans-serif;box-shadow:0 18px 44px rgba(0,0,0,.07)}
    .mn4 h2{font-family:'Fraunces',serif;font-weight:400;font-size:1.8rem;margin-bottom:.3rem}
    .mn4 .sub{opacity:.55;font-size:.9rem;margin-bottom:1.8rem}
    .mn4 .f-label{font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;color:#5d7269;margin-bottom:.6rem;display:block}
    .mn4 input{background:#fff;border:1px solid rgba(35,48,43,.15);border-radius:8px;padding:.7rem .8rem;color:#23302b}
    .mn4 input:focus{outline:none;border-color:var(--gr)}
    .mn4 .slots{display:grid;grid-template-columns:repeat(4,1fr);gap:.5rem;margin-bottom:1.4rem}
    .mn4 .slot{text-align:center;padding:.6rem 0;border:1px solid rgba(35,48,43,.15);border-radius:8px;font-size:.85rem;cursor:pointer;transition:.18s;background:#fff}
    .mn4 .slot:hover{border-color:var(--gr)}
    .mn4 .slot input{display:none}
    .mn4 .slot:has(input:checked){background:var(--gr);color:#f3f2ec;border-color:var(--gr)}
    .mn4 button.submit{width:100%;margin-top:.4rem;background:var(--gr);color:#f3f2ec;padding:.9rem;border-radius:8px;font-size:.85rem;letter-spacing:.04em;transition:.3s}
    .mn4 button.submit:hover{opacity:.9}
    @media(max-width:440px){.mn4 .slots{grid-template-columns:repeat(3,1fr)}}
    `;
    const slots=['09:00','10:30','12:00','13:30','15:00','16:30','18:00','19:30']
      .map((t,i)=>`<label class="slot"><input type="radio" name="slot" ${i===0?'checked':''}>${t}</label>`).join('');
    const f=el(`<div class="mn4" data-card>
      <h2>Book a consultation</h2><p class="sub">A 45-minute call to talk through your project.</p>
      <form>
        <div class="f-field"><label class="f-label">Preferred date</label><input type="date" required></div>
        <label class="f-label">Available times</label>
        <div class="slots">${slots}</div>
        <div class="f-field"><label class="f-label">Your email</label><input type="email" required></div>
        <button class="submit" type="submit">Confirm booking</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wireSubmit(f,{title:'Booked.',body:'A calendar invite and call link are on their way.'});
  }
});

/* ════════════════════════════════════════════════════════
   UPLOAD-HEAVY TIER  (directly relevant to Belgravia CV project)
   ════════════════════════════════════════════════════════ */

/* 13 — Candidate Application w/ gated CV upload (mirrors the real job) */
FORMS.push({
  id:'candidate-cv', cat:'upload',
  title:'Candidate Application + CV',
  desc:'Qualifying questions gate a single CV upload (PDF/DOC/DOCX).',
  card:{bg:'linear-gradient(155deg,#1c1a17,#332b22)',accent:'#bfa15f',fg:'#f2ebdd'},
  render(mount){
    const css=`
    .up1{--gold:#bfa15f;--ink:#26211b;--cr:#f8f4ec;background:var(--cr);color:var(--ink);width:min(580px,100%);padding:clamp(2rem,5vw,3.2rem);border-radius:4px;box-shadow:0 30px 70px rgba(0,0,0,.45);font-family:'Inter',sans-serif}
    .up1 h2{font-family:'Fraunces',serif;font-weight:400;font-size:1.9rem;margin-bottom:.3rem}
    .up1 .sub{color:var(--gold);font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;margin-bottom:1.8rem}
    .up1 .f-label{font-size:.68rem;letter-spacing:.12em;text-transform:uppercase;color:#7a6f5d}
    .up1 input:not([type=file]),.up1 select{background:transparent;border:none;border-bottom:1px solid rgba(38,33,27,.2);padding:.55rem 0;color:var(--ink)}
    .up1 input:focus,.up1 select:focus{outline:none;border-bottom-color:var(--gold)}
    .up1 .gate{background:rgba(191,161,95,.08);border:1px solid rgba(191,161,95,.25);border-radius:8px;padding:1rem 1.2rem;margin:1.4rem 0}
    .up1 .gate p{font-size:.82rem;margin-bottom:.8rem;color:#6b6051}
    .up1 .yn{display:flex;gap:.6rem}
    .up1 .yn label{flex:1;text-align:center;padding:.5rem;border:1px solid rgba(38,33,27,.18);border-radius:6px;cursor:pointer;font-size:.85rem;transition:.18s}
    .up1 .yn input{display:none}
    .up1 .yn label:has(input:checked){background:var(--ink);color:var(--cr)}
    .up1 .cvbox{display:none;animation:fade .4s var(--ease)}
    .up1 .cvbox.show{display:block}
    @keyframes fade{from{opacity:0;transform:translateY(8px)}to{opacity:1}}
    .up1 .drop{border-color:rgba(191,161,95,.4)}
    .up1 .drop strong{color:var(--gold)}
    .up1 .lock{display:none;text-align:center;padding:1.2rem;font-size:.85rem;color:#9a8e7a;font-style:italic}
    .up1 .lock.show{display:block}
    .up1 button.submit{width:100%;margin-top:1.4rem;background:var(--ink);color:var(--cr);padding:.9rem;border-radius:4px;font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;transition:.3s}
    .up1 button.submit:hover{background:var(--gold)}
    `;
    const f=el(`<div class="up1" data-card>
      <h2>Candidate Application</h2><div class="sub">Belgravia & Co. · Private Service</div>
      <form>
        <div class="f-field"><label class="f-label">Full name</label><input required></div>
        <div class="f-field"><label class="f-label">Specialism</label><select><option>Estate Manager</option><option>Butler</option><option>Private Chef</option><option>Norland Nanny</option><option>Close Protection</option></select></div>
        <div class="gate">
          <p>Two quick questions before we can accept your CV.</p>
          <label class="f-label">Enhanced DBS within 12 months?</label>
          <div class="yn" style="margin:.4rem 0 1rem"><label><input type="radio" name="dbs" data-q>Yes</label><label><input type="radio" name="dbs" data-q2>No</label></div>
          <label class="f-label">5+ years in private households?</label>
          <div class="yn" style="margin:.4rem 0 0"><label><input type="radio" name="exp" data-q>Yes</label><label><input type="radio" name="exp" data-q2>No</label></div>
        </div>
        <div class="cvbox" id="cvbox">
          <label class="f-label">Upload your CV</label>
          <div class="drop"><input type="file" accept=".pdf,.doc,.docx"><strong>Drop your CV here</strong><br><span style="font-size:.78rem;opacity:.6">PDF, DOC or DOCX</span></div>
          <div class="filelist"></div>
        </div>
        <div class="lock" id="lock">CV upload unlocks once both criteria are met.</div>
        <button class="submit" type="submit">Submit application</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wireDrop(f);
    const check=()=>{
      const dbs=f.querySelector('[name=dbs][data-q]')?.checked;
      const exp=f.querySelector('[name=exp][data-q]')?.checked;
      const ok=dbs&&exp;
      f.querySelector('#cvbox').classList.toggle('show',ok);
      f.querySelector('#lock').classList.toggle('show',!ok);
    };
    f.querySelectorAll('[name=dbs],[name=exp]').forEach(r=>r.addEventListener('change',check));check();
    wireSubmit(f,{title:'Application submitted',body:'Thank you. Our placement team will be in touch if there is a fit.'});
  }
});

/* 14 — Multi-file portfolio drop (gallery upload) */
FORMS.push({
  id:'portfolio-drop', cat:'upload',
  title:'Portfolio Submission',
  desc:'Drag-and-drop multi-file upload with thumbnails and removal.',
  card:{bg:'linear-gradient(150deg,#101014,#1d1d28)',accent:'#a78bfa',fg:'#ede9fe'},
  render(mount){
    const css=`
    .up2{--ac:#a78bfa;background:#15151c;color:#ede9fe;width:min(600px,100%);padding:clamp(2rem,5vw,3rem);border-radius:18px;border:1px solid rgba(167,139,250,.18);font-family:'Space Grotesk',sans-serif}
    .up2 h2{font-size:1.6rem;font-weight:600}
    .up2 .sub{opacity:.55;font-size:.88rem;margin:.2rem 0 1.8rem}
    .up2 .f-label{font-size:.7rem;text-transform:uppercase;letter-spacing:.1em;color:#b9a8e8}
    .up2 input:not([type=file]),.up2 select{background:rgba(255,255,255,.04);border:1px solid rgba(167,139,250,.2);border-radius:10px;padding:.7rem .8rem;color:#ede9fe}
    .up2 input:focus,.up2 select:focus{outline:none;border-color:var(--ac)}
    .up2 .drop{border-color:rgba(167,139,250,.4);background:rgba(167,139,250,.04)}
    .up2 .drop strong{color:var(--ac)}
    .up2 .drop.over{background:rgba(167,139,250,.12)}
    .up2 .filelist{margin-top:1rem}
    .up2 .fileitem{background:rgba(167,139,250,.08)}
    .up2 button.submit{width:100%;margin-top:1.4rem;background:linear-gradient(90deg,#a78bfa,#7c3aed);color:#fff;padding:.9rem;border-radius:10px;font-weight:600;transition:.3s}
    .up2 button.submit:hover{filter:brightness(1.1);box-shadow:0 0 28px rgba(167,139,250,.4)}
    `;
    const f=el(`<div class="up2" data-card>
      <h2>Submit your portfolio</h2><div class="sub">Up to 10 images, PDFs, or videos — drag them all in at once.</div>
      <form>
        <div class="f-field"><label class="f-label">Your name</label><input required></div>
        <div class="f-field"><label class="f-label">Discipline</label><select><option>Photography</option><option>Illustration</option><option>Motion</option><option>3D / CGI</option></select></div>
        <div class="f-field"><label class="f-label">Work samples</label>
          <div class="drop"><input type="file" multiple accept="image/*,.pdf,video/*"><strong>Drop files here</strong><br><span style="font-size:.78rem;opacity:.6">or click to browse · multiple allowed</span></div>
          <div class="filelist"></div>
        </div>
        <button class="submit" type="submit">Submit portfolio</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wireDrop(f);
    wireSubmit(f,{title:'Portfolio received',body:'Our reviewers will look through your work and respond soon.'});
  }
});

/* 15 — Insurance claim w/ document evidence (multi-section + multi-upload) */
FORMS.push({
  id:'claim-evidence', cat:'upload',
  title:'Claim with Evidence',
  desc:'Structured claim form with categorised document + photo uploads.',
  card:{bg:'#eef1f4',accent:'#1e5fb4',fg:'#1b2733'},
  render(mount){
    const css=`
    .up3{--bl:#1e5fb4;background:#f1f4f7;color:#1b2733;width:min(620px,100%);padding:clamp(2rem,5vw,3rem);border-radius:12px;box-shadow:0 18px 44px rgba(0,0,0,.08);font-family:'Inter',sans-serif}
    .up3 h2{font-size:1.5rem;font-weight:700}
    .up3 .sub{opacity:.55;font-size:.9rem;margin:.2rem 0 1.8rem}
    .up3 .f-label{font-size:.7rem;letter-spacing:.08em;text-transform:uppercase;color:#5a6b7a}
    .up3 input:not([type=file]),.up3 select,.up3 textarea{background:#fff;border:1px solid rgba(27,39,51,.14);border-radius:8px;padding:.7rem .8rem;color:#1b2733}
    .up3 input:focus,.up3 select:focus,.up3 textarea:focus{outline:none;border-color:var(--bl);box-shadow:0 0 0 3px rgba(30,95,180,.12)}
    .up3 .row{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
    .up3 .section{border-top:1px solid rgba(27,39,51,.1);padding-top:1.4rem;margin-top:1.4rem}
    .up3 .section h3{font-size:.95rem;margin-bottom:1rem;font-weight:600}
    .up3 .drop{background:#fff;border-color:rgba(30,95,180,.3)}
    .up3 .drop strong{color:var(--bl)}
    .up3 .twoup{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
    .up3 button.submit{width:100%;margin-top:1.6rem;background:var(--bl);color:#fff;padding:.9rem;border-radius:8px;font-weight:600;transition:.3s}
    .up3 button.submit:hover{background:#17498c}
    @media(max-width:520px){.up3 .row,.up3 .twoup{grid-template-columns:1fr}}
    `;
    const f=el(`<div class="up3" data-card>
      <h2>File a claim</h2><div class="sub">Reference #CL-2026 · attach supporting documents below.</div>
      <form>
        <div class="row">
          <div class="f-field"><label class="f-label">Policy number</label><input required></div>
          <div class="f-field"><label class="f-label">Date of incident</label><input type="date"></div>
        </div>
        <div class="f-field"><label class="f-label">What happened?</label><textarea rows="3"></textarea></div>
        <div class="section">
          <h3>Supporting evidence</h3>
          <div class="twoup">
            <div class="f-field"><label class="f-label">Documents (PDF)</label>
              <div class="drop"><input type="file" multiple accept=".pdf"><strong>Add documents</strong></div>
              <div class="filelist"></div>
            </div>
            <div class="f-field"><label class="f-label">Photos</label>
              <div class="drop"><input type="file" multiple accept="image/*"><strong>Add photos</strong></div>
              <div class="filelist"></div>
            </div>
          </div>
        </div>
        <button class="submit" type="submit">Submit claim</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wireDrop(f);
    wireSubmit(f,{title:'Claim submitted',body:'Your claim and evidence are logged. An adjuster will be assigned within 48 hours.'});
  }
});

/* 16 — Avatar / single image upload w/ preview */
FORMS.push({
  id:'profile-avatar', cat:'upload',
  title:'Profile Setup + Avatar',
  desc:'Single-image upload with live circular preview and details.',
  card:{bg:'linear-gradient(150deg,#0f1a17,#163029)',accent:'#34d399',fg:'#d1fae5'},
  render(mount){
    const css=`
    .up4{--em:#34d399;background:#11201b;color:#d1fae5;width:min(520px,100%);padding:clamp(2rem,5vw,3rem);border-radius:18px;border:1px solid rgba(52,211,153,.18);font-family:'Space Grotesk',sans-serif}
    .up4 h2{font-size:1.5rem;font-weight:600;margin-bottom:1.8rem}
    .up4 .avwrap{display:flex;align-items:center;gap:1.4rem;margin-bottom:1.8rem}
    .up4 .av{width:84px;height:84px;border-radius:50%;background:rgba(52,211,153,.1);border:2px dashed rgba(52,211,153,.4);display:grid;place-items:center;overflow:hidden;cursor:pointer;flex-shrink:0;transition:.2s}
    .up4 .av:hover{border-color:var(--em)}
    .up4 .av img{width:100%;height:100%;object-fit:cover}
    .up4 .av span{font-size:.65rem;color:var(--em);text-align:center}
    .up4 .avwrap .txt{font-size:.82rem;opacity:.6}
    .up4 .avwrap input{display:none}
    .up4 .f-label{font-size:.7rem;text-transform:uppercase;letter-spacing:.1em;color:#86d9bd}
    .up4 input:not([type=file]),.up4 textarea{background:rgba(255,255,255,.04);border:1px solid rgba(52,211,153,.2);border-radius:10px;padding:.7rem .8rem;color:#d1fae5}
    .up4 input:focus,.up4 textarea:focus{outline:none;border-color:var(--em)}
    .up4 button.submit{width:100%;margin-top:1.4rem;background:var(--em);color:#11201b;padding:.9rem;border-radius:10px;font-weight:600;transition:.3s}
    .up4 button.submit:hover{box-shadow:0 0 26px rgba(52,211,153,.4)}
    `;
    const f=el(`<div class="up4" data-card>
      <h2>Set up your profile</h2>
      <form>
        <div class="avwrap">
          <label class="av" id="av"><span>Upload<br>photo</span><input type="file" accept="image/*"></label>
          <div class="txt">Add a profile picture.<br>Square images look best.</div>
        </div>
        <div class="f-field"><label class="f-label">Display name</label><input required></div>
        <div class="f-field"><label class="f-label">Bio</label><textarea rows="2" placeholder="A sentence about you."></textarea></div>
        <button class="submit" type="submit">Save profile</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    const av=f.querySelector('#av'),inp=av.querySelector('input');
    inp.onchange=()=>{const file=inp.files[0];if(!file)return;const url=URL.createObjectURL(file);av.innerHTML=`<img src="${url}">`;av.appendChild(inp);};
    wireSubmit(f,{title:'Profile saved',body:'Looking good. Your profile is now live.'});
  }
});

/* ════════════════════════════════════════════════════════
   MULTI-STEP / FULL-FIELD TIER
   ════════════════════════════════════════════════════════ */

/* 17 — Checkout flow (payment fields, address, order summary) */
FORMS.push({
  id:'checkout-flow', cat:'multistep',
  title:'Checkout — 3 Steps',
  desc:'Cart → shipping → payment, with formatted card input + summary.',
  card:{bg:'#16161a',accent:'#f5f5f5',fg:'#f5f5f5'},
  render(mount){
    const css=`
    .ms1{background:#fff;color:#18181b;width:min(620px,100%);padding:clamp(2rem,5vw,3rem);border-radius:16px;box-shadow:0 24px 60px rgba(0,0,0,.18);font-family:'Inter',sans-serif}
    .ms1 .top{display:flex;justify-content:space-between;align-items:center;margin-bottom:1.6rem}
    .ms1 .top h2{font-size:1.4rem;font-weight:700}
    .ms1 .top .total{font-weight:700;font-size:1.1rem}
    .ms1 .steps li{background:#e7e7ea}.ms1 .steps{color:#18181b}
    .ms1 .f-label{font-size:.7rem;letter-spacing:.06em;text-transform:uppercase;color:#71717a}
    .ms1 input,.ms1 select{background:#fff;border:1px solid #e0e0e4;border-radius:9px;padding:.7rem .8rem;color:#18181b}
    .ms1 input:focus,.ms1 select:focus{outline:none;border-color:#18181b;box-shadow:0 0 0 3px rgba(0,0,0,.08)}
    .ms1 .row{display:grid;grid-template-columns:1fr 1fr;gap:.9rem}
    .ms1 .row3{display:grid;grid-template-columns:2fr 1fr 1fr;gap:.9rem}
    .ms1 .cart-item{display:flex;gap:1rem;align-items:center;padding:.9rem 0;border-bottom:1px solid #eee}
    .ms1 .cart-item .th{width:54px;height:54px;border-radius:8px;background:linear-gradient(135deg,#ddd,#bbb);flex-shrink:0}
    .ms1 .cart-item .nm{flex:1;font-size:.92rem}
    .ms1 .cart-item .nm small{display:block;opacity:.5}
    .ms1 .actions{display:flex;justify-content:space-between;margin-top:1.8rem;align-items:center}
    .ms1 .stagecount{font-size:.8rem;color:#71717a}
    .ms1 button.go{background:#18181b;color:#fff;padding:.8rem 1.8rem;border-radius:9px;font-size:.85rem;font-weight:500;transition:.2s}
    .ms1 button.go:hover{opacity:.85}
    .ms1 button.back{color:#71717a;font-size:.85rem}
    .ms1 .cardrow{position:relative}
    .ms1 .cardrow .brand{position:absolute;right:.8rem;top:50%;transform:translateY(-50%);font-size:.7rem;font-weight:700;color:#71717a;letter-spacing:.05em}
    @media(max-width:480px){.ms1 .row,.ms1 .row3{grid-template-columns:1fr}}
    `;
    const f=el(`<div class="ms1" data-card>
      <div class="top"><h2>Checkout</h2><span class="total">$148.00</span></div>
      <ul class="steps"><li></li><li></li><li></li></ul>
      <form>
        <div data-step>
          <div class="cart-item"><div class="th"></div><div class="nm">Merino Crew Knit<small>Charcoal · M</small></div><span>$98.00</span></div>
          <div class="cart-item"><div class="th"></div><div class="nm">Cotton Oxford Shirt<small>White · M</small></div><span>$50.00</span></div>
        </div>
        <div data-step>
          <div class="f-field"><label class="f-label">Full name</label><input required></div>
          <div class="f-field"><label class="f-label">Address</label><input placeholder="Street address"></div>
          <div class="row3">
            <div class="f-field"><label class="f-label">City</label><input></div>
            <div class="f-field"><label class="f-label">State</label><input></div>
            <div class="f-field"><label class="f-label">ZIP</label><input inputmode="numeric"></div>
          </div>
        </div>
        <div data-step>
          <div class="f-field cardrow"><label class="f-label">Card number</label><input id="ccn" inputmode="numeric" placeholder="0000 0000 0000 0000"><span class="brand" id="ccbrand"></span></div>
          <div class="row">
            <div class="f-field"><label class="f-label">Expiry</label><input id="exp" placeholder="MM/YY"></div>
            <div class="f-field"><label class="f-label">CVC</label><input inputmode="numeric" maxlength="4" placeholder="123"></div>
          </div>
        </div>
        <div class="actions">
          <button type="button" class="back" data-prev>← Back</button>
          <span class="stagecount" data-stage>1 / 3</span>
          <button type="button" class="go" data-next>Continue</button>
          <button type="submit" class="go" style="display:none">Pay $148.00</button>
        </div>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wireSteps(f);
    const next=f.querySelector('[data-next]'),sub=f.querySelector('[type=submit]'),steps=[...f.querySelectorAll('[data-step]')];
    const obs=()=>{const last=steps[steps.length-1].style.display==='block';next.style.display=last?'none':'';sub.style.display=last?'':'none';};
    f.querySelectorAll('[data-next],[data-prev]').forEach(b=>b.addEventListener('click',()=>setTimeout(obs)));obs();
    // card formatting
    const ccn=f.querySelector('#ccn');
    ccn.addEventListener('input',()=>{
      let v=ccn.value.replace(/\D/g,'').slice(0,16);
      ccn.value=v.replace(/(.{4})/g,'$1 ').trim();
      const b=f.querySelector('#ccbrand');
      b.textContent=v[0]==='4'?'VISA':v[0]==='5'?'MASTERCARD':v[0]==='3'?'AMEX':'';
    });
    const exp=f.querySelector('#exp');
    exp.addEventListener('input',()=>{let v=exp.value.replace(/\D/g,'').slice(0,4);exp.value=v.length>2?v.slice(0,2)+'/'+v.slice(2):v;});
    wireSubmit(f,{title:'Payment confirmed',body:'Order #BL-4471 placed. A receipt is on its way.'});
  }
});

/* 18 — Event registration (conditional logic, dietary, +1) */
FORMS.push({
  id:'event-register', cat:'multistep',
  title:'Event Registration',
  desc:'Conditional fields: ticket type reveals relevant follow-ups.',
  card:{bg:'linear-gradient(150deg,#1a0f1f,#3a1a40)',accent:'#f0abfc',fg:'#fae8ff'},
  render(mount){
    const css=`
    .ms2{--pk:#e879c9;background:#fbf7fc;color:#2a1a2e;width:min(580px,100%);padding:clamp(2rem,5vw,3rem);border-radius:16px;box-shadow:0 22px 56px rgba(60,20,60,.14);font-family:'Inter',sans-serif}
    .ms2 .badge{font-size:.66rem;letter-spacing:.2em;text-transform:uppercase;color:var(--pk);font-weight:700;margin-bottom:.6rem}
    .ms2 h2{font-family:'Fraunces',serif;font-weight:400;font-size:1.9rem;line-height:1.05;margin-bottom:.3rem}
    .ms2 .date{opacity:.55;font-size:.9rem;margin-bottom:1.8rem}
    .ms2 .f-label{font-size:.7rem;text-transform:uppercase;letter-spacing:.08em;color:#7a5a7e}
    .ms2 input,.ms2 select{background:#fff;border:1px solid rgba(42,26,46,.14);border-radius:9px;padding:.7rem .8rem;color:#2a1a2e}
    .ms2 input:focus,.ms2 select:focus{outline:none;border-color:var(--pk);box-shadow:0 0 0 3px rgba(232,121,201,.15)}
    .ms2 .tickets{display:grid;gap:.6rem;margin-bottom:1.4rem}
    .ms2 .ticket{border:1px solid rgba(42,26,46,.14);border-radius:10px;padding:1rem;cursor:pointer;display:flex;justify-content:space-between;align-items:center;transition:.18s}
    .ms2 .ticket:hover{border-color:var(--pk)}
    .ms2 .ticket input{display:none}
    .ms2 .ticket:has(input:checked){border-color:var(--pk);background:rgba(232,121,201,.07)}
    .ms2 .ticket .nm{font-weight:600;font-size:.95rem}
    .ms2 .ticket .nm small{display:block;font-weight:400;opacity:.55;font-size:.8rem}
    .ms2 .cond{display:none;animation:fade .35s var(--ease)}
    .ms2 .cond.show{display:block}
    .ms2 button.submit{width:100%;margin-top:1rem;background:var(--pk);color:#fff;padding:.9rem;border-radius:9px;font-weight:600;transition:.3s}
    .ms2 button.submit:hover{filter:brightness(1.05)}
    `;
    const f=el(`<div class="ms2" data-card>
      <div class="badge">Design Summit 2026</div>
      <h2>Reserve your seat</h2><div class="date">14 November · The Barbican, London</div>
      <form>
        <div class="f-field"><label class="f-label">Full name</label><input required></div>
        <div class="f-field"><label class="f-label">Email</label><input type="email" required></div>
        <label class="f-label" style="margin-bottom:.5rem;display:block">Ticket</label>
        <div class="tickets">
          <label class="ticket"><span class="nm">General<small>Talks + expo</small></span><span>£95</span><input type="radio" name="tk" value="gen" checked></label>
          <label class="ticket"><span class="nm">VIP<small>Front rows + dinner</small></span><span>£280</span><input type="radio" name="tk" value="vip"></label>
          <label class="ticket"><span class="nm">Workshop pass<small>Hands-on sessions</small></span><span>£180</span><input type="radio" name="tk" value="ws"></label>
        </div>
        <div class="cond" data-when="vip">
          <div class="f-field"><label class="f-label">Dinner dietary needs</label><input placeholder="Vegan, allergies…"></div>
          <div class="f-field"><label class="f-label">Bringing a +1?</label><select><option>No</option><option>Yes — add a guest</option></select></div>
        </div>
        <div class="cond" data-when="ws">
          <div class="f-field"><label class="f-label">Pick your workshop</label><select><option>Design systems at scale</option><option>Motion for the web</option><option>Type & typography</option></select></div>
        </div>
        <button class="submit" type="submit">Confirm registration</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    const sync=()=>{const v=f.querySelector('[name=tk]:checked').value;f.querySelectorAll('.cond').forEach(c=>c.classList.toggle('show',c.dataset.when===v));};
    f.querySelectorAll('[name=tk]').forEach(r=>r.addEventListener('change',sync));sync();
    wireSubmit(f,{title:'Seat reserved',body:'Your ticket and calendar invite will arrive by email.'});
  }
});

/* 19 — Onboarding survey (sliders, matrix, ranking, all field types) */
FORMS.push({
  id:'onboarding-survey', cat:'multistep',
  title:'Onboarding Survey',
  desc:'Every field type: rating matrix, sliders, multi-select, ranking.',
  card:{bg:'linear-gradient(150deg,#0c1320,#15233d)',accent:'#38bdf8',fg:'#e0f2fe'},
  render(mount){
    const css=`
    .ms3{--sk:#38bdf8;background:#fff;color:#0f172a;width:min(640px,100%);padding:clamp(2rem,5vw,3rem);border-radius:16px;box-shadow:0 22px 56px rgba(0,0,0,.12);font-family:'Inter',sans-serif}
    .ms3 h2{font-size:1.5rem;font-weight:700;margin-bottom:.3rem}
    .ms3 .sub{opacity:.55;font-size:.9rem;margin-bottom:1.6rem}
    .ms3 .steps li{background:#e2e8f0}.ms3 .steps{color:var(--sk)}
    .ms3 .f-label{font-size:.78rem;font-weight:600;margin-bottom:.7rem;display:block}
    .ms3 .matrix{font-size:.85rem}
    .ms3 .matrix .mrow{display:grid;grid-template-columns:1.6fr repeat(4,1fr);align-items:center;gap:.3rem;padding:.5rem 0;border-top:1px solid #f1f5f9}
    .ms3 .matrix .mhead{font-size:.66rem;text-transform:uppercase;letter-spacing:.04em;color:#94a3b8;text-align:center}
    .ms3 .matrix input{display:none}
    .ms3 .matrix label{aspect-ratio:1;max-width:26px;margin:0 auto;border:1px solid #cbd5e1;border-radius:50%;cursor:pointer;transition:.15s}
    .ms3 .matrix label:has(input:checked){background:var(--sk);border-color:var(--sk)}
    .ms3 input[type=range]{accent-color:var(--sk);width:100%}
    .ms3 .rangewrap output{color:var(--sk);font-weight:700;min-width:2ch}
    .ms3 .multi{display:flex;flex-wrap:wrap;gap:.5rem}
    .ms3 .multi label{font-size:.85rem;padding:.45rem 1rem;border:1px solid #cbd5e1;border-radius:100px;cursor:pointer;transition:.15s}
    .ms3 .multi label:has(input:checked){background:var(--sk);color:#fff;border-color:var(--sk)}
    .ms3 .multi input{display:none}
    .ms3 .rank li{background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:.7rem .9rem;margin-bottom:.5rem;display:flex;align-items:center;gap:.7rem;cursor:grab;font-size:.9rem}
    .ms3 .rank li .grip{color:#cbd5e1}
    .ms3 .rank li.dragging{opacity:.4}
    .ms3 .actions{display:flex;justify-content:space-between;align-items:center;margin-top:1.8rem}
    .ms3 .stagecount{font-size:.8rem;color:#94a3b8}
    .ms3 button.go{background:#0f172a;color:#fff;padding:.8rem 1.8rem;border-radius:9px;font-size:.85rem;transition:.2s}
    .ms3 button.go:hover{background:var(--sk)}
    .ms3 button.back{color:#94a3b8;font-size:.85rem}
    `;
    const mrow=(label)=>`<div class="mrow"><span>${label}</span>${[1,2,3,4].map(n=>`<label><input type="radio" name="${label.replace(/\\W/g,'')}"></label>`).join('')}</div>`;
    const f=el(`<div class="ms3" data-card>
      <h2>Help us tailor things</h2><div class="sub">Three short steps — every answer shapes your setup.</div>
      <ul class="steps"><li></li><li></li><li></li></ul>
      <form>
        <div data-step>
          <label class="f-label">How much do you agree?</label>
          <div class="matrix">
            <div class="mrow" style="border:none"><span></span><span class="mhead">No</span><span class="mhead">Meh</span><span class="mhead">Yes</span><span class="mhead">Love</span></div>
            ${mrow('I work in a team')}
            ${mrow('I need integrations')}
            ${mrow('Speed matters most')}
          </div>
        </div>
        <div data-step>
          <label class="f-label">Team size</label>
          <div class="rangewrap" style="margin-bottom:1.6rem"><input type="range" min="1" max="200" value="12" oninput="this.nextElementSibling.value=this.value"><output>12</output></div>
          <label class="f-label">Which features interest you?</label>
          <div class="multi">
            <label><input type="checkbox">Analytics</label>
            <label><input type="checkbox">Automation</label>
            <label><input type="checkbox">API access</label>
            <label><input type="checkbox">SSO</label>
            <label><input type="checkbox">White-label</label>
          </div>
        </div>
        <div data-step>
          <label class="f-label">Rank your priorities (drag)</label>
          <ul class="rank">
            <li draggable="true"><span class="grip">⠿</span>Price</li>
            <li draggable="true"><span class="grip">⠿</span>Support</li>
            <li draggable="true"><span class="grip">⠿</span>Features</li>
            <li draggable="true"><span class="grip">⠿</span>Ease of use</li>
          </ul>
        </div>
        <div class="actions">
          <button type="button" class="back" data-prev>← Back</button>
          <span class="stagecount" data-stage>1 / 3</span>
          <button type="button" class="go" data-next>Next</button>
          <button type="submit" class="go" style="display:none">Finish setup</button>
        </div>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wireSteps(f);
    const next=f.querySelector('[data-next]'),sub=f.querySelector('[type=submit]'),steps=[...f.querySelectorAll('[data-step]')];
    const obs=()=>{const last=steps[steps.length-1].style.display==='block';next.style.display=last?'none':'';sub.style.display=last?'':'none';};
    f.querySelectorAll('[data-next],[data-prev]').forEach(b=>b.addEventListener('click',()=>setTimeout(obs)));obs();
    // drag ranking
    const ul=f.querySelector('.rank');let drag=null;
    ul.querySelectorAll('li').forEach(li=>{
      li.addEventListener('dragstart',()=>{drag=li;li.classList.add('dragging');});
      li.addEventListener('dragend',()=>{drag=null;li.classList.remove('dragging');});
    });
    ul.addEventListener('dragover',e=>{e.preventDefault();const after=[...ul.querySelectorAll('li:not(.dragging)')].find(c=>e.clientY<=c.getBoundingClientRect().top+c.offsetHeight/2);after?ul.insertBefore(drag,after):ul.appendChild(drag);});
    wireSubmit(f,{title:'All set!',body:'Your workspace is configured to match your answers.'});
  }
});

/* 20 — Job application full (multi-step, work history, upload, terms) */
FORMS.push({
  id:'job-application', cat:'multistep',
  title:'Job Application — Full',
  desc:'4-step hiring flow: details, history, CV upload, declarations.',
  card:{bg:'linear-gradient(150deg,#13131a,#23232f)',accent:'#fbbf24',fg:'#fef3c7'},
  render(mount){
    const css=`
    .ms4{--am:#f59e0b;background:#fff;color:#1c1917;width:min(640px,100%);padding:clamp(2rem,5vw,3rem);border-radius:16px;box-shadow:0 22px 56px rgba(0,0,0,.14);font-family:'Inter',sans-serif}
    .ms4 .head{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:1.4rem}
    .ms4 .head h2{font-size:1.45rem;font-weight:700}
    .ms4 .head .role{font-size:.78rem;color:var(--am);font-weight:600;letter-spacing:.04em}
    .ms4 .steps li{background:#e7e5e4}.ms4 .steps{color:var(--am)}
    .ms4 .f-label{font-size:.7rem;letter-spacing:.06em;text-transform:uppercase;color:#78716c}
    .ms4 input:not([type=file]):not([type=checkbox]),.ms4 select,.ms4 textarea{background:#fff;border:1px solid #e7e5e4;border-radius:9px;padding:.7rem .8rem;color:#1c1917}
    .ms4 input:focus,.ms4 select:focus,.ms4 textarea:focus{outline:none;border-color:var(--am);box-shadow:0 0 0 3px rgba(245,158,11,.14)}
    .ms4 .row{display:grid;grid-template-columns:1fr 1fr;gap:.9rem}
    .ms4 .drop{border-color:rgba(245,158,11,.4)}
    .ms4 .drop strong{color:var(--am)}
    .ms4 .check{display:flex;gap:.7rem;align-items:flex-start;font-size:.88rem;margin-bottom:.9rem;cursor:pointer;line-height:1.4}
    .ms4 .check input{width:18px;height:18px;margin-top:1px;accent-color:var(--am);flex-shrink:0}
    .ms4 .actions{display:flex;justify-content:space-between;align-items:center;margin-top:1.8rem}
    .ms4 .stagecount{font-size:.8rem;color:#a8a29e}
    .ms4 button.go{background:#1c1917;color:#fff;padding:.8rem 1.8rem;border-radius:9px;font-size:.85rem;transition:.2s}
    .ms4 button.go:hover{background:var(--am)}
    .ms4 button.back{color:#a8a29e;font-size:.85rem}
    @media(max-width:480px){.ms4 .row{grid-template-columns:1fr}}
    `;
    const f=el(`<div class="ms4" data-card>
      <div class="head"><h2>Apply now</h2><span class="role">Senior Frontend Engineer</span></div>
      <ul class="steps"><li></li><li></li><li></li><li></li></ul>
      <form>
        <div data-step>
          <div class="row">
            <div class="f-field"><label class="f-label">First name</label><input required></div>
            <div class="f-field"><label class="f-label">Last name</label><input required></div>
          </div>
          <div class="f-field"><label class="f-label">Email</label><input type="email" required></div>
          <div class="f-field"><label class="f-label">Location</label><input placeholder="City, country"></div>
        </div>
        <div data-step>
          <div class="f-field"><label class="f-label">Current role</label><input></div>
          <div class="f-field"><label class="f-label">Years of experience</label><select><option>0–2</option><option>3–5</option><option>6–9</option><option>10+</option></select></div>
          <div class="f-field"><label class="f-label">Portfolio / LinkedIn</label><input type="url" placeholder="https://"></div>
        </div>
        <div data-step>
          <div class="f-field"><label class="f-label">Upload CV / Résumé</label>
            <div class="drop"><input type="file" accept=".pdf,.doc,.docx"><strong>Drop your CV</strong><br><span style="font-size:.78rem;opacity:.6">PDF or Word</span></div>
            <div class="filelist"></div>
          </div>
          <div class="f-field"><label class="f-label">Cover note (optional)</label><textarea rows="3"></textarea></div>
        </div>
        <div data-step>
          <label class="check"><input type="checkbox" required>I confirm the information provided is accurate.</label>
          <label class="check"><input type="checkbox" required>I consent to my data being processed for this application.</label>
          <label class="check"><input type="checkbox">Keep me in mind for future roles.</label>
        </div>
        <div class="actions">
          <button type="button" class="back" data-prev>← Back</button>
          <span class="stagecount" data-stage>1 / 4</span>
          <button type="button" class="go" data-next>Next</button>
          <button type="submit" class="go" style="display:none">Submit application</button>
        </div>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wireSteps(f);wireDrop(f);
    const next=f.querySelector('[data-next]'),sub=f.querySelector('[type=submit]'),steps=[...f.querySelectorAll('[data-step]')];
    const obs=()=>{const last=steps[steps.length-1].style.display==='block';next.style.display=last?'none':'';sub.style.display=last?'':'none';};
    f.querySelectorAll('[data-next],[data-prev]').forEach(b=>b.addEventListener('click',()=>setTimeout(obs)));obs();
    wireSubmit(f,{title:'Application received',body:"Thanks for applying. We'll review and get back to you within a week."});
  }
});
