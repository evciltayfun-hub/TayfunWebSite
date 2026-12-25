/* ============================================================
   TAYFUN EVCİL — INTERACTIVE SPHERE EXPERIENCE
   main.js — sphere canvas + orbital nodes + panel system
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
      <div class="panel-body">
        <p>At the intersection of rigorous chemistry and industrial reality, Tayfun Evcil has built a career that refuses to separate theory from consequence. Water treatment isn't abstract when it's keeping a geothermal power plant online or protecting a steel mill's cooling circuit from scale.</p>
        <p>Currently at Solenis as an Industrial Solutions Applications Specialist, he designs chemical treatment programs for some of the most demanding environments in the MEA and CIS regions. Every program is backed by verified field data, never approximated.</p>
        <p>Beyond the field, he builds his own tools — Python-based simulation platforms that run water chemistry models in-house. And increasingly, he uses AI not as a shortcut but as a force multiplier: faster documentation, better proposals, sharper technical reports.</p>
      </div>
      <div class="panel-hr"></div>
      <div class="info-row"><span class="info-label">Location</span><span class="info-val">İzmir, Turkey</span></div>
      <div class="info-row"><span class="info-label">Role</span><span class="info-val">Applications Specialist, Solenis</span></div>
      <div class="info-row"><span class="info-label">Regions</span><span class="info-val">MEA &amp; CIS</span></div>
      <div class="info-row"><span class="info-label">Education</span><span class="info-val">B.Eng. Chemical Engineering, Ege University, 2011</span></div>
      <div class="info-row"><span class="info-label">Languages</span><span class="info-val">Turkish, English</span></div>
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
        <div class="tl-period">Oct 2023 – Present · 3 yrs+</div>
        <div class="tl-co">Solenis</div>
        <div class="tl-role">Applications Specialist — MEA &amp; CIS</div>
        <div class="tl-copy">Industrial Solutions Applications Specialist covering Utilities and Geothermal across MEA and CIS. Designs treatment solutions for cooling water, RO, SWRO, geothermal and boiler water systems. Built digital applications for cooling water, RO, wastewater and amine dosing.</div>
      </div>
      <div class="tl-entry">
        <div class="tl-period">Jan 2020 – Sep 2023 · 3 yrs 9 mos</div>
        <div class="tl-co">Solenis</div>
        <div class="tl-role">Business Development Manager — Turkey &amp; CIS</div>
        <div class="tl-copy">Grew industrial water treatment business in Turkey and CIS. Led full technical-commercial sales cycles: site surveys, water analysis, solution design, proposals and tenders. Worked with distributors, channel partners and OEMs across several countries.</div>
      </div>
      <div class="tl-entry">
        <div class="tl-period">Dec 2014 – Jan 2020 · 5 yrs 2 mos</div>
        <div class="tl-co">Nalco Water — Ecolab</div>
        <div class="tl-role">District Sales Representative</div>
        <div class="tl-copy">Technical sales and service of water treatment programs in Turkey. Managed cooling water, boiler water and RO accounts; carried out site surveys and system audits; designed dosing and monitoring programs.</div>
      </div>
      <div class="tl-entry">
        <div class="tl-period">Jun 2012 – Aug 2014 · 2 yrs 3 mos</div>
        <div class="tl-co">Gemlik Fertilizer Industry</div>
        <div class="tl-role">Project Engineer</div>
        <div class="tl-copy">On-site project engineering at a fertilizer production plant. Supported improvement and maintenance projects from evaluation to commissioning, working with cooling water, boiler and steam systems.</div>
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
        <div class="proj-desc-s">Full technical and commercial documentation for two major industrial facilities simultaneously — an energy plant and a steel complex. SWRO, boiler, and cooling water scope. No estimates, no fabrications.</div>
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
        <div class="proj-desc-s">Reverse osmosis scaling and recovery tool. Splits raw water analysis into feed, permeate and brine at chosen recovery, calculates mineral saturation with USGS PHREEQC engine. Reports LSI, Ryznar, Stiff-Davis, Puckorius and Larson-Skold.</div>
      </div>
      <div class="proj-entry">
        <div class="proj-num-s">07 / Field Tool</div>
        <div class="proj-title-s">GeoWell Assessment</div>
        <div class="proj-client-s">Geothermal Field Tool — Python / Flask</div>
        <div class="proj-desc-s">Chemical cleaning assessment for geothermal wells, built for Kenya. Flash point, steam quality, reservoir temperature from geothermometers, brine charge balance, mineral saturation along well depth, wellbore volume sizing.</div>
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
   NODE DEFINITIONS
   ======================================================== */
