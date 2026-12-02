import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  Sun, Moon, X, ArrowUpRight, Search, LayoutGrid, Copy, Check,
  MousePointerClick, Users, Palette, PenTool, Image as ImageIcon, Code2,
  Layers, Sparkles, Smartphone, Globe, Boxes,
} from "lucide-react";
import profilePhoto from "./Profile Photo.jpeg";
import yesVideo from "./src/yes-26-demo.mp4";
import focuffsVideo from "./src/Focuffs.mp4";
import verifaiVideo from "./src/Verifai.mp4";
import tteVideo from "./src/TTE app.mp4";
import boardGameVideo from "./src/3D Board Game.mp4";
import joyfulStepsVideo from "./src/JoyfulSteps.mp4";
import speakFlowVideo from "./src/SpeakFlow.mp4";
import cineplexVideo from "./src/Cineplex.mp4";

/* ==========================================================================
   1) EDIT YOUR CONTENT HERE  (you should not need to touch anything below)
   ========================================================================== */

const PROFILE = {
  name: "Julia Huynh",
  role: "Interaction Design",
  tagline: "Designing intuitive digital experiences through UX, UI, and interaction design.",
  bio: "I’m an Interaction Design student at George Brown College, with a strong interest in UX/UI design for digital products.\n\nI design intuitive and user-centered experiences by combining research, wireframing, and interactive prototyping.\n\nI’m particularly interested in how users interact with digital systems and make decisions within interfaces.\n\nCurrently seeking UX/UI internship opportunities in Toronto.\n\nI aim to design experiences that not only look good, but actually improve how users think and act.",
  location: "Toronto, Canada",
  email: "huynhthuynhi070301@gmail.com",
};

/* ---- SKILLS --------------------------------------------------------------
   To add a skill, add one line to this array. That's it.
   - name:     label shown in the pop-up
   - group:    category title (a NEW group name automatically creates a new section)
   - icon:     one of: palette, pen, image, code, layers, sparkles, users, search,
               grid, pointer, mobile, globe, boxes   (see ICONS below)
   ------------------------------------------------------------------------- */
const SKILLS = [
  { name: "Figma", group: "Design Tools and Prototyping", icon: "palette" },
  { name: "Adobe After Effects", group: "Design Tools and Prototyping", icon: "sparkles" },
  { name: "Adobe Premiere", group: "Design Tools and Prototyping", icon: "image" },
  { name: "Maya (3D Model)", group: "Design Tools and Prototyping", icon: "boxes" },
  { name: "Adobe InDesign", group: "Design Tools and Prototyping", icon: "pen" },
  { name: "Wix", group: "Design Tools and Prototyping", icon: "layers" },
  { name: "Canva", group: "Design Tools and Prototyping", icon: "palette" },
  { name: "CapCut", group: "Design Tools and Prototyping", icon: "image" },
  { name: "Adobe Lightroom", group: "Design Tools and Prototyping", icon: "image" },
  { name: "User Research", group: "UX & Research", icon: "search" },
  { name: "Usability Testing", group: "UX & Research", icon: "users" },
  { name: "UI Design", group: "Design", icon: "palette" },
  { name: "Wireframing", group: "Design", icon: "grid" },
  { name: "Design System", group: "Design", icon: "boxes" },
  { name: "Motion Design", group: "Design", icon: "sparkles" },
  { name: "HTML", group: "Front-end", icon: "code" },
  { name: "CSS", group: "Front-end", icon: "code" },
  { name: "JavaScript (Basic)", group: "Front-end", icon: "code" },
  { name: "Next.js (Basic)", group: "Front-end", icon: "code" },
  { name: "Git", group: "Front-end", icon: "code" },
];

/* ---- PROJECTS ------------------------------------------------------------
   To add a project, copy one object and paste it at the end of this array.
   - group:       project section, either Main Project or Side Project
   - summary:     full description shown on hover and in the project pop-up
   - inProgress:  true disables opening the project pop-up
   - colors:      4 colors used for the mesh-gradient cover
   - image:       optional cover image URL. Leave "" for gradient.
   ------------------------------------------------------------------------- */
