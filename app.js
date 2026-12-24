/* ============================================================================
   For Jinni — Happy Christmas, from your Juju ❤️
   Interactive 6-scene 60 FPS HTML5 Canvas generative art experience.
   Automatically plays ./assets/ruposh.mp3 when present in the repo,
   with seamless fallback to ./assets/fallback_music.mp3!
   ============================================================================ */

const CONFIG = {
  // Easy to customize anytime!
  primarySong: "assets/ruposh.mp3",
  fallbackSong: "assets/fallback_music.mp3",
  durations: {
    s1: 3.5,   // Paper plane flight
    s2: 6.8,   // Dotted envelope & wax heart seal split
    s3: 34.3,  // 4-page interactive love letter (27.5s total)
    s4: 37.8,  // Morph to beating particle heart
    s5: 40.8,  // Single 3D stippled crimson rose + veined stem
    s6: 47.0,  // Grand 15-rose Christmas bouquet + golden bow (holds alive forever!)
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
  "    return project_stippled(facets, pos, heading)",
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
  "    return pulse_heart_icon(card, beat=progress)",
  "",
  "# -- Scene 4: Particle Heart Morph -------------",
  "def morph_letter_to_heart(card_pos, a, t):",
  "    hx = 16 * sin(a) ** 3 * scale",
  "    hy = -(13*cos(a) - 5*cos(2*a) - 2*cos(3*a))",
  "    return lerp(card_pos, (hx, hy), ease_out(t))",
  "",
  "# -- Scene 5: Stippled 3D Crimson Rose ---------",
  "def bloom_hero_rose(palette, t):",
  "    grow_stippled_stem(with_veined_leaves=True)",
  "    return phyllotaxis_rose(rings=8, bloom=t)",
  "",
  "# -- Scene 6: Christmas 15-Rose Bouquet --------",
  "def assemble_grand_bouquet(roses=15, t=t):",
  "    wrap = stippled_origami_cone(trim=GOLD_LIGHT)",
  "    bow = golden_satin_ribbon_dots(tails=2)",
  "    add_babys_breath_and_fairy_lights(count=44)",
  '    return render_60fps(wrap, bow, "Jinni")',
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
//  DOM & STATE
// ============================================================================
const canvas = document.getElementById("artCanvas");
const ctx = canvas.getContext("2d");
const stageWrap = document.getElementById("stageWrap");
const topCaption = document.getElementById("topCaption");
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
const pageDots = document.getElementById("pageDots");
const btnPrevPage = document.getElementById("btnPrevPage");
const btnNextPage = document.getElementById("btnNextPage");
const bgmAudio = document.getElementById("bgmAudio");

let W = 400;
let H = 560;
let DPR = Math.min(window.devicePixelRatio || 1, 2);

let started = false;
let elapsed = 0;
let lastTs = 0;
let muted = false;
let activePageIdx = -1;
let lastRenderedChars = -1;
let lastCodeKey = "";
let lastCaptionText = "";

// Loaded stippled 3D rose assets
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
//  MATH & EASING HELPERS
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
//  AUDIO (Automatically loads assets/ruposh.mp3 if added to Git, else fallback!)
// ============================================================================
async function resolveAudioTrack() {
  try {
    const res = await fetch(CONFIG.primarySong, { method: "HEAD" });
    if (res.ok) return CONFIG.primarySong;
  } catch (_) {}
  return CONFIG.fallbackSong;
}

async function initAudioAndPlay() {
  const src = await resolveAudioTrack();
  if (bgmAudio.getAttribute("src") !== src) {
    bgmAudio.src = src;
  }
  bgmAudio.volume = 0.85;
  bgmAudio.muted = muted;
  try {
    await bgmAudio.play();
  } catch (_) {
    // Autoplay blocked; user can tap music icon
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
  IMAGES.roses = metaRes.roses.map((r, i) => ({ ...r, img: roseImgs[i] })).filter((r) => r.img);
  IMAGES.glints = metaRes.glints || [];
  IMAGES.ready = true;
}

// ============================================================================
//  PARTICLE POOLS (Ambient Petals, Stars, Paper Plane, Heart Morph)
// ============================================================================
const rng0 = seededRng(2026);
const AMBIENT_PETALS = Array.from({ length: 24 }, (_, i) => ({
  x: rng0(),
  y: rng0(),
  vy: 0.02 + rng0() * 0.032,
  swayAmp: 0.015 + rng0() * 0.035,
  swayFreq: 0.5 + rng0() * 0.9,
  phase: rng0() * Math.PI * 2,
  size: 3.5 + rng0() * 4.5,
  rot: rng0() * Math.PI * 2,
  vrot: (rng0() - 0.5) * 2.2,
  alpha: 0.25 + rng0() * 0.5,
  r: 185 + (i % 4) * 14,
  g: 36 + (i % 3) * 14,
  b: 56 + (i % 3) * 12,
}));

const AMBIENT_STARS = Array.from({ length: 95 }, () => ({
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
  return Array.from({ length: 1600 }, () => {
    const a = rng() * Math.PI * 2;
    const outline = rng() < 0.62;
    const r = outline ? 0.95 + rng() * 0.1 : Math.sqrt(0.08 + rng() * 0.88);
    const [tx, ty] = heartXY(a, 1);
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
      delay: rng() * 0.34,
      color,
      size: outline ? 1.5 + rng() * 1.4 : 0.9 + rng() * 1.1,
      phase: rng() * Math.PI * 2,
    };
  });
})();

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
  if (alpha <= 0.005 || r <= 1) return;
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
  drawRadialGlow(cx, cy, r * 1.15, "255,232,175", alpha * 0.55);
  ctx.strokeStyle = `rgba(255,244,210,${alpha})`;
  ctx.lineWidth = Math.max(0.8, r * 0.08);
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
//  SCENES 1 - 6
// ============================================================================
function renderAmbient(t) {
  // Subtle twinkling stardust
  for (const s of AMBIENT_STARS) {
    const tw = Math.pow(0.5 + 0.5 * Math.sin(t * s.speed + s.phase), 2.2);
    const a = 0.08 + 0.38 * tw;
    ctx.fillStyle = s.gold ? `rgba(255,220,178,${a})` : `rgba(242,148,166,${a})`;
    ctx.fillRect(s.x * W, s.y * H, 1.5, 1.5);
  }
  // Falling crimson rose petals
  for (const p of AMBIENT_PETALS) {
    const px = ((p.x + Math.sin(t * p.swayFreq + p.phase) * p.swayAmp) % 1 + 1) % 1 * W;
    const py = (((p.y + t * p.vy) % 1.08) - 0.04) * H;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(p.rot + t * p.vrot);
    ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${p.alpha})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function renderScenePlane(t) {
  const u = clamp(t / T.s1);
  const p0 = [-W * 0.08, H * 0.72];
  const p1 = [W * 0.28, H * 0.24];
  const p2 = [W * 0.76, H * 0.66];
  const p3 = [W * 0.50, H * 0.48];
  const uHead = smoothstep(clamp(u / 0.88));

  drawRadialGlow(W * 0.5, H * 0.5, Math.min(W, H) * 0.48, "178,34,58", 0.22 + 0.07 * Math.sin(t * 2.4));

  // Golden stardust curved comet trail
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
      const jx = (rng() - 0.5) * spread * 2;
      const jy = (rng() - 0.5) * spread * 2 + age * 9;
      ctx.fillStyle = rng() < 0.65
        ? `rgba(255,220,145,${fade * 0.72})`
        : `rgba(244,132,148,${fade * 0.65})`;
      const r = 0.8 + rng() * 1.4 * fade;
      ctx.fillRect(bx + jx, by + jy, r, r);
    }
  }
  ctx.restore();

  const pos = bezierCubic(p0, p1, p2, p3, uHead);
  const pos2 = bezierCubic(p0, p1, p2, p3, Math.min(1, uHead + 0.015));
  const heading = Math.atan2(pos2[1] - pos[1], pos2[0] - pos[0]);
  const dissolve = smoothstep((u - 0.85) / 0.15);
  const scale = Math.min(W, H) * 0.115 * (1 - 0.2 * dissolve);
  const roll = 0.36 * Math.sin(t * 2.2) + 0.25;
  const cr = Math.cos(roll), sr = Math.sin(roll);
  const ch = Math.cos(heading), sh = Math.sin(heading);

  drawRadialGlow(pos[0], pos[1], scale * 1.3, "255,200,145", 0.30 * (1 - dissolve));
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (const pt of PLANE_PTS) {
    let x = pt.x, y = pt.y * cr - pt.z * sr;
    const rx = x * ch - y * sh;
    const ry = x * sh + y * ch;
    const burst = dissolve * 1.3;
    ctx.fillStyle = `${pt.col}${pt.a * (1 - 0.72 * dissolve)})`;
    ctx.fillRect(pos[0] + rx * scale * (1 + burst), pos[1] + ry * scale * (1 + burst), 1.6, 1.6);
  }
  ctx.restore();
  drawStarGlint(pos[0], pos[1], scale * 0.32, 0.85 * (1 - dissolve));
}

function renderSceneEnvelope(t) {
  const lt = t - T.s1;
  const dur = T.s2 - T.s1;
  const appear = easeOutCubic(lt / 0.85);
  const splitP = smoothstep((lt - 1.45) / 0.85);
  const flapP = smoothstep((lt - 1.65) / 1.15);
  const fadeOut = smoothstep((lt - (dur - 0.45)) / 0.45);
  const vis = appear * (1 - fadeOut * 0.88);

  const cx = W * 0.5, cy = H * 0.53;
  const ew = Math.min(W * 0.68, 360) * (0.86 + 0.14 * appear);
  const eh = ew * 0.635;
  const x0 = cx - ew * 0.5, x1 = cx + ew * 0.5;
  const y0 = cy - eh * 0.5, y1 = cy + eh * 0.5;

  drawRadialGlow(cx, cy, ew * 0.82, "182,36,60", 0.24 * vis);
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

  // Heart wax seal splitting cleanly into two halves
  const sealA = vis * (1 - smoothstep((splitP - 0.55) / 0.45));
  if (sealA > 0.01) {
    const sScale = ew * 0.0056 * appear;
    drawRadialGlow(cx, cy + 8, ew * 0.22, "250,70,92", 0.34 * sealA);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const p of SEAL_PTS) {
      const sign = p.x < 0 ? -1 : 1;
      const px = cx + p.x * sScale + sign * splitP * ew * 0.14;
      const py = cy + 8 + p.y * sScale - splitP * eh * 0.08 * (0.4 + 0.6 * Math.abs(Math.sin(p.a)));
      ctx.fillStyle = p.rad > 0.8
        ? `rgba(255,188,158,${sealA * 0.9})`
        : `rgba(236,56,78,${sealA * (0.45 + 0.55 * (1 - p.rad * 0.5))})`;
      ctx.fillRect(px, py, 1.55, 1.55);
    }
    ctx.restore();
  }

  // Golden spark burst when seal breaks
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

  const hbT = lt % 1.12;
  const beat = 1 + 0.068 * Math.exp(-Math.pow((hbT - 0.14) / 0.075, 2))
                 + 0.042 * Math.exp(-Math.pow((hbT - 0.34) / 0.085, 2));
  const uIn = clamp(lt / 1.45);
  const collapse = smoothstep((lt - (dur - 0.5)) / 0.5);

  drawRadialGlow(cx, cy, unit * 22 * beat, "220,42,78", 0.28 * (1 - 0.4 * collapse));
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (const p of HEART_PTS) {
    const lu = clamp((uIn - p.delay) / (1 - p.delay));
    const e = 1 - Math.pow(1 - lu, 3);
    const sw = (1 - e) * 1.4 + collapse * 2.0;
    const cs = Math.cos(sw), sn = Math.sin(sw);
    let bx = (p.sx * 16) * (1 - e) + p.tx * e * beat;
    let by = (p.sy * 16) * (1 - e) + p.ty * e * beat;
    const sm = Math.sin(e * Math.PI) * 0.22 + collapse * 0.85;
    let rx = bx * (1 - sm) + (bx * cs - by * sn) * sm;
    let ry = by * (1 - sm) + (bx * sn + by * cs) * sm;
    rx *= (1 - collapse * 0.88);
    ry *= (1 - collapse * 0.88);
    const tw = 0.72 + 0.38 * Math.sin(t * 4.5 + p.phase);
    ctx.fillStyle = `${p.color}${Math.min(1, tw * (1 - collapse * 0.32))})`;
    ctx.fillRect(cx + rx * unit, cy + ry * unit, p.size, p.size);
  }
  ctx.restore();

  for (let k = 0; k < 8; k++) {
    const [gx, gy] = heartXY(k * Math.PI / 4 + t * 0.22, unit * beat);
    const tw = Math.max(0, Math.sin(t * 3.1 + k * 1.3));
    drawStarGlint(cx + gx, cy + gy, unit * (0.8 + 0.45 * tw), tw * 0.85 * (1 - collapse));
  }
}

function renderSceneHeroRose(t) {
  const lt = t - T.s4;
  const dur = T.s5 - T.s4;
  const bloom = easeOutBack(lt / 1.1, 1.15);
  const stemGrow = easeOutCubic(clamp((lt - 0.12) / 1.05));
  const fadeOut = smoothstep((lt - (dur - 0.42)) / 0.42);
  const ref = Math.min(W, H);

  const cx = W * 0.5 + Math.sin(lt * 1.1) * 3;
  const headCy = H * 0.37;
  drawRadialGlow(cx, headCy, ref * 0.38, "202,42,68", 0.28 * bloom * (1 - fadeOut * 0.5));
  drawRadialGlow(cx, H * 0.65, ref * 0.28, "36,112,58", 0.14 * stemGrow * (1 - fadeOut * 0.6));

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
      cx - stemW * 0.5, headCy + ref * 0.02, stemW, dstH
    );
    ctx.restore();
  }

  const roseW = ref * 0.54 * (0.32 + 0.68 * bloom) * (1 - fadeOut * 0.32);
  drawSpriteCentered(IMAGES.heroRose, cx, headCy, roseW, Math.min(1, lt / 0.32) * (1 - fadeOut * 0.85));

  const sparkOffsets = [[-0.18, -0.14, 0.2], [0.20, -0.09, 1.4], [-0.14, 0.14, 2.5], [0.16, 0.12, 3.6], [0, -0.22, 4.7]];
  for (const [ox, oy, ph] of sparkOffsets) {
    const tw = Math.max(0, Math.sin(t * 3 + ph));
    drawStarGlint(cx + ox * ref, headCy + oy * ref, ref * (0.022 + 0.015 * tw), tw * 0.92 * (1 - fadeOut));
  }
}