const NODES = [
  { id: 'about',    label: 'About',          angle: -Math.PI * 0.5,   orbitR: 1.52, speed: 0.00060 },
  { id: 'water',    label: 'Water Chem',     angle: -Math.PI * 0.17,  orbitR: 1.60, speed: 0.00050 },
  { id: 'digital',  label: 'Digital',        angle:  Math.PI * 0.17,  orbitR: 1.55, speed: 0.00070 },
  { id: 'career',   label: 'Career',         angle:  Math.PI * 0.50,  orbitR: 1.58, speed: 0.00055 },
  { id: 'projects', label: 'Projects',       angle:  Math.PI * 0.83,  orbitR: 1.52, speed: 0.00065 },
  { id: 'beyond',   label: 'Beyond',         angle:  Math.PI * 1.17,  orbitR: 1.60, speed: 0.00045 },
  { id: 'contact',  label: 'Contact',        angle:  Math.PI * 1.50,  orbitR: 1.55, speed: 0.00072 },
];

/* ========================================================
   DOM SETUP
   ======================================================== */
const canvas  = document.getElementById('canvas');
const ctx     = canvas.getContext('2d');
const dimmer  = document.getElementById('dimmer');
const panel   = document.getElementById('panel');
const panelIn = panel.querySelector('.panel-inner');

// Create node elements
NODES.forEach(n => {
  const el = document.createElement('div');
  el.className = 'node';
  el.id = 'node-' + n.id;
  el.innerHTML = `<div class="node-dot"></div><div class="node-label">${n.label}</div>`;
  el.addEventListener('click', () => openPanel(n.id));
  document.body.appendChild(el);
  n.el = el;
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
      <span class="panel-close-dash"></span>
      Close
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
const cursor = document.querySelector('.cursor');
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

  const hovering = document.elementFromPoint(mx, my)?.closest('.node, .panel-close, .form-submit-s, .ext-link, button, a');
  cursor.classList.toggle('hovering', !!hovering);
  cursorRing.classList.toggle('hovering', !!hovering);

  requestAnimationFrame(updateCursor);
}
updateCursor();

/* ========================================================
   SPHERE — CANVAS ENGINE
   ======================================================== */
let W, H, cx, cy, R;
let mouseNX = 0.5; // normalized mouse X 0–1
let t = 0;

// Precomputed circuit lines
let circuits = [];
let bubbles  = [];

function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
  cx = W / 2;
  cy = H / 2;
  R  = Math.min(W, H) * 0.26;
  buildCircuits();
  buildBubbles();
}

function buildCircuits() {
  circuits = [];
  const count = 28;
  for (let i = 0; i < count; i++) {
    const sx = Math.random() * R * 0.85 + 10;
    const sy = (Math.random() - 0.5) * R * 1.7;
    const len = Math.random() * 55 + 15;
    const dir = Math.random() > 0.5 ? 1 : -1;
    circuits.push({
      sx, sy, len, dir,
      elbowLen: Math.random() * 38 + 8,
      elbowDir: Math.random() > 0.5 ? 1 : -1,
      hasElbow: Math.random() > 0.4,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.025 + 0.008,
    });
  }
}

function buildBubbles() {
  bubbles = Array.from({ length: 18 }, () => ({
    x:     (Math.random() - 0.6) * R * 1.3,
    y:     Math.random() * R * 1.5,
    r:     Math.random() * 3.5 + 0.8,
    spd:   Math.random() * 0.5 + 0.15,
    alpha: Math.random() * 0.35 + 0.08,
  }));
}

function drawBackground() {
  ctx.fillStyle = '#0c0908';
  ctx.fillRect(0, 0, W, H);

  // Warm radial glow behind sphere
  const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 2.2);
  bg.addColorStop(0,   'rgba(42,24,10,.65)');
  bg.addColorStop(0.4, 'rgba(16,10,5,.4)');
  bg.addColorStop(1,   'rgba(12,9,8,0)');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
}