const PROJECTS = [
  {
    id: "time-to-eat",
    caseStudyRoute: "#/tte",
    group: "Main Project",
    title: "Application Design - Time To Eat (TTE) Delivery",
    tags: ["Market Research", "User Interface", "Prototyping", "App"],
    summary: "Time To Eat (TTE) aims to position itself as a customer-centric platform, prioritizing affordable, fast, and personalized food delivery services.",
    colors: ["#7dd3fc", "#c4b5fd", "#fdba74", "#e0f2fe"],
    icon: "mobile",
    image: "",
    video: tteVideo,
  },
  {
    id: "speakflow",
    caseStudyRoute: "#/speakflow",
    group: "Main Project",
    title: "SpeakFlow - AI-Powered Live Transcript Interface for Language Learning",
    tags: ["AI", "Language Learning"],
    summary: "An AI-powered live transcription interface that turns real-time speech into interactive bilingual transcripts, vocabulary lookups, and study notes for language learners.",
    colors: ["#6ee7b7", "#67e8f9", "#a5b4fc", "#ecfdf5"],
    icon: "sparkles",
    image: "",
    video: speakFlowVideo,
    poster: `${import.meta.env.BASE_URL}speakflow-case-study/hero-ui.png`,
  },
  {
    id: "verifai",
    caseStudyRoute: "#/verifai",
    group: "Main Project",
    title: "Concept Product Design - VERIFAI - Education AI App",
    tags: ["UX/UI Design", "UX Research"],
    summary: "VERIFAI is a social learning app that empowers users to recognize and respond to AI-generated misinformation. The solution integrates interactive learning modules, community-driven discussions, and content verification features to reduce confusion and improve trust in digital information. The design focuses on simplifying complex information, lowering cognitive load, and guiding users through a clear journey—from awareness to active contribution—encouraging responsible and informed online behavior.",
    colors: ["#99f6e4", "#a5b4fc", "#fecdd3", "#f0fdfa"],
    icon: "sparkles",
    image: "",
    video: verifaiVideo,
  },
  {
    id: "joyful-steps",
    caseStudyRoute: "#/joyful-steps",
    group: "Main Project",
    title: "Branding Design - Joyful Steps",
    tags: ["UX/UI", "Branding", "Prototype"],
    summary: "This project focuses on designing a centralized platform for Portuguese folklore communities in Canada, enabling users to discover events, purchase tickets, and engage with cultural activities. It also integrates volunteer coordination and communication features to strengthen community participation and connection.",
    colors: ["#fcd4a5", "#f9a8d4", "#c4b5fd", "#fff1e6"],
    icon: "globe",
    image: "",
    video: joyfulStepsVideo,
  },
  {
    id: "cineplex-redesign",
    caseStudyRoute: "#/cineplex",
    group: "Main Project",
    title: "Redesign App (UX Case Study) - Cineplex",
    tags: ["User Interface", "UX Research"],
    summary: "Redesigned the Cineplex mobile app by leveraging real-world insights collected directly from moviegoers. Working part-time at Cineplex allowed me to observe user behavior and gather feedback on common frustrations, including cluttered interfaces, unclear booking steps, and difficulty accessing important information like showtimes and seat selection. The project aims to enhance usability, simplify the ticketing flow, and create a more accessible and intuitive experience for a wider range of users.",
    colors: ["#a5f3fc", "#93c5fd", "#f9a8d4", "#ecfeff"],
    icon: "mobile",
    image: "",
    video: cineplexVideo,
  },
  {
    id: "focuffs",
    caseStudyRoute: "#/focuffs",
    group: "Side Project",
    title: "Product Design - Focuffs",
    tags: ["Product Design", "In Progress"],
    summary: "A discreet AI ear-clip wearable designed to cut through digital noise, sync campus ecosystems, and save students' daily \"focus budget.\"",
    colors: ["#a7f3d0", "#67e8f9", "#c4b5fd", "#d9f99d"],
    icon: "boxes",
    image: "",
    video: focuffsVideo,
  },
  {
    id: "board-game-3d-design",
    caseStudyRoute: "#/parcheesi",
    group: "Side Project",
    title: "Board Game 3D Design - Harry Potter Parcheesi",
    tags: ["3D Design", "Board Game"],
    summary: "A wizarding-world reimagining of the classic cross-and-circle race game, pairing Hogwarts house rivalry with custom 3D-modeled pieces and pack",
    colors: ["#93c5fd", "#c4b5fd", "#fcd34d", "#bfdbfe"],
    icon: "boxes",
    image: "",
    video: boardGameVideo,
  },
  {
    id: "yes-volunteer",
    group: "Side Project",
    title: "Visual Design - YES! 26 Volunteer",
    tags: ["Visual Design", "In Progress"],
    summary: "Designed a visually experimental interface using fragmented layouts, layered imagery, and bold color contrasts. Focused on UI composition, typography, and visual hierarchy to create a dynamic, glitch-inspired aesthetic. This project emphasizes visual design rather than UX development.",
    colors: ["#fda4af", "#c084fc", "#facc15", "#fb7185"],
    icon: "sparkles",    
    image: "",
    video: yesVideo,
    inProgress: true,
  },
];

const PROJECT_GROUP_DESCRIPTIONS = {
  "Main Project": "Main projects represent my core structured work—often developed for school and refined through mentor and instructor critiques.",
  "Side Project": "Whenever free time opens up, I dive into side projects to chase curiosity, try fresh patterns, and turn everyday observations into tangible concepts.",
};

/* ---- PROCESS ------------------------------------------------------------ */
const PROCESS = [
  { title: "Research", icon: "search", text: "Interviews, audits and competitor analysis to find the real problem." },
  { title: "Wireframe", icon: "grid", text: "Low-fidelity flows and layouts to shape structure before style." },
  { title: "Prototype", icon: "pointer", text: "Interactive, high-fidelity prototypes that feel like the real product." },
  { title: "Testing", icon: "users", text: "Usability sessions and iteration until the experience flows." },
];

/* ---- LINKS -------------------------------------------------------------- */
const LINKS = [
  { label: "Behance", href: "https://www.behance.net/thuynhihuynh1", mark: "Bē" },
  { label: "LinkedIn", href: "https://www.linkedin.com/feed/", mark: "in" },
];

/* Icon registry: add more lucide icons here, then use the key in SKILLS / PROCESS */
const ICONS = {
  palette: Palette, pen: PenTool, image: ImageIcon, code: Code2, layers: Layers,
  sparkles: Sparkles, users: Users, search: Search, grid: LayoutGrid,
  pointer: MousePointerClick, mobile: Smartphone, globe: Globe, boxes: Boxes,
};
const Icon = ({ name, className }) => {
  const C = ICONS[name] || Sparkles;
  return <C className={className} />;
};

/* ==========================================================================
   2) PISCES BACKGROUND  (canvas, requestAnimationFrame, ~60fps)
   ========================================================================== */

const PAL = {
  light: {
    body: "253,251,247", shade: "150,185,210", red: "255,72,30", orange: "255,138,43",
    amber: "255,182,92", tail: "255,255,255", tailEdge: "170,205,230", fin: "255,255,255",
    outline: "110,150,185", glow: null,
  },
  dark: {
    body: "205,240,255", shade: "70,140,200", red: "255,106,77", orange: "255,162,74",
    amber: "255,214,122", tail: "150,235,255", tailEdge: "60,170,255", fin: "150,230,255",
    outline: "120,220,255", glow: "70,220,255",
  },
};

const BLOBS = {
  light: [
    ["255,196,220", 0.55], ["176,160,255", 0.45], ["60,220,205", 0.5],
    ["255,255,255", 0.55], ["255,170,120", 0.25], ["90,170,255", 0.4],
  ],
  dark: [
    ["40,90,220", 0.45], ["0,190,200", 0.22], ["110,70,230", 0.3],
    ["0,120,170", 0.35], ["20,60,160", 0.4], ["180,80,200", 0.12],
  ],
};
const BLOB_LAYOUT = [
  { x: 0.15, y: 0.15, r: 0.55, sx: 0.07, sy: 0.05, p: 0, par: 0.05 },
  { x: 0.85, y: 0.25, r: 0.5, sx: 0.05, sy: 0.08, p: 1.5, par: 0.08 },
  { x: 0.3, y: 0.75, r: 0.6, sx: 0.06, sy: 0.04, p: 3, par: 0.04 },
  { x: 0.7, y: 0.55, r: 0.45, sx: 0.04, sy: 0.06, p: 4.2, par: 0.1 },
  { x: 0.9, y: 0.9, r: 0.4, sx: 0.08, sy: 0.05, p: 2.2, par: 0.06 },
  { x: 0.5, y: 0.35, r: 0.5, sx: 0.05, sy: 0.07, p: 5.1, par: 0.03 },
];

