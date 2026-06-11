/* ============================================================
   FORM ATELIER — extended collection (Belgravia-grade)
   Dark luxury · awwwards-style · varied typography
   Appends to the same FORMS array. Uses popups.js helpers.
   ============================================================ */

/* ════════════════════════════════════════════════════════
   SIGNATURE LUXURY  (tuned to Belgravia #1c1b1b / Mayfair)
   ════════════════════════════════════════════════════════ */

/* 21 — The Belgravia Mandate (hero, dark, gold hairline, serif) */
FORMS.push({
  id:'belgravia-mandate', cat:'luxury',
  title:'The Belgravia Mandate',
  desc:'Dark Mayfair palette, gold hairlines, Cormorant display. Confirmation seal popup.',
  card:{bg:'linear-gradient(165deg,#100f0d,#1c1b1b 55%,#241f17)',accent:'#c9a24b',fg:'#f0ebdd'},
  render(mount){
    const css=`
    .sg1{--gold:#c2994a;--bg:#161513;--pa:#efe9dc;background:
      radial-gradient(120% 80% at 50% -10%,rgba(194,153,74,.10),transparent 60%),var(--bg);
      color:var(--pa);width:min(620px,100%);padding:clamp(2.2rem,5vw,3.6rem);border:1px solid rgba(194,153,74,.22);position:relative;font-family:'Inter',sans-serif}
    .sg1 .frame{position:absolute;inset:10px;border:1px solid rgba(194,153,74,.12);pointer-events:none}
    .sg1 .eyebrow{text-align:center;font-size:.62rem;letter-spacing:.45em;text-transform:uppercase;color:var(--gold);margin-bottom:1.1rem}
    .sg1 h2{font-family:'Cormorant Garamond',serif;font-weight:500;font-size:clamp(2.1rem,5vw,3.1rem);text-align:center;line-height:1.02;letter-spacing:.01em}
    .sg1 .tag{text-align:center;font-style:italic;font-family:'Cormorant Garamond',serif;font-size:1.05rem;opacity:.55;margin:.5rem 0 .2rem}
    .sg1 .div{display:flex;align-items:center;gap:.8rem;justify-content:center;margin:1.4rem 0 2rem}
    .sg1 .div::before,.sg1 .div::after{content:"";height:1px;width:54px;background:linear-gradient(90deg,transparent,var(--gold))}
    .sg1 .div::after{background:linear-gradient(90deg,var(--gold),transparent)}
    .sg1 .div span{width:5px;height:5px;background:var(--gold);transform:rotate(45deg)}
    .sg1 .f-label{font-size:.64rem;letter-spacing:.16em;text-transform:uppercase;color:#9a8f78}
    .sg1 input,.sg1 select,.sg1 textarea{background:transparent;border:none;border-bottom:1px solid rgba(194,153,74,.28);padding:.6rem 0;color:var(--pa)}
    .sg1 input::placeholder{color:rgba(239,233,220,.3)}
    .sg1 input:focus,.sg1 select:focus,.sg1 textarea:focus{outline:none;border-bottom-color:var(--gold)}
    .sg1 select option{background:var(--bg)}
    .sg1 .row{display:grid;grid-template-columns:1fr 1fr;gap:1.4rem}
    .sg1 button.submit{display:block;margin:2.4rem auto 0;background:transparent;border:1px solid var(--gold);color:var(--gold);padding:.85rem 2.6rem;font-size:.68rem;letter-spacing:.28em;text-transform:uppercase;transition:.4s var(--ease)}
    .sg1 button.submit:hover{background:var(--gold);color:var(--bg);letter-spacing:.32em}
    @media(max-width:520px){.sg1 .row{grid-template-columns:1fr}}
    `;
    const f=el(`<div class="sg1" data-card>
      <div class="frame"></div>
      <div class="eyebrow">Belgravia & Co.</div>
      <h2>A Private Mandate</h2>
      <div class="tag">The preservation of time & reputation</div>
      <div class="div"><span></span></div>
      <form>
        <div class="f-field"><label class="f-label">Principal / family office</label><input required placeholder="In confidence"></div>
        <div class="row">
          <div class="f-field"><label class="f-label">Discreet email</label><input type="email" required></div>
          <div class="f-field"><label class="f-label">Private line</label><input type="tel"></div>
        </div>
        <div class="f-field"><label class="f-label">Principal residence</label>
          <select required><option value="">Select</option><option>Mayfair / Belgravia</option><option>Monaco</option><option>Geneva / Gstaad</option><option>Dubai</option><option>Multiple — global portfolio</option></select>
        </div>
        <div class="f-field"><label class="f-label">The nature of the engagement</label><textarea rows="3" placeholder="Shared only with the founder."></textarea></div>
        <button class="submit" type="submit">Submit in confidence</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wirePopSubmit(f,{title:'Received in confidence',body:'The founder will respond personally within one business day. Your details are sealed.',accent:'#c2994a',bg:'rgba(22,21,19,.9)',fg:'#efe9dc',icon:'crown',toast:{title:'Mandate logged',body:'A sealed acknowledgement is on its way.',icon:'crown'}});
  }
});

/* 22 — Maison d'Or (warm black + champagne, Fraunces) */
FORMS.push({
  id:'maison-dor', cat:'luxury',
  title:"Maison d'Or Membership",
  desc:'Champagne-on-black invitation request. Fraunces display, foil accents.',
  card:{bg:'linear-gradient(160deg,#0c0a08,#1a1410 60%,#2b2114)',accent:'#e6c789',fg:'#f5edda'},
  render(mount){
    const css=`
    .sg2{--ch:#e0bd80;--bg:#120e0a;--pa:#f5edda;background:var(--bg);color:var(--pa);width:min(560px,100%);padding:clamp(2.2rem,5vw,3.6rem);border-radius:2px;position:relative;overflow:hidden;font-family:'Inter',sans-serif}
    .sg2::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,transparent,var(--ch),transparent)}
    .sg2 .mono{font-family:'Fraunces',serif;font-size:3.4rem;text-align:center;line-height:1;background:linear-gradient(180deg,#f3e3bb,#caa258);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;font-weight:400}
    .sg2 h2{text-align:center;font-size:.7rem;letter-spacing:.5em;text-transform:uppercase;color:var(--ch);margin:.8rem 0 .3rem}
    .sg2 .sub{text-align:center;font-size:.82rem;opacity:.5;margin-bottom:2.2rem}
    .sg2 .f-label{font-size:.64rem;letter-spacing:.15em;text-transform:uppercase;color:#a8946d}
    .sg2 input,.sg2 select{background:rgba(224,189,128,.04);border:1px solid rgba(224,189,128,.2);border-radius:2px;padding:.72rem .85rem;color:var(--pa)}
    .sg2 input:focus,.sg2 select:focus{outline:none;border-color:var(--ch);background:rgba(224,189,128,.07)}
    .sg2 select option{background:var(--bg)}
    .sg2 .tier{display:grid;grid-template-columns:1fr 1fr 1fr;gap:.5rem;margin-bottom:.4rem}
    .sg2 .tier label{text-align:center;padding:.7rem .3rem;border:1px solid rgba(224,189,128,.2);border-radius:2px;cursor:pointer;font-size:.78rem;transition:.25s;letter-spacing:.04em}
    .sg2 .tier input{display:none}
    .sg2 .tier label:has(input:checked){background:var(--ch);color:var(--bg);border-color:var(--ch);font-weight:600}
    .sg2 button.submit{width:100%;margin-top:1.6rem;background:linear-gradient(180deg,#e9cd97,#c9a258);color:#1a130a;padding:.9rem;border-radius:2px;font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;font-weight:700;transition:.3s}
    .sg2 button.submit:hover{filter:brightness(1.08);box-shadow:0 8px 30px rgba(224,189,128,.3)}
    `;
    const f=el(`<div class="sg2" data-card>
      <div class="mono">M</div>
      <h2>Maison d'Or</h2>
      <div class="sub">By invitation · est. 1921</div>
      <form>
        <div class="f-field"><label class="f-label">Full name</label><input required></div>
        <div class="f-field"><label class="f-label">Sponsor member (if any)</label><input placeholder="Member name or number"></div>
        <div class="f-field"><label class="f-label">Membership tier</label>
          <div class="tier">
            <label><input type="radio" name="tier" checked>Or</label>
            <label><input type="radio" name="tier">Platine</label>
            <label><input type="radio" name="tier">Noir</label>
          </div>
        </div>
        <div class="f-field"><label class="f-label">Email</label><input type="email" required></div>
        <button class="submit" type="submit">Request invitation</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wirePopSubmit(f,{title:'Invitation requested',body:'The membership committee reviews all applications privately. You will hear from us by post.',accent:'#e0bd80',bg:'rgba(18,14,10,.92)',fg:'#f5edda',icon:'crown',toast:{title:'Application received',body:'Awaiting committee review.',icon:'crown'}});
  }
});

/* 23 — Noir Concierge (ultra-minimal black, mono labels) */
FORMS.push({
  id:'noir-concierge', cat:'luxury',
  title:'Noir Concierge Request',
  desc:'Pure black, hairline mono labels, single accent. Restraint as luxury.',
  card:{bg:'#0a0a0a',accent:'#b8b2a6',fg:'#eae7e0'},
  render(mount){
    const css=`
    .sg3{--ac:#c0bbb0;--bg:#0a0a0a;--pa:#eae7e0;background:var(--bg);color:var(--pa);width:min(540px,100%);padding:clamp(2.4rem,6vw,4rem);border:1px solid #1e1e1e;font-family:'Inter',sans-serif}
    .sg3 .no{font-family:'JetBrains Mono',monospace;font-size:.66rem;letter-spacing:.3em;color:#5a574f;margin-bottom:2.4rem}
    .sg3 h2{font-weight:300;font-size:2rem;letter-spacing:-.01em;line-height:1.1;margin-bottom:.6rem}
    .sg3 .lede{opacity:.45;font-size:.88rem;margin-bottom:2.6rem;font-weight:300}
    .sg3 .f-field{border-top:1px solid #1c1c1c;padding:1.3rem 0;margin:0}
    .sg3 .f-label{font-family:'JetBrains Mono',monospace;font-size:.62rem;letter-spacing:.18em;text-transform:uppercase;color:#6a665d}
    .sg3 input,.sg3 select,.sg3 textarea{background:transparent;border:none;padding:.4rem 0 0;color:var(--pa);font-weight:300;font-size:1.02rem}
    .sg3 input::placeholder{color:#3a382f}
    .sg3 input:focus,.sg3 select:focus,.sg3 textarea:focus{outline:none}
    .sg3 select option{background:var(--bg)}
    .sg3 button.submit{margin-top:2rem;width:100%;background:var(--pa);color:var(--bg);padding:.95rem;font-size:.66rem;letter-spacing:.24em;text-transform:uppercase;font-weight:500;transition:.3s}
    .sg3 button.submit:hover{background:var(--ac)}
    `;
    const f=el(`<div class="sg3" data-card>
      <div class="no">CONCIERGE / 00</div>
      <h2>How may we assist?</h2>
      <p class="lede">A single point of contact. Anything, anywhere, at any hour.</p>
      <form>
        <div class="f-field"><label class="f-label">Name</label><input required></div>
        <div class="f-field"><label class="f-label">Service</label><select><option>Private travel</option><option>Reservations</option><option>Acquisitions</option><option>Events</option><option>Other</option></select></div>
        <div class="f-field"><label class="f-label">Request</label><input placeholder="Tell us what you need."></div>
        <button class="submit" type="submit">Send request</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wirePopSubmit(f,{title:'At your service',body:'Your dedicated concierge will be in touch within the hour.',accent:'#c0bbb0',bg:'rgba(10,10,10,.92)',fg:'#eae7e0',icon:'check',toast:{title:'Request sent',body:'A concierge has been assigned.'}});
  }
});

/* 24 — Estate Manager Application (Belgravia track, dark, gated CV popup) */
FORMS.push({
  id:'estate-manager-apply', cat:'luxury',
  title:'Estate Manager Application',
  desc:"Belgravia career track. Self-scoring feel, gated CV, tiered outcome popup.",
  card:{bg:'linear-gradient(160deg,#121110,#211d16)',accent:'#bf9d56',fg:'#efe7d6'},
  render(mount){
    const css=`
    .sg4{--gold:#bf9d56;--bg:#15140f;--pa:#efe7d6;background:var(--bg);color:var(--pa);width:min(600px,100%);padding:clamp(2.2rem,5vw,3.4rem);border:1px solid rgba(191,157,86,.2);font-family:'Inter',sans-serif}
    .sg4 .kick{font-size:.6rem;letter-spacing:.4em;text-transform:uppercase;color:var(--gold);margin-bottom:.8rem}
    .sg4 h2{font-family:'Cormorant Garamond',serif;font-weight:500;font-size:2.2rem;line-height:1;margin-bottom:.3rem}
    .sg4 .sub{opacity:.5;font-size:.85rem;margin-bottom:2rem}
    .sg4 .steps li{background:rgba(191,157,86,.15)}.sg4 .steps{color:var(--gold)}
    .sg4 .f-label{font-size:.64rem;letter-spacing:.15em;text-transform:uppercase;color:#998c70}
    .sg4 input,.sg4 select{background:transparent;border:none;border-bottom:1px solid rgba(191,157,86,.25);padding:.55rem 0;color:var(--pa)}
    .sg4 input:focus,.sg4 select:focus{outline:none;border-bottom-color:var(--gold)}
    .sg4 select option{background:var(--bg)}
    .sg4 .choices{display:grid;gap:.5rem}
    .sg4 .choice{border:1px solid rgba(191,157,86,.2);border-radius:3px;padding:.7rem .9rem;cursor:pointer;font-size:.88rem;transition:.2s;display:flex;justify-content:space-between;align-items:center}
    .sg4 .choice:hover{border-color:var(--gold)}
    .sg4 .choice input{display:none}
    .sg4 .choice:has(input:checked){background:rgba(191,157,86,.1);border-color:var(--gold)}
    .sg4 .choice .pts{font-family:'JetBrains Mono',monospace;font-size:.7rem;color:var(--gold);opacity:0;transition:.2s}
    .sg4 .choice:has(input:checked) .pts{opacity:.8}
    .sg4 .actions{display:flex;justify-content:space-between;align-items:center;margin-top:2rem}
    .sg4 .stagecount{font-family:'Cormorant Garamond',serif;font-style:italic;color:var(--gold)}
    .sg4 button.go{background:transparent;border:1px solid var(--gold);color:var(--gold);padding:.75rem 1.8rem;font-size:.66rem;letter-spacing:.22em;text-transform:uppercase;transition:.3s}
    .sg4 button.go:hover{background:var(--gold);color:var(--bg)}
    .sg4 button.back{color:#998c70;font-size:.66rem;letter-spacing:.16em;text-transform:uppercase}
    .sg4 .cvbox{display:none}.sg4 .cvbox.show{display:block;animation:fade .4s var(--ease)}
    .sg4 .drop{border-color:rgba(191,157,86,.35)}.sg4 .drop strong{color:var(--gold)}
    `;
    const f=el(`<div class="sg4" data-card>
      <div class="kick">Belgravia & Co. · Career Track</div>
      <h2>Estate Manager / Chief of Staff</h2>
      <div class="sub">A confidential assessment. Discretion assured throughout.</div>
      <ul class="steps"><li></li><li></li><li></li></ul>
      <form>
        <div data-step>
          <div class="f-field"><label class="f-label">Full name</label><input required></div>
          <div class="f-field"><label class="f-label">Years managing multi-property international portfolios</label>
            <div class="choices">
              <label class="choice"><span>Under 5 years</span><input type="radio" name="yrs"><span class="pts">+0</span></label>
              <label class="choice"><span>5 years or more</span><input type="radio" name="yrs" data-pass><span class="pts">+5</span></label>
            </div>
          </div>
          <div class="f-field"><label class="f-label">Annual operating budget overseen</label>
            <div class="choices">
              <label class="choice"><span>Under £1M</span><input type="radio" name="bud"><span class="pts">+1</span></label>
              <label class="choice"><span>£1M – £5M</span><input type="radio" name="bud" data-pass><span class="pts">+4</span></label>
              <label class="choice"><span>Over £5M</span><input type="radio" name="bud" data-pass><span class="pts">+6</span></label>
            </div>
          </div>
        </div>
        <div data-step>
          <div class="f-field"><label class="f-label">Family Office service for a prominent principal</label>
            <div class="choices">
              <label class="choice"><span>Yes — with enhanced NDA</span><input type="radio" name="fo" data-pass><span class="pts">+8</span></label>
              <label class="choice"><span>Yes</span><input type="radio" name="fo" data-pass><span class="pts">+5</span></label>
              <label class="choice"><span>Not yet</span><input type="radio" name="fo"><span class="pts">+0</span></label>
            </div>
          </div>
          <div class="f-field"><label class="f-label">Live-in staff directly managed</label>
            <select><option>Under 3</option><option>3 – 7</option><option>8 – 15</option><option>16 or more</option></select>
          </div>
        </div>
        <div data-step>
          <div class="f-field"><label class="f-label">A note on your most significant engagement (optional)</label><input placeholder="One line."></div>
          <div class="cvbox" id="cvbox">
            <label class="f-label">Your profile aligns with our standard — please attach your CV</label>
            <div class="drop"><input type="file" accept=".pdf,.doc,.docx"><strong>Attach CV</strong><br><span style="font-size:.76rem;opacity:.5">PDF, DOC or DOCX · 5MB max</span></div>
            <div class="filelist"></div>
          </div>
        </div>
        <div class="actions">
          <button type="button" class="back" data-prev>Back</button>
          <span class="stagecount" data-stage>I / III</span>
          <button type="button" class="go" data-next>Continue</button>
          <button type="submit" class="go" style="display:none">Submit application</button>
        </div>
      </form>
    </div>`);
    mount.append(scope(css),f);
    const ctl=wireSteps(f);wireDrop(f);
    // roman numerals for stage
    const roman=['I / III','II / III','III / III'];
    const stage=f.querySelector('[data-stage]');
    const steps=[...f.querySelectorAll('[data-step]')];
    const next=f.querySelector('[data-next]'),sub=f.querySelector('[type=submit]');
    const obs=()=>{
      const idx=steps.findIndex(s=>s.style.display==='block');
      if(idx>=0&&stage)stage.textContent=roman[idx];
      const last=idx===steps.length-1;next.style.display=last?'none':'';sub.style.display=last?'':'none';
      // reveal CV if scoring passes (proxy: any data-pass selected)
      if(last){const passed=f.querySelectorAll('[data-pass]:checked').length>=2;f.querySelector('#cvbox').classList.toggle('show',passed);}
    };
    f.querySelectorAll('[data-next],[data-prev]').forEach(b=>b.addEventListener('click',()=>setTimeout(obs)));obs();
    wirePopSubmit(f,{title:'Application submitted',body:'Thank you. Should your profile align with a current mandate, the founder will make contact directly.',accent:'#bf9d56',bg:'rgba(21,20,15,.92)',fg:'#efe7d6',icon:'crown',toast:{title:'Profile received',body:'Under confidential review.',icon:'crown'}});
  }
});

/* 25 — Private Viewing (real estate / art, editorial dark) */
FORMS.push({
  id:'private-viewing', cat:'luxury',
  title:'Private Viewing Request',
  desc:'Prime property viewing. Big serif, generous space, refined date pick.',
  card:{bg:'linear-gradient(155deg,#0d0d0f,#1a1a20)',accent:'#a9b4c4',fg:'#eef0f4'},
  render(mount){
    const css=`
    .sg5{--st:#aeb8c7;--bg:#101013;--pa:#eef0f4;background:var(--bg);color:var(--pa);width:min(620px,100%);padding:clamp(2.4rem,5vw,3.8rem);font-family:'Inter',sans-serif;position:relative}
    .sg5 .ref{position:absolute;top:clamp(1.6rem,4vw,2.6rem);right:clamp(1.6rem,4vw,2.6rem);font-family:'JetBrains Mono',monospace;font-size:.66rem;color:#5d6470;letter-spacing:.1em}
    .sg5 .eyebrow{font-size:.62rem;letter-spacing:.36em;text-transform:uppercase;color:var(--st);opacity:.7;margin-bottom:1.2rem}
    .sg5 h2{font-family:'Fraunces',serif;font-weight:300;font-size:clamp(2.2rem,5vw,3rem);line-height:1.02;margin-bottom:.5rem;max-width:16ch}
    .sg5 .addr{opacity:.5;font-size:.92rem;margin-bottom:2.4rem}
    .sg5 .f-label{font-size:.64rem;letter-spacing:.14em;text-transform:uppercase;color:#7a8290}
    .sg5 input,.sg5 select{background:rgba(174,184,199,.05);border:1px solid rgba(174,184,199,.16);border-radius:4px;padding:.7rem .85rem;color:var(--pa)}
    .sg5 input:focus,.sg5 select:focus{outline:none;border-color:var(--st)}
    .sg5 select option{background:var(--bg)}
    .sg5 .row{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
    .sg5 button.submit{margin-top:1.8rem;background:var(--pa);color:var(--bg);padding:.9rem 2.4rem;border-radius:4px;font-size:.68rem;letter-spacing:.2em;text-transform:uppercase;font-weight:600;transition:.3s}
    .sg5 button.submit:hover{background:var(--st)}
    @media(max-width:480px){.sg5 .row{grid-template-columns:1fr}}
    `;
    const f=el(`<div class="sg5" data-card>
      <div class="ref">REF · MW-0041</div>
      <div class="eyebrow">Prime Central London</div>
      <h2>An Eaton Square residence</h2>
      <div class="addr">Six bedrooms · 8,200 sq ft · by appointment only</div>
      <form>
        <div class="f-field"><label class="f-label">Your name</label><input required></div>
        <div class="row">
          <div class="f-field"><label class="f-label">Preferred date</label><input type="date"></div>
          <div class="f-field"><label class="f-label">Time</label><select><option>Morning</option><option>Afternoon</option><option>Evening</option></select></div>
        </div>
        <div class="f-field"><label class="f-label">Acting as</label><select><option>Principal</option><option>Family office</option><option>Buying agent</option></select></div>
        <div class="f-field"><label class="f-label">Email</label><input type="email" required></div>
        <button class="submit" type="submit">Request viewing</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wirePopSubmit(f,{title:'Viewing requested',body:'Our agent will confirm your private appointment shortly.',accent:'#aeb8c7',bg:'rgba(16,16,19,.92)',fg:'#eef0f4',icon:'check',toast:{title:'Request sent',body:'Awaiting agent confirmation.'}});
  }
});

/* 26 — Couture Appointment (deep wine + ivory, DM Serif) */
FORMS.push({
  id:'couture-appointment', cat:'luxury',
  title:'Couture Appointment',
  desc:'Oxblood and ivory, DM Serif Display, refined radio swatches.',
  card:{bg:'linear-gradient(160deg,#1a0e11,#2e1419)',accent:'#c98b94',fg:'#f3e6e3'},
  render(mount){
    const css=`
    .sg6{--ros:#c98b94;--bg:#1c0f12;--pa:#f3e6e3;background:var(--bg);color:var(--pa);width:min(560px,100%);padding:clamp(2.2rem,5vw,3.6rem);font-family:'Inter',sans-serif;border:1px solid rgba(201,139,148,.18)}
    .sg6 .house{font-family:'DM Serif Display',serif;font-size:2.6rem;text-align:center;line-height:1;letter-spacing:.01em}
    .sg6 .loc{text-align:center;font-size:.64rem;letter-spacing:.36em;text-transform:uppercase;color:var(--ros);margin:.6rem 0 2.2rem}
    .sg6 .f-label{font-size:.64rem;letter-spacing:.14em;text-transform:uppercase;color:#b08c91}
    .sg6 input,.sg6 select{background:transparent;border:none;border-bottom:1px solid rgba(201,139,148,.25);padding:.6rem 0;color:var(--pa)}
    .sg6 input:focus,.sg6 select:focus{outline:none;border-bottom-color:var(--ros)}
    .sg6 select option{background:var(--bg)}
    .sg6 .occ{display:flex;flex-wrap:wrap;gap:.5rem}
    .sg6 .occ label{font-size:.82rem;padding:.5rem 1rem;border:1px solid rgba(201,139,148,.25);border-radius:100px;cursor:pointer;transition:.2s}
    .sg6 .occ input{display:none}
    .sg6 .occ label:has(input:checked){background:var(--ros);color:var(--bg);border-color:var(--ros)}
    .sg6 button.submit{width:100%;margin-top:1.8rem;background:var(--ros);color:var(--bg);padding:.9rem;font-size:.68rem;letter-spacing:.2em;text-transform:uppercase;font-weight:600;transition:.3s}
    .sg6 button.submit:hover{filter:brightness(1.08)}
    `;
    const f=el(`<div class="sg6" data-card>
      <div class="house">Vionne</div>
      <div class="loc">Paris · Atelier appointments</div>
      <form>
        <div class="f-field"><label class="f-label">Name</label><input required></div>
        <div class="f-field"><label class="f-label">Occasion</label>
          <div class="occ">
            <label><input type="checkbox">Bridal</label>
            <label><input type="checkbox">Gala</label>
            <label><input type="checkbox">Red carpet</label>
            <label><input type="checkbox">Private</label>
          </div>
        </div>
        <div class="f-field"><label class="f-label">Preferred atelier</label><select><option>Avenue Montaigne</option><option>Mayfair</option><option>New York</option></select></div>
        <div class="f-field"><label class="f-label">Email</label><input type="email" required></div>
        <button class="submit" type="submit">Request appointment</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wirePopSubmit(f,{title:'Appointment requested',body:'Our atelier director will write to arrange your private fitting.',accent:'#c98b94',bg:'rgba(28,15,18,.92)',fg:'#f3e6e3',icon:'quill',toast:{title:'Received',body:'The atelier will be in touch.',icon:'quill'}});
  }
});

/* 27 — Cellar Allocation (vintage wine, parchment-on-charcoal) */
FORMS.push({
  id:'cellar-allocation', cat:'luxury',
  title:'Cellar Allocation Request',
  desc:'En primeur allocation. Parchment serif on charcoal, vintage selector.',
  card:{bg:'linear-gradient(160deg,#11100d,#221c12)',accent:'#b89968',fg:'#ede4cf'},
  render(mount){
    const css=`
    .sg7{--wn:#b89968;--bg:#14120d;--pa:#ede4cf;background:var(--bg);color:var(--pa);width:min(560px,100%);padding:clamp(2.2rem,5vw,3.6rem);font-family:'Cormorant Garamond',serif;border:1px solid rgba(184,153,104,.2)}
    .sg7 h2{font-weight:600;font-size:2.4rem;text-align:center;line-height:1}
    .sg7 .sub{text-align:center;font-style:italic;opacity:.55;margin-bottom:2rem;font-size:1.05rem}
    .sg7 .f-label{font-family:'Inter',sans-serif;font-size:.62rem;letter-spacing:.16em;text-transform:uppercase;color:#9c8a64}
    .sg7 input,.sg7 select{background:transparent;border:none;border-bottom:1px solid rgba(184,153,104,.3);padding:.55rem 0;color:var(--pa);font-family:'Inter',sans-serif;font-size:.95rem}
    .sg7 input:focus,.sg7 select:focus{outline:none;border-bottom-color:var(--wn)}
    .sg7 select option{background:var(--bg)}
    .sg7 .row{display:grid;grid-template-columns:1fr 1fr;gap:1.2rem}
    .sg7 .cases{display:flex;align-items:center;gap:0;border:1px solid rgba(184,153,104,.3);border-radius:2px;width:fit-content;font-family:'Inter',sans-serif}
    .sg7 .cases button{width:42px;height:42px;color:var(--wn);font-size:1.2rem}
    .sg7 .cases input{border:none;width:54px;text-align:center;border-left:1px solid rgba(184,153,104,.25);border-right:1px solid rgba(184,153,104,.25)}
    .sg7 button.submit{width:100%;margin-top:1.8rem;background:transparent;border:1px solid var(--wn);color:var(--wn);padding:.85rem;font-family:'Inter',sans-serif;font-size:.68rem;letter-spacing:.2em;text-transform:uppercase;transition:.3s}
    .sg7 button.submit:hover{background:var(--wn);color:var(--bg)}
    @media(max-width:480px){.sg7 .row{grid-template-columns:1fr}}
    `;
    const f=el(`<div class="sg7" data-card>
      <h2>En Primeur 2024</h2>
      <div class="sub">Allocation by standing — Bordeaux & Burgundy</div>
      <form>
        <div class="f-field"><label class="f-label">Collector name / account</label><input required></div>
        <div class="row">
          <div class="f-field"><label class="f-label">Estate</label><select><option>Château Margaux</option><option>DRC</option><option>Pétrus</option><option>Lafite Rothschild</option></select></div>
          <div class="f-field"><label class="f-label">Format</label><select><option>Bottle (12)</option><option>Magnum (6)</option><option>Mixed</option></select></div>
        </div>
        <div class="f-field"><label class="f-label">Cases requested</label>
          <div class="cases"><button type="button" data-dec>−</button><input value="3" id="cs" readonly><button type="button" data-inc>+</button></div>
        </div>
        <div class="f-field"><label class="f-label">Email</label><input type="email" required></div>
        <button class="submit" type="submit">Request allocation</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    const cs=f.querySelector('#cs');
    f.querySelector('[data-inc]').onclick=()=>cs.value=Math.min(50,+cs.value+1);
    f.querySelector('[data-dec]').onclick=()=>cs.value=Math.max(1,+cs.value-1);
    wirePopSubmit(f,{title:'Allocation requested',body:'Allocations are confirmed by our cellar master according to your standing. Confirmation to follow.',accent:'#b89968',bg:'rgba(20,18,13,.92)',fg:'#ede4cf',icon:'crown',toast:{title:'Request logged',body:'Awaiting cellar confirmation.',icon:'crown'}});
  }
});

/* 28 — Jet Charter (obsidian + ice blue, aviation mono) */
FORMS.push({
  id:'jet-charter', cat:'luxury',
  title:'Private Jet Charter',
  desc:'Obsidian with ice-blue accent, aviation-style mono, route fields.',
  card:{bg:'linear-gradient(155deg,#08090c,#10151f)',accent:'#7fa8d4',fg:'#e7eef6'},
  render(mount){
    const css=`
    .sg8{--ic:#84acd6;--bg:#0b0d12;--pa:#e7eef6;background:var(--bg);color:var(--pa);width:min(600px,100%);padding:clamp(2.2rem,5vw,3.4rem);border:1px solid rgba(132,172,214,.18);font-family:'Inter',sans-serif}
    .sg8 .top{display:flex;justify-content:space-between;align-items:center;margin-bottom:2rem}
    .sg8 .top .lg{font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:1.3rem;letter-spacing:.04em}
    .sg8 .top .st{font-family:'JetBrains Mono',monospace;font-size:.62rem;color:var(--ic);letter-spacing:.1em}
    .sg8 .route{display:grid;grid-template-columns:1fr auto 1fr;gap:.8rem;align-items:end;margin-bottom:.4rem}
    .sg8 .route .arr{padding-bottom:.6rem;color:var(--ic)}
    .sg8 .f-label{font-size:.62rem;letter-spacing:.14em;text-transform:uppercase;color:#75839a}
    .sg8 input,.sg8 select{background:rgba(132,172,214,.05);border:1px solid rgba(132,172,214,.18);border-radius:4px;padding:.7rem .8rem;color:var(--pa)}
    .sg8 input:focus,.sg8 select:focus{outline:none;border-color:var(--ic);box-shadow:0 0 0 3px rgba(132,172,214,.12)}
    .sg8 input.iata{text-transform:uppercase;font-family:'JetBrains Mono',monospace;letter-spacing:.1em}
    .sg8 select option{background:var(--bg)}
    .sg8 .row{display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-top:1rem}
    .sg8 button.submit{width:100%;margin-top:1.6rem;background:var(--ic);color:var(--bg);padding:.9rem;border-radius:4px;font-size:.68rem;letter-spacing:.18em;text-transform:uppercase;font-weight:600;transition:.3s}
    .sg8 button.submit:hover{filter:brightness(1.1);box-shadow:0 8px 28px rgba(132,172,214,.25)}
    @media(max-width:480px){.sg8 .row{grid-template-columns:1fr}}
    `;
    const f=el(`<div class="sg8" data-card>
      <div class="top"><span class="lg">MERIDIAN AIR</span><span class="st">● ON DEMAND</span></div>
      <div class="route">
        <div class="f-field" style="margin:0"><label class="f-label">From</label><input class="iata" placeholder="LCY" maxlength="4"></div>
        <span class="arr">→</span>
        <div class="f-field" style="margin:0"><label class="f-label">To</label><input class="iata" placeholder="NCE" maxlength="4"></div>
      </div>
      <form>
        <div class="row">
          <div class="f-field" style="margin:0"><label class="f-label">Departure</label><input type="date"></div>
          <div class="f-field" style="margin:0"><label class="f-label">Passengers</label><input type="number" min="1" value="4"></div>
        </div>
        <div class="f-field"><label class="f-label">Cabin class</label><select><option>Light jet</option><option>Midsize</option><option>Heavy / long range</option><option>VIP airliner</option></select></div>
        <div class="f-field"><label class="f-label">Contact email</label><input type="email" required></div>
        <button class="submit" type="submit">Request quote</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wirePopSubmit(f,{title:'Quote requested',body:'Our flight team will return tail options and pricing within the hour.',accent:'#84acd6',bg:'rgba(11,13,18,.92)',fg:'#e7eef6',icon:'check',toast:{title:'Request received',body:'Sourcing aircraft now.'}});
  }
});

/* ════════════════════════════════════════════════════════
   AWWWARDS / EXPERIMENTAL  (bold type, motion, dark canvases)
   ════════════════════════════════════════════════════════ */

/* 29 — Brutalist Apply (oversized Archivo, mono grid, stark) */
FORMS.push({
  id:'brutalist-apply', cat:'futuristic',
  title:'Open Call — Brutalist',
  desc:'Oversized Archivo Black, hairline grid, stark monochrome. Editorial-brutalist.',
  card:{bg:'#e8e6df',accent:'#111',fg:'#111'},
  render(mount){
    const css=`
    .aw1{--ink:#111;background:#ece9e1;color:var(--ink);width:min(640px,100%);padding:0;font-family:'Archivo',sans-serif;border:2px solid var(--ink)}
    .aw1 .hd{border-bottom:2px solid var(--ink);padding:1.4rem 1.6rem;display:flex;justify-content:space-between;align-items:baseline}
    .aw1 .hd h2{font-family:'Archivo',sans-serif;font-weight:900;font-size:clamp(2rem,6vw,3.4rem);line-height:.85;text-transform:uppercase;letter-spacing:-.02em}
    .aw1 .hd .yr{font-weight:800;font-size:1rem}
    .aw1 .bd{padding:1.6rem}
    .aw1 .f-field{border-bottom:1px solid var(--ink);padding:1rem 0;margin:0}
    .aw1 .f-field:first-child{padding-top:0}
    .aw1 .f-label{font-weight:800;font-size:.7rem;letter-spacing:.06em;text-transform:uppercase;margin-bottom:.4rem;display:block}
    .aw1 input,.aw1 select{background:transparent;border:none;padding:.3rem 0;color:var(--ink);font-family:'Archivo',sans-serif;font-size:1.2rem;font-weight:500}
    .aw1 input::placeholder{color:#999}
    .aw1 input:focus,.aw1 select:focus{outline:none}
    .aw1 .disc{display:grid;grid-template-columns:1fr 1fr;gap:0;border:1px solid var(--ink)}
    .aw1 .disc label{padding:.7rem;text-align:center;font-weight:700;font-size:.85rem;text-transform:uppercase;cursor:pointer;border-right:1px solid var(--ink);transition:.12s}
    .aw1 .disc label:nth-child(2n){border-right:none}
    .aw1 .disc label:nth-child(-n+2){border-bottom:1px solid var(--ink)}
    .aw1 .disc input{display:none}
    .aw1 .disc label:has(input:checked){background:var(--ink);color:#ece9e1}
    .aw1 button.submit{width:100%;background:var(--ink);color:#ece9e1;padding:1.2rem;font-family:'Archivo',sans-serif;font-weight:900;font-size:1.1rem;text-transform:uppercase;letter-spacing:.04em;border:none;transition:.2s}
    .aw1 button.submit:hover{background:#333}
    `;
    const f=el(`<div class="aw1" data-card>
      <div class="hd"><h2>Open<br>Call</h2><span class="yr">'26</span></div>
      <div class="bd">
        <form>
          <div class="f-field"><label class="f-label">[ Name ]</label><input required placeholder="—"></div>
          <div class="f-field"><label class="f-label">[ Discipline ]</label>
            <div class="disc">
              <label><input type="radio" name="d" checked>Graphic</label>
              <label><input type="radio" name="d">Type</label>
              <label><input type="radio" name="d">Motion</label>
              <label><input type="radio" name="d">Spatial</label>
            </div>
          </div>
          <div class="f-field"><label class="f-label">[ Portfolio URL ]</label><input type="url" placeholder="https://"></div>
          <button class="submit" type="submit">Submit Entry →</button>
        </form>
      </div>
    </div>`);
    mount.append(scope(css),f);
    wirePopSubmit(f,{title:'ENTRY LOGGED',body:'Your submission is in the queue. Results announced in spring.',accent:'#111',bg:'rgba(236,233,225,.93)',fg:'#111',icon:'check'});
  }
});

/* 30 — Aurora Waitlist (animated gradient, glass, Space Grotesk) */
FORMS.push({
  id:'aurora-waitlist', cat:'futuristic',
  title:'Aurora — Early Access',
  desc:'Living aurora gradient behind glass, position counter, gradient CTA.',
  card:{bg:'linear-gradient(135deg,#0a0e1a,#1e1145 50%,#0d2a3a)',accent:'#7dd3fc',fg:'#e0f2fe'},
  render(mount){
    const css=`
    .aw2{--ac:#7dd3fc;position:relative;width:min(500px,100%);padding:clamp(2.2rem,5vw,3.2rem);border-radius:24px;overflow:hidden;background:#0b0f1c;border:1px solid rgba(125,211,252,.2);color:#e0f2fe;font-family:'Space Grotesk',sans-serif}
    .aw2::before{content:"";position:absolute;inset:-60%;background:conic-gradient(from 0deg,#7dd3fc,#a78bfa,#34d399,#7dd3fc);filter:blur(60px);opacity:.35;animation:aur 12s linear infinite;z-index:0}
    @keyframes aur{to{transform:rotate(360deg)}}
    .aw2>*{position:relative;z-index:1}
    .aw2 .pill{display:inline-flex;align-items:center;gap:.5rem;font-size:.66rem;letter-spacing:.14em;text-transform:uppercase;background:rgba(255,255,255,.08);backdrop-filter:blur(8px);padding:.35rem .8rem;border-radius:100px;margin-bottom:1.4rem;border:1px solid rgba(255,255,255,.12)}
    .aw2 h2{font-size:2rem;font-weight:600;line-height:1.05;margin-bottom:.5rem}
    .aw2 .lede{opacity:.7;font-size:.92rem;margin-bottom:1.8rem}
    .aw2 .glass{background:rgba(255,255,255,.06);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:1.4rem}
    .aw2 .f-label{font-size:.68rem;letter-spacing:.06em;text-transform:uppercase;opacity:.7}
    .aw2 input{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:10px;padding:.75rem .85rem;color:#e0f2fe}
    .aw2 input:focus{outline:none;border-color:var(--ac);box-shadow:0 0 0 3px rgba(125,211,252,.2)}
    .aw2 .count{display:flex;justify-content:space-between;font-size:.78rem;opacity:.6;margin-top:.8rem}
    .aw2 .count b{color:var(--ac)}
    .aw2 button.submit{width:100%;margin-top:1rem;background:linear-gradient(90deg,#7dd3fc,#a78bfa);color:#0b0f1c;padding:.9rem;border-radius:10px;font-weight:700;transition:.3s}
    .aw2 button.submit:hover{filter:brightness(1.1);box-shadow:0 0 30px rgba(125,211,252,.4)}
    `;
    const f=el(`<div class="aw2" data-card>
      <span class="pill">✦ Private beta</span>
      <h2>Join the waitlist</h2>
      <p class="lede">Be among the first to step inside Aurora.</p>
      <div class="glass">
        <form>
          <div class="f-field"><label class="f-label">Email</label><input type="email" required placeholder="you@domain.com"></div>
          <button class="submit" type="submit">Reserve my spot</button>
          <div class="count"><span>Spots remaining</span><b>312 / 5,000</b></div>
        </form>
      </div>
    </div>`);
    mount.append(scope(css),f);
    wirePopSubmit(f,{title:"You're on the list",body:'We just saved your spot. Watch your inbox for an invite.',accent:'#7dd3fc',bg:'rgba(11,15,28,.9)',fg:'#e0f2fe',icon:'check',toast:{title:'Spot reserved',body:'Invite incoming soon.'}});
  }
});

/* 31 — Kinetic Survey (big type questions, one at a time feel) */
FORMS.push({
  id:'kinetic-survey', cat:'futuristic',
  title:'Kinetic Type Survey',
  desc:'One bold question per step, huge Fraunces, vermilion accent.',
  card:{bg:'#141210',accent:'#ff5c39',fg:'#f5f0ea'},
  render(mount){
    const css=`
    .aw3{--vm:#ff5c39;--bg:#15110f;--pa:#f5f0ea;background:var(--bg);color:var(--pa);width:min(600px,100%);padding:clamp(2.4rem,5vw,3.6rem);font-family:'Inter',sans-serif;min-height:420px;display:flex;flex-direction:column}
    .aw3 .steps li{background:rgba(255,92,57,.2)}.aw3 .steps{color:var(--vm)}
    .aw3 .qn{font-family:'JetBrains Mono',monospace;font-size:.7rem;color:var(--vm);letter-spacing:.1em;margin-bottom:1rem}
    .aw3 h2{font-family:'Fraunces',serif;font-weight:300;font-size:clamp(1.8rem,5vw,2.8rem);line-height:1.05;margin-bottom:1.6rem}
    .aw3 input,.aw3 select{background:transparent;border:none;border-bottom:2px solid rgba(245,240,234,.2);padding:.5rem 0;color:var(--pa);font-size:1.3rem;font-family:'Fraunces',serif}
    .aw3 input::placeholder{color:rgba(245,240,234,.25)}
    .aw3 input:focus,.aw3 select:focus{outline:none;border-bottom-color:var(--vm)}
    .aw3 select option{background:var(--bg)}
    .aw3 .opts{display:flex;flex-direction:column;gap:.6rem}
    .aw3 .opt{font-family:'Fraunces',serif;font-size:1.4rem;cursor:pointer;opacity:.4;transition:.2s;display:flex;align-items:center;gap:.8rem}
    .aw3 .opt::before{content:"";width:14px;height:14px;border:1.5px solid currentColor;border-radius:50%;transition:.2s}
    .aw3 .opt:hover{opacity:.7}
    .aw3 .opt input{display:none}
    .aw3 .opt:has(input:checked){opacity:1;color:var(--vm)}
    .aw3 .opt:has(input:checked)::before{background:var(--vm);border-color:var(--vm);box-shadow:0 0 0 3px rgba(255,92,57,.2)}
    .aw3 [data-step]{flex:1}
    .aw3 .actions{display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:2rem}
    .aw3 .stagecount{font-family:'JetBrains Mono',monospace;font-size:.8rem;color:var(--vm)}
    .aw3 button.go{background:var(--vm);color:var(--bg);padding:.8rem 2rem;font-size:.7rem;letter-spacing:.16em;text-transform:uppercase;font-weight:700;transition:.3s}
    .aw3 button.go:hover{filter:brightness(1.1)}
    .aw3 button.back{color:rgba(245,240,234,.4);font-size:.7rem;letter-spacing:.12em;text-transform:uppercase}
    `;
    const f=el(`<div class="aw3" data-card>
      <ul class="steps"><li></li><li></li><li></li></ul>
      <form>
        <div data-step>
          <div class="qn">01 — Identity</div>
          <h2>First, what's your name?</h2>
          <input required placeholder="Type it here">
        </div>
        <div data-step>
          <div class="qn">02 — Intent</div>
          <h2>What brings you here today?</h2>
          <div class="opts">
            <label class="opt"><input type="radio" name="i">I'm exploring</label>
            <label class="opt"><input type="radio" name="i">I'm ready to buy</label>
            <label class="opt"><input type="radio" name="i">I need support</label>
          </div>
        </div>
        <div data-step>
          <div class="qn">03 — Reach</div>
          <h2>Where can we reach you?</h2>
          <input type="email" required placeholder="your@email.com">
        </div>
        <div class="actions">
          <button type="button" class="back" data-prev>← Back</button>
          <span class="stagecount" data-stage>01 / 03</span>
          <button type="button" class="go" data-next>Next</button>
          <button type="submit" class="go" style="display:none">Done</button>
        </div>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wireSteps(f);
    const steps=[...f.querySelectorAll('[data-step]')],next=f.querySelector('[data-next]'),sub=f.querySelector('[type=submit]'),stage=f.querySelector('[data-stage]');
    const obs=()=>{const i=steps.findIndex(s=>s.style.display==='block');if(stage&&i>=0)stage.textContent=`0${i+1} / 03`;const last=i===steps.length-1;next.style.display=last?'none':'';sub.style.display=last?'':'none';};
    f.querySelectorAll('[data-next],[data-prev]').forEach(b=>b.addEventListener('click',()=>setTimeout(obs)));obs();
    wirePopSubmit(f,{title:'Thanks!',body:"That's everything. We'll take it from here.",accent:'#ff5c39',bg:'rgba(21,17,15,.93)',fg:'#f5f0ea',icon:'check'});
  }
});

/* 32 — Data Terminal (cyber, scanlines, green mono) */
FORMS.push({
  id:'data-terminal', cat:'futuristic',
  title:'Encrypted Submission',
  desc:'CRT scanlines, phosphor-green mono, typewriter feel. Cyber aesthetic.',
  card:{bg:'#020803',accent:'#39ff8a',fg:'#9dffc4'},
  render(mount){
    const css=`
    .aw4{--gr:#39ff8a;--bg:#030a05;position:relative;width:min(560px,100%);padding:clamp(2rem,5vw,3rem);background:var(--bg);border:1px solid rgba(57,255,138,.3);color:#a8ffcb;font-family:'JetBrains Mono',monospace;overflow:hidden}
    .aw4::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(57,255,138,.04) 0 1px,transparent 1px 3px);pointer-events:none}
    .aw4 .hd{font-size:.72rem;color:var(--gr);margin-bottom:.4rem;letter-spacing:.08em}
    .aw4 .hd::before{content:"┌─ "}
    .aw4 h2{font-size:1.3rem;color:var(--gr);margin-bottom:1.6rem;text-shadow:0 0 8px rgba(57,255,138,.5)}
    .aw4 h2::before{content:"> "}
    .aw4 .f-label{font-size:.66rem;color:#5fce8a;letter-spacing:.06em;text-transform:uppercase}
    .aw4 .f-label::before{content:":: "}
    .aw4 input,.aw4 select,.aw4 textarea{background:rgba(57,255,138,.05);border:1px solid rgba(57,255,138,.25);border-radius:0;padding:.6rem .7rem;color:#a8ffcb;font-family:'JetBrains Mono',monospace;font-size:.9rem}
    .aw4 input:focus,.aw4 select:focus,.aw4 textarea:focus{outline:none;border-color:var(--gr);box-shadow:0 0 12px rgba(57,255,138,.2)}
    .aw4 select option{background:var(--bg)}
    .aw4 .blink{animation:bl 1s step-end infinite}@keyframes bl{50%{opacity:0}}
    .aw4 button.submit{width:100%;margin-top:1.4rem;background:transparent;border:1px solid var(--gr);color:var(--gr);padding:.8rem;font-family:'JetBrains Mono',monospace;font-size:.8rem;letter-spacing:.1em;text-transform:uppercase;transition:.2s}
    .aw4 button.submit:hover{background:var(--gr);color:var(--bg);box-shadow:0 0 20px rgba(57,255,138,.5)}
    `;
    const f=el(`<div class="aw4" data-card>
      <div class="hd">SECURE_CHANNEL // AES-256</div>
      <h2>transmit_payload<span class="blink">_</span></h2>
      <form>
        <div class="f-field"><label class="f-label">callsign</label><input required placeholder="enter handle"></div>
        <div class="f-field"><label class="f-label">channel</label><select><option>encrypted_mail</option><option>signal</option><option>dead_drop</option></select></div>
        <div class="f-field"><label class="f-label">payload</label><textarea rows="3" placeholder="message body"></textarea></div>
        <button class="submit" type="submit">[ transmit ]</button>
      </form>
    </div>`);
    mount.append(scope(css),f);
    wirePopSubmit(f,{title:'TRANSMISSION COMPLETE',body:'Payload encrypted and delivered. Channel closed.',accent:'#39ff8a',bg:'rgba(3,10,5,.94)',fg:'#a8ffcb',icon:'lock'});
  }
});
