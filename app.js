/* ============================================================================
   For Jinni — Happy Christmas, from your Juju ❤️
   Interactive 3D-parallax 60 FPS generative art experience featuring:
   1. Secret Lock Screen ("juju ki jinni")
   2. Real-time Beat-Synced Ruposh Visualizer + Christmas Snowfall + Tap-to-Pause
   3. Touch/Swipe/Tilt 3D Depth Parallax on the 15-Rose Bouquet & Particle Heart
   4. Interactive Finale Proposal ("Will you always stay with your Juju?")
      with golden heart confetti & glowing floating sky lanterns!
   ============================================================================ */

const CONFIG = {
  secretPassword: "juju ki jinni", // case-insensitive & trimmed
  primarySong: "assets/ruposh.mp3",
  fallbackSong: "assets/fallback_music.mp3",
  durations: {
    s1: 3.5,   // Paper plane flight
    s2: 6.8,   // Dotted envelope & wax heart seal split
    s3: 34.3,  // 4-page interactive love letter (tap card to pause!)
    s4: 37.8,  // 3D beating particle heart
    s5: 40.8,  // Single 3D stippled crimson rose + veined stem
    s6: 47.0,  // Grand 15-rose 3D bouquet + golden bow + interactive proposal!
  },
  captions: {
    plane: "a little letter flying straight to Jinni.",
    envelope: "sealed with all of Juju's heart.",
    letter: "for Jinni, from your Juju.",
    heart: "every beat carries your name, Jinni.",
    rose: "one rose, grown just for you.",
    bouquet: "Happy Christmas Jinni, from your Juju.",
  },
  letterPages: [
    {
      header: "merry christmas, jinni",
      tStart: 6.8,
      tEnd: 13.5,
      typeDur: 3.4,
      lines: [
        { text: "Jis din se maine tumhe dekha hai,", accent: false },
        { text: "us din se leke aaj tak kabhi bhi", accent: false },
        { text: "mujhe aisa nhi laga ki tum", accent: false },
        { text: "mere liye galat ho.", accent: true },
        { text: "", spacer: true },
        { text: "Mein jisko hamesha se dhoondh rha tha,", accent: false },
        { text: "tum ekdam waisi niklii.", accent: true },
      ],
      footer: "",
    },
    {
      header: "jab se baat suru hui",
      tStart: 13.5,
      tEnd: 20.2,
      typeDur: 3.6,
      lines: [
        { text: "Phle phle mein bhut darta tha ki", accent: false },
        { text: "khi tum naraj na ho jaao,", accent: false },
        { text: "gussa na ho jaao ya tum", accent: false },
        { text: "kuch galat na smjh lo...", accent: true },
        { text: "", spacer: true },
        { text: "lekin jab se hamari baat suru hui", accent: false },
        { text: "tab se leke aaj tak mein", accent: false },
        { text: "hamesha hi khus rha hoon.", accent: true },
      ],
      footer: "",
    },
    {
      header: "sbb cheez se pyaar",
      tStart: 20.2,
      tEnd: 27.2,
      typeDur: 3.8,
      lines: [
        { text: "Tumhara hasna, bolna, apni cheeze", accent: false },
        { text: "batana, bata ke agle din bhul jaana,", accent: false },
        { text: "usko fir se batana, ruthna manana —", accent: false },
        { text: "sbb cheez se Juju ko pyaar hai.", accent: true },
        { text: "", spacer: true },
        { text: "Juju ko tumse ishq ho gya hai,", accent: true },
        { text: "ab wo dheere dheere nashe ki tarah", accent: false },
        { text: "failta jaa rha hai.", accent: true },
      ],
      footer: "",
    },
    {
      header: "sirf tumhare liye",
      tStart: 27.2,
      tEnd: 34.3,
      typeDur: 3.7,
      lines: [
        { text: "Juju jaldi apni feelings kisi ko nhi", accent: false },
        { text: "batata, lekin tumhe batane mein", accent: false },
        { text: "kaisi sharm.", accent: true },
        { text: "Juju tumse bhut pyaar krta hai", accent: true },
        { text: "or wo hamesha badhta rhegaa.", accent: false },
        { text: "Juju kosis krega tum jaisa chahti ho,", accent: false },
        { text: "Juju waisa hi perfect bne.", accent: true },
      ],
      footer: "Happy Christmas Jinni, from your Juju",
    },
  ],
};

const T = CONFIG.durations;

const CODE_LINES = [
  "import math, random, numpy as np",
  "from PIL import Image, ImageDraw, ImageFilter",
  "",
  "# -- Scene 1: Paper Rocket -> Jinni ------------",
  "def draw_paper_rocket(t, to='Jinni'):",
  "    pos, heading = bezier_sample(flight_path, t)",
  "    facets = origami_wings(scale=1.18, roll=sin(t))",
  "    emit_stardust_trail(pos, color=GOLD_GLOW)",
  "    return project_3d(facets, pos, heading)",
  "",
  "# -- Scene 2: Envelope & Wax Seal --------------",
  "def unfold_envelope(t, from_='Juju'):",
  "    wire = dotted_envelope_mesh(w=560, h=356)",
  "    seal = stippled_heart_seal(split=t)",
  "    hinge_top_flap(wire, angle=flap_angle)",
  "    return seal_burst_sparks(count=150)",
  "",
  "# -- Scene 3: Juju's Love Letter for Jinni -----",
  "def render_love_letter(page, progress):",
  '    card = parchment_card(border="dotted_gold")',
  '    write(card, "tum ekdam waisi niklii.")',
  '    write(card, "sbb cheez se Juju ko pyaar hai.")',
  '    write(card, "Juju ko tumse ishq ho gya hai,")',
  '    write(card, "Happy Christmas Jinni, from Juju", ROSE)',
  "    return pulse_heart_icon(card, beat=audio_fft)",
  "",
  "# -- Scene 4: 3D Beat-Synced Particle Heart ----",
  "def morph_letter_to_heart(card_pos, a, beat):",
  "    hx = 16 * sin(a) ** 3 * (scale + beat)",
  "    hy = -(13*cos(a) - 5*cos(2*a) - 2*cos(3*a))",
  "    return rotate_3d(hx, hy, tilt_x, tilt_y)",
  "",
  "# -- Scene 5: Stippled 3D Crimson Rose ---------",
  "def bloom_hero_rose(palette, t):",
  "    grow_stippled_stem(with_veined_leaves=True)",
  "    return phyllotaxis_rose(rings=8, bloom=t)",
  "",
  "# -- Scene 6: 3D 15-Rose Christmas Bouquet -----",
  "def assemble_grand_bouquet(roses=15, beat=b):",
  "    wrap = stippled_origami_cone(trim=GOLD_LIGHT)",
  "    bow = golden_satin_ribbon_dots(tails=2)",
  "    add_snowfall_and_fairy_lights(beat=beat)",
  '    return render_3d_60fps(wrap, bow, "Jinni")',
];

const CODE_TIMELINE = [
  [0.0, 0.45, 0, 3],
  [0.45, T.s1, 3, 10],
  [T.s1, T.s2, 10, 17],
  [T.s2, T.s3, 17, 26],
  [T.s3, T.s4, 26, 32],
  [T.s4, T.s5, 32, 37],
  [T.s5, 44.5, 37, 43],
];