const spriteCache = new Map();
function sprite(rgb, hard = 0) {
  const key = rgb + "|" + hard;
  let c = spriteCache.get(key);
  if (c) return c;
  c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, `rgba(${rgb},1)`);
  grad.addColorStop(hard || 0.0001, `rgba(${rgb},${hard ? 0.92 : 0.6})`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  spriteCache.set(key, c);
  return c;
}

const angDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
const lerpAngle = (a, b, t) => a + angDiff(b, a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const N = 14; // spine segments per fish

function makePatches() {
  const p = [
    { t: 0.06, off: 0, r: 0.95, c: "red", a: 1 },
    { t: 0.14, off: 0.3, r: 0.7, c: "red", a: 1 },
    { t: 0.03, off: -0.35, r: 0.6, c: "red", a: 0.95 },
  ];
  const n = 2 + Math.floor(Math.random() * 2);
  for (let i = 0; i < n; i++) {
    const t = 0.28 + Math.random() * 0.45;
    const off = (Math.random() - 0.5) * 0.9;
    p.push({ t, off, r: 0.7 + Math.random() * 0.5, c: "orange", a: 0.95 });
    p.push({ t: t + 0.05, off: off * -0.6, r: 0.5 + Math.random() * 0.3, c: "amber", a: 0.9 });
  }
  return p;
}

function createFish(x, y, angle, S, orbitOffset) {
  const seg = S * 0.5;
  const wp = [];
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    wp.push(S * (0.18 + 0.72 * Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.95))));
  }
  return {
    x, y, angle, target: angle, S, seg, wp,
    pts: Array.from({ length: N }, (_, i) => ({ x: x - Math.cos(angle) * seg * i, y: y - Math.sin(angle) * seg * i })),
    C: Array.from({ length: N }, () => ({ x: 0, y: 0, nx: 0, ny: 0, tx: 0, ty: 0 })),
    L: Array.from({ length: N }, () => ({ x: 0, y: 0 })),
    R: Array.from({ length: N }, () => ({ x: 0, y: 0 })),
    phase: Math.random() * 6, seed: Math.random() * 10, boost: 0, calm: 1, cd: 0,
    base: 26 + Math.random() * 16, oa: orbitOffset, patches: makePatches(), alpha: 1,
  };
}

function createFishes(w, h) {
  const mobile = w < 640;
  const big = mobile ? 13 : 20;
  const list = [];
  const r = Math.min(w, h) * 0.2;
  [0, Math.PI].forEach((a) => {
    const f = createFish(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r, a + Math.PI / 2, big, a);
    f.alpha = 0.96;
    list.push(f);
  });
  const extra = mobile ? 2 : 4;
  for (let i = 0; i < extra; i++) {
    const S = big * (0.5 + Math.random() * 0.25);
    const f = createFish(Math.random() * w, Math.random() * h, Math.random() * 6.28, S, null);
    f.alpha = 0.6 + Math.random() * 0.2;
    list.push(f);
  }
  return list.sort((a, b) => a.S - b.S);
}

function smooth(ctx, p, rev) {
  const n = p.length;
  const g = (i) => p[rev ? n - 1 - i : i];
  for (let i = 1; i < n - 1; i++) {
    const a = g(i), b = g(i + 1);
    ctx.quadraticCurveTo(a.x, a.y, (a.x + b.x) / 2, (a.y + b.y) / 2);
  }
  const e = g(n - 1);
  ctx.lineTo(e.x, e.y);
}

function drawFin(ctx, base, out, back, len, rot, pal, A) {
  const cs = Math.cos(rot), sn = Math.sin(rot);
  const rv = (x, y) => ({ x: x * cs - y * sn, y: x * sn + y * cs });
  const o = rv(out.x, out.y), b = rv(back.x, back.y);
  const tip = { x: base.x + (o.x * 0.7 + b.x * 0.75) * len, y: base.y + (o.y * 0.7 + b.y * 0.75) * len };
  ctx.beginPath();
  ctx.moveTo(base.x, base.y);
  ctx.quadraticCurveTo(base.x + o.x * len * 0.85, base.y + o.y * len * 0.85, tip.x, tip.y);
  ctx.quadraticCurveTo(base.x + b.x * len * 0.7, base.y + b.y * len * 0.7, base.x, base.y);
  ctx.fillStyle = `rgba(${pal.fin},${0.6 * A})`;
  ctx.fill();
  ctx.strokeStyle = `rgba(${pal.outline},${0.3 * A})`;
  ctx.lineWidth = 0.8;
  ctx.stroke();
}

function drawTail(ctx, f, pal, A, waveShift, alpha, tint) {
  const { C, S, wp } = f;
  const b = C[N - 1];
  const d = { x: -b.tx, y: -b.ty }; // pointing backwards
  const n = { x: b.nx, y: b.ny };
  const w0 = wp[N - 1];
  const Lt = S * 3.1, sp = S * 1.5;
  const wave = Math.sin(f.phase - N * 0.55 + waveShift) * S * 0.9;
  const P = (a, c) => ({ x: b.x + d.x * a + n.x * c, y: b.y + d.y * a + n.y * c });
  const tipU = P(Lt * 0.92, sp + wave);
  const tipL = P(Lt, -sp * 0.8 + wave * 1.3);
  const notch = P(Lt * 0.6, wave * 0.9);
  const c1 = P(Lt * 0.25, w0 * 1.5), c2 = P(Lt * 0.5, sp * 0.9 + wave * 0.4);
  const c3 = P(Lt * 0.8, sp * 0.35 + wave * 0.8), c4 = P(Lt * 0.85, -sp * 0.3 + wave);
  const c5 = P(Lt * 0.5, -sp * 0.8 + wave * 0.5), c6 = P(Lt * 0.2, -w0 * 1.5);
  ctx.beginPath();
  ctx.moveTo(b.x + n.x * w0, b.y + n.y * w0);
  ctx.bezierCurveTo(c1.x, c1.y, c2.x, c2.y, tipU.x, tipU.y);
  ctx.quadraticCurveTo(c3.x, c3.y, notch.x, notch.y);
  ctx.quadraticCurveTo(c4.x, c4.y, tipL.x, tipL.y);
  ctx.bezierCurveTo(c5.x, c5.y, c6.x, c6.y, b.x - n.x * w0, b.y - n.y * w0);
  ctx.closePath();
  const g = ctx.createLinearGradient(b.x, b.y, notch.x, notch.y);
  g.addColorStop(0, `rgba(${pal.tail},${0.92 * A * alpha})`);
  g.addColorStop(0.55, `rgba(${pal.tail},${0.55 * A * alpha})`);
  g.addColorStop(1, `rgba(${pal.tailEdge},${0.4 * A * alpha})`);
  ctx.fillStyle = g;
  ctx.fill();
  if (tint) {
    ctx.save();
    ctx.clip();
    ctx.globalAlpha = 0.5 * A;
    [0.3, 0.55].forEach((u, i) => {
      const px = b.x + (notch.x - b.x) * u + n.x * (i ? -S * 0.5 : S * 0.6);
      const py = b.y + (notch.y - b.y) * u + n.y * (i ? -S * 0.5 : S * 0.6);
      const r = S * (i ? 0.9 : 1.1);
      ctx.drawImage(sprite(pal.orange, 0.5), px - r, py - r, r * 2, r * 2);
    });
    ctx.restore();
    // soft fin rays
    ctx.strokeStyle = `rgba(${pal.outline},${0.22 * A})`;
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    for (let k = 0; k < 6; k++) {
      const u = k / 5;
      const tx = tipU.x + (tipL.x - tipU.x) * u + (notch.x - (tipU.x + tipL.x) / 2) * Math.sin(u * Math.PI) * 0.6;
      const ty = tipU.y + (tipL.y - tipU.y) * u + (notch.y - (tipU.y + tipL.y) / 2) * Math.sin(u * Math.PI) * 0.6;
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(tx, ty);
    }
    ctx.stroke();
  }
}

