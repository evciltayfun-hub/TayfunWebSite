/* ============================================================
   TAYFUN EVCİL — WATER → DIGITAL TRANSFORMATION
   Full-screen particle system: water flows into circuit
   ============================================================ */

(function () {
'use strict';

/* ========================================================
   PANEL CONTENT DATA
   ======================================================== */
const PANELS = {
  about: {
    eyebrow: '§ Profile',
    title: 'The engineer who treats water like a living system.',
    html: `
      <div class="panel-lead">Chemical engineer. 14 years turning water chemistry into industrial outcomes — geothermal plants, steel mills, RO systems — across the Middle East, Africa, and CIS.</div>
      <div class="stat-row">
        <div class="stat-block">
          <span class="stat-num">14</span>
          <span class="stat-unit">Years</span>
          <span class="stat-desc">Industrial water treatment</span>
        </div>
        <div class="stat-block">
          <span class="stat-num">25+</span>
          <span class="stat-unit">Countries</span>
          <span class="stat-desc">MEA &amp; CIS field work</span>
        </div>
        <div class="stat-block">
          <span class="stat-num">3</span>
          <span class="stat-unit">Companies</span>
          <span class="stat-desc">Gemlik → Nalco → Solenis</span>
        </div>
      </div>
      <div class="panel-hr"></div>
      <div class="info-row"><span class="info-label">Role</span><span class="info-val">Applications Specialist, Solenis</span></div>
      <div class="info-row"><span class="info-label">Base</span><span class="info-val">İzmir, Turkey</span></div>
      <div class="info-row"><span class="info-label">Education</span><span class="info-val">B.Eng. Chemical Engineering, Ege University</span></div>
      <div class="conviction">
        <div class="conviction-label">Core conviction</div>
        <q>Good chemistry begins with honest data. If the numbers aren't from the field, the program isn't real.</q>
      </div>
    `
  },

  water: {
    eyebrow: '§ Water Chemistry',
    title: 'Industrial Treatment<br/><em>Programs.</em>',
    html: `
      <div class="skill-row"><span class="skill-row-name">Cooling Water Chemistry</span><span class="badge core">CORE</span></div>
      <div class="skill-row"><span class="skill-row-name">SWRO / RO Pre-treatment</span><span class="badge core">CORE</span></div>
      <div class="skill-row"><span class="skill-row-name">Steam Boiler Programs</span><span class="badge core">CORE</span></div>
      <div class="skill-row"><span class="skill-row-name">Scale &amp; Corrosion Inhibition</span><span class="badge core">CORE</span></div>
      <div class="skill-row"><span class="skill-row-name">Geothermal Plant Chemistry</span><span class="badge core">CORE</span></div>
      <div class="skill-row"><span class="skill-row-name">Produced Water Treatment</span><span class="badge adv">ADV</span></div>
      <div class="skill-row"><span class="skill-row-name">Biofouling Control</span><span class="badge adv">ADV</span></div>
      <div class="skill-row"><span class="skill-row-name">pH Speciation Modeling</span><span class="badge adv">ADV</span></div>
      <div class="skill-row"><span class="skill-row-name">Thermodynamic Modeling</span><span class="badge adv">ADV</span></div>
      <div class="skill-row"><span class="skill-row-name">H₂S / CO₂ Stripping</span><span class="badge adv">ADV</span></div>
      <div class="skill-row"><span class="skill-row-name">Kremser Equation Analysis</span><span class="badge spec">SPEC</span></div>
      <div class="skill-row"><span class="skill-row-name">Debye-Hückel Coefficients</span><span class="badge spec">SPEC</span></div>
      <div class="skill-row"><span class="skill-row-name">Chemical Dosage Programs</span><span class="badge core">CORE</span></div>
    `
  },

  digital: {
    eyebrow: '§ Digital & AI',
    title: 'Tools &amp; Platforms.',
    html: `
      <div class="skill-row"><span class="skill-row-name">AI-Powered Documentation</span><span class="badge core">CORE</span></div>
      <div class="skill-row"><span class="skill-row-name">Python · Flask · Streamlit</span><span class="badge adv">ADV</span></div>
      <div class="skill-row"><span class="skill-row-name">Process Simulation Platforms</span><span class="badge adv">ADV</span></div>
      <div class="skill-row"><span class="skill-row-name">Technical Report Automation</span><span class="badge adv">ADV</span></div>
      <div class="skill-row"><span class="skill-row-name">LLM Tool Use (Claude API)</span><span class="badge adv">ADV</span></div>
      <div class="skill-row"><span class="skill-row-name">OLI Systems (parallel)</span><span class="badge spec">SPEC</span></div>
      <div class="skill-row"><span class="skill-row-name">Key Account Management</span><span class="badge core">CORE</span></div>
      <div class="skill-row"><span class="skill-row-name">MEA &amp; CIS Markets</span><span class="badge core">CORE</span></div>
      <div class="skill-row"><span class="skill-row-name">Tenders &amp; Proposals</span><span class="badge adv">ADV</span></div>
    `
  },

  career: {
    eyebrow: '§ Career',
    title: 'Three companies.<br/><em>One discipline.</em>',
    html: `
      <div class="tl-entry">
        <div class="tl-period">2023 – Present</div>
        <div class="tl-co">Solenis</div>
        <div class="tl-role">Applications Specialist — MEA &amp; CIS</div>
        <div class="tl-copy">Designs treatment programs for geothermal, SWRO, cooling and boiler systems across the region. Built in-house digital tools for RO, cooling water, wastewater and amine dosing.</div>
      </div>
      <div class="tl-entry">
        <div class="tl-period">2020 – 2023</div>
        <div class="tl-co">Solenis</div>
        <div class="tl-role">Business Development Manager — Turkey &amp; CIS</div>
        <div class="tl-copy">Built and grew the industrial water treatment business from site survey to signed contract.</div>
      </div>
      <div class="tl-entry">
        <div class="tl-period">2014 – 2020</div>
        <div class="tl-co">Nalco Water — Ecolab</div>
        <div class="tl-role">District Sales Representative</div>
        <div class="tl-copy">Technical sales and account management across cooling, boiler, and RO systems in Turkey.</div>
      </div>
      <div class="tl-entry">
        <div class="tl-period">2012 – 2014</div>
        <div class="tl-co">Gemlik Fertilizer</div>
        <div class="tl-role">Project Engineer</div>
        <div class="tl-copy">On-site engineering at a fertilizer plant — cooling water, boiler, and steam systems.</div>
      </div>
    `
  },

  projects: {
    eyebrow: '§ Selected Work',
    title: '07 Projects.',
    html: `
      <div class="proj-entry">
        <div class="proj-num-s">01 / Flagship Platform</div>
        <div class="proj-title-s">Cooling Tower Platform</div>
        <div class="proj-client-s">Python / Flask / Claude · Private</div>
        <div class="proj-desc-s">A cooling water treatment platform built around one rule: every number comes from a deterministic calculation core. Takes a makeup water analysis through a guided wizard, validates it, finds how far the water can be cycled, and turns the chemistry into a risk picture. AI assistant that never invents numbers — it calls the engine's own tools and shows all calls in an Engine Calls panel.</div>
      </div>
      <div class="proj-entry">
        <div class="proj-num-s">02 / Field Delivery</div>
        <div class="proj-title-s">Multi-Site Industrial Treatment Program</div>
        <div class="proj-client-s">Energy &amp; Steel Sector — MEA Region</div>
        <div class="proj-desc-s">Full technical and commercial documentation for two major industrial facilities simultaneously — an energy plant and a steel complex. SWRO, boiler, and cooling water scope.</div>
      </div>
      <div class="proj-entry">
        <div class="proj-num-s">03 / Engineering</div>
        <div class="proj-title-s">Process Manager</div>
        <div class="proj-client-s">Internal Tool — Python / Streamlit</div>
        <div class="proj-desc-s">Full industrial process simulation with CO₂/H₂S/NH₃/SO₂ stripping module. Henry's Law + Van't Hoff, extended Debye-Hückel activity coefficients, pH speciation, Kremser equation. In-house OLI Systems parallel.</div>
      </div>
      <div class="proj-entry">
        <div class="proj-num-s">04 / Publishing</div>
        <div class="proj-title-s">Cooling Water Treatment Handbook</div>
        <div class="proj-client-s">Illustrated Reference — v3</div>
        <div class="proj-desc-s">Comprehensive handbook with technical SVG diagrams. Calcium sulfate scaling dynamics, inhibited vs. uninhibited system chemistry, complete treatment program design methodology.</div>
      </div>
      <div class="proj-entry">
        <div class="proj-num-s">06 / Engineering Software</div>
        <div class="proj-title-s">RO Optimizer</div>
        <div class="proj-client-s">Web App — Python / Flask / PHREEQC</div>
        <div class="proj-desc-s">Reverse osmosis scaling and recovery tool. Splits raw water analysis into feed, permeate and brine at chosen recovery, calculates mineral saturation with USGS PHREEQC engine.</div>
      </div>
      <div class="proj-entry">
        <div class="proj-num-s">07 / Field Tool</div>
        <div class="proj-title-s">GeoWell Assessment</div>
        <div class="proj-client-s">Geothermal Field Tool — Python / Flask</div>
        <div class="proj-desc-s">Chemical cleaning assessment for geothermal wells, built for Kenya. Flash point, steam quality, reservoir temperature from geothermometers, brine charge balance, mineral saturation along well depth.</div>
      </div>
    `
  },

  beyond: {
    eyebrow: '§ Beyond the Field',
    title: 'Engineering<br/><em>the self.</em>',
    html: `
      <div class="panel-body"><p>The same analytical discipline that drives field engineering extends beyond the lab — into endurance, exploration, and the quiet optimization of a well-examined life.</p></div>
      <div class="panel-hr"></div>
      <div class="beyond-entry">
        <div class="beyond-title-s">Global Perspective</div>
        <div class="beyond-tag-s">25+ Countries</div>
        <div class="beyond-copy-s">Traveling isn't just about new places — it's about understanding the operating systems of different minds. Fieldwork across MEA and CIS taught me that the best engineering solutions are completed not only with technical data, but with cultural empathy.</div>
      </div>
      <div class="beyond-entry">
        <div class="beyond-title-s">Trail Running</div>
        <div class="beyond-tag-s">Mental &amp; Physical Resilience</div>
        <div class="beyond-copy-s">Running on uncertain terrain is a form of problem-solving. Navigating unpredictable trails builds the same muscle used to stay calm in an industrial crisis — moving forward with incomplete information.</div>
      </div>
      <div class="beyond-entry">
        <div class="beyond-title-s">System Optimization</div>
        <div class="beyond-tag-s">Health &amp; Nutrition Science</div>
        <div class="beyond-copy-s">The human body treated as a system: studying nutritional biochemistry and biomechanics as a discipline — the same data-driven rigor applied to industrial water chemistry, applied inward.</div>
      </div>
    `
  },

  contact: {
    eyebrow: '§ Contact',
    title: "Let's talk<br/><em>water.</em>",
    html: `
      <div class="panel-body"><p>Open to technical collaborations, consulting projects, and new industrial challenges. Available for MEA &amp; CIS engagements.</p></div>
      <a href="https://linkedin.com/in/tayfunevcil" target="_blank" class="ext-link">LinkedIn → tayfunevcil</a>
      <div class="panel-hr"></div>
      <form action="https://formspree.io/f/mykbwvwp" method="POST">
        <label class="form-label-s">Name</label>
        <input class="form-input-s" type="text" name="name" required placeholder="Your name"/>
        <label class="form-label-s">Email</label>
        <input class="form-input-s" type="email" name="email" required placeholder="your@email.com"/>
        <label class="form-label-s">Message</label>
        <textarea class="form-input-s form-textarea-s" name="message" required placeholder="Tell me about your challenge..."></textarea>
        <button type="submit" class="form-submit-s">Send Message →</button>
      </form>
    `
  }
};

/* ========================================================
   NODE DEFINITIONS — fixed positions across the landscape
   nx/ny = normalized screen position (0–1)
   ======================================================== */
const NODES = [
  { id: 'about',    label: 'About',      nx: 0.14, ny: 0.30, side: 'water'    },
  { id: 'water',    label: 'Water Chem', nx: 0.20, ny: 0.68, side: 'water'    },
  { id: 'career',   label: 'Career',     nx: 0.44, ny: 0.28, side: 'mid'      },
  { id: 'beyond',   label: 'Beyond',     nx: 0.46, ny: 0.72, side: 'mid'      },
  { id: 'digital',  label: 'Digital',    nx: 0.72, ny: 0.26, side: 'circuit'  },
  { id: 'projects', label: 'Projects',   nx: 0.78, ny: 0.60, side: 'circuit'  },
  { id: 'contact',  label: 'Contact',    nx: 0.88, ny: 0.40, side: 'circuit'  },
];

/* ========================================================
   DOM SETUP
   ======================================================== */
const canvas  = document.getElementById('canvas');
const ctx     = canvas.getContext('2d');
const dimmer  = document.getElementById('dimmer');
const panel   = document.getElementById('panel');
const panelIn = panel.querySelector('.panel-inner');

NODES.forEach(n => {
  const el = document.createElement('div');
  el.className = 'node';
  el.id = 'node-' + n.id;
  el.innerHTML = `<div class="node-dot"></div><div class="node-label">${n.label}</div>`;
  el.addEventListener('click', () => openPanel(n.id));
  document.body.appendChild(el);
  n.el = el;
  if (n.side === 'circuit') el.classList.add('flip');
});

/* ========================================================
   PANEL SYSTEM
   ======================================================== */
let activeNode = null;

function openPanel(id) {
  const data = PANELS[id];
  if (!data) return;
  if (activeNode) document.getElementById('node-' + activeNode)?.classList.remove('active');
  activeNode = id;
  document.getElementById('node-' + id)?.classList.add('active');
  panelIn.innerHTML = `
    <button class="panel-close" id="panel-close-btn">
      <span class="panel-close-dash"></span>Close
    </button>
    <div class="panel-eyebrow">${data.eyebrow}</div>
    <div class="panel-title">${data.title}</div>
    ${data.html}
  `;
  document.getElementById('panel-close-btn').addEventListener('click', closePanel);
  panel.classList.add('open');
  dimmer.classList.add('active');
  panelIn.scrollTop = 0;
}

function closePanel() {
  panel.classList.remove('open');
  dimmer.classList.remove('active');
  if (activeNode) {
    document.getElementById('node-' + activeNode)?.classList.remove('active');
    activeNode = null;
  }
}
dimmer.addEventListener('click', closePanel);

/* ========================================================
   CUSTOM CURSOR
   ======================================================== */
const cursor     = document.querySelector('.cursor');
const cursorRing = document.querySelector('.cursor-ring');
let mx = -100, my = -100, rx = -100, ry = -100;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
document.addEventListener('mouseleave', () => { mx = -100; my = -100; });

function updateCursor() {
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  cursorRing.style.left = rx + 'px';
  cursorRing.style.top  = ry + 'px';
  const hovering = document.elementFromPoint(mx, my)?.closest('.node,.panel-close,.form-submit-s,.ext-link,button,a');
  cursor.classList.toggle('hovering', !!hovering);
  cursorRing.classList.toggle('hovering', !!hovering);
  requestAnimationFrame(updateCursor);
}
updateCursor();

/* ========================================================
   CANVAS ENGINE — WATER → DIGITAL
   ======================================================== */
let W, H;
let mouseNX = 0.5; // normalized mouse X, shifts transition zone
let t = 0;

// Transition zone — wide for smooth morphing (shifts with mouse)
const BASE_WATER_END    = 0.30;
const BASE_CIRCUIT_START = 0.70;

/* --- Particles --- */
const NUM_PARTICLES = 520;
const particles = [];

function mkParticle(randomX) {
  return {
    x:     randomX ? Math.random() * W : Math.random() * -40,
    y:     Math.random() * (H || window.innerHeight),
    vy:    (Math.random() - 0.5) * 0.35,
    spd:   0.30 + Math.random() * 0.55,
    phase: Math.random() * Math.PI * 2,
    size:  1.3 + Math.random() * 2.5,
    alpha: 0.52 + Math.random() * 0.42,
    trail: [],
  };
}

/* --- Circuit grid --- */
let gridRows = [];
let signals  = [];

function buildGrid() {
  const rowH = Math.max(32, Math.round(H / 14));
  gridRows = [];
  const nRows = Math.ceil(H / rowH) + 1;
  for (let r = 0; r < nRows; r++) {
    const y = (r + 0.5) * rowH;
    const nNodes = 11;
    const nodes = [];
    for (let n = 0; n < nNodes; n++) {
      nodes.push({ xFrac: BASE_CIRCUIT_START + (n / (nNodes - 1)) * (1 - BASE_CIRCUIT_START) * 0.92, pulse: Math.random() * Math.PI * 2 });
    }
    gridRows.push({ y, rowH, nodes });
  }
  signals = [];
  for (let i = 0; i < 20; i++) {
    signals.push({
      row:      Math.floor(Math.random() * nRows),
      progress: Math.random(),
      spd:      0.0028 + Math.random() * 0.0045,
    });
  }
}

function lerp(a, b, v) { return a + (b - a) * v; }

/* ---- drawBackground ---- */
function drawBackground() {
  ctx.fillStyle = '#050a12';
  ctx.fillRect(0, 0, W, H);
}

/* ---- Water side: ambient glows + caustics ---- */
function drawWaterAmbient(wEnd) {
  for (let i = 0; i < 7; i++) {
    const gx = W * 0.14 + Math.sin(t * 0.0038 + i * 1.09) * W * 0.16;
    const gy = H * 0.5  + Math.cos(t * 0.0031 + i * 0.87) * H * 0.38;
    const gr = ctx.createRadialGradient(gx, gy, 0, gx, gy, 160 + i * 25);
    gr.addColorStop(0, 'rgba(10,130,165,0.13)');
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, wEnd + 80, H);
    ctx.clip();
    ctx.fillStyle = gr;
    ctx.fillRect(0, 0, wEnd + 80, H);
    ctx.restore();
  }
  // Caustic flares
  for (let i = 0; i < 11; i++) {
    const lx = W * 0.06 + Math.sin(t * 0.0115 + i * 1.73) * W * 0.30;
    const ly = H * 0.3  + Math.cos(t * 0.0092 + i * 2.11) * H * 0.42;
    if (lx > wEnd + 55) continue;
    const r = 16 + Math.abs(Math.sin(t * 0.022 + i)) * 10;
    const lg = ctx.createRadialGradient(lx, ly, 0, lx, ly, r);
    lg.addColorStop(0, 'rgba(130,235,250,0.20)');
    lg.addColorStop(0.4, 'rgba(60,185,220,0.07)');
    lg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.arc(lx, ly, r * 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

/* ---- Circuit side: grid + signals ---- */
function drawCircuitGrid(cStart) {
  gridRows.forEach((row, ri) => {
    const y = row.y;
    // horizontal backbone
    ctx.beginPath();
    ctx.moveTo(cStart, y);
    ctx.lineTo(W, y);
    ctx.strokeStyle = 'rgba(185,125,22,0.16)';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    row.nodes.forEach((nd, ni) => {
      const nx2 = nd.xFrac * W;
      // vertical leg to next row
      if (ri < gridRows.length - 1) {
        ctx.beginPath();
        ctx.moveTo(nx2, y);
        ctx.lineTo(nx2, y + row.rowH);
        ctx.strokeStyle = 'rgba(185,125,22,0.08)';
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
      // node dot
      const p = Math.sin(t * 0.022 + nd.pulse) * 0.5 + 0.5;
      if (p > 0.35) {
        ctx.beginPath();
        ctx.arc(nx2, y, 1.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(215,160,35,${0.28 + p * 0.45})`;
        ctx.fill();
      }
    });
  });

  // Signal pulses
  signals.forEach(sig => {
    sig.progress += sig.spd;
    if (sig.progress > 1) sig.progress = 0;
    const row = gridRows[sig.row % gridRows.length];
    if (!row) return;
    const sx = cStart + sig.progress * (W - cStart) * 0.92;
    const sg = ctx.createRadialGradient(sx, row.y, 0, sx, row.y, 12);
    sg.addColorStop(0, 'rgba(255,215,75,0.95)');
    sg.addColorStop(0.4, 'rgba(225,160,28,0.4)');
    sg.addColorStop(1, 'rgba(180,100,0,0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(sx, row.y, 12, 0, Math.PI * 2);
    ctx.fill();
  });
}

/* ---- Cursor glow + ripples ---- */
function drawCursorEffect(wEnd, cStart) {
  const inZone = mx > wEnd && mx < cStart;

  // Ripples expand
  ripples = ripples.filter(r => r.alpha > 0.012);
  ripples.forEach(r => {
    r.r   += inZone ? 3.4 : 2.2;
    r.alpha *= inZone ? 0.90 : 0.92;
    ctx.beginPath();
    ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
    const side = r.x / W;
    const rc = side < 0.3 ? '70,200,235' : side < 0.7 ? '155,220,110' : '215,165,55';
    ctx.strokeStyle = `rgba(${rc},${r.alpha})`;
    ctx.lineWidth = inZone ? 1.5 : 1.0;
    ctx.stroke();
  });

  if (mx < 0 || my < 0) return;

  if (inZone) {
    // Energy burst — rotating spokes from cursor
    const nSpokes = 10;
    for (let i = 0; i < nSpokes; i++) {
      const ang = t * 0.018 + (i * Math.PI * 2) / nSpokes;
      const inner = 18 + Math.sin(t * 0.07 + i * 0.8) * 5;
      const outer = 42 + Math.sin(t * 0.045 + i) * 18;
      ctx.beginPath();
      ctx.moveTo(mx + Math.cos(ang) * inner, my + Math.sin(ang) * inner);
      ctx.lineTo(mx + Math.cos(ang) * outer, my + Math.sin(ang) * outer);
      ctx.strokeStyle = `rgba(155,230,120,${0.28 + Math.sin(t * 0.055 + i) * 0.14})`;
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }
    // Pulsing outer ring
    const pulse = Math.sin(t * 0.055) * 0.5 + 0.5;
    ctx.beginPath();
    ctx.arc(mx, my, 55 + pulse * 20, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(140,220,100,${0.18 + pulse * 0.18})`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    // Bright core
    const coreG = ctx.createRadialGradient(mx, my, 0, mx, my, 45);
    coreG.addColorStop(0, 'rgba(180,235,130,0.22)');
    coreG.addColorStop(0.5, 'rgba(140,215,100,0.07)');
    coreG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = coreG;
    ctx.beginPath(); ctx.arc(mx, my, 45, 0, Math.PI * 2); ctx.fill();
  } else {
    // Normal zone — soft glow
    const side = mx / W;
    const gc = side < 0.3 ? [30,180,220] : [220,165,40];
    const cg = ctx.createRadialGradient(mx, my, 0, mx, my, 70);
    cg.addColorStop(0, `rgba(${gc[0]},${gc[1]},${gc[2]},0.09)`);
    cg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.arc(mx, my, 70, 0, Math.PI * 2); ctx.fill();
  }
}

/* ---- Particles ---- */
function drawParticles(wEnd, cStart) {
  // Circuit-side connection lines (drawn first, under particles)
  const circ = [];
  particles.forEach(p => { if (p.x > cStart) circ.push(p); });
  for (let i = 0; i < circ.length; i++) {
    for (let j = i + 1; j < circ.length; j++) {
      const dx = circ[j].x - circ[i].x;
      const dy = circ[j].y - circ[i].y;
      if (dx * dx + dy * dy > 2500) continue; // 50px²
      const dist = Math.sqrt(dx * dx + dy * dy);
      ctx.beginPath();
      ctx.moveTo(circ[i].x, circ[i].y);
      ctx.lineTo(circ[j].x, circ[j].y);
      ctx.strokeStyle = `rgba(215,150,22,${0.14 * (1 - dist / 50)})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }
  }

  particles.forEach(p => {
    p.x += p.spd;
    if (p.x > W + 15) { p.x = -8; p.y = Math.random() * H; p.trail = []; }

    const prog = p.x / W;

    // Mouse interaction: attract in transition zone, repel elsewhere
    if (mx > 0 && my > 0) {
      const rdx = p.x - mx, rdy = p.y - my;
      const rd2 = rdx * rdx + rdy * rdy;
      if (mx > wEnd && mx < cStart) {
        // ATTRACT in zone — particles swarm toward cursor
        if (rd2 < 25600 && rd2 > 400) { // 160px
          const rd = Math.sqrt(rd2);
          const force = (160 - rd) / 160 * 1.8;
          p.x -= (rdx / rd) * force;
          p.y -= (rdy / rd) * force;
        }
      } else {
        // REPEL outside zone
        if (rd2 < 7225 && rd2 > 1) { // 85px
          const rd = Math.sqrt(rd2);
          const force = (85 - rd) / 85 * 2.8;
          p.x += (rdx / rd) * force;
          p.y += (rdy / rd) * force * 0.9;
        }
      }
    }

    // Lateral drift — waves only on water side, dies off in transition
    const waveMult = prog < wEnd / W
      ? 1
      : prog < cStart / W
        ? 1 - (p.x - wEnd) / (cStart - wEnd)
        : 0;
    const waveY = Math.sin(p.x * 0.018 + t * 0.016 + p.phase) * 10 * waveMult;
    p.y += p.vy * waveMult * 0.25;
    p.y = Math.max(1, Math.min(H - 1, p.y));
    const drawY = p.y + waveY;

    // Color: aqua → amber
    let r, g, b;
    if (p.x < wEnd) {
      r = 22; g = 180; b = 220;
    } else if (p.x < cStart) {
      const mp = (p.x - wEnd) / (cStart - wEnd);
      r = Math.round(lerp(22, 230, mp));
      g = Math.round(lerp(180, 148, mp));
      b = Math.round(lerp(220, 18, mp));
    } else {
      r = 230; g = 150; b = 20;
    }

    // Trail on water side
    if (p.x < wEnd * 0.88) {
      p.trail.push({ x: p.x, y: drawY });
      if (p.trail.length > 10) p.trail.shift();
      if (p.trail.length > 2) {
        ctx.beginPath();
        ctx.moveTo(p.trail[0].x, p.trail[0].y);
        p.trail.forEach(pt => ctx.lineTo(pt.x, pt.y));
        ctx.strokeStyle = 'rgba(28,175,215,0.13)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    } else {
      p.trail = [];
    }

    // Shape: circle (water) → square (circuit)
    const sq = p.x > cStart ? 1 : p.x > wEnd ? (p.x - wEnd) / (cStart - wEnd) : 0;
    if (sq < 0.5) {
      ctx.beginPath();
      ctx.arc(p.x, drawY, p.size * (1 - sq * 0.3), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r},${g},${b},${p.alpha})`;
      ctx.fill();
    } else {
      const s = p.size * (0.85 + sq * 0.3);
      ctx.fillStyle = `rgba(${r},${g},${b},${p.alpha})`;
      ctx.fillRect(p.x - s / 2, drawY - s / 2, s, s);
    }
  });
}

/* ---- Transition glow ---- */
function drawTransitionGlow(wEnd, cStart) {
  const tg = ctx.createLinearGradient(wEnd, 0, cStart, 0);
  tg.addColorStop(0,    'rgba(18,180,205,0)');
  tg.addColorStop(0.25, 'rgba(35,210,185,0.055)');
  tg.addColorStop(0.5,  'rgba(130,205,80,0.075)');
  tg.addColorStop(0.75, 'rgba(225,165,38,0.055)');
  tg.addColorStop(1,    'rgba(205,125,18,0)');
  ctx.fillStyle = tg;
  ctx.fillRect(wEnd, 0, cStart - wEnd, H);
}

/* ---- Name at true screen center ---- */
function drawName(wEnd, cStart) {
  const nx = W / 2;
  const ny = H / 2;
  const fsize = Math.max(44, Math.min(W * 0.075, 100));

  // Soft halo behind name
  const halo = ctx.createRadialGradient(nx, ny - fsize * 0.3, 0, nx, ny, fsize * 2.2);
  halo.addColorStop(0, 'rgba(5,10,18,0.55)');
  halo.addColorStop(1, 'rgba(5,10,18,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(nx - fsize * 2.5, ny - fsize * 1.6, fsize * 5, fsize * 3.2);

  // TAYFUN right-aligned to center, Evcil left-aligned from center
  ctx.textAlign = 'right';
  ctx.font = `600 ${fsize}px 'Cormorant Garamond', serif`;
  ctx.fillStyle = 'rgba(255,255,255,0.96)';
  ctx.fillText('TAYFUN', nx - fsize * 0.08, ny - fsize * 0.04);

  ctx.textAlign = 'left';
  ctx.font = `300 italic ${fsize * 1.08}px 'Cormorant Garamond', serif`;
  ctx.fillStyle = 'rgba(220,185,100,0.95)';
  ctx.fillText(' Evcil', nx - fsize * 0.08, ny - fsize * 0.04);

  // Subtitle centered
  ctx.textAlign = 'center';
  ctx.font = `400 ${Math.max(9, fsize * 0.22)}px 'Space Mono', monospace`;
  ctx.fillStyle = 'rgba(255,255,255,0.32)';
  ctx.fillText('WATER  ·  CHEMISTRY  ·  DIGITAL', nx, ny + fsize * 0.65);
}

/* ---- Node positions (fixed, with gentle float) ---- */
function updateNodes() {
  NODES.forEach((n, i) => {
    const px = n.nx * W;
    const py = n.ny * H + Math.sin(t * 0.008 + i * 1.4) * 4;
    n.el.style.left = px + 'px';
    n.el.style.top  = py + 'px';
    n.el.style.opacity = '1';
  });
}

/* ========================================================
   MOUSE TRACKING + RIPPLES
   ======================================================== */
let ripples = [];

document.addEventListener('mousemove', e => {
  mouseNX += (e.clientX / W - mouseNX) * 0.035;
  const wE = (BASE_WATER_END    + (mouseNX - 0.5) * 0.10) * (W || window.innerWidth);
  const cS = (BASE_CIRCUIT_START + (mouseNX - 0.5) * 0.10) * (W || window.innerWidth);
  const inZone = e.clientX > wE && e.clientX < cS;
  const chance = inZone ? 0.32 : 0.06;
  if (Math.random() < chance) {
    ripples.push({ x: e.clientX, y: e.clientY, r: 0, alpha: inZone ? 0.70 : 0.45 });
  }
});

/* ========================================================
   RESIZE
   ======================================================== */
function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
  buildGrid();
  if (particles.length === 0) {
    for (let i = 0; i < NUM_PARTICLES; i++) particles.push(mkParticle(true));
  }
}
window.addEventListener('resize', resize, { passive: true });
resize();

/* ========================================================
   RENDER LOOP
   ======================================================== */
function render() {
  t++;
  // Transition zone shifts gently with mouse
  const wEnd   = (BASE_WATER_END    + (mouseNX - 0.5) * 0.10) * W;
  const cStart = (BASE_CIRCUIT_START + (mouseNX - 0.5) * 0.10) * W;

  drawBackground();
  drawWaterAmbient(wEnd);
  drawCircuitGrid(cStart);
  drawParticles(wEnd, cStart);
  drawTransitionGlow(wEnd, cStart);
  drawCursorEffect(wEnd, cStart);
  drawName(wEnd, cStart);
  updateNodes();

  requestAnimationFrame(render);
}
render();

})();