function renderSceneBouquet(t) {
  const lt = t - T.s5;
  const appear = easeOutCubic(clamp(lt / 0.95));
  const breathe = 1 + 0.014 * Math.sin(lt * 1.4);
  const scaleFactor = Math.min(W / 1080, H / 1332) * 1.03;

  const cx = W * 0.5 + Math.sin(lt * 0.92) * 2.5;
  const cy = H * 0.525;

  drawRadialGlow(cx, cy - 125 * scaleFactor, 430 * scaleFactor, "210,56,66", 0.24 * appear);
  drawRadialGlow(cx, cy + 165 * scaleFactor, 300 * scaleFactor, "235,160,92", 0.14 * appear);

  const wrapP = easeOutBack(clamp((lt - 0.18) / 0.92), 1.02);
  const wrapScale = (0.78 + 0.22 * wrapP) * breathe * scaleFactor;
  drawSpriteCentered(IMAGES.back, cx, cy + 35 * scaleFactor, 960 * wrapScale, smoothstep((lt - 0.12) / 0.65));

  const folP = easeOutCubic(clamp((lt - 0.24) / 0.82));
  drawSpriteCentered(IMAGES.foliage, cx, cy + 28 * scaleFactor, 960 * (0.82 + 0.18 * folP) * breathe * scaleFactor, folP);

  // All 15 individual 3D stippled roses blooming outward one by one!
  const domeCy = cy - 118 * scaleFactor;
  for (const r of IMAGES.roses) {
    const rp = clamp((lt - r.delay) / 0.86);
    if (rp <= 0.01) continue;
    const rb = easeOutBack(rp, 1.15);
    const rs = (0.28 + 0.72 * rb) * breathe * scaleFactor;
    drawSpriteCentered(
      r.img,
      cx + r.dx * (0.78 + 0.22 * rb) * breathe * scaleFactor,
      domeCy + r.dy * (0.78 + 0.22 * rb) * breathe * scaleFactor,
      r.img.width * rs,
      smoothstep(rp / 0.36)
    );
  }

  // Sparkling origami wrap cone & silky golden satin bow
  drawSpriteCentered(IMAGES.wrap, cx, cy + 35 * scaleFactor, 960 * wrapScale, smoothstep((lt - 0.22) / 0.70));

  const bowP = easeOutBack(clamp((lt - 0.55) / 0.78), 1.2);
  if (bowP > 0.01) {
    drawSpriteCentered(
      IMAGES.bow,
      cx,
      cy + 265 * scaleFactor,
      440 * (0.45 + 0.55 * bowP) * breathe * scaleFactor,
      smoothstep((lt - 0.52) / 0.42)
    );
  }

  // 44 twinkling golden fairy lights & dewdrop star glints
  const gv = smoothstep((lt - 0.65) / 0.8);
  if (gv > 0.02) {
    for (const g of IMAGES.glints) {
      const tw = 0.22 + 0.78 * Math.pow(0.5 + 0.5 * Math.sin(t * 2.4 + g.p), 2);
      drawStarGlint(
        cx + g.x * breathe * scaleFactor,
        cy - 60 * scaleFactor + g.y * breathe * scaleFactor,
        g.r * (0.9 + 0.4 * tw) * scaleFactor * 1.15,
        tw * 0.94 * gv
      );
    }
  }
}