// ============================================================================
//  DOM REFERENCES
// ============================================================================
const canvas = document.getElementById("artCanvas");
const ctx = canvas.getContext("2d");
const stageWrap = document.getElementById("stageWrap");
const topCaption = document.getElementById("topCaption");
const tiltHint = document.getElementById("tiltHint");
const lockCurtain = document.getElementById("lockCurtain");
const lockCard = document.getElementById("lockCard");
const lockForm = document.getElementById("lockForm");
const lockInput = document.getElementById("lockInput");
const lockError = document.getElementById("lockError");
const openCurtain = document.getElementById("openCurtain");
const btnOpen = document.getElementById("btnOpen");
const topControls = document.getElementById("topControls");
const btnMusic = document.getElementById("btnMusic");
const musicIcon = document.getElementById("musicIcon");
const btnCode = document.getElementById("btnCode");
const btnReplay = document.getElementById("btnReplay");
const idePanel = document.getElementById("idePanel");
const ideBody = document.getElementById("ideBody");
const progressRail = document.getElementById("progressRail");
const progressFill = document.getElementById("progressFill");
const letterOverlay = document.getElementById("letterOverlay");
const parchmentCard = document.getElementById("parchmentCard");
const letterHeader = document.getElementById("letterHeader");
const letterBody = document.getElementById("letterBody");
const letterFooter = document.getElementById("letterFooter");
const footerText = document.getElementById("footerText");
const pauseHint = document.getElementById("pauseHint");
const pageDots = document.getElementById("pageDots");
const btnPrevPage = document.getElementById("btnPrevPage");
const btnNextPage = document.getElementById("btnNextPage");
const proposalWrap = document.getElementById("proposalWrap");
const proposalCard = document.getElementById("proposalCard");
const proposalActions = document.getElementById("proposalActions");
const btnYes = document.getElementById("btnYes");
const btnNo = document.getElementById("btnNo");
const secretCard = document.getElementById("secretCard");
const btnMoreHearts = document.getElementById("btnMoreHearts");
const bgmAudio = document.getElementById("bgmAudio");

// ============================================================================
//  APP STATE
// ============================================================================
let W = 400;
let H = 560;
let DPR = Math.min(window.devicePixelRatio || 1, 2);

let unlocked = false;
let started = false;
let elapsed = 0;
let worldTime = 0;
let lastTs = 0;
let muted = false;
let letterPaused = false;
let activePageIdx = -1;
let lastRenderedChars = -1;
let lastCodeKey = "";
let lastCaptionText = "";
let saidYes = false;
let noDodges = 0;
let hasDragged = false;

// Smooth 3D tilt state (range ~[-1, 1]) driven by swipe/drag/mouse/gyro
const tilt = { tx: 0, ty: 0, x: 0, y: 0, dragging: false, lastX: 0, lastY: 0 };

// Web Audio beat analyser (safely degrades if browser blocks FFT)
let audioCtx = null;
let analyser = null;
let freqData = null;
let beatLevel = 0;
let beatPeak = 0.01;

// Celebratory FX pools (unlock burst, YES heart confetti, glowing sky lanterns!)
const fxParticles = [];
const skyLanterns = [];

// Preloaded stippled 3D rose layers
const IMAGES = {
  heroRose: null,
  heroStem: null,
  back: null,
  foliage: null,
  wrap: null,
  bow: null,
  roses: [],
  glints: [],
  ready: false,
};

// ============================================================================
//  HELPERS
// ============================================================================
const clamp = (x, lo = 0, hi = 1) => (x < lo ? lo : x > hi ? hi : x);
const smoothstep = (x) => {
  const u = clamp(x);
  return u * u * (3 - 2 * u);
};
const easeOutCubic = (x) => 1 - Math.pow(1 - clamp(x), 3);
const easeOutBack = (x, s = 1.25) => {
  const t = clamp(x) - 1;
  return 1 + t * t * ((s + 1) * t + s);
};
const bezierCubic = (p0, p1, p2, p3, t) => {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
};
const heartXY = (a, s) => [
  16 * Math.pow(Math.sin(a), 3) * s,
  -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * s,
];

function seededRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// ============================================================================
//  3D POINTER / TOUCH / MOUSE / GYRO INTERACTION
// ============================================================================
function onPointerDown(e) {
  if (e.target.closest("button, input, .lock-card, .parchment-card, .proposal-card, .secret-card")) return;
  tilt.dragging = true;
  tilt.lastX = e.clientX;
  tilt.lastY = e.clientY;
}
function onPointerMove(e) {
  if (tilt.dragging) {
    const dx = e.clientX - tilt.lastX;
    const dy = e.clientY - tilt.lastY;
    tilt.lastX = e.clientX;
    tilt.lastY = e.clientY;
    tilt.tx = clamp(tilt.tx + dx * 0.0085, -1, 1);
    tilt.ty = clamp(tilt.ty + dy * 0.0085, -1, 1);
    if (!hasDragged) {
      hasDragged = true;
      tiltHint.classList.add("faded");
    }
  } else if (e.pointerType === "mouse") {
    const r = stageWrap.getBoundingClientRect();
    tilt.tx = clamp(((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 1.45, -1, 1);
    tilt.ty = clamp(((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 1.15, -1, 1);
  }
}
function onPointerUp() {
  tilt.dragging = false;
}
stageWrap.addEventListener("pointerdown", onPointerDown);
window.addEventListener("pointermove", onPointerMove);
window.addEventListener("pointerup", onPointerUp);
window.addEventListener("pointercancel", onPointerUp);

// Optional gentle phone gyroscope parallax (works automatically where allowed)
window.addEventListener("deviceorientation", (e) => {
  if (tilt.dragging || e.gamma == null || e.beta == null) return;
  tilt.tx = clamp(e.gamma / 28, -1, 1);
  tilt.ty = clamp((e.beta - 42) / 30, -1, 1);
});

// ============================================================================
//  AUDIO & REAL-TIME BEAT ANALYSER (Ruposh.mp3 with fallback)
// ============================================================================
async function resolveAudioTrack() {
  try {
    const res = await fetch(CONFIG.primarySong, { method: "HEAD" });
    if (res.ok) return CONFIG.primarySong;
  } catch (_) {}
  return CONFIG.fallbackSong;
}

function setupBeatAnalyser() {
  if (audioCtx) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = new AC();
    const src = audioCtx.createMediaElementSource(bgmAudio);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.78;
    src.connect(analyser);
    analyser.connect(audioCtx.destination);
    freqData = new Uint8Array(analyser.frequencyBinCount);
  } catch (_) {
    audioCtx = null;
    analyser = null;
  }
}

async function initAudioAndPlay() {
  const src = await resolveAudioTrack();
  if (bgmAudio.getAttribute("src") !== src) {
    bgmAudio.src = src;
  }
  bgmAudio.volume = 0.88;
  bgmAudio.muted = muted;
  setupBeatAnalyser();
  if (audioCtx && audioCtx.state === "suspended") {
    try { await audioCtx.resume(); } catch (_) {}
  }
  try { await bgmAudio.play(); } catch (_) {}
}

function updateBeat(dt) {
  if (analyser && freqData && !bgmAudio.paused && !muted) {
    analyser.getByteFrequencyData(freqData);
    // Low/warm vocal & acoustic guitar energy bins
    let sum = 0;
    const bins = 10;
    for (let i = 0; i < bins; i++) sum += freqData[i];
    const avg = sum / (bins * 255);
    beatPeak = Math.max(beatPeak * 0.996, avg, 0.14);
    const norm = clamp((avg - 0.12) / Math.max(0.12, beatPeak - 0.12));
    beatLevel += (norm - beatLevel) * Math.min(1, dt * 11);
  } else {
    // Graceful romantic heartbeat fallback pulse
    const synth = Math.pow(0.5 + 0.5 * Math.sin(worldTime * 3.1), 3) * 0.42;
    beatLevel += (synth - beatLevel) * Math.min(1, dt * 5);
  }
}

// ============================================================================
//  PRELOAD ALL STIPPLED 3D ROSE & BOUQUET LAYERS
// ============================================================================
function loadImg(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function preloadAssets() {
  const [heroRose, heroStem, back, foliage, wrap, bow, metaRes] = await Promise.all([
    loadImg("assets/hero_rose.png"),
    loadImg("assets/hero_stem.png"),
    loadImg("assets/bouquet_back.png"),
    loadImg("assets/bouquet_foliage.png"),
    loadImg("assets/bouquet_wrap.png"),
    loadImg("assets/bouquet_bow.png"),
    fetch("assets/bouquet_meta.json").then((r) => r.json()).catch(() => ({ roses: [], glints: [] })),
  ]);
  const roseImgs = await Promise.all(metaRes.roses.map((r) => loadImg(r.file)));
  IMAGES.heroRose = heroRose;
  IMAGES.heroStem = heroStem;
  IMAGES.back = back;
  IMAGES.foliage = foliage;
  IMAGES.wrap = wrap;
  IMAGES.bow = bow;
  IMAGES.roses = metaRes.roses.map((r, i) => ({
    ...r,
    img: roseImgs[i],
    // Assign genuine spherical 3D dome Z-depth per rose!
    zDepth: 1.0 - Math.min(1, Math.hypot(r.dx / 250, (r.dy + 20) / 210)) * 0.85,
  })).filter((r) => r.img);
  IMAGES.glints = metaRes.glints || [];
  IMAGES.ready = true;
}

// ============================================================================
//  PARTICLE POOLS (Petals, Christmas Snow, Bokeh, Paper Plane, 3D Heart)
// ============================================================================
const rng0 = seededRng(2026);
const AMBIENT_PETALS = Array.from({ length: 22 }, (_, i) => ({
  x: rng0(),
  y: rng0(),
  z: 0.35 + rng0() * 0.95,
  vy: 0.018 + rng0() * 0.028,
  swayAmp: 0.014 + rng0() * 0.032,
  swayFreq: 0.48 + rng0() * 0.85,
  phase: rng0() * Math.PI * 2,
  size: 3.4 + rng0() * 4.4,
  rot: rng0() * Math.PI * 2,
  vrot: (rng0() - 0.5) * 2.1,
  alpha: 0.28 + rng0() * 0.48,
  r: 185 + (i % 4) * 14,
  g: 36 + (i % 3) * 14,
  b: 56 + (i % 3) * 12,
}));

// Soft glowing Christmas snowfall with multi-depth parallax
const SNOWFLAKES = Array.from({ length: 58 }, () => ({
  x: rng0(),
  y: rng0(),
  z: 0.25 + rng0() * 1.15,
  vy: 0.016 + rng0() * 0.034,
  driftAmp: 0.008 + rng0() * 0.02,
  driftFreq: 0.35 + rng0() * 0.8,
  phase: rng0() * Math.PI * 2,
  size: 0.9 + rng0() * 2.3,
  alpha: 0.2 + rng0() * 0.55,
}));

// Warm golden Christmas bokeh lights
const BOKEH = Array.from({ length: 14 }, () => ({
  x: rng0(),
  y: rng0(),
  r: 14 + rng0() * 28,
  z: 0.15 + rng0() * 0.45,
  phase: rng0() * Math.PI * 2,
  gold: rng0() < 0.72,
}));

const AMBIENT_STARS = Array.from({ length: 90 }, () => ({
  x: rng0(),
  y: rng0(),
  phase: rng0() * Math.PI * 2,
  speed: 1.0 + rng0() * 2.4,
  gold: rng0() < 0.65,
}));

const PLANE_PTS = (() => {
  const rng = seededRng(11);
  const nose = [1.22, 0, 0];
  const wl = [-0.82, -0.78, 0.16];
  const wr = [-0.82, 0.78, 0.16];
  const keel = [-0.72, 0, -0.34];
  const fl = [-0.8, -0.15, 0.06];
  const fr = [-0.8, 0.15, 0.06];
  const facets = [
    [nose, wl, fl, "rgba(250,224,204,", 150],
    [nose, fr, wr, "rgba(240,198,188,", 150],
    [nose, fl, keel, "rgba(194,112,122,", 110],
    [nose, keel, fr, "rgba(158,86,102,", 110],
  ];
  const pts = [];
  for (const [a, b, c, col, n] of facets) {
    for (let i = 0; i < n; i++) {
      const r1 = Math.sqrt(rng());
      const r2 = rng();
      const w0 = 1 - r1, w1 = r1 * (1 - r2), w2 = r1 * r2;
      pts.push({
        x: w0 * a[0] + w1 * b[0] + w2 * c[0],
        y: w0 * a[1] + w1 * b[1] + w2 * c[1],
        z: w0 * a[2] + w1 * b[2] + w2 * c[2],
        col,
        a: 0.52 + rng() * 0.45,
      });
    }
  }
  const edges = [[nose, wl], [nose, wr], [nose, keel], [nose, fl], [nose, fr], [wl, fl], [fl, keel], [keel, fr], [fr, wr]];
  for (const [a, b] of edges) {
    for (let i = 0; i <= 34; i++) {
      const s = i / 34;
      pts.push({
        x: a[0] + (b[0] - a[0]) * s,
        y: a[1] + (b[1] - a[1]) * s,
        z: a[2] + (b[2] - a[2]) * s,
        col: "rgba(255,240,210,",
        a: 0.95,
      });
    }
  }
  return pts;
})();

const SEAL_PTS = (() => {
  const rng = seededRng(303);
  return Array.from({ length: 780 }, () => {
    const a = rng() * Math.PI * 2;
    const rad = Math.sqrt(rng());
    const [hx, hy] = heartXY(a, 1);
    return { x: hx * rad, y: hy * rad, rad, a };
  });
})();

const HEART_PTS = (() => {
  const rng = seededRng(606);
  return Array.from({ length: 1650 }, () => {
    const a = rng() * Math.PI * 2;
    const outline = rng() < 0.62;
    const r = outline ? 0.95 + rng() * 0.1 : Math.sqrt(0.08 + rng() * 0.88);
    const [tx, ty] = heartXY(a, 1);
    // Volumetric 3D puff depth so rotating the heart looks genuinely sculptural!
    const tz = (rng() - 0.5) * (1 - r * 0.35) * 9.5;
    const cRoll = rng();
    const color =
      cRoll < 0.45 ? "rgba(246,66,102," :
      cRoll < 0.78 ? "rgba(252,166,192," :
                     "rgba(255,226,152,";
    return {
      sx: (rng() - 0.5) * 1.55,
      sy: (rng() - 0.5) * 1.15,
      tx: tx * r,
      ty: ty * r,
      tz,
      delay: rng() * 0.34,
      color,
      size: outline ? 1.5 + rng() * 1.4 : 0.9 + rng() * 1.1,
      phase: rng() * Math.PI * 2,
    };
  });
})();

// ============================================================================
//  CELEBRATION FX (Golden Heart Confetti & Glowing Sky Lanterns!)
// ============================================================================
function spawnHeartBurst(cx, cy, count = 65) {
  const colors = ["#ff5b76", "#ffd99a", "#fff2e0", "#f497a9", "#e8b44c"];
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = 85 + Math.random() * 240;
    fxParticles.push({
      x: cx,
      y: cy,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 90,
      life: 1.0,
      decay: 0.42 + Math.random() * 0.38,
      size: 5 + Math.random() * 7,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 5,
      col: colors[i % colors.length],
      heart: Math.random() < 0.72,
    });
  }
}

function spawnSkyLanterns(n = 8) {
  for (let i = 0; i < n; i++) {
    skyLanterns.push({
      x: W * (0.1 + Math.random() * 0.8),
      y: H + 30 + Math.random() * 180,
      vy: 28 + Math.random() * 24,
      swayAmp: 12 + Math.random() * 18,
      swayFreq: 0.7 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      size: 11 + Math.random() * 9,
      alpha: 0.65 + Math.random() * 0.3,
    });
  }
}

function updateAndRenderFx(dt) {
  // Glowing sky lanterns rising peacefully into the starry night
  for (let i = skyLanterns.length - 1; i >= 0; i--) {
    const l = skyLanterns[i];
    l.y -= l.vy * dt;
    const lx = l.x + Math.sin(worldTime * l.swayFreq + l.phase) * l.swayAmp;
    drawRadialGlow(lx, l.y, l.size * 2.4, "255,196,110", l.alpha * 0.36);
    ctx.save();
    ctx.fillStyle = `rgba(255,212,135,${l.alpha * 0.9})`;
    ctx.beginPath();
    ctx.roundRect(lx - l.size * 0.45, l.y - l.size * 0.6, l.size * 0.9, l.size * 1.15, 4);
    ctx.fill();
    ctx.fillStyle = `rgba(255,248,220,${l.alpha})`;
    ctx.fillRect(lx - l.size * 0.2, l.y + l.size * 0.2, l.size * 0.4, l.size * 0.22);
    ctx.restore();
    if (l.y < -80) skyLanterns.splice(i, 1);
  }

  // Heart confetti bursts
  for (let i = fxParticles.length - 1; i >= 0; i--) {
    const p = fxParticles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 210 * dt; // soft romantic gravity
    p.vx *= 0.985;
    p.rot += p.vrot * dt;
    p.life -= p.decay * dt;
    if (p.life <= 0) {
      fxParticles.splice(i, 1);
      continue;
    }
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.col;
    if (p.heart) {
      const s = p.size * 0.08;
      ctx.beginPath();
      for (let a = 0; a <= Math.PI * 2 + 0.3; a += 0.45) {
        const [hx, hy] = heartXY(a, s);
        if (a === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.fill();
    } else {
      ctx.fillRect(-p.size * 0.4, -p.size * 0.22, p.size * 0.8, p.size * 0.44);
    }
    ctx.restore();
  }
}

// ============================================================================
//  CANVAS HELPERS
// ============================================================================
function resizeCanvas() {
  const rect = stageWrap.getBoundingClientRect();
  W = Math.max(100, rect.width);
  H = Math.max(100, rect.height);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(W * DPR);
  canvas.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
window.addEventListener("resize", resizeCanvas);

function drawRadialGlow(cx, cy, r, rgb, alpha) {
  if (alpha <= 0.004 || r <= 1) return;
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, `rgba(${rgb},${alpha})`);
  g.addColorStop(0.55, `rgba(${rgb},${alpha * 0.36})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
}

function drawStarGlint(cx, cy, r, alpha) {
  if (alpha <= 0.02 || r <= 0.8) return;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  drawRadialGlow(cx, cy, r * 1.2, "255,232,175", alpha * 0.58);
  ctx.strokeStyle = `rgba(255,244,210,${alpha})`;
  ctx.lineWidth = Math.max(0.8, r * 0.085);
  ctx.beginPath();
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.stroke();
  ctx.restore();
}

function drawSpriteCentered(img, cx, cy, targetW, alpha = 1) {
  if (!img || alpha <= 0.005 || targetW <= 1) return;
  const aspect = img.height / img.width;
  const th = targetW * aspect;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, cx - targetW * 0.5, cy - th * 0.5, targetW, th);
  ctx.restore();
}

// ============================================================================
//  AMBIENT LAYER (Bokeh + Stardust + Soft Christmas Snow + Crimson Petals)
// ============================================================================
function renderAmbient(t) {
  const pxOff = -tilt.x * 18;
  const pyOff = -tilt.y * 12;

  // Warm dreamy Christmas bokeh lights pulsing gently with Ruposh beat!
  for (const b of BOKEH) {
    const tw = 0.45 + 0.55 * Math.sin(t * 1.2 + b.phase);
    const a = (0.045 + 0.055 * tw + beatLevel * 0.055);
    const bx = b.x * W + pxOff * b.z;
    const by = b.y * H + pyOff * b.z;
    drawRadialGlow(bx, by, b.r * (1 + beatLevel * 0.14), b.gold ? "255,212,135" : "212,68,94", a);
  }

  // Deep-space twinkling stardust
  for (const s of AMBIENT_STARS) {
    const tw = Math.pow(0.5 + 0.5 * Math.sin(t * s.speed + s.phase), 2.1);
    const a = 0.08 + 0.36 * tw + beatLevel * 0.16;
    const sx = ((s.x * W + pxOff * 0.35) % W + W) % W;
    const sy = ((s.y * H + pyOff * 0.35) % H + H) % H;
    ctx.fillStyle = s.gold ? `rgba(255,220,178,${Math.min(1, a)})` : `rgba(242,148,166,${Math.min(1, a)})`;
    ctx.fillRect(sx, sy, 1.5, 1.5);
  }

  // Soft glowing Christmas snowfall (multi-depth parallax!)
  for (const f of SNOWFLAKES) {
    const fx = (((f.x + Math.sin(t * f.driftFreq + f.phase) * f.driftAmp) % 1) + 1) % 1 * W + pxOff * f.z * 0.9;
    const fy = (((f.y + t * f.vy * f.z) % 1.06) - 0.03) * H + pyOff * f.z * 0.7;
    const r = f.size * (0.65 + 0.45 * f.z);
    ctx.fillStyle = `rgba(255,244,232,${clamp(f.alpha + beatLevel * 0.12)})`;
    ctx.beginPath();
    ctx.arc(((fx % W) + W) % W, fy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Falling crimson rose petals
  for (const p of AMBIENT_PETALS) {
    const px = (((p.x + Math.sin(t * p.swayFreq + p.phase) * p.swayAmp) % 1) + 1) % 1 * W + pxOff * p.z * 1.1;
    const py = (((p.y + t * p.vy) % 1.08) - 0.04) * H + pyOff * p.z * 0.8;
    ctx.save();
    ctx.translate(((px % W) + W) % W, py);
    ctx.rotate(p.rot + t * p.vrot);
    ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${p.alpha})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size * (0.7 + 0.35 * p.z), p.size * 0.5 * (0.7 + 0.35 * p.z), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// ============================================================================
//  SCENES 1 - 6 (WITH 3D TILT & BEAT SYNC!)
// ============================================================================
function renderScenePlane(t) {
  const u = clamp(t / T.s1);
  const p0 = [-W * 0.08, H * 0.72];
  const p1 = [W * 0.28, H * 0.24];
  const p2 = [W * 0.76, H * 0.66];
  const p3 = [W * 0.50, H * 0.48];
  const uHead = smoothstep(clamp(u / 0.88));

  drawRadialGlow(W * 0.5, H * 0.5, Math.min(W, H) * (0.48 + beatLevel * 0.09), "178,34,58", 0.22 + beatLevel * 0.14);

  const rng = seededRng(77);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 200; i++) {
    const uk = (i / 199) * uHead;
    const [bx, by] = bezierCubic(p0, p1, p2, p3, uk);
    const age = uHead - uk;
    const fade = Math.exp(-age * 2.8);
    for (let k = 0; k < 2; k++) {
      const spread = 2 + age * 14;
      const jx = (rng() - 0.5) * spread * 2 + tilt.x * age * 18;
      const jy = (rng() - 0.5) * spread * 2 + age * 9 + tilt.y * age * 12;
      ctx.fillStyle = rng() < 0.65
        ? `rgba(255,220,145,${fade * 0.74})`
        : `rgba(244,132,148,${fade * 0.68})`;
      const r = 0.8 + rng() * (1.4 + beatLevel * 0.6) * fade;
      ctx.fillRect(bx + jx, by + jy, r, r);
    }
  }
  ctx.restore();

  const pos = bezierCubic(p0, p1, p2, p3, uHead);
  const pos2 = bezierCubic(p0, p1, p2, p3, Math.min(1, uHead + 0.015));
  const heading = Math.atan2(pos2[1] - pos[1], pos2[0] - pos[0]);
  const dissolve = smoothstep((u - 0.85) / 0.15);
  const scale = Math.min(W, H) * 0.118 * (1 - 0.2 * dissolve);
  const roll = 0.36 * Math.sin(t * 2.2) + 0.25 + tilt.y * 0.45;
  const cr = Math.cos(roll), sr = Math.sin(roll);
  const ch = Math.cos(heading), sh = Math.sin(heading);

  drawRadialGlow(pos[0], pos[1], scale * 1.4, "255,200,145", (0.30 + beatLevel * 0.15) * (1 - dissolve));
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (const pt of PLANE_PTS) {
    const x = pt.x, y = pt.y * cr - pt.z * sr;
    const rx = x * ch - y * sh;
    const ry = x * sh + y * ch;
    const burst = dissolve * 1.3;
    ctx.fillStyle = `${pt.col}${pt.a * (1 - 0.72 * dissolve)})`;
    ctx.fillRect(pos[0] + rx * scale * (1 + burst) + tilt.x * 10, pos[1] + ry * scale * (1 + burst) + tilt.y * 8, 1.65, 1.65);
  }
  ctx.restore();
  drawStarGlint(pos[0] + tilt.x * 10, pos[1] + tilt.y * 8, scale * (0.34 + beatLevel * 0.12), 0.85 * (1 - dissolve));
}

function renderSceneEnvelope(t) {
  const lt = t - T.s1;
  const dur = T.s2 - T.s1;
  const appear = easeOutCubic(lt / 0.85);
  const splitP = smoothstep((lt - 1.45) / 0.85);
  const flapP = smoothstep((lt - 1.65) / 1.15);
  const fadeOut = smoothstep((lt - (dur - 0.45)) / 0.45);
  const vis = appear * (1 - fadeOut * 0.88);

  const cx = W * 0.5 + tilt.x * 14;
  const cy = H * 0.53 + tilt.y * 10;
  const ew = Math.min(W * 0.68, 360) * (0.86 + 0.14 * appear);
  const eh = ew * 0.635;
  const x0 = cx - ew * 0.5, x1 = cx + ew * 0.5;
  const y0 = cy - eh * 0.5, y1 = cy + eh * 0.5;

  drawRadialGlow(cx, cy, ew * (0.82 + beatLevel * 0.15), "182,36,60", (0.24 + beatLevel * 0.14) * vis);
  drawRadialGlow(cx, cy - 16 * flapP, ew * 0.58, "250,185,145", 0.12 * flapP * vis);

  const dotLine = (ax, ay, bx, by, n, col, sz = 1.4) => {
    ctx.fillStyle = col;
    for (let i = 0; i <= n; i++) {
      const s = i / n;
      ctx.fillRect(ax + (bx - ax) * s, ay + (by - ay) * s, sz, sz);
    }
  };

  dotLine(x0, y0, x1, y0, 58, `rgba(242,220,196,${vis})`, 1.4);
  dotLine(x0, y1, x1, y1, 58, `rgba(242,220,196,${vis})`, 1.4);
  dotLine(x0, y0, x0, y1, 38, `rgba(242,220,196,${vis})`, 1.4);
  dotLine(x1, y0, x1, y1, 38, `rgba(242,220,196,${vis})`, 1.4);

  const apexY = cy + eh * 0.08;
  dotLine(x0, y1, cx, apexY, 40, `rgba(184,88,108,${vis * 0.9})`, 1.2);
  dotLine(x1, y1, cx, apexY, 40, `rgba(184,88,108,${vis * 0.9})`, 1.2);
  dotLine(x0, y0, cx, apexY, 36, `rgba(128,66,76,${vis * 0.85})`, 1.1);
  dotLine(x1, y0, cx, apexY, 36, `rgba(128,66,76,${vis * 0.85})`, 1.1);

  const flapY = y0 + eh * 0.56 * Math.cos(flapP * Math.PI * 0.92);
  dotLine(x0, y0, cx, flapY, 46, `rgba(255,232,202,${vis})`, 1.5);
  dotLine(x1, y0, cx, flapY, 46, `rgba(255,232,202,${vis})`, 1.5);

  const sealA = vis * (1 - smoothstep((splitP - 0.55) / 0.45));
  if (sealA > 0.01) {
    const sScale = ew * 0.0056 * appear * (1 + beatLevel * 0.06);
    drawRadialGlow(cx, cy + 8, ew * 0.24, "250,70,92", 0.36 * sealA);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const p of SEAL_PTS) {
      const sign = p.x < 0 ? -1 : 1;
      const px = cx + p.x * sScale + sign * splitP * ew * 0.14;
      const py = cy + 8 + p.y * sScale - splitP * eh * 0.08 * (0.4 + 0.6 * Math.abs(Math.sin(p.a)));
      ctx.fillStyle = p.rad > 0.8
        ? `rgba(255,188,158,${sealA * 0.92})`
        : `rgba(236,56,78,${sealA * (0.45 + 0.55 * (1 - p.rad * 0.5))})`;
      ctx.fillRect(px, py, 1.55, 1.55);
    }
    ctx.restore();
  }

  if (splitP > 0.02) {
    const rng = seededRng(505);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < 95; i++) {
      const ang = rng() * Math.PI * 2;
      const dist = (14 + rng() * ew * 0.40) * Math.pow(splitP, 0.72);
      const sx = cx + Math.cos(ang) * dist;
      const sy = cy + 8 + Math.sin(ang) * dist - splitP * 24;
      ctx.fillStyle = `rgba(255,222,150,${(1 - splitP * 0.85) * vis})`;
      const r = 1 + rng() * 1.8;
      ctx.fillRect(sx, sy, r, r);
    }
    ctx.restore();
    drawStarGlint(cx, cy + 8, ew * 0.075, (1 - splitP * 0.6) * vis);
  }
}

function renderSceneHeart(t) {
  const lt = t - T.s3;
  const dur = T.s4 - T.s3;
  const cx = W * 0.5, cy = H * 0.51;
  const unit = Math.min(W, H) * 0.019;

  // True music-synced beat + gentle organic double-pulse!
  const hbT = lt % 1.12;
  const baseBeat = 1 + 0.055 * Math.exp(-Math.pow((hbT - 0.14) / 0.075, 2))
                     + 0.036 * Math.exp(-Math.pow((hbT - 0.34) / 0.085, 2));
  const beat = baseBeat + beatLevel * 0.095;
  const uIn = clamp(lt / 1.45);
  const collapse = smoothstep((lt - (dur - 0.5)) / 0.5);

  // Interactive 3D Y/X rotation of the volumetric particle heart!
  const yaw = Math.sin(lt * 0.55) * 0.25 + tilt.x * 0.85;
  const pitch = tilt.y * 0.42;
  const cyw = Math.cos(yaw), syw = Math.sin(yaw);
  const cph = Math.cos(pitch), sph = Math.sin(pitch);

  drawRadialGlow(cx, cy, unit * 24 * beat, "220,42,78", (0.28 + beatLevel * 0.18) * (1 - 0.4 * collapse));
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (const p of HEART_PTS) {
    const lu = clamp((uIn - p.delay) / (1 - p.delay));
    const e = 1 - Math.pow(1 - lu, 3);
    const sw = (1 - e) * 1.4 + collapse * 2.0;
    const cs = Math.cos(sw), sn = Math.sin(sw);

    let bx = (p.sx * 16) * (1 - e) + p.tx * e * beat;
    let by = (p.sy * 16) * (1 - e) + p.ty * e * beat;
    let bz = p.tz * e * beat;

    const sm = Math.sin(e * Math.PI) * 0.22 + collapse * 0.85;
    let rx = bx * (1 - sm) + (bx * cs - by * sn) * sm;
    let ry = by * (1 - sm) + (bx * sn + by * cs) * sm;

    // 3D rotation + perspective projection
    const x1 = rx * cyw + bz * syw;
    const z1 = -rx * syw + bz * cyw;
    const y2 = ry * cph - z1 * sph;
    const z2 = ry * sph + z1 * cph;
    const persp = 44 / Math.max(16, 44 + z2);

    const sx = cx + x1 * persp * unit * (1 - collapse * 0.88);
    const sy = cy + y2 * persp * unit * (1 - collapse * 0.88);
    const tw = 0.72 + 0.36 * Math.sin(t * 4.5 + p.phase) + beatLevel * 0.25;
    ctx.fillStyle = `${p.color}${Math.min(1, tw * (1 - collapse * 0.32))})`;
    const sz = p.size * persp;
    ctx.fillRect(sx, sy, sz, sz);
  }
  ctx.restore();

  for (let k = 0; k < 8; k++) {
    const [gx, gy] = heartXY(k * Math.PI / 4 + t * 0.22, unit * beat);
    const tw = Math.max(0, Math.sin(t * 3.1 + k * 1.3)) + beatLevel * 0.45;
    drawStarGlint(cx + gx * cyw, cy + gy, unit * (0.8 + 0.45 * Math.min(1.2, tw)), Math.min(1, tw) * 0.85 * (1 - collapse));
  }
}

function renderSceneHeroRose(t) {
  const lt = t - T.s4;
  const dur = T.s5 - T.s4;
  const bloom = easeOutBack(lt / 1.1, 1.15);
  const stemGrow = easeOutCubic(clamp((lt - 0.12) / 1.05));
  const fadeOut = smoothstep((lt - (dur - 0.42)) / 0.42);
  const ref = Math.min(W, H);

  const px = tilt.x * 22;
  const py = tilt.y * 14;
  const cx = W * 0.5 + Math.sin(lt * 1.1) * 3;
  const headCy = H * 0.37;
  drawRadialGlow(cx + px * 0.6, headCy + py * 0.6, ref * (0.38 + beatLevel * 0.08), "202,42,68", (0.28 + beatLevel * 0.14) * bloom * (1 - fadeOut * 0.5));
  drawRadialGlow(cx + px * 0.3, H * 0.65 + py * 0.3, ref * 0.28, "36,112,58", 0.14 * stemGrow * (1 - fadeOut * 0.6));

  if (IMAGES.heroStem && stemGrow > 0.02) {
    const stemW = ref * 0.48;
    const stemFullH = stemW * (IMAGES.heroStem.height / IMAGES.heroStem.width);
    const srcH = IMAGES.heroStem.height * stemGrow;
    const dstH = stemFullH * stemGrow;
    ctx.save();
    ctx.globalAlpha = 1 - fadeOut * 0.9;
    ctx.drawImage(
      IMAGES.heroStem,
      0, 0, IMAGES.heroStem.width, srcH,
      cx + px * 0.35 - stemW * 0.5, headCy + py * 0.35 + ref * 0.02, stemW, dstH
    );
    ctx.restore();
  }

  const roseW = ref * 0.54 * (0.32 + 0.68 * bloom) * (1 - fadeOut * 0.32);
  drawSpriteCentered(IMAGES.heroRose, cx + px * 0.9, headCy + py * 0.9, roseW, Math.min(1, lt / 0.32) * (1 - fadeOut * 0.85));

  const sparkOffsets = [[-0.18, -0.14, 0.2], [0.20, -0.09, 1.4], [-0.14, 0.14, 2.5], [0.16, 0.12, 3.6], [0, -0.22, 4.7]];
  for (const [ox, oy, ph] of sparkOffsets) {
    const tw = Math.max(0, Math.sin(t * 3 + ph)) + beatLevel * 0.38;
    drawStarGlint(cx + px * 1.25 + ox * ref, headCy + py * 1.25 + oy * ref, ref * (0.022 + 0.015 * Math.min(1, tw)), Math.min(1, tw) * 0.92 * (1 - fadeOut));
  }
}

function renderSceneBouquet(t) {
  const lt = t - T.s5;
  const appear = easeOutCubic(clamp(lt / 0.95));
  const breathe = 1 + 0.014 * Math.sin(lt * 1.4) + beatLevel * 0.022;
  const scaleFactor = Math.min(W / 1080, H / 1332) * 0.92; // generous breathing room for proposal card below!

  // Genuine multi-plane 3D parallax offset driven by swipe/drag/mouse/gyro!
  const tx = tilt.x * 38;
  const ty = tilt.y * 22;
  const cx = W * 0.5 + Math.sin(lt * 0.92) * 2.5;
  const cy = H * 0.435; // lifted cleanly so bouquet + golden bow shine ABOVE the proposal card!

  // Beat-synced warm rose-gold halo behind 3D bouquet
  drawRadialGlow(cx - tx * 0.25, cy - 125 * scaleFactor - ty * 0.2, 440 * scaleFactor * (1 + beatLevel * 0.12), "216,58,72", (0.24 + beatLevel * 0.15) * appear);
  drawRadialGlow(cx + tx * 0.15, cy + 165 * scaleFactor, 320 * scaleFactor, "240,166,94", (0.14 + beatLevel * 0.10) * appear);

  // Layer 0 (Backmost Z): Origami collar wings
  const wrapP = easeOutBack(clamp((lt - 0.18) / 0.92), 1.02);
  const wrapScale = (0.78 + 0.22 * wrapP) * breathe * scaleFactor;
  drawSpriteCentered(IMAGES.back, cx - tx * 0.65, cy + 35 * scaleFactor - ty * 0.45, 960 * wrapScale, smoothstep((lt - 0.12) / 0.65));

  // Layer 1: Emerald foliage & baby's breath
  const folP = easeOutCubic(clamp((lt - 0.24) / 0.82));
  drawSpriteCentered(IMAGES.foliage, cx - tx * 0.35, cy + 28 * scaleFactor - ty * 0.25, 960 * (0.82 + 0.18 * folP) * breathe * scaleFactor, folP);

  // Layer 2: ALL 15 stippled 3D roses fanned across a true spherical dome!
  const domeCy = cy - 118 * scaleFactor;
  for (const r of IMAGES.roses) {
    const rp = clamp((lt - r.delay) / 0.86);
    if (rp <= 0.01) continue;
    const rb = easeOutBack(rp, 1.15);
    const rs = (0.28 + 0.72 * rb) * breathe * scaleFactor;
    const depthX = tx * (r.zDepth - 0.15) * 1.1;
    const depthY = ty * (r.zDepth - 0.15) * 0.85;
    drawSpriteCentered(
      r.img,
      cx + depthX + r.dx * (0.78 + 0.22 * rb) * breathe * scaleFactor,
      domeCy + depthY + r.dy * (0.78 + 0.22 * rb) * breathe * scaleFactor,
      r.img.width * rs,
      smoothstep(rp / 0.36)
    );
  }

  // Layer 3 (Front): Sparkling dusty-rose & gold-trimmed origami cone
  drawSpriteCentered(IMAGES.wrap, cx + tx * 0.55, cy + 35 * scaleFactor + ty * 0.38, 960 * wrapScale, smoothstep((lt - 0.22) / 0.70));

  // Layer 4 (Closest Z!): Silky golden satin ribbon bow floating slightly forward!
  const bowP = easeOutBack(clamp((lt - 0.55) / 0.78), 1.2);
  if (bowP > 0.01) {
    drawSpriteCentered(
      IMAGES.bow,
      cx + tx * 0.92,
      cy + 265 * scaleFactor + ty * 0.55,
      440 * (0.45 + 0.55 * bowP) * breathe * scaleFactor,
      smoothstep((lt - 0.52) / 0.42)
    );
  }

  // Layer 5: 44 orbiting 3D golden fairy lights pulsing on Ruposh beats!
  const gv = smoothstep((lt - 0.65) / 0.8);
  if (gv > 0.02) {
    for (const g of IMAGES.glints) {
      const orbitX = Math.cos(t * 0.35 + g.p) * 8;
      const orbitZ = 0.7 + 0.55 * Math.sin(g.p * 2.1);
      const tw = 0.20 + 0.80 * Math.pow(0.5 + 0.5 * Math.sin(t * 2.4 + g.p), 2) + beatLevel * 0.52;
      drawStarGlint(
        cx + tx * orbitZ + (g.x + orbitX) * breathe * scaleFactor,
        cy - 60 * scaleFactor + ty * orbitZ * 0.7 + g.y * breathe * scaleFactor,
        g.r * (0.85 + 0.42 * Math.min(1.4, tw)) * scaleFactor * 1.18,
        Math.min(1, tw) * 0.96 * gv
      );
    }
  }
}

// ============================================================================
//  INTERACTIVE 4-PAGE LOVE LETTER (With Tap-to-Pause Reading!)
// ============================================================================
function buildPageDots() {
  pageDots.innerHTML = "";
  CONFIG.letterPages.forEach((_, idx) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "page-dot";
    b.setAttribute("aria-label", `Go to page ${idx + 1}`);
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      jumpToLetterPage(idx);
    });
    pageDots.appendChild(b);
  });
}

function jumpToLetterPage(idx) {
  const target = clamp(idx, 0, CONFIG.letterPages.length - 1);
  elapsed = CONFIG.letterPages[target].tStart + 0.05;
  letterPaused = false;
  syncPauseUI();
}

function syncPauseUI() {
  parchmentCard.classList.toggle("paused", letterPaused);
  pauseHint.textContent = letterPaused ? "paused — tap to resume" : "tap card to pause";
}

parchmentCard.addEventListener("click", (e) => {
  if (e.target.closest("button")) return;
  letterPaused = !letterPaused;
  syncPauseUI();
});

btnPrevPage.addEventListener("click", (e) => {
  e.stopPropagation();
  letterPaused = false;
  syncPauseUI();
  const cur = activePageIdx < 0 ? 0 : activePageIdx;
  if (cur === 0) elapsed = T.s1 + 0.05;
  else jumpToLetterPage(cur - 1);
});

btnNextPage.addEventListener("click", (e) => {
  e.stopPropagation();
  letterPaused = false;
  syncPauseUI();
  const cur = activePageIdx < 0 ? 0 : activePageIdx;
  if (cur >= CONFIG.letterPages.length - 1) elapsed = T.s3 + 0.05;
  else jumpToLetterPage(cur + 1);
});

function updateLetterOverlay(t) {
  const inScene3 = t >= T.s2 && t < T.s3;
  if (!inScene3) {
    letterOverlay.hidden = true;
    letterOverlay.classList.remove("visible");
    activePageIdx = -1;
    letterPaused = false;
    syncPauseUI();
    return;
  }

  let idx = CONFIG.letterPages.findIndex((p) => t >= p.tStart && t < p.tEnd);
  if (idx < 0) idx = CONFIG.letterPages.length - 1;
  const page = CONFIG.letterPages[idx];
  const lt = t - page.tStart;
  const dur = page.tEnd - page.tStart;
  const fadeOut = letterPaused ? 0 : smoothstep((lt - (dur - 0.42)) / 0.42);

  letterOverlay.hidden = false;
  requestAnimationFrame(() => letterOverlay.classList.add("visible"));
  parchmentCard.classList.toggle("turning", fadeOut > 0.35);

  if (idx !== activePageIdx) {
    activePageIdx = idx;
    lastRenderedChars = -1;
    letterHeader.textContent = page.header;
    letterBody.innerHTML = page.lines
      .map((l) => `<p class="letter-line${l.spacer ? " spacer" : ""}${l.accent ? " accent" : ""}"></p>`)
      .join("");
    Array.from(pageDots.children).forEach((el, k) => el.classList.toggle("active", k === idx));
  }

  const totalChars = page.lines.reduce((acc, l) => acc + l.text.length, 0);
  const shown = Math.round(clamp((lt - 0.25) / page.typeDur) * totalChars);
  if (shown !== lastRenderedChars) {
    lastRenderedChars = shown;
    let rem = shown;
    const pEls = letterBody.querySelectorAll(".letter-line");
    page.lines.forEach((l, i) => {
      const el = pEls[i];
      if (!el || l.spacer) return;
      if (rem <= 0) {
        el.textContent = "";
      } else if (rem < l.text.length) {
        el.innerHTML = `${escapeHtml(l.text.slice(0, rem))}<span class="type-cursor"></span>`;
        rem = 0;
      } else {
        el.textContent = l.text;
        rem -= l.text.length;
      }
    });
  }

  if (page.footer && shown >= Math.floor(totalChars * 0.92)) {
    letterFooter.hidden = false;
    footerText.textContent = page.footer;
  } else {
    letterFooter.hidden = true;
  }
}

// ============================================================================
//  FINALE PROPOSAL ("Will you always stay with your Juju?")
// ============================================================================
const NO_LABELS = ["No", "Pakka?", "Soch lo", "Try again", "Please?", "Okay fine"];
function dodgeNoButton() {
  noDodges += 1;
  btnNo.textContent = NO_LABELS[Math.min(NO_LABELS.length - 1, noDodges)];
  const dx = (Math.random() - 0.5) * 140;
  const dy = -12 - Math.random() * 44;
  const sc = Math.max(0.7, 1 - noDodges * 0.06);
  btnNo.style.transform = `translate(${dx.toFixed(0)}px, ${dy.toFixed(0)}px) scale(${sc.toFixed(2)})`;
}
btnNo.addEventListener("mouseenter", dodgeNoButton);
btnNo.addEventListener("touchstart", (e) => {
  e.preventDefault();
  dodgeNoButton();
}, { passive: false });
btnNo.addEventListener("click", dodgeNoButton);

btnYes.addEventListener("click", () => {
  saidYes = true;
  proposalCard.hidden = true;
  secretCard.hidden = false;
  spawnHeartBurst(W * 0.5, H * 0.48, 85);
  spawnHeartBurst(W * 0.28, H * 0.36, 40);
  spawnHeartBurst(W * 0.72, H * 0.36, 40);
  spawnSkyLanterns(9);
});

btnMoreHearts.addEventListener("click", () => {
  spawnHeartBurst(W * (0.3 + Math.random() * 0.4), H * (0.28 + Math.random() * 0.3), 55);
  spawnSkyLanterns(4);
});

function updateProposal(t) {
  const show = t >= T.s5 + 2.1;
  if (!show) {
    proposalWrap.hidden = true;
    proposalWrap.classList.remove("visible");
    tiltHint.hidden = true;
    return;
  }
  proposalWrap.hidden = false;
  requestAnimationFrame(() => proposalWrap.classList.add("visible"));
  tiltHint.hidden = false;
}

// ============================================================================
//  LIVE-TYPING DARK-MODE PYTHON IDE
// ============================================================================
function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function highlightPython(line) {
  const re = /(#.*$)|("[^"]*"|'[^']*')|\b(import|from|def|return|for|in|as|True|False)\b|\b([A-Z_]{3,})\b|\b(\d+(?:\.\d+)?)\b|([A-Za-z_][A-Za-z0-9_]*)(?=\()/g;
  let out = "";
  let pos = 0;
  let m;
  while ((m = re.exec(line)) !== null) {
    if (m.index > pos) out += `<span class="tok-def">${escapeHtml(line.slice(pos, m.index))}</span>`;
    if (m[1]) out += `<span class="tok-com">${escapeHtml(m[1])}</span>`;
    else if (m[2]) out += `<span class="tok-str">${escapeHtml(m[2])}</span>`;
    else if (m[3]) out += `<span class="tok-kw">${escapeHtml(m[3])}</span>`;
    else if (m[4]) out += `<span class="tok-const">${escapeHtml(m[4])}</span>`;
    else if (m[5]) out += `<span class="tok-num">${escapeHtml(m[5])}</span>`;
    else if (m[6]) out += `<span class="tok-fn">${escapeHtml(m[6])}</span>`;
    pos = m.index + m[0].length;
  }
  if (pos < line.length) out += `<span class="tok-def">${escapeHtml(line.slice(pos))}</span>`;
  return out;
}

function updateIde(t) {
  let curLine = 0, curChar = 0;
  for (const [t0, t1, l0, l1] of CODE_TIMELINE) {
    if (t >= t1) {
      curLine = l1 - 1;
      curChar = CODE_LINES[curLine].length;
    } else if (t >= t0) {
      const frac = clamp((t - t0) / Math.max(0.05, t1 - t0));
      const span = CODE_LINES.slice(l0, l1);
      const total = Math.max(1, span.reduce((a, s) => a + s.length + 1, 0));
      let rem = Math.floor(frac * total);
      curLine = l1 - 1;
      curChar = CODE_LINES[curLine].length;
      for (let i = 0; i < span.length; i++) {
        if (rem <= span[i].length) {
          curLine = l0 + i;
          curChar = rem;
          break;
        }
        rem -= span[i].length + 1;
      }
      break;
    }
  }

  const key = `${curLine}:${curChar}`;
  if (key === lastCodeKey) return;
  lastCodeKey = key;

  const visible = 10;
  const first = Math.max(0, curLine - (visible - 2));
  let html = "";
  for (let r = 0; r < visible; r++) {
    const idx = first + r;
    if (idx > curLine || idx >= CODE_LINES.length) break;
    const isAct = idx === curLine;
    const txt = isAct ? CODE_LINES[idx].slice(0, curChar) : CODE_LINES[idx];
    const num = String(idx + 1).padStart(2, "0");
    html += `<div class="code-row${isAct ? " active" : ""}"><span class="ln">${num}</span><span>${highlightPython(txt)}${isAct ? '<span class="ide-cursor"></span>' : ""}</span></div>`;
  }
  ideBody.innerHTML = html;
}

function updateCaption(t) {
  let text = "";
  if (t < T.s1) text = CONFIG.captions.plane;
  else if (t < T.s2) text = CONFIG.captions.envelope;
  else if (t < T.s3) text = CONFIG.captions.letter;
  else if (t < T.s4) text = CONFIG.captions.heart;
  else if (t < T.s5) text = CONFIG.captions.rose;
  else text = CONFIG.captions.bouquet;

  if (text !== lastCaptionText) {
    lastCaptionText = text;
    topCaption.textContent = text;
  }
  topCaption.classList.add("visible");
}

// ============================================================================
//  MAIN 60 FPS RENDER LOOP
// ============================================================================
function tick(ts) {
  if (!lastTs) lastTs = ts;
  const dt = Math.min(0.05, (ts - lastTs) / 1000);
  lastTs = ts;
  worldTime += dt;

  // Smooth spring damping on 3D tilt
  tilt.x += (tilt.tx - tilt.x) * Math.min(1, dt * 6.5);
  tilt.y += (tilt.ty - tilt.y) * Math.min(1, dt * 6.5);

  updateBeat(dt);

  if (started && !letterPaused) {
    elapsed += dt;
  }

  ctx.fillStyle = "#030205";
  ctx.fillRect(0, 0, W, H);
  renderAmbient(worldTime);

  if (started) {
    if (elapsed < T.s1) renderScenePlane(elapsed);
    else if (elapsed < T.s2) renderSceneEnvelope(elapsed);
    else if (elapsed < T.s3) {
      drawRadialGlow(W * 0.5, H * 0.52, Math.min(W, H) * (0.55 + beatLevel * 0.1), "180,38,62", 0.16 + beatLevel * 0.12);
    } else if (elapsed < T.s4) renderSceneHeart(elapsed);
    else if (elapsed < T.s5) renderSceneHeroRose(elapsed);
    else renderSceneBouquet(elapsed);

    updateLetterOverlay(elapsed);
    updateProposal(elapsed);
    updateCaption(elapsed);
    updateIde(elapsed);
    progressFill.style.width = `${clamp(elapsed / T.s6) * 100}%`;
  } else {
    drawRadialGlow(W * 0.5, H * 0.48, Math.min(W, H) * 0.52, "172,30,54", 0.24 + beatLevel * 0.1);
    updateIde(0.0);
  }

  // Always render heart confetti bursts & glowing sky lanterns on top!
  updateAndRenderFx(dt);

  requestAnimationFrame(tick);
}

// ============================================================================
//  LOCK SCREEN, OPEN CURTAIN & CONTROLS
// ============================================================================
lockForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = lockInput.value.trim().toLowerCase().replace(/\s+/g, " ");
  if (val === CONFIG.secretPassword) {
    unlocked = true;
    lockError.textContent = "";
    spawnHeartBurst(W * 0.5, H * 0.5, 65);
    lockCurtain.classList.add("unlocking");
    setTimeout(() => {
      lockCurtain.hidden = true;
      openCurtain.hidden = false;
    }, 520);
  } else {
    lockCard.classList.remove("shake");
    void lockCard.offsetWidth;
    lockCard.classList.add("shake");
    lockError.textContent = "Not quite, try again my love ♡";
    lockInput.select();
  }
});

btnOpen.addEventListener("click", () => {
  started = true;
  elapsed = 0;
  letterPaused = false;
  syncPauseUI();
  openCurtain.classList.add("closing");
  setTimeout(() => { openCurtain.hidden = true; }, 820);
  topControls.hidden = false;
  progressRail.hidden = false;
  initAudioAndPlay();
});

btnMusic.addEventListener("click", () => {
  muted = !muted;
  bgmAudio.muted = muted;
  btnMusic.classList.toggle("muted", muted);
  musicIcon.textContent = muted ? "♪" : "♫";
  if (!muted && bgmAudio.paused) bgmAudio.play().catch(() => {});
});

btnCode.addEventListener("click", () => {
  idePanel.classList.toggle("collapsed");
  setTimeout(resizeCanvas, 380);
});

btnReplay.addEventListener("click", () => {
  elapsed = 0;
  letterPaused = false;
  saidYes = false;
  noDodges = 0;
  btnNo.textContent = "No";
  btnNo.style.transform = "";
  proposalCard.hidden = false;
  secretCard.hidden = true;
  activePageIdx = -1;
  lastRenderedChars = -1;
  lastCodeKey = "";
  syncPauseUI();
  if (bgmAudio.src) {
    bgmAudio.currentTime = 0;
    if (!muted) bgmAudio.play().catch(() => {});
  }
});

buildPageDots();
resizeCanvas();
preloadAssets();
requestAnimationFrame(tick);
