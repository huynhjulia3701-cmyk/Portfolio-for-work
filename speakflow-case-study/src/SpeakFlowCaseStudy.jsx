import React, { useEffect, useRef, useState, useCallback } from "react";
import { ArrowLeft, ArrowUpRight, Sun, Moon, X, Quote, Check, Minus } from "lucide-react";
import { PiscesBackground } from "../../Portfolio.jsx";

/* Self-contained case-study page for SpeakFlow.
   Route suggestion: "#/speakflow"  (see the README in the chat for the 3-line hookup). */

/* ==========================================================================
   1) EDIT YOUR CONTENT HERE
   ========================================================================== */

const META = {
  title: "SpeakFlow",
  backHash: "#work", // where "Back to projects" goes on the landing page
  figma: "https://www.figma.com/design/mvpK17IqXIFg9GVkiGvGqk/FlowState?node-id=0-1&t=zBKHh8OPktMlSmJW-1",
  dot: { dark: "#93c5fd", light: "#2563eb" },
};

const BASE = (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.BASE_URL) || "/";
const img = (n) => `${BASE}speakflow/${n}.jpg`;

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "research", label: "Competitive analysis" },
  { id: "personas", label: "Personas" },
  { id: "scenarios", label: "Scenarios" },
  { id: "requirements", label: "Requirements" },
  { id: "userflow", label: "User flow" },
  { id: "process", label: "Sketch & wireframes" },
  { id: "mockups", label: "Mockups" },
  { id: "business", label: "Business model" },
  { id: "tech", label: "Tech & production" },
  { id: "conclusion", label: "Conclusion" },
];

const COMPETITORS = [
  {
    name: "Otter.ai",
    about: "A leading AI transcription tool for meetings, interviews and collaborative note-taking, with real-time transcription, speaker identification and AI summaries.",
    pros: ["Strong real-time collaboration (highlighting and comments)", "Mature ecosystem with many integrations", "Reliable in English-based environments", "Generous free plan for casual users"],
    cons: ["Limited multilingual capability, mainly English", "Built for meetings, not structured learning", "Prioritizes productivity over usability for students", "No built-in learning tools such as vocabulary support"],
  },
  {
    name: "Notta",
    about: "A multilingual AI transcription platform for global teams, focused on accuracy, translation and automation.",
    pros: ["Extremely strong multilingual support", "Higher transcription accuracy (up to about 98%)", "Good for international settings and code-switching", "Fast processing and translation"],
    cons: ["Still productivity-focused: meetings and business", "Limited interactive learning features", "Transcripts need manual cleaning", "Restrictive free plan"],
  },
  {
    name: "Microsoft Teams",
    about: "A communication platform with live captions and transcription during meetings.",
    pros: ["Strong for team collaboration", "Reliable in professional environments", "Integrated with the Microsoft ecosystem"],
    cons: ["Complex interface with high cognitive load", "Not designed for individual learners", "Limited customization for learning scenarios"],
  },
  {
    name: "Google Docs voice typing",
    about: "A lightweight, browser-based speech-to-text feature inside Google Docs.",
    pros: ["Zero learning curve", "No installation required", "Fast and responsive", "Completely free"],
    cons: ["No real-time structured transcript interface", "No speaker detection", "No annotation tools", "No AI processing or feedback"],
  },
];

const PERSONAS = [
  {
    name: "Aiko Tanaka", tag: "Global learner", meta: "24 · Graduate student · Japan",
    goal: "Improve listening comprehension in academic lectures. Needs support with different accents and fast speech.",
    pain: "Struggles with accents (US, UK and others) and cannot process spoken content quickly enough.",
    tech: "Intermediate English. Uses Zoom, YouTube, online learning platforms and social media. Comfortable with digital tools.",
    prefs: "Active during study hours. Prefers visual and text-supported learning, and a clear, structured interface.",
    quote: "I understand better when I can both hear and see the language.",
  },
  {
    name: "Carlos Ramirez", tag: "Multilingual professional", meta: "35 · Project manager · Mexico",
    goal: "Improve communication in multilingual meetings. Needs clarity when switching between languages.",
    pain: "Misses details when conversations switch language, and has to rewatch recordings to understand fully.",
    tech: "Uses English as a second language. Uses Microsoft Teams and Slack, with high digital proficiency.",
    prefs: "Active during work hours. Prefers efficient, real-time tools and values clarity and speed.",
    quote: "I don’t want to replay meetings just to understand what was said.",
  },
];