// ============================================================================
//  INTERACTIVE 4-PAGE LOVE LETTER OVERLAY (Scene 3)
// ============================================================================
function buildPageDots() {
  pageDots.innerHTML = "";
  CONFIG.letterPages.forEach((_, idx) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "page-dot";
    b.setAttribute("aria-label", `Go to page ${idx + 1}`);
    b.addEventListener("click", () => jumpToLetterPage(idx));
    pageDots.appendChild(b);
  });
}

function jumpToLetterPage(idx) {
  const target = clamp(idx, 0, CONFIG.letterPages.length - 1);
  elapsed = CONFIG.letterPages[target].tStart + 0.05;
}

btnPrevPage.addEventListener("click", () => {
  const cur = activePageIdx < 0 ? 0 : activePageIdx;
  if (cur === 0) elapsed = T.s1 + 0.05;
  else jumpToLetterPage(cur - 1);
});

btnNextPage.addEventListener("click", () => {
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
    return;
  }

  let idx = CONFIG.letterPages.findIndex((p) => t >= p.tStart && t < p.tEnd);
  if (idx < 0) idx = CONFIG.letterPages.length - 1;
  const page = CONFIG.letterPages[idx];
  const lt = t - page.tStart;
  const dur = page.tEnd - page.tStart;
  const fadeOut = smoothstep((lt - (dur - 0.42)) / 0.42);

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

  if (started) elapsed += dt;

  ctx.fillStyle = "#030205";
  ctx.fillRect(0, 0, W, H);
  renderAmbient(elapsed);

  if (started) {
    if (elapsed < T.s1) renderScenePlane(elapsed);
    else if (elapsed < T.s2) renderSceneEnvelope(elapsed);
    else if (elapsed < T.s3) {
      drawRadialGlow(W * 0.5, H * 0.52, Math.min(W, H) * 0.55, "180,38,62", 0.16);
    } else if (elapsed < T.s4) renderSceneHeart(elapsed);
    else if (elapsed < T.s5) renderSceneHeroRose(elapsed);
    else renderSceneBouquet(elapsed);

    updateLetterOverlay(elapsed);
    updateCaption(elapsed);
    updateIde(elapsed);
    progressFill.style.width = `${clamp(elapsed / T.s6) * 100}%`;
  } else {
    // Soft ambient preview behind wax seal opening curtain
    drawRadialGlow(W * 0.5, H * 0.48, Math.min(W, H) * 0.5, "172,30,54", 0.24);
    updateIde(0.0);
  }

  requestAnimationFrame(tick);
}

// ============================================================================
//  BUTTON HANDLERS & INIT
// ============================================================================
btnOpen.addEventListener("click", () => {
  started = true;
  elapsed = 0;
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
  activePageIdx = -1;
  lastRenderedChars = -1;
  lastCodeKey = "";
  if (bgmAudio.src) {
    bgmAudio.currentTime = 0;
    if (!muted) bgmAudio.play().catch(() => {});
  }
});

buildPageDots();
resizeCanvas();
preloadAssets();
requestAnimationFrame(tick);