function drawFish(ctx, f, pal, dark, time) {
  const { pts, C, L, R, S, wp } = f;
  const A = f.alpha;
  for (let i = 0; i < N; i++) {
    const a = pts[Math.max(i - 1, 0)], b = pts[Math.min(i + 1, N - 1)];
    let tx = a.x - b.x, ty = a.y - b.y;
    const m = Math.hypot(tx, ty) || 1;
    tx /= m; ty /= m;
    const nx = -ty, ny = tx;
    const off = Math.sin(f.phase - i * 0.55) * S * 0.2 * Math.pow(i / (N - 1), 1.3);
    const c = C[i];
    c.x = pts[i].x + nx * off; c.y = pts[i].y + ny * off;
    c.nx = nx; c.ny = ny; c.tx = tx; c.ty = ty;
    L[i].x = c.x + nx * wp[i]; L[i].y = c.y + ny * wp[i];
    R[i].x = c.x - nx * wp[i]; R[i].y = c.y - ny * wp[i];
  }

  // bioluminescent glow (dark mode)
  if (dark && pal.glow) {
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = (0.28 + 0.1 * Math.sin(time * 1.5 + f.seed)) * A;
    [2, 6, 10].forEach((i) => {
      const r = S * 3.2;
      ctx.drawImage(sprite(pal.glow, 0), C[i].x - r, C[i].y - r, r * 2, r * 2);
    });
    ctx.globalCompositeOperation = "source-over";
  }
  ctx.globalAlpha = 1;

  // tail (two translucent layers for a flowing veil)
  drawTail(ctx, f, pal, A, 0.9, 0.7, false);
  drawTail(ctx, f, pal, A, 0, 1, true);

  // fins
  const flap = Math.sin(f.phase * 1.2) * 0.25;
  [1, -1].forEach((sd) => {
    const c3 = C[3];
    drawFin(ctx, { x: c3.x + c3.nx * sd * wp[3] * 0.9, y: c3.y + c3.ny * sd * wp[3] * 0.9 },
      { x: c3.nx * sd, y: c3.ny * sd }, { x: -c3.tx, y: -c3.ty }, S * 1.25, flap * sd, pal, A);
    const c8 = C[8];
    drawFin(ctx, { x: c8.x + c8.nx * sd * wp[8] * 0.9, y: c8.y + c8.ny * sd * wp[8] * 0.9 },
      { x: c8.nx * sd, y: c8.ny * sd }, { x: -c8.tx, y: -c8.ty }, S * 0.75, -flap * sd, pal, A);
  });

  // body shape
  const nose = { x: C[0].x + C[0].tx * S * 0.5, y: C[0].y + C[0].ty * S * 0.5 };
  ctx.beginPath();
  ctx.moveTo(L[0].x, L[0].y);
  smooth(ctx, L, false);
  ctx.lineTo(R[N - 1].x, R[N - 1].y);
  smooth(ctx, R, true);
  ctx.quadraticCurveTo(nose.x, nose.y, L[0].x, L[0].y);
  ctx.closePath();
  ctx.fillStyle = `rgba(${pal.body},${A})`;
  ctx.fill();

  ctx.save();
  ctx.clip();
  // cool shade along one side (watercolor feel)
  ctx.globalAlpha = A;
  ctx.lineWidth = S * 0.6;
  ctx.strokeStyle = `rgba(${pal.shade},0.5)`;
  ctx.beginPath();
  ctx.moveTo(R[0].x, R[0].y);
  for (let i = 1; i < N; i++) ctx.lineTo(R[i].x, R[i].y);
  ctx.stroke();
  // colored patches
  for (const p of f.patches) {
    const fi = clamp(p.t, 0, 0.999) * (N - 1);
    const i0 = Math.floor(fi), i1 = Math.min(N - 1, i0 + 1), u = fi - i0;
    const cx = C[i0].x + (C[i1].x - C[i0].x) * u, cy = C[i0].y + (C[i1].y - C[i0].y) * u;
    const px = cx + C[i0].nx * p.off * wp[i0], py = cy + C[i0].ny * p.off * wp[i0];
    const r = p.r * S;
    ctx.globalAlpha = A * p.a;
    ctx.drawImage(sprite(pal[p.c], 0.72), px - r, py - r, r * 2, r * 2);
  }
  // subtle scales
  ctx.globalAlpha = 1;
  ctx.beginPath();
  for (let i = 2; i < N - 2; i++) {
    const c = C[i], w = wp[i];
    for (const k of [-0.42, 0.42]) {
      const x = c.x + c.nx * w * k, y = c.y + c.ny * w * k, r = w * 0.34;
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, 6.283);
    }
  }
  ctx.strokeStyle = `rgba(${pal.outline},${0.22 * A})`;
  ctx.lineWidth = 0.8;
  ctx.stroke();
  ctx.restore();

  // outline
  ctx.beginPath();
  ctx.moveTo(L[0].x, L[0].y);
  smooth(ctx, L, false);
  ctx.lineTo(R[N - 1].x, R[N - 1].y);
  smooth(ctx, R, true);
  ctx.quadraticCurveTo(nose.x, nose.y, L[0].x, L[0].y);
  ctx.strokeStyle = `rgba(${pal.outline},${0.35 * A})`;
  ctx.lineWidth = 1;
  ctx.stroke();

  // eyes (no whiskers)
  [1, -1].forEach((sd) => {
    const c = C[1];
    const ex = c.x + c.nx * sd * wp[1] * 0.78 + c.tx * S * 0.05;
    const ey = c.y + c.ny * sd * wp[1] * 0.78 + c.ty * S * 0.05;
    ctx.beginPath();
    ctx.arc(ex, ey, S * 0.14, 0, 6.283);
    ctx.fillStyle = `rgba(26,36,51,${A})`;
    ctx.fill();
    ctx.strokeStyle = `rgba(255,150,60,${0.9 * A})`;
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(ex - S * 0.04, ey - S * 0.04, S * 0.04, 0, 6.283);
    ctx.fillStyle = `rgba(255,255,255,${0.9 * A})`;
    ctx.fill();
  });
}