const SCENARIOS = [
  { who: "Aiko", text: "During an online lecture in English, Aiko finds the professor’s accent and speed hard to follow. SpeakFlow generates a real-time transcript and offers optional translation into her native language. She highlights key terms as she listens and reviews them instantly, which keeps her engaged and improves her understanding of complex content." },
  { who: "Carlos", text: "In a cross-border team meeting, participants switch between English and Spanish. SpeakFlow generates a live transcript that adapts to both languages. Carlos follows the conversation more easily, highlights important decisions and saves key notes on the spot, which reduces misunderstandings." },
];

const FUNCTIONAL = ["Real-time speech-to-text transcription", "Bilingual language recognition", "Text highlighting and annotation tools", "Adjustable interface layout (resizable panels)"];
const USABILITY = ["Clear visual hierarchy and readability", "Minimal cognitive load for learners", "Fast response time (under 10 seconds)", "Intuitive and user-friendly interface"];

const FLOW = ["The user opens the application.", "The user activates the microphone.", "The system generates a live transcript in real time.", "The user highlights text and selects an action, such as add note or translate.", "The user saves the session for later review."];

const PROCESS = [
  { t: "Sketch", x: "Brainstorm and explore ideas freely with rough layouts on paper." },
  { t: "Wireframe", x: "Set structure and layout, focus on hierarchy, and build a low-fidelity prototype." },
  { t: "UI design", x: "Develop the visual design in Figma." },
];

const WIRES = [
  { src: "wire-1", alt: "Wireframes: transcription, highlight and add note, change note", cap: "Real-time transcription, highlight and add note, change note." },
  { src: "wire-2", alt: "Wireframes: bilingual mode, vocabulary, saved notes", cap: "Bilingual translate mode, vocabulary and definition, saved notes and session summary." },
];

const MOCKS = [
  { id: "grammar", tab: "Live transcript", title: "Grammar highlight & real-time transcription", src: "mock-grammar", text: "Real-time transcription combined with grammar and keyword highlighting. Important words and structures are visually emphasized, so users can spot key information while they listen." },
  { id: "explain", tab: "Explain & note", title: "Explain words & add note", src: "mock-explain", text: "Interactive learning tools inside the interface. Users select words or phrases to get explanations or translations, or to create a note." },
  { id: "notes", tab: "Note editing", title: "Note editing & structured learning support", src: "mock-notes", text: "A note management system. Users can review, edit and organize their notes alongside the transcript." },
  { id: "bilingual", tab: "Bilingual mode", title: "Bilingual translate mode", src: "mock-bilingual", text: "Users read the real-time transcription in both the original language and their preferred language, which helps them understand the content." },
  { id: "vocab", tab: "Vocabulary", title: "Vocabulary & definition panel", src: "mock-vocab", text: "Instant definitions, part of speech, pronunciation and example usage, so learners can study without leaving the interface." },
  { id: "saved", tab: "Saved notes", title: "Saved notes & session summary", src: "mock-saved", text: "Users can review key points, vocabulary and homework at any time, which improves retention and self-study." },
];

const TECH = [
  { t: "Speech recognition API", x: "Google Speech-to-Text converts speech to text in real time, so users instantly see what is being said." },
  { t: "Real-time data processing", x: "WebSockets deliver live transcript updates without delay, for a smooth and continuous flow while people speak." },
  { t: "Frontend framework", x: "React / Next.js builds a responsive, dynamic interface and supports resizable panels and interactive text." },
  { t: "UI library", x: "Tailwind CSS keeps the design consistent and quick to build, and helps with clarity, readability and accessibility." },
];
const PRODUCTION = [
  { t: "Technical", items: ["Frontend: React / Next.js", "Backend: Node.js", "API: Google Speech-to-Text for transcription"] },
  { t: "People", items: ["UI/UX designer", "Frontend developer", "Backend developer"] },
  { t: "Tools & infrastructure", items: ["Cloud hosting, such as Vercel or Firebase", "Real-time data processing with WebSockets"] },
];

/* ==========================================================================
   2) HELPERS
   ========================================================================== */

const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

function useInView(th = 0.25) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); io.disconnect(); } }, { threshold: th });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [th]);
  return [ref, v];
}