function drawSphere() {
  const splitX = cx + (mouseNX - 0.5) * R * 0.55;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();

  // — circuit base (fills whole sphere, warm dark) —
  ctx.fillStyle = '#100c06';
  ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  drawCircuits();

  // — water side (clipped to left of wavy division) —
  ctx.save();
  const path = buildDivisionPath(splitX, true);
  ctx.clip(path);
  // Water gradient: deep ocean, slightly warmer blue-green
  const waterGrad = ctx.createLinearGradient(0, cy - R, 0, cy + R);
  waterGrad.addColorStop(0,   '#062535');
  waterGrad.addColorStop(0.4, '#041c28');
  waterGrad.addColorStop(1,   '#020f18');
  ctx.fillStyle = waterGrad;
  ctx.fillRect(cx - R - 5, cy - R, R * 2 + 5, R * 2);
  drawWaves(splitX);
  drawCaustics(splitX);
  drawBubbles();
  ctx.restore();

  // — division glow line —
  drawDivision(splitX);

  // — 3D sphere inner vignette (depth) —
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();
  const vig = ctx.createRadialGradient(cx, cy, R * 0.45, cx, cy, R);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = vig;
  ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  ctx.restore();

  ctx.restore();

  // — outer ring —
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  const pulse = Math.sin(t * 0.018) * 0.08 + 0.92;
  ctx.strokeStyle = `rgba(200,151,110,${0.4 * pulse})`;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // outer soft warm glow
  const og = ctx.createRadialGradient(cx, cy, R * 0.75, cx, cy, R * 1.08);
  og.addColorStop(0, 'rgba(200,151,110,0)');
  og.addColorStop(0.75, 'rgba(200,151,110,0)');
  og.addColorStop(1, `rgba(200,151,110,${0.16 * pulse})`);
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.08, 0, Math.PI * 2);
  ctx.fillStyle = og;
  ctx.fill();

  // sphere-interior text labels (very subtle)
  ctx.font = `600 ${R * 0.08}px Space Mono, monospace`;
  ctx.letterSpacing = '0.2em';
  ctx.textAlign = 'center';

  // Water label (left half)
  ctx.save();
  ctx.globalAlpha = 0.07;
  ctx.fillStyle = '#a0ccd4';
  ctx.fillText('WATER', splitX - R * 0.28, cy + R * 0.65);
  ctx.restore();

  // Data label (right half)
  ctx.save();
  ctx.globalAlpha = 0.07;
  ctx.fillStyle = '#c8976e';
  ctx.fillText('DATA', splitX + R * 0.28, cy + R * 0.65);
  ctx.restore();
}

function buildDivisionPath(splitX, leftSide) {
  const path = new Path2D();
  path.moveTo(cx - R - 5, cy - R);
  path.lineTo(cx - R - 5, cy + R);
  path.lineTo(cx + R + 5, cy + R);
  path.lineTo(cx + R + 5, cy - R);
  // Wavy division line going up
  for (let dy = R; dy >= -R; dy -= 2) {
    const wx = splitX + Math.sin(dy * 0.026 + t * 0.28) * 24;
    path.lineTo(wx, cy + dy);
  }
  path.closePath();
  // If leftSide we need left of the wavy path
  // Build a second path that is just the left portion
  const leftPath = new Path2D();
  leftPath.moveTo(cx - R - 5, cy - R);
  leftPath.lineTo(cx - R - 5, cy + R);
  for (let dy = R; dy >= -R; dy -= 2) {
    const wx = splitX + Math.sin(dy * 0.026 + t * 0.28) * 24;
    leftPath.lineTo(wx, cy + dy);
  }
  leftPath.closePath();
  return leftSide ? leftPath : path;
}