export function PiscesBackground({ dark }) {
  const canvasRef = useRef(null);
  const darkRef = useRef(dark);
  useEffect(() => { darkRef.current = dark; }, [dark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motion = reduce ? 0.5 : 1;
    let w = window.innerWidth, h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let raf = 0, last = performance.now(), time = 0;
    let fishes = [];
    let smoothScroll = window.scrollY, lastScroll = window.scrollY;
    const pointer = { x: -999, y: -999, active: false, cd: 0 };
    const flow = { v: 0 };
    const ripples = [];
    const orbit = { cx: w / 2, cy: h / 2, r: Math.min(w, h) * 0.2, a: 0 };
    const bubbles = Array.from({ length: 18 }, () => ({
      x: Math.random(), y: Math.random(), r: 1.5 + Math.random() * 4, v: 6 + Math.random() * 14, ph: Math.random() * 6,
    }));

    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!fishes.length) fishes = createFishes(w, h);
    };

    const addRipple = (x, y) => {
      ripples.push({ x, y, life: 0, max: 80 + Math.random() * 40 });
      if (ripples.length > 12) ripples.shift();
    };

    const scare = (f, x, y, power) => {
      f.target = Math.atan2(f.y - y, f.x - x) + (Math.random() - 0.5) * 0.7;
      f.boost = Math.max(f.boost, power);
      f.calm = 0;
      f.cd = 0.7;
      f.angle += (Math.random() - 0.5) * 0.5; // startle jolt
    };

    const onMove = (e) => {
      pointer.x = e.clientX; pointer.y = e.clientY;
      pointer.active = e.pointerType !== "touch";
    };
    const onDown = (e) => {
      pointer.x = e.clientX; pointer.y = e.clientY;
      addRipple(e.clientX, e.clientY);
      for (const f of fishes) {
        if (Math.hypot(f.x - e.clientX, f.y - e.clientY) < 260) scare(f, e.clientX, e.clientY, 1);
      }
    };
    const onLeave = () => { pointer.active = false; };
    const onUp = (e) => { if (e.pointerType === "touch") pointer.active = false; };
    const onScroll = () => {
      const d = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      flow.v = clamp(flow.v + d * 0.4, -70, 70);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000) * motion;
      last = now;
      time += dt;
      const dark = darkRef.current;
      const pal = dark ? PAL.dark : PAL.light;
      flow.v *= Math.exp(-dt * 2.2);
      pointer.cd -= dt;
      smoothScroll += (window.scrollY - smoothScroll) * 0.08;

      // ---------- update ----------
      orbit.a += dt * 0.18;
      orbit.cx = w / 2 + Math.sin(time * 0.07) * w * 0.2;
      orbit.cy = h / 2 + Math.cos(time * 0.05) * h * 0.15;
      orbit.r = Math.min(w, h) * 0.2;

      for (const f of fishes) {
        f.cd -= dt;
        f.calm = Math.min(1, f.calm + dt * 0.25);
        f.boost *= Math.exp(-dt * 1.6);
        let tgt = f.target + Math.sin(time * 0.5 + f.seed) * dt * 0.9;

        if (f.oa !== null) {
          const a = orbit.a + f.oa + 0.6;
          const px = orbit.cx + Math.cos(a) * orbit.r, py = orbit.cy + Math.sin(a) * orbit.r;
          tgt = lerpAngle(tgt, Math.atan2(py - f.y, px - f.x), f.calm * Math.min(1, dt * 3));
        }
        const m = 40;
        if (f.x < m || f.x > w - m || f.y < m || f.y > h - m) {
          tgt = lerpAngle(tgt, Math.atan2(h / 2 - f.y, w / 2 - f.x), Math.min(1, dt * 3));
        }
        const s = Math.min(1, Math.abs(flow.v) / 25);
        if (s > 0.02) {
          tgt = lerpAngle(tgt, flow.v > 0 ? Math.PI / 2 : -Math.PI / 2, s * Math.min(1, dt * 3));
          f.boost = Math.max(f.boost, s * 0.45);
        }
        f.target = tgt;

        if (pointer.active && f.cd <= 0 && Math.hypot(f.x - pointer.x, f.y - pointer.y) < 130) {
          scare(f, pointer.x, pointer.y, 0.75);
          if (pointer.cd <= 0) { addRipple(pointer.x, pointer.y); pointer.cd = 0.45; }
        }

        const diff = angDiff(f.target, f.angle);
        const rate = (1.5 + f.boost * 4) * dt;
        f.angle += clamp(diff, -rate, rate) + Math.sin(f.phase) * 0.012 * (0.5 + f.boost);
        const speed = f.base * (1 + f.boost * 4.5);
        f.x += Math.cos(f.angle) * speed * dt;
        f.y += Math.sin(f.angle) * speed * dt;
        f.phase += dt * (3.2 + speed * 0.045);

        const pts = f.pts;
        pts[0].x = f.x; pts[0].y = f.y;
        for (let i = 1; i < N; i++) {
          const p = pts[i], q = pts[i - 1];
          const dx = p.x - q.x, dy = p.y - q.y;
          const k = f.seg / (Math.hypot(dx, dy) || 1);
          p.x = q.x + dx * k; p.y = q.y + dy * k;
        }
      }

      // ---------- draw: water ----------
      const g = ctx.createLinearGradient(0, 0, w * 0.3, h);
      if (dark) { g.addColorStop(0, "#030b24"); g.addColorStop(0.55, "#04204a"); g.addColorStop(1, "#021a30"); }
      else { g.addColorStop(0, "#c9f5f0"); g.addColorStop(0.5, "#8fdde6"); g.addColorStop(1, "#86b9f0"); }
      ctx.globalAlpha = 1;
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      const blobs = dark ? BLOBS.dark : BLOBS.light;
      const Hh = h * 1.3;
      BLOB_LAYOUT.forEach((b, i) => {
        const x = (b.x + Math.sin(time * b.sx + b.p) * 0.08) * w;
        let y = (b.y + Math.cos(time * b.sy + b.p) * 0.08) * h - smoothScroll * b.par;
        y = ((y % Hh) + Hh) % Hh - h * 0.15;
        const r = b.r * Math.max(w, h) * 0.8;
        ctx.globalAlpha = blobs[i][1];
        ctx.drawImage(sprite(blobs[i][0], 0), x - r, y - r, r * 2, r * 2);
      });
      ctx.globalAlpha = 1;

      // light rays
      for (let k = 0; k < 3; k++) {
        const x0 = w * (0.2 + 0.3 * k) + Math.sin(time * 0.1 + k) * 60;
        const rg = ctx.createLinearGradient(0, 0, 0, h * 0.9);
        rg.addColorStop(0, dark ? "rgba(90,220,255,0.07)" : "rgba(255,255,255,0.22)");
        rg.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.moveTo(x0, 0); ctx.lineTo(x0 + 130, 0);
        ctx.lineTo(x0 - 120, h * 0.9); ctx.lineTo(x0 - 330, h * 0.9);
        ctx.closePath();
        ctx.fill();
      }

      // bubbles
      ctx.lineWidth = 1;
      ctx.strokeStyle = dark ? "rgba(140,230,255,0.35)" : "rgba(255,255,255,0.7)";
      ctx.beginPath();
      for (const b of bubbles) {
        b.y -= (b.v * dt) / h;
        if (b.y < -0.02) { b.y = 1.02; b.x = Math.random(); }
        const bx = b.x * w + Math.sin(time + b.ph) * 10, by = b.y * h;
        ctx.moveTo(bx + b.r, by);
        ctx.arc(bx, by, b.r, 0, 6.283);
      }
      ctx.stroke();

      // ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.life += dt / 1.6;
        if (rp.life >= 1) { ripples.splice(i, 1); continue; }
        const e = 1 - Math.pow(1 - rp.life, 3);
        for (let k = 0; k < 3; k++) {
          const r = rp.max * e - k * 14;
          if (r <= 0) continue;
          ctx.globalAlpha = (1 - rp.life) * 0.4 * (1 - k * 0.3);
          ctx.strokeStyle = dark ? "rgb(120,230,255)" : "rgb(255,255,255)";
          ctx.lineWidth = 1.6 - k * 0.4;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, r, 0, 6.283);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      // fish
      for (const f of fishes) drawFish(ctx, f, pal, dark, time);
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}