const ticketMask = (y) => {
  const m = `radial-gradient(circle 13px at left ${y}, #0000 97%, #000) left/51% 100% no-repeat, radial-gradient(circle 13px at right ${y}, #0000 97%, #000) right/51% 100% no-repeat`;
  return { WebkitMask: m, mask: m };
};

function Section({ id, title, intro, T, children }) {
  return (
    <section id={id} className="scroll-mt-24 py-14 lg:scroll-mt-8">
      <h2 className="font-display text-3xl font-semibold sm:text-4xl">{title}</h2>
      {intro && <p className={`mt-3 max-w-2xl leading-relaxed ${T.muted}`}>{intro}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Card({ T, className = "", children }) {
  return <div className={`rounded-3xl border p-5 backdrop-blur-md sm:p-6 ${T.glass} ${className}`}>{children}</div>;
}

function Fig({ src, alt, caption, onZoom, T, className = "" }) {
  return (
    <figure className={className}>
      <button onClick={() => onZoom(src, alt)} aria-label={`Enlarge: ${alt}`}
        className={`group block w-full overflow-hidden rounded-2xl border bg-white backdrop-blur-md transition hover:-translate-y-0.5 ${T.glass}`}>
        <img src={src} alt={alt} loading="lazy" className="w-full transition duration-500 group-hover:scale-[1.012]" />
      </button>
      {caption && <figcaption className={`mt-2.5 text-sm leading-relaxed ${T.muted}`}>{caption}</figcaption>}
    </figure>
  );
}

function Bullets({ items, T, dot, mark }) {
  return (
    <ul className="space-y-2 text-sm leading-relaxed">
      {items.map((it) => (
        <li key={it} className="flex gap-3">
          {mark ? <span className="mt-0.5 shrink-0" style={{ color: dot }}>{mark}</span>
            : <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: dot }} />}
          <span className={T.muted}>{it}</span>
        </li>
      ))}
    </ul>
  );
}

function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [item, onClose]);
  if (!item) return null;
  return (
    <div className="fade-in fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md" role="dialog" aria-modal="true" onClick={onClose}>
      <img src={item.src} alt={item.alt} className="pop-in max-h-[88vh] max-w-full rounded-2xl bg-white shadow-2xl" />
      <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white transition hover:bg-white/30">
        <X className="h-5 w-5" />
      </button>
    </div>
  );
}

/* ==========================================================================
   3) PAGE
   ========================================================================== */