function drawWaves(splitX) {
  const waves = [
    { freq: 0.013, amp: 32, speed: 0.016, color: 'rgba(70,160,170,.22)', stroke: 'rgba(100,190,200,.50)' },
    { freq: 0.021, amp: 22, speed: -0.019, color: 'rgba(50,130,160,.20)', stroke: 'rgba(80,160,185,.38)' },
    { freq: 0.029, amp: 14, speed: 0.028,  color: 'rgba(20,80,110,.30)',  stroke: null },
    { freq: 0.041, amp: 8,  speed: -0.012, color: 'rgba(60,140,155,.14)', stroke: null },
  ];

  waves.forEach((w, i) => {
    const phase = t * w.speed + i * Math.PI * 0.6;
    ctx.beginPath();
    for (let x = cx - R - 5; x <= cx + R + 5; x += 2) {
      const y = cy - 10 + Math.sin(x * w.freq + phase) * w.amp;
      if (x === cx - R - 5) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.lineTo(cx + R + 5, cy + R);
    ctx.lineTo(cx - R - 5, cy + R);
    ctx.closePath();
    ctx.fillStyle = w.color;
    ctx.fill();

    // Draw the wave crest line for top 2 waves
    if (w.stroke) {
      ctx.beginPath();
      for (let x = cx - R - 5; x <= cx + R + 5; x += 2) {
        const y = cy - 10 + Math.sin(x * w.freq + phase) * w.amp;
        if (x === cx - R - 5) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = w.stroke;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  });
}

function drawCaustics(splitX) {
  // Simulate caustic light patterns (dancing bright spots on pool floor)
  for (let i = 0; i < 12; i++) {
    const baseX = cx - R * 0.6 + Math.sin(t * 0.014 + i * 1.73) * R * 0.5;
    const baseY = cy + Math.cos(t * 0.011 + i * 2.09) * R * 0.4;
    if (baseX >= splitX) continue; // only on water side
    const r = R * (0.04 + Math.abs(Math.sin(t * 0.022 + i)) * 0.04);
    const alpha = (0.025 + Math.sin(t * 0.03 + i * 0.8) * 0.015);
    const cg = ctx.createRadialGradient(baseX, baseY, 0, baseX, baseY, r);
    cg.addColorStop(0, `rgba(160,220,230,${alpha * 3})`);
    cg.addColorStop(0.4, `rgba(100,185,210,${alpha})`);
    cg.addColorStop(1, 'rgba(70,160,185,0)');
    ctx.beginPath();
    ctx.arc(baseX, baseY, r, 0, Math.PI * 2);
    ctx.fillStyle = cg;
    ctx.fill();
  }
}

function drawBubbles() {
  bubbles.forEach(b => {
    b.y -= b.spd;
    if (b.y < cy - R) b.y = cy + R;
    ctx.beginPath();
    ctx.arc(cx + b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(90,170,180,${b.alpha})`;
    ctx.lineWidth = 0.6;
    ctx.stroke();
  });
}

function drawCircuits() {
  circuits.forEach(c => {
    const pulse = Math.sin(t * c.speed + c.phase) * 0.5 + 0.5;
    const alpha = 0.18 + pulse * 0.38;
    ctx.strokeStyle = `rgba(190,145,80,${alpha})`;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    const sx = cx + c.sx, sy = cy + c.sy;
    const ex = sx + c.len * c.dir;
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, sy);
    if (c.hasElbow) {
      const ey = sy + c.elbowLen * c.elbowDir;
      ctx.lineTo(ex, ey);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(ex, ey, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(190,145,80,${alpha})`;
      ctx.fill();
    } else {
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(ex, sy, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(210,130,60,${alpha})`;
      ctx.fill();
    }

    // Traveling signal pulse along horizontal segment (warm flash)
    const sigPhase = ((t * c.speed * 1.8 + c.phase) % (Math.PI * 2)) / (Math.PI * 2);
    const sigX = sx + (ex - sx) * sigPhase;
    const sigAlpha = Math.sin(sigPhase * Math.PI) * 0.9;
    if (sigAlpha > 0.1) {
      ctx.beginPath();
      ctx.arc(sigX, sy, 2.8, 0, Math.PI * 2);
      const sigGrad = ctx.createRadialGradient(sigX, sy, 0, sigX, sy, 5);
      sigGrad.addColorStop(0, `rgba(255,230,160,${sigAlpha})`);
      sigGrad.addColorStop(1, 'rgba(190,145,80,0)');
      ctx.fillStyle = sigGrad;
      ctx.fill();
    }
  });
}

function drawDivision(splitX) {
  const gradient = ctx.createLinearGradient(splitX - 20, 0, splitX + 20, 0);
  gradient.addColorStop(0, 'rgba(200,151,110,0)');
  gradient.addColorStop(0.5, 'rgba(200,151,110,0.52)');
  gradient.addColorStop(1, 'rgba(200,151,110,0)');

  ctx.beginPath();
  for (let dy = -R; dy <= R; dy += 2) {
    const wx = splitX + Math.sin(dy * 0.026 + t * 0.28) * 24;
    if (dy === -R) ctx.moveTo(wx, cy - R);
    else ctx.lineTo(wx, cy + dy);
  }
  ctx.strokeStyle = gradient;
  ctx.lineWidth = 1.8;
  ctx.stroke();
}

/* ========================================================
   ORBITAL NODES
   ======================================================== */
function updateNodes() {
  NODES.forEach(n => {
    n.angle += n.speed;
    const orbitRadius = R * n.orbitR;
    const nx = cx + Math.cos(n.angle) * orbitRadius;
    const ny = cy + Math.sin(n.angle) * orbitRadius;
    n.el.style.left = nx + 'px';
    n.el.style.top  = ny + 'px';

    // Flip label to left for nodes on the left hemisphere
    const isLeft = Math.cos(n.angle) < -0.2;
    n.el.classList.toggle('flip', isLeft);

    // Keep nodes visible (don't go off screen)
    n.el.style.opacity = (nx > 20 && nx < W - 20 && ny > 20 && ny < H - 20) ? '1' : '0';
  });
}

/* ========================================================
   RENDER LOOP
   ======================================================== */
function render() {
  t++;
  drawBackground();
  drawSphere();
  updateNodes();
  requestAnimationFrame(render);
}

/* ========================================================
   MOUSE TRACKING
   ======================================================== */
document.addEventListener('mousemove', e => {
  mouseNX += (e.clientX / W - mouseNX) * 0.04;
});

/* ========================================================
   INIT
   ======================================================== */
window.addEventListener('resize', resize, { passive: true });
resize();
render();

})();