/* ==========================================================================
   3) UI HELPERS
   ========================================================================== */

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setV(true); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${v ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} ${className}`}>
      {children}
    </div>
  );
}

function Modal({ open, onClose, className, children, wide }) {
  useEffect(() => {
    if (!open) return;
    const key = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = prev; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="fade-in absolute inset-0 bg-slate-900/30 backdrop-blur-sm" onClick={onClose} />
      <div className={`pop-in relative max-h-[85vh] w-full overflow-y-auto rounded-3xl border p-6 backdrop-blur-xl sm:p-8 ${wide ? "max-w-3xl" : "max-w-xl"} ${className}`}>
        <button onClick={onClose} aria-label="Close"
          className="absolute right-4 top-4 rounded-full bg-black/10 p-2 transition hover:bg-black/20">
          <X className="h-4 w-4" />
        </button>
        {children}
      </div>
    </div>
  );
}

const meshStyle = (c) => ({
  backgroundColor: c[3],
  backgroundImage: `radial-gradient(at 18% 22%, ${c[0]} 0, transparent 55%), radial-gradient(at 85% 28%, ${c[1]} 0, transparent 55%), radial-gradient(at 55% 95%, ${c[2]} 0, transparent 60%)`,
});

/* ==========================================================================
   4) PAGE
   ========================================================================== */

export default function Portfolio() {
  const [dark, setDark] = useState(() => {
    try {
      const s = localStorage.getItem("theme");
      if (s) return s === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch { return false; }
  });
  const [aboutOpen, setAboutOpen] = useState(false);
  const [project, setProject] = useState(null);
  const [photoOpen, setPhotoOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [emailCopyError, setEmailCopyError] = useState(false);
  const closeAbout = useCallback(() => setAboutOpen(false), []);
  const closeProject = useCallback(() => setProject(null), []);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      setEmailCopyError(false);
    } catch (error) {
      console.error("Unable to copy email address:", error);
      setEmailCopied(false);
      setEmailCopyError(true);
    }
  };

  useEffect(() => { try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {} }, [dark]);

  const T = dark
    ? {
        text: "text-white",
        glass: "bg-slate-950/35 border-white/10 text-slate-100 shadow-[0_8px_40px_rgba(0,10,40,0.45)]",
        modal: "bg-slate-900/75 border-white/10 text-slate-100",
        muted: "text-slate-300", chip: "bg-white/10 border-white/15 text-slate-100",
        btn: "bg-cyan-300 text-slate-900 hover:bg-cyan-200",
        ghost: "bg-white/10 border-white/20 text-slate-100 hover:bg-white/20",
        accent: "text-cyan-300", bar: "bg-gradient-to-r from-cyan-300 to-violet-300",
        grad: "bg-gradient-to-r from-cyan-300 via-violet-300 to-orange-300 bg-clip-text text-transparent",
      }
    : {
        text: "text-slate-900",
        glass: "bg-white/45 border-white/70 text-slate-800 shadow-[0_8px_40px_rgba(30,110,160,0.18)]",
        modal: "bg-white/75 border-white/80 text-slate-800",
        muted: "text-slate-600", chip: "bg-white/70 border-white/90 text-slate-700",
        btn: "bg-slate-900 text-white hover:bg-slate-700",
        ghost: "bg-white/60 border-white/90 text-slate-800 hover:bg-white/90",
        accent: "text-sky-700", bar: "bg-gradient-to-r from-sky-500 to-violet-400",
        grad: "bg-gradient-to-r from-sky-600 via-violet-500 to-orange-400 bg-clip-text text-transparent",
      };

  const groups = {};
  SKILLS.forEach((s) => { const g = s.group || "Other"; (groups[g] = groups[g] || []).push(s); });
  return (
    <div className={`relative isolate min-h-screen font-body transition-colors duration-500 ${T.text}`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');
        html{scroll-behavior:smooth}
        .font-body{font-family:'Plus Jakarta Sans',system-ui,sans-serif}
        .font-display{font-family:'Fraunces',Georgia,serif}
        .scrollbar-hidden{scrollbar-width:none;-ms-overflow-style:none}
        .scrollbar-hidden::-webkit-scrollbar{display:none}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes popIn{from{opacity:0;transform:translateY(16px) scale(.95)}to{opacity:1;transform:none}}
        .fade-in{animation:fadeIn .25s ease both}
        .pop-in{animation:popIn .4s cubic-bezier(.2,.9,.3,1.15) both}
      `}</style>

      <PiscesBackground dark={dark} />

      {/* ---------- Header ---------- */}
      <header className={`fixed inset-x-3 top-3 z-40 mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-y-1 rounded-3xl border px-3 py-2 backdrop-blur-md sm:inset-x-6 sm:rounded-full ${T.glass}`}>
        <button onClick={() => setAboutOpen(true)} title="About me"
          className="group flex items-center gap-2 rounded-full px-3 py-1.5 font-semibold transition hover:bg-white/30">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-orange-400" />
          </span>
          {PROFILE.name}
        </button>
        {/* Nav is always visible: on phones it drops to its own row under the logo */}
        <nav className="order-3 flex w-full items-center justify-center gap-1 text-sm sm:order-none sm:w-auto">
          <button onClick={() => setAboutOpen(true)} className="rounded-full px-3 py-1.5 transition hover:bg-white/30">About me</button>
          <a href="#work" className="rounded-full px-3 py-1.5 transition hover:bg-white/30">My Project</a>
          <a href="#contact" className="rounded-full px-3 py-1.5 transition hover:bg-white/30">Contact</a>
        </nav>
        <button onClick={() => setDark((d) => !d)} aria-label="Toggle light / dark mode"
          className={`rounded-full border p-2 transition ${T.ghost}`}>
          {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </header>

      <main className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* ---------- Hero ---------- */}
        <section className="flex flex-col justify-center pb-12 pt-36 sm:pt-28">
          <Reveal>
            <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs backdrop-blur-md ${T.chip}`}>
              <Sparkles className="h-3.5 w-3.5" /> Portfolio 2026
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className={`font-display mt-5 text-5xl font-semibold leading-[1.05] tracking-tight transition-colors duration-500 sm:text-7xl ${T.text}`}>
              Hi, I'm <span className={T.grad}>{PROFILE.name}</span>
              <br />
              <span className="text-[0.62em] font-medium opacity-90">{PROFILE.role}</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className={`mt-6 max-w-xl text-lg leading-relaxed ${T.muted}`}>{PROFILE.tagline}</p>
          </Reveal>
          <Reveal delay={300} className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${T.btn}`}>
              View Project <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="#contact" className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold backdrop-blur-md transition ${T.ghost}`}>
              Get in touch
            </a>
          </Reveal>
        </section>

        {/* ---------- Projects ---------- */}
        <section id="work" className="scroll-mt-32 pt-12 pb-16">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Project</h2>
          </Reveal>
          {["Main Project", "Side Project"].map((group) => (
            <div key={group} className="mt-8">
              <h3 className="font-display text-2xl font-semibold">{group}</h3>
              <p className={`mt-2 max-w-3xl text-sm leading-relaxed ${T.muted}`}>{PROJECT_GROUP_DESCRIPTIONS[group]}</p>
              <div className="mt-5 grid items-stretch gap-6 md:grid-cols-3">
                {PROJECTS.filter((p) => p.group === group).map((p, i) => {
                  const CardWrapper = p.caseStudyRoute ? "a" : "div";
                  const wrapperProps = p.caseStudyRoute
                    ? { href: p.caseStudyRoute }
                    : p.inProgress
                      ? {}
                      : {
                          role: "button",
                          tabIndex: 0,
                          onClick: () => setProject(p),
                          onKeyDown: (event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              setProject(p);
                            }
                          },
                        };

                  return (
                  <Reveal key={p.id} delay={i * 100} className="relative h-full hover:z-30">
                    <CardWrapper {...wrapperProps} className={`group block h-full rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 ${!p.inProgress ? "cursor-pointer" : ""}`}>
                    <article className="relative flex flex-col rounded-3xl border border-white/10 bg-[#071124]/80 p-3 pb-6 text-white shadow-[0_8px_40px_rgba(0,10,40,0.45)] backdrop-blur-md transition duration-300 hover:-translate-y-1">
                      <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-2xl"
                        style={p.image || p.video ? undefined : meshStyle(p.colors)}>
                        {p.video ? (
                          <video src={p.video} poster={p.poster} autoPlay loop muted playsInline preload="auto"
                            className="absolute inset-0 h-full w-full object-cover" />
                        ) : p.image ? (
                          <img src={p.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                        ) : (
                          <Icon name={p.icon} className="h-12 w-12 text-white/80 drop-shadow transition duration-500 group-hover:scale-110" />
                        )}
                      </div>
                      <div className="mt-4 h-6 overflow-hidden">
                        <div
                          className="scrollbar-hidden flex h-6 flex-nowrap gap-2 overflow-x-auto overscroll-x-contain scroll-smooth select-none touch-pan-x cursor-grab active:cursor-grabbing"
                          style={{ maskImage: "linear-gradient(to right, black 85%, transparent 100%)", WebkitMaskImage: "linear-gradient(to right, black 85%, transparent 100%)" }}
                          onClick={(event) => event.stopPropagation()}
                          onWheel={(event) => {
                            if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
                              event.currentTarget.scrollBy({ left: event.deltaY, behavior: "smooth" });
                            }
                          }}
                          onPointerDown={(event) => {
                            if (event.pointerType !== "mouse" || event.button !== 0) return;
                            event.currentTarget.dataset.dragScroll = "true";
                            event.currentTarget.dataset.dragStartX = String(event.clientX);
                            event.currentTarget.dataset.dragStartLeft = String(event.currentTarget.scrollLeft);
                            event.currentTarget.setPointerCapture(event.pointerId);
                          }}
                          onPointerMove={(event) => {
                            const row = event.currentTarget;
                            if (row.dataset.dragScroll === "true") {
                              row.scrollLeft = Number(row.dataset.dragStartLeft) - (event.clientX - Number(row.dataset.dragStartX));
                            }
                          }}
                          onPointerUp={(event) => {
                            const row = event.currentTarget;
                            row.dataset.dragScroll = "false";
                            if (row.hasPointerCapture(event.pointerId)) row.releasePointerCapture(event.pointerId);
                          }}
                          onPointerCancel={(event) => {
                            const row = event.currentTarget;
                            row.dataset.dragScroll = "false";
                            if (row.hasPointerCapture(event.pointerId)) row.releasePointerCapture(event.pointerId);
                          }}
                        >
                          {p.tags.map((t) => (
                            <span key={t} className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs ${T.chip}`}>{t}</span>
                          ))}
                        </div>
                      </div>
                      <h4 className="font-body mt-3 min-h-[3.5rem] text-xl font-semibold line-clamp-2 break-normal">{p.title}</h4>
                      <p
                        className="scrollbar-hidden mt-2 h-[5.5rem] shrink-0 overflow-y-auto overscroll-y-contain text-sm leading-relaxed text-slate-200"
                        style={{ maskImage: "linear-gradient(to bottom, black 82%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, black 82%, transparent 100%)" }}
                        onClick={(event) => event.stopPropagation()}
                      >
                        {p.summary}
                      </p>
                      {p.inProgress ? (
                        <span className="mt-5 py-2.5 text-left text-sm font-semibold opacity-70">In progress</span>
                      ) : (
                        <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg border border-cyan-300/30 px-3 py-1.5 text-sm font-semibold text-cyan-200 transition-colors group-hover:border-cyan-200/60 group-hover:bg-cyan-300/10">
                          View Case Study
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-focus-visible:translate-x-1 group-focus-visible:-translate-y-1" />
                        </span>
                      )}
                    </article>
                    </CardWrapper>
                  </Reveal>
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        {/* ---------- Design Process ---------- */}
        <section id="process" className="scroll-mt-32 py-16">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Design Process</h2>
            <p className={`mt-2 ${T.muted}`}>From curiosity to a product that flows.</p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <div className={`h-full rounded-3xl border p-5 backdrop-blur-md ${T.glass}`}>
                  <div className="flex items-center justify-between">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-2xl border ${T.chip}`}>
                      <Icon name={s.icon} className="h-5 w-5" />
                    </span>
                    <span className={`font-display text-2xl opacity-40`}>0{i + 1}</span>
                  </div>
                  <h3 className="font-display mt-4 text-lg font-semibold">{s.title}</h3>
                  <p className={`mt-1 text-sm leading-relaxed ${T.muted}`}>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="scroll-mt-32 py-16">
          <Reveal>
            <div className={`rounded-[2rem] border p-8 text-center backdrop-blur-md sm:p-12 ${T.glass}`}>
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">Let's make something flow.</h2>
              <p className={`mx-auto mt-3 max-w-md ${T.muted}`}>Currently seeking UX/UI internship opportunities in Toronto.</p>
              <a href={`${import.meta.env.BASE_URL}CV.pdf`} target="_blank" rel="noreferrer"
                className={`mt-6 inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-semibold transition ${T.btn}`}>
                View my Résumé <ArrowUpRight className="h-4 w-4" />
              </a>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={copyEmail} aria-label={`Copy ${PROFILE.email}`}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold backdrop-blur-md transition ${T.ghost}`}>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/15 text-[11px] font-bold">@</span>
                  {emailCopied ? "Email copied" : PROFILE.email}
                  {emailCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
                {LINKS.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold backdrop-blur-md transition ${T.ghost}`}>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/15 text-[11px] font-bold">{l.mark}</span>
                    {l.label} <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
              {emailCopyError && (
                <p role="status" className={`mt-3 text-sm ${T.muted}`}>
                  Could not copy automatically. Please copy {PROFILE.email} manually.
                </p>
              )}
            </div>
          </Reveal>
        </section>

        <footer className={`py-16 text-center text-xs ${T.muted}`}>
          © 2026 Julia Huynh - Portfolio
        </footer>
      </main>

      {/* ---------- About / Skills pop-up ---------- */}
      <Modal open={aboutOpen} onClose={closeAbout} className={T.modal}>
        <div className="flex items-center gap-4">
          <button type="button" onClick={() => setPhotoOpen(true)} aria-label="View profile photo"
            className="h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-white/70 transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
            <img src={profilePhoto} alt={`${PROFILE.name} profile`} className="h-full w-full object-cover" />
          </button>
          <div>
            <h3 className="font-display text-2xl font-semibold">{PROFILE.name}</h3>
            <p className={`text-sm ${T.muted}`}>{PROFILE.role} · {PROFILE.location}</p>
          </div>
        </div>
        {PROFILE.bio.split("\n\n").map((paragraph) => (
          <p key={paragraph} className={`mt-4 text-sm leading-relaxed ${T.muted}`}>{paragraph}</p>
        ))}

        {photoOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/85 p-6 backdrop-blur-sm"
            role="dialog" aria-modal="true" aria-label="Profile photo" onClick={() => setPhotoOpen(false)}>
            <button type="button" onClick={() => setPhotoOpen(false)} aria-label="Close profile photo"
              className="absolute right-6 top-6 rounded-full bg-white/15 p-3 text-white transition hover:bg-white/25">
              <X className="h-5 w-5" />
            </button>
            <img src={profilePhoto} alt={PROFILE.name} onClick={(event) => event.stopPropagation()}
              className="max-h-[80vh] max-w-full rounded-2xl object-contain shadow-2xl" />
          </div>
        )}

        <h4 className="font-display mt-6 text-lg font-semibold">Skills</h4>
        {Object.entries(groups).map(([g, list]) => (
          <div key={g} className="mt-4">
            <p className={`text-xs font-semibold uppercase tracking-widest ${T.accent}`}>{g}</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {list.map((s) => (
                <div key={s.name} className={`rounded-2xl border px-3 py-2.5 ${T.chip}`}>
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <Icon name={s.icon} className="h-4 w-4" /> {s.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Modal>

      {/* ---------- Project pop-up ---------- */}
      <Modal open={!!project} onClose={closeProject} className={T.modal} wide>
        {project && (
          <>
            <div className="h-40 rounded-2xl sm:h-56"
              style={project.image ? { backgroundImage: `url(${project.image})`, backgroundSize: "cover", backgroundPosition: "center" } : meshStyle(project.colors)} />
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span key={t} className={`rounded-full border px-2.5 py-0.5 text-xs ${T.chip}`}>{t}</span>
              ))}
            </div>
            <h3 className="font-display mt-3 text-3xl font-semibold">{project.title}</h3>
            <p className={`mt-2 text-sm ${T.muted}`}>{project.summary}</p>
          </>
        )}
      </Modal>
    </div>
  );
}