export default function SpeakFlowCaseStudy() {
  const [dark, setDark] = useState(() => {
    try { const s = localStorage.getItem("theme"); if (s) return s === "dark"; return window.matchMedia("(prefers-color-scheme: dark)").matches; }
    catch { return true; }
  });
  const [active, setActive] = useState("overview");
  const [progress, setProgress] = useState(0);
  const [zoom, setZoom] = useState(null);
  const [mock, setMock] = useState(0);
  const [comp, setComp] = useState(0);
  const navRef = useRef(null);
  const onZoom = useCallback((src, alt) => setZoom({ src, alt }), []);
  const closeZoom = useCallback(() => setZoom(null), []);

  useEffect(() => { try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {} }, [dark]);
  useEffect(() => { document.title = "SpeakFlow · Case study"; }, []);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-30% 0px -62% 0px" });
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    const onScroll = () => {
      const h = document.documentElement;
      setProgress(Math.min(1, window.scrollY / Math.max(1, h.scrollHeight - h.clientHeight)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  useEffect(() => {
    navRef.current?.querySelector(`[data-chip="${active}"]`)?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [active]);

  const T = dark
    ? {
        glass: "bg-slate-950/40 border-white/10 text-slate-100 shadow-[0_8px_40px_rgba(0,10,40,0.45)]",
        muted: "text-slate-300", chip: "bg-white/10 border-white/15 text-slate-100",
        btn: "bg-cyan-300 text-slate-900 hover:bg-cyan-200", onBtn: "text-slate-900",
        ghost: "bg-white/10 border-white/20 text-slate-100 hover:bg-white/20",
        accent: "text-cyan-300", dot: META.dot.dark,
      }
    : {
        glass: "bg-white/55 border-white/70 text-slate-800 shadow-[0_8px_40px_rgba(30,110,160,0.18)]",
        muted: "text-slate-600", chip: "bg-white/70 border-white/90 text-slate-700",
        btn: "bg-slate-900 text-white hover:bg-slate-700", onBtn: "text-white",
        ghost: "bg-white/60 border-white/90 text-slate-800 hover:bg-white/90",
        accent: "text-sky-700", dot: META.dot.light,
      };

  const back = () => { window.location.hash = META.backHash; };
  const toggle = (
    <button onClick={() => setDark((d) => !d)} aria-label="Toggle light / dark mode" className={`shrink-0 rounded-full border p-2 transition ${T.ghost}`}>
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
  const m = MOCKS[mock];
  const c = COMPETITORS[comp];

  return (
    <div className={`relative isolate min-h-screen font-body transition-colors duration-500 ${dark ? "text-white" : "text-slate-900"}`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');
        html{scroll-behavior:smooth}
        .font-body{font-family:'Plus Jakarta Sans',system-ui,sans-serif}
        .font-display{font-family:'Fraunces',Georgia,serif}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes popIn{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}
        @keyframes rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
        @keyframes wave{0%,100%{transform:scaleY(.25)}50%{transform:scaleY(1)}}
        .fade-in{animation:fadeIn .3s ease both}
        .pop-in{animation:popIn .4s cubic-bezier(.2,.9,.3,1.15) both}
        .rise{animation:rise .9s cubic-bezier(.2,.8,.2,1) both}
        .wave-bar{transform-origin:center;animation:wave 1.3s ease-in-out infinite}
        .no-scrollbar{scrollbar-width:none}.no-scrollbar::-webkit-scrollbar{display:none}
        @media (prefers-reduced-motion: reduce){html{scroll-behavior:auto}.rise,.pop-in,.wave-bar{animation:none}}
      `}</style>

      <PiscesBackground dark={dark} />

      <div className="fixed inset-x-0 top-0 z-50 h-0.5">
        <div className="h-full origin-left bg-gradient-to-r from-cyan-300 via-violet-300 to-amber-300" style={{ transform: `scaleX(${progress})` }} />
      </div>

      {/* mobile / tablet nav */}
      <div className={`fixed inset-x-3 top-3 z-40 flex items-center gap-2 rounded-full border px-2 py-1.5 backdrop-blur-md lg:hidden ${T.glass}`}>
        <button onClick={back} aria-label="Back to projects" className={`shrink-0 rounded-full border p-2 ${T.ghost}`}><ArrowLeft className="h-4 w-4" /></button>
        <nav ref={navRef} className="no-scrollbar flex flex-1 gap-1 overflow-x-auto text-sm">
          {NAV.map((n) => (
            <button key={n.id} data-chip={n.id} onClick={() => goTo(n.id)}
              className={`shrink-0 rounded-full px-3 py-1.5 transition ${active === n.id ? `${T.btn} ${T.onBtn} font-semibold` : "hover:bg-white/20"}`}>
              {n.label}
            </button>
          ))}
        </nav>
        {toggle}
      </div>

      {/* desktop sidebar */}
      <aside className="fixed bottom-5 left-5 top-5 z-40 hidden w-64 lg:block">
        <div className={`flex h-full flex-col rounded-[2rem] border px-5 py-6 backdrop-blur-xl ${T.glass}`} style={ticketMask("calc(100% - 64px)")}>
          <button onClick={back} className={`group inline-flex items-center gap-2 self-start rounded-full border px-3 py-1.5 text-sm font-semibold transition ${T.ghost}`}>
            <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-0.5" /> Projects
          </button>
          <div className="mt-6">
            <p className={`text-xs ${T.muted}`}>Case study</p>
            <h1 className="font-display mt-1 text-xl font-semibold leading-snug">{META.title}</h1>
          </div>
          <nav className="no-scrollbar relative mt-6 flex-1 overflow-y-auto pr-1" aria-label="Case study sections">
            <span aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-current opacity-20" />
            <ul className="space-y-0.5">
              {NAV.map((n) => {
                const on = active === n.id;
                return (
                  <li key={n.id}>
                    <button onClick={() => goTo(n.id)} aria-current={on ? "true" : undefined}
                      className={`relative flex w-full items-center gap-4 rounded-xl py-1.5 pr-2 text-left text-sm transition ${on ? "font-semibold" : `${T.muted} hover:opacity-100`}`}>
                      <span className="relative z-10 flex h-3 w-3 items-center justify-center">
                        <span className="h-2 w-2 rounded-full transition-all duration-300"
                          style={{ background: on ? T.dot : "currentColor", opacity: on ? 1 : 0.35, boxShadow: on ? `0 0 0 4px ${T.dot}33, 0 0 14px ${T.dot}` : "none", transform: on ? "scale(1.25)" : "none" }} />
                      </span>
                      {n.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mt-4 flex items-center justify-between border-t border-current/10 pt-4">
            <span className={`text-xs tabular-nums ${T.muted}`}>{Math.round(progress * 100)}% read</span>
            {toggle}
          </div>
        </div>
      </aside>

      <main className="mx-auto max-w-4xl px-4 pb-20 pt-20 sm:px-6 lg:ml-[19rem] lg:mr-auto lg:max-w-none lg:px-10 lg:pt-8 xl:max-w-[62rem]">
        {/* ---------- Overview ---------- */}
        <section id="overview" className="scroll-mt-24 pb-6 lg:scroll-mt-8">
          <div className="grid items-center gap-8 pt-6 md:grid-cols-[1.25fr_1fr] lg:pt-14">
            <div className="rise">
              <span className={`inline-flex rounded-full border px-3 py-1 text-xs backdrop-blur-md ${T.chip}`}>UX/UI case study</span>
              <h2 className="font-display mt-5 text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl">SpeakFlow</h2>
              <p className="font-display mt-3 text-xl leading-snug opacity-90">AI-powered live transcripts for language learning.</p>
              {/* live-transcript waveform: the memorable moment */}
              <div className="mt-6 flex h-10 items-center gap-[3px]" aria-hidden="true">
                {Array.from({ length: 34 }, (_, i) => (
                  <span key={i} className="wave-bar w-[3px] rounded-full" style={{ height: `${28 + ((i * 37) % 70)}%`, background: T.dot, animationDelay: `${(i % 9) * 0.11}s`, opacity: 0.85 }} />
                ))}
              </div>
              <p className={`mt-5 max-w-lg leading-relaxed ${T.muted}`}>
                For language learners and educators who struggle with real-time comprehension, SpeakFlow turns spoken language into interactive, visual learning content.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button onClick={() => goTo("mockups")} className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${T.btn}`}>
                  See the mockups <ArrowUpRight className="h-4 w-4" />
                </button>
                <a href={META.figma} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold backdrop-blur-md transition ${T.ghost}`}>
                  Open in Figma <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="rise" style={{ animationDelay: "150ms" }}>
              <div className={`grid grid-rows-[1.6fr_1fr] rounded-3xl border backdrop-blur-md ${T.glass}`} style={ticketMask("61.5%")}>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-4 p-6 text-sm">
                  {[["Role", "UI/UX Designer"], ["Platform", "Web app"], ["Deliverable", "Pitch deck + prototype"], ["Tools", "Figma"]].map(([k, v]) => (
                    <div key={k}><dt className={`text-xs ${T.muted}`}>{k}</dt><dd className="mt-0.5 font-semibold">{v}</dd></div>
                  ))}
                </dl>
                <div className="grid grid-cols-2 gap-px border-t border-dashed border-current/25 p-6 pt-5">
                  {[[COMPETITORS.length, "competitors reviewed"], [PERSONAS.length, "personas"], [MOCKS.length, "mockup screens"], ["< 10 s", "response target"]].map(([n, l]) => (
                    <div key={l} className="py-1">
                      <p className="font-display text-2xl font-semibold leading-none">{n}</p>
                      <p className={`mt-1 text-xs ${T.muted}`}>{l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Competitive analysis ---------- */}
        <Section id="research" title="Competitive analysis" T={T}
          intro="Existing speech-to-text tools are built for productivity: meetings and documentation. They convert speech to text well, but offer no annotation, vocabulary support or bilingual help, so they don’t help people understand or remember what they heard. That is the gap SpeakFlow fills.">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1" role="tablist">
            {COMPETITORS.map((x, i) => (
              <button key={x.name} role="tab" aria-selected={comp === i} onClick={() => setComp(i)}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold backdrop-blur-md transition ${comp === i ? `${T.btn} ${T.onBtn} border-transparent` : T.ghost}`}>
                {x.name}
              </button>
            ))}
          </div>
          <Card T={T} className="mt-4">
            <div key={c.name} className="fade-in">
              <h3 className="font-display text-2xl font-semibold">{c.name}</h3>
              <p className={`mt-2 max-w-3xl leading-relaxed ${T.muted}`}>{c.about}</p>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <p className="mb-3 text-sm font-semibold">Strengths</p>
                  <Bullets T={T} dot={T.dot} items={c.pros} mark={<Check className="h-4 w-4" />} />
                </div>
                <div>
                  <p className="mb-3 text-sm font-semibold">Weaknesses</p>
                  <Bullets T={T} dot={T.dot} items={c.cons} mark={<Minus className="h-4 w-4" />} />
                </div>
              </div>
            </div>
          </Card>
        </Section>

        {/* ---------- Personas ---------- */}
        <Section id="personas" title="Personas" T={T} intro="Two people who need to follow spoken language in real time, in very different settings.">
          <div className="grid gap-5 lg:grid-cols-2">
            {PERSONAS.map((p) => (
              <Card T={T} key={p.name} className="flex flex-col">
                <span className={`self-start rounded-full border px-2.5 py-0.5 text-xs ${T.chip}`}>{p.tag}</span>
                <h3 className="font-display mt-3 text-2xl font-semibold">{p.name}</h3>
                <p className={`text-sm ${T.muted}`}>{p.meta}</p>
                <blockquote className="mt-5 flex gap-3">
                  <Quote className="mt-1 h-5 w-5 shrink-0" style={{ color: T.dot }} />
                  <p className="font-display text-lg leading-snug">“{p.quote}”</p>
                </blockquote>
                <dl className="mt-5 space-y-3 text-sm leading-relaxed">
                  {[["Goal", p.goal], ["Pain points", p.pain], ["Tech behaviour", p.tech], ["Preferences", p.prefs]].map(([k, v]) => (
                    <div key={k}><dt className="font-semibold">{k}</dt><dd className={T.muted}>{v}</dd></div>
                  ))}
                </dl>
              </Card>
            ))}
          </div>
        </Section>

        {/* ---------- Scenarios ---------- */}
        <Section id="scenarios" title="Scenarios" T={T}>
          <div className="grid gap-5 md:grid-cols-2">
            {SCENARIOS.map((s) => (
              <Card T={T} key={s.who}>
                <h3 className="font-display text-xl font-semibold">{s.who}’s scenario</h3>
                <p className={`mt-3 leading-relaxed ${T.muted}`}>{s.text}</p>
              </Card>
            ))}
          </div>
        </Section>

        {/* ---------- Requirements ---------- */}
        <Section id="requirements" title="Design requirements" T={T}>
          <div className="grid gap-5 md:grid-cols-2">
            <Card T={T}>
              <h3 className="font-display text-xl font-semibold">Functional</h3>
              <div className="mt-4"><Bullets T={T} dot={T.dot} items={FUNCTIONAL} /></div>
            </Card>
            <Card T={T}>
              <h3 className="font-display text-xl font-semibold">Usability</h3>
              <div className="mt-4"><Bullets T={T} dot={T.dot} items={USABILITY} /></div>
            </Card>
          </div>
        </Section>

        {/* ---------- User flow ---------- */}
        <Section id="userflow" title="User flow" T={T}
          intro="A short loop that keeps people on learning instead of navigation.">
          <Fig T={T} onZoom={onZoom} src={img("userflow")} alt="SpeakFlow user flow diagram"
            caption="Open SpeakFlow, start recording, live transcript (powered by a speech recognition API), highlight text, add a note or translate, save to session." />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {FLOW.map((f, i) => (
              <li key={f} className={`rounded-2xl border p-4 text-sm leading-relaxed backdrop-blur-md ${T.glass}`}>
                <span className="font-display text-2xl opacity-50">{i + 1}</span>
                <p className="mt-1">{f}</p>
              </li>
            ))}
          </ol>
        </Section>

        {/* ---------- Sketch & wireframes ---------- */}
        <Section id="process" title="Sketch & wireframes" T={T} intro="The design moved from paper to structure to visual design.">
          <ol className="grid gap-4 md:grid-cols-3">
            {PROCESS.map((p, i) => (
              <li key={p.t} className={`rounded-3xl border p-5 backdrop-blur-md ${T.glass}`}>
                <span className="font-display text-2xl opacity-50">{i + 1}</span>
                <h3 className="font-display mt-1 text-xl font-semibold">{p.t}</h3>
                <p className={`mt-1 text-sm leading-relaxed ${T.muted}`}>{p.x}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 grid items-center gap-6 md:grid-cols-[1fr_1.3fr]">
            <Fig T={T} onZoom={onZoom} src={img("sketch")} alt="Paper sketch of the SpeakFlow layout" />
            <p className={`leading-relaxed ${T.muted}`}>
              The first sketch maps a logo and language setting in the header, a navigation column, the live transcript in the centre and a notes panel on the right. It was then extended to the other pages.
            </p>
          </div>
          <div className="mt-10 space-y-6">
            {WIRES.map((w) => <Fig key={w.src} T={T} onZoom={onZoom} src={img(w.src)} alt={w.alt} caption={w.cap} />)}
          </div>
        </Section>

        {/* ---------- Mockups ---------- */}
        <Section id="mockups" title="Mockups" T={T}
          intro="Six screens from the interactive prototype. Pick a screen below, and click the image to enlarge it.">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1" role="tablist">
            {MOCKS.map((x, i) => (
              <button key={x.id} role="tab" aria-selected={mock === i} onClick={() => setMock(i)}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold backdrop-blur-md transition ${mock === i ? `${T.btn} ${T.onBtn} border-transparent` : T.ghost}`}>
                {x.tab}
              </button>
            ))}
          </div>
          <div key={m.id} className="fade-in mt-5">
            <Fig T={T} onZoom={onZoom} src={img(m.src)} alt={m.title} />
            <div className="mt-5 max-w-2xl">
              <h3 className="font-display text-2xl font-semibold">{m.title}</h3>
              <p className={`mt-2 leading-relaxed ${T.muted}`}>{m.text}</p>
            </div>
          </div>
          <a href={META.figma} target="_blank" rel="noreferrer" className={`mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${T.btn}`}>
            Open the prototype in Figma <ArrowUpRight className="h-4 w-4" />
          </a>
        </Section>

        {/* ---------- Business ---------- */}
        <Section id="business" title="Business model" T={T} intro="SpeakFlow is freemium.">
          <div className="grid gap-5 md:grid-cols-2">
            <Card T={T}>
              <h3 className="font-display text-xl font-semibold">Free</h3>
              <p className={`mt-2 text-sm leading-relaxed ${T.muted}`}>Basic transcription features.</p>
            </Card>
            <Card T={T}>
              <h3 className="font-display text-xl font-semibold">Premium</h3>
              <p className={`mt-2 text-sm leading-relaxed ${T.muted}`}>Advanced features: bilingual support, AI feedback and cloud storage.</p>
            </Card>
          </div>
          <p className="mt-6 text-sm font-semibold">Potential customers</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Language centers", "Educational institutions", "Individual learners"].map((x) => (
              <span key={x} className={`rounded-full border px-3 py-1 text-sm ${T.chip}`}>{x}</span>
            ))}
          </div>
        </Section>

        {/* ---------- Tech ---------- */}
        <Section id="tech" title="Tech & production" T={T} intro="The plugins and APIs needed to build and ship SpeakFlow.">
          <div className="grid gap-4 sm:grid-cols-2">
            {TECH.map((t) => (
              <Card T={T} key={t.t}>
                <h3 className="font-display text-lg font-semibold">{t.t}</h3>
                <p className={`mt-1.5 text-sm leading-relaxed ${T.muted}`}>{t.x}</p>
              </Card>
            ))}
          </div>
          <h3 className="font-display mb-4 mt-10 text-2xl font-semibold">Production requirements</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {PRODUCTION.map((p) => (
              <Card T={T} key={p.t}>
                <h4 className="font-semibold">{p.t}</h4>
                <div className="mt-3"><Bullets T={T} dot={T.dot} items={p.items} /></div>
              </Card>
            ))}
          </div>
        </Section>

        {/* ---------- Conclusion ---------- */}
        <Section id="conclusion" title="Conclusion" T={T}>
          <Card T={T}>
            <p className="font-display max-w-3xl text-2xl leading-snug">
              SpeakFlow turns passive listening into an active, interactive experience.
            </p>
            <p className={`mt-4 max-w-3xl leading-relaxed ${T.muted}`}>
              By combining real-time transcription, an intuitive interface and educational functionality, the project shows both strong user value and practical feasibility.
              It is a realistic, scalable solution that fits current trends in AI and EdTech, and a strong candidate for further development.
            </p>
          </Card>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={back} className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${T.btn}`}>
              <ArrowLeft className="h-4 w-4" /> Back to all projects
            </button>
            <button onClick={() => goTo("overview")} className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold backdrop-blur-md transition ${T.ghost}`}>
              Back to top
            </button>
          </div>
        </Section>
      </main>

      <Lightbox item={zoom} onClose={closeZoom} />
    </div>
  );
}
