import React, { useEffect, useRef, useState, useCallback } from "react";
import { ArrowLeft, ArrowUpRight, Sun, Moon, X, Quote } from "lucide-react";
import { PiscesBackground } from "../../Portfolio.jsx";

/* ==========================================================================
   1) EDIT YOUR CONTENT HERE
   ========================================================================== */

const META = {
  title: "Cineplex App Redesign",
  subtitle: "Making the trip from online ticket to theatre door feel effortless.",
  role: "UX/UI Designer", // <- edit
  team: "Team 2 · Group project", // <- edit
  year: "2024",
  tools: "Figma, Canva",
  backHash: "#work", // where "Back to projects" goes on your landing page
};

// public/cineplex/<name>.jpg  (works with a GitHub Pages sub-path too)
const BASE = (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.BASE_URL) || "/";
const img = (n) => `${BASE}cineplex/${n}.jpg`;

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "background", label: "Background" },
  { id: "problem", label: "Main problem" },
  { id: "survey", label: "Survey" },
  { id: "interviews", label: "Interviews" },
  { id: "discoveries", label: "Discoveries" },
  { id: "personas", label: "Personas" },
  { id: "userflow", label: "User flow" },
  { id: "lofi", label: "Low fidelity" },
  { id: "midfi", label: "Mid fidelity" },
  {
    id: "hifi", label: "High fidelity",
    children: [
      { id: "stage-ads", label: "Advertising" },
      { id: "stage-alerts", label: "Alerts" },
      { id: "stage-ticket", label: "Ticket process" },
      { id: "stage-wallet", label: "Tickets" },
    ],
  },
  { id: "conclusion", label: "Conclusion" },
];
const IDS = NAV.flatMap((n) => [n.id, ...(n.children || []).map((c) => c.id)]);

const STATS = [
  ["30+", "survey responses"],
  ["15+", "interviews"],
  ["3", "key discoveries"],
  ["4", "flow stages"],
];

const FREQ = [
  { label: "3 times per month", value: 43.3 },
  { label: "1–2 times per month", value: 33.3 },
  { label: "4+ times per month", value: 16.7 },
];
const RATING = [
  { label: "5 / 5", value: 1 }, { label: "4 / 5", value: 10 }, { label: "3 / 5", value: 12 },
  { label: "2 / 5", value: 5 }, { label: "1 / 5", value: 2 },
];
const CHALLENGES = [
  { label: "Unclear information", value: 26 }, { label: "Slow loading", value: 20 },
  { label: "Complex pages", value: 18 }, { label: "Inconvenient seat selection", value: 15 },
];
const SCAN = [
  { label: "Going to the wrong theatre", value: 42.4 }, { label: "QR code does not scan properly", value: 22.7 },
  { label: "Sitting at the wrong seat number", value: 22.7 }, { label: "Can’t find multiple tickets", value: 12.1 },
];

const QUOTES = [
  { tag: "Scanning", text: "Sometimes the digital ticket doesn’t scan properly, forcing me to use a printed backup, and this wastes a lot of time." },
  { tag: "Clutter", text: "The ticket purchase pages are cluttered and hard to read, and it’s easy to make mistakes or miss important information." },
  { tag: "Price & seats", text: "The checkout price is hard to find, and touch controls for seat selection are laggy." },
  { tag: "Confirmation", text: "The last page during checkout is confusing, with missing or unclear seat confirmation details." },
];

const DISCOVERIES = [
  { title: "Cluttered pages", text: "Pages lack organization and have insufficient contrast, so people miss details.", to: "stage-ticket", cta: "See the ticket flow" },
  { title: "Unclear information", text: "Key details are missing or come without reminders: seats left, age limits, deals.", to: "stage-alerts", cta: "See the alerts" },
  { title: "Error-prone scanning", text: "Digital ticket scanning is inefficient and causes delays and frustration at the door.", to: "stage-wallet", cta: "See the new ticket" },
];

const FLOW_STAGES = [
  { n: "Stage 1", name: "Discover & decide", src: "flow-1", text: "The original flow jumped from Select Movie straight to Date and Time. The redesign adds deal announcements and checks for a full showtime, a single seat left and VIP 19+ before the user commits." },
  { n: "Stage 2", name: "Ticket process", src: "flow-2", text: "Select number of tickets, choose seats, proceed to payment and enter payment details. The steps stay the same, but each screen gets clearer information." },
  { n: "Stage 3", name: "Generate tickets", src: "flow-3", text: "After tickets are generated, users choose whether to add them to Apple Wallet or keep them inside the Cineplex app." },
  { n: "Stage 4", name: "Share & enter", src: "flow-4", text: "Users can send tickets to friends by email, username or another app, then scan the barcode at the door and enjoy the movie." },
];

/* ==========================================================================
   2) SMALL HELPERS
   ========================================================================== */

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

const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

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

function Bars({ rows, max, unit = "", T }) {
  const [ref, v] = useInView();
  return (
    <div ref={ref} className="space-y-3.5">
      {rows.map((r, i) => (
        <div key={r.label}>
          <div className="flex justify-between gap-3 text-sm">
            <span>{r.label}</span><span className={`shrink-0 tabular-nums ${T.muted}`}>{r.value}{unit}</span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-black/15">
            <div className={`h-full rounded-full transition-[width] duration-1000 ease-out ${T.bar}`}
              style={{ width: v ? `${(r.value / max) * 100}%` : "0%", transitionDelay: `${i * 90}ms` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function Donut({ yes, T }) {
  const [ref, v] = useInView();
  const C = 2 * Math.PI * 40;
  return (
    <div ref={ref} className="flex items-center gap-5">
      <svg viewBox="0 0 100 100" className="h-28 w-28 -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r="40" fill="none" strokeWidth="12" stroke="rgba(120,140,170,.25)" />
        <circle cx="50" cy="50" r="40" fill="none" strokeWidth="12" strokeLinecap="round" stroke="#22d3ee"
          style={{ strokeDasharray: `${v ? (yes / 100) * C : 0} ${C}`, transition: "stroke-dasharray 1.2s ease-out" }} />
      </svg>
      <div className="text-sm">
        <p className="font-display text-4xl font-semibold">{yes}%</p>
        <p className={T.muted}>decide what to watch before opening the app</p>
        <p className={`mt-1 ${T.muted}`}>The other {(100 - yes).toFixed(1)}% decide inside it.</p>
      </div>
    </div>
  );
}

function Fig({ src, alt, caption, onZoom, T, className = "" }) {
  return (
    <figure className={className}>
      <button onClick={() => onZoom(src, alt)} aria-label={`Enlarge: ${alt}`}
        className={`group block w-full overflow-hidden rounded-2xl border backdrop-blur-md transition hover:-translate-y-0.5 ${T.glass}`}>
        <img src={src} alt={alt} loading="lazy" className="w-full transition duration-500 group-hover:scale-[1.015]" />
      </button>
      {caption && <figcaption className={`mt-2.5 text-sm leading-relaxed ${T.muted}`}>{caption}</figcaption>}
    </figure>
  );
}

function Segmented({ options, value, onChange, T }) {
  const i = options.findIndex((o) => o.value === value);
  return (
    <div role="tablist" className={`relative inline-grid rounded-full border p-1 ${T.chip}`}
      style={{ gridTemplateColumns: `repeat(${options.length}, 1fr)` }}>
      <span aria-hidden="true" className={`absolute inset-y-1 left-1 rounded-full transition-transform duration-300 ${T.btn}`}
        style={{ width: `calc((100% - 8px) / ${options.length})`, transform: `translateX(${i * 100}%)` }} />
      {options.map((o) => (
        <button key={o.value} role="tab" aria-selected={value === o.value} onClick={() => onChange(o.value)}
          className={`relative z-10 whitespace-nowrap px-4 py-1.5 text-sm font-semibold transition-colors ${value === o.value ? T.onBtn : ""}`}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Compare({ before, after, alt, onZoom, T, className = "" }) {
  const [side, setSide] = useState("after");
  return (
    <div className={className}>
      <Segmented T={T} value={side} onChange={setSide} options={[{ value: "before", label: "Before" }, { value: "after", label: "After" }]} />
      <div className="mt-4 grid items-center">
        {[["before", before], ["after", after]].map(([s, src]) => (
          <button key={s} onClick={() => onZoom(src, `${alt} (${s})`)} tabIndex={side === s ? 0 : -1}
            className={`[grid-area:1/1] w-full overflow-hidden rounded-2xl border backdrop-blur-md transition duration-500 ${T.glass} ${side === s ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}>
            <img src={src} alt={`${alt} (${s})`} loading="lazy" className="block h-auto w-full max-w-none" />
          </button>
        ))}
      </div>
    </div>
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
      <img src={item.src} alt={item.alt} className="pop-in max-h-[88vh] max-w-full rounded-2xl shadow-2xl" />
      <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white transition hover:bg-white/30">
        <X className="h-5 w-5" />
      </button>
    </div>
  );
}

const ticketMask = (y) => {
  const m = `radial-gradient(circle 13px at left ${y}, #0000 97%, #000) left/51% 100% no-repeat, radial-gradient(circle 13px at right ${y}, #0000 97%, #000) right/51% 100% no-repeat`;
  return { WebkitMask: m, mask: m };
};

/* ==========================================================================
   3) PAGE
   ========================================================================== */

export default function CineplexCaseStudy() {
  const [dark, setDark] = useState(() => {
    try { const s = localStorage.getItem("theme"); if (s) return s === "dark"; return window.matchMedia("(prefers-color-scheme: dark)").matches; }
    catch { return true; }
  });
  const [active, setActive] = useState("overview");
  const [progress, setProgress] = useState(0);
  const [zoom, setZoom] = useState(null);
  const [stage, setStage] = useState(0);
  const navRef = useRef(null);
  const onZoom = useCallback((src, alt) => setZoom({ src, alt }), []);
  const closeZoom = useCallback(() => setZoom(null), []);

  useEffect(() => { try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {} }, [dark]);
  useEffect(() => { document.title = `${META.title} · Case study`; }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -62% 0px" }
    );
    IDS.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const onScroll = () => {
      const h = document.documentElement;
      setProgress(Math.min(1, window.scrollY / Math.max(1, h.scrollHeight - h.clientHeight)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  // keep the active chip visible in the mobile nav
  useEffect(() => {
    const top = NAV.find((n) => n.id === active || (n.children || []).some((c) => c.id === active));
    navRef.current?.querySelector(`[data-chip="${top?.id}"]`)?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [active]);

  const T = dark
    ? {
        glass: "bg-slate-950/40 border-white/10 text-slate-100 shadow-[0_8px_40px_rgba(0,10,40,0.45)]",
        muted: "text-slate-300", chip: "bg-white/10 border-white/15 text-slate-100",
        btn: "bg-cyan-300 text-slate-900 hover:bg-cyan-200", onBtn: "text-slate-900",
        ghost: "bg-white/10 border-white/20 text-slate-100 hover:bg-white/20",
        accent: "text-cyan-300", bar: "bg-gradient-to-r from-cyan-300 to-violet-300", dot: "#fcd34d",
      }
    : {
        glass: "bg-white/55 border-white/70 text-slate-800 shadow-[0_8px_40px_rgba(30,110,160,0.18)]",
        muted: "text-slate-600", chip: "bg-white/70 border-white/90 text-slate-700",
        btn: "bg-slate-900 text-white hover:bg-slate-700", onBtn: "text-white",
        ghost: "bg-white/60 border-white/90 text-slate-800 hover:bg-white/90",
        accent: "text-sky-700", bar: "bg-gradient-to-r from-sky-500 to-violet-400", dot: "#d97706",
      };

  const groupActive = (n) => active === n.id || (n.children || []).some((c) => c.id === active);
  const back = () => { window.location.hash = META.backHash; };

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
        .fade-in{animation:fadeIn .25s ease both}
        .pop-in{animation:popIn .4s cubic-bezier(.2,.9,.3,1.15) both}
        .rise{animation:rise .9s cubic-bezier(.2,.8,.2,1) both}
        .no-scrollbar{scrollbar-width:none}.no-scrollbar::-webkit-scrollbar{display:none}
        @media (prefers-reduced-motion: reduce){html{scroll-behavior:auto}.rise,.pop-in{animation:none}}
      `}</style>

      <PiscesBackground dark={dark} />

      {/* reading progress */}
      <div className="fixed inset-x-0 top-0 z-50 h-0.5 bg-transparent">
        <div className="h-full origin-left bg-gradient-to-r from-cyan-300 via-violet-300 to-amber-300" style={{ transform: `scaleX(${progress})` }} />
      </div>

      {/* ---------- Mobile / tablet top nav ---------- */}
      <div className={`fixed inset-x-3 top-3 z-40 flex items-center gap-2 rounded-full border px-2 py-1.5 backdrop-blur-md lg:hidden ${T.glass}`}>
        <button onClick={back} aria-label="Back to projects" className={`shrink-0 rounded-full border p-2 ${T.ghost}`}><ArrowLeft className="h-4 w-4" /></button>
        <nav ref={navRef} className="no-scrollbar flex flex-1 gap-1 overflow-x-auto text-sm">
          {NAV.map((n) => (
            <button key={n.id} data-chip={n.id} onClick={() => goTo(n.id)}
              className={`shrink-0 rounded-full px-3 py-1.5 transition ${groupActive(n) ? `${T.btn} ${T.onBtn} font-semibold` : "hover:bg-white/20"}`}>
              {n.label}
            </button>
          ))}
        </nav>
        <button onClick={() => setDark((d) => !d)} aria-label="Toggle light / dark mode" className={`shrink-0 rounded-full border p-2 ${T.ghost}`}>
          {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>

      {/* ---------- Desktop sidebar ---------- */}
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
                const on = groupActive(n);
                return (
                  <li key={n.id}>
                    <button onClick={() => goTo(n.id)} aria-current={active === n.id ? "true" : undefined}
                      className={`group relative flex w-full items-center gap-4 rounded-xl py-1.5 pl-0 pr-2 text-left text-sm transition ${on ? "font-semibold" : `${T.muted} hover:opacity-100`}`}>
                      <span className="relative z-10 flex h-3 w-3 items-center justify-center">
                        <span className="h-2 w-2 rounded-full transition-all duration-300"
                          style={{ background: on ? T.dot : "currentColor", opacity: on ? 1 : 0.35, boxShadow: on ? `0 0 0 4px ${T.dot}33, 0 0 14px ${T.dot}` : "none", transform: on ? "scale(1.25)" : "none" }} />
                      </span>
                      {n.label}
                    </button>
                    {n.children && (
                      <div className={`grid transition-all duration-500 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                        <ul className="overflow-hidden pl-7">
                          {n.children.map((c) => (
                            <li key={c.id}>
                              <button onClick={() => goTo(c.id)} tabIndex={on ? 0 : -1}
                                className={`w-full rounded-lg py-1 text-left text-[13px] transition ${active === c.id ? `font-semibold ${T.accent}` : `${T.muted} hover:opacity-100`}`}>
                                {c.label}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-4 flex items-center justify-between border-t border-current/10 pt-4">
            <span className={`text-xs tabular-nums ${T.muted}`}>{Math.round(progress * 100)}% read</span>
            <button onClick={() => setDark((d) => !d)} aria-label="Toggle light / dark mode" className={`rounded-full border p-2 transition ${T.ghost}`}>
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </aside>

      {/* ---------- Content ---------- */}
      <main className="mx-auto max-w-4xl px-4 pb-20 pt-20 sm:px-6 lg:ml-[19rem] lg:mr-auto lg:max-w-none lg:px-10 lg:pt-8 xl:max-w-[62rem]">
        {/* Overview / hero */}
        <section id="overview" className="scroll-mt-24 pb-6 lg:scroll-mt-8">
          <div className="grid items-center gap-8 pt-6 md:grid-cols-[1.25fr_1fr] lg:pt-14">
            <div className="rise">
              <span className={`inline-flex rounded-full border px-3 py-1 text-xs backdrop-blur-md ${T.chip}`}>UX/UI case study</span>
              <h2 className="font-display mt-5 text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl">{META.title}</h2>
              <p className={`mt-5 max-w-md text-lg leading-relaxed ${T.muted}`}>{META.subtitle}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button onClick={() => goTo("problem")} className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${T.btn}`}>
                  Start with the problem <ArrowUpRight className="h-4 w-4" />
                </button>
                <button onClick={() => goTo("hifi")} className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold backdrop-blur-md transition ${T.ghost}`}>
                  Jump to final screens
                </button>
              </div>
            </div>

            {/* ticket-stub meta card */}
            <div className="rise" style={{ animationDelay: "150ms" }}>
              <div className={`grid grid-rows-[1.6fr_1fr] rounded-3xl border backdrop-blur-md ${T.glass}`} style={ticketMask("61.5%")}>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-4 p-6 text-sm">
                  <div><dt className={`text-xs ${T.muted}`}>Role</dt><dd className="mt-0.5 font-semibold">{META.role}</dd></div>
                  <div><dt className={`text-xs ${T.muted}`}>Year</dt><dd className="mt-0.5 font-semibold">{META.year}</dd></div>
                  <div><dt className={`text-xs ${T.muted}`}>Team</dt><dd className="mt-0.5 font-semibold">{META.team}</dd></div>
                  <div><dt className={`text-xs ${T.muted}`}>Tools</dt><dd className="mt-0.5 font-semibold">{META.tools}</dd></div>
                </dl>
                <div className="grid grid-cols-2 gap-px border-t border-dashed border-current/25 p-6 pt-5">
                  {STATS.map(([n, l]) => (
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

        <Section id="background" title="Background" T={T}
          intro="Cineplex is Canada’s largest entertainment chain, with over 170 theatres. Its app is the bridge to everything it offers.">
          <Card T={T}>
            <p className="max-w-2xl leading-relaxed">
              The Cineplex app simplifies ticket booking, shows movie details and extends the cinema experience with snack pre-orders and membership rewards.
              Booking is the feature people use most, and it is where small frictions add up fastest.
            </p>
          </Card>
        </Section>

        <Section id="problem" title="Main problem" T={T}
          intro="The scope runs from online ticket purchase all the way to offline entry scanning.">
          <div className="grid gap-4 md:grid-cols-2">
            <Card T={T}>
              <h3 className="font-display text-xl font-semibold">The problem</h3>
              <p className={`mt-2 leading-relaxed ${T.muted}`}>
                Users get frustrated by the booking flow: seats are hard to select, pages load slowly, and errors appear at checkout.
                Simplifying and speeding up the process could noticeably improve satisfaction.
              </p>
            </Card>
            <Card T={T}>
              <h3 className="font-display text-xl font-semibold">Target users</h3>
              <p className={`mt-2 leading-relaxed ${T.muted}`}>
                People who regularly buy tickets in the Cineplex app and value quick, efficient processes. Age 15 and over.
              </p>
            </Card>
          </div>
        </Section>

        <Section id="survey" title="Survey" T={T}
          intro="An online survey with 30+ responses showed how often people book, how convenient it feels and where it goes wrong.">
          <div className="grid gap-4 md:grid-cols-2">
            <Card T={T}>
              <h3 className="text-sm font-semibold">How often do you buy tickets in the app?</h3>
              <div className="mt-5"><Bars T={T} rows={FREQ} max={50} unit="%" /></div>
            </Card>
            <Card T={T}>
              <h3 className="text-sm font-semibold">How convenient is buying tickets? (responses)</h3>
              <div className="mt-5"><Bars T={T} rows={RATING} max={12} /></div>
              <p className={`mt-4 text-sm ${T.muted}`}>Most ratings sit at 3/5 or 4/5: usable, but not delightful.</p>
            </Card>
            <Card T={T}>
              <h3 className="text-sm font-semibold">Do you pick a movie before opening the app?</h3>
              <div className="mt-5"><Donut T={T} yes={66.7} /></div>
            </Card>
            <Card T={T}>
              <h3 className="text-sm font-semibold">What issues did you hit while purchasing?</h3>
              <div className="mt-5"><Bars T={T} rows={CHALLENGES} max={30} /></div>
              <p className={`mt-4 text-sm ${T.muted}`}>Unclear information is the most reported issue.</p>
            </Card>
            <Card T={T} className="md:col-span-2">
              <h3 className="text-sm font-semibold">What issues did you hit when scanning tickets for entry?</h3>
              <div className="mt-5 max-w-2xl"><Bars T={T} rows={SCAN} max={50} unit="%" /></div>
              <p className={`mt-4 text-sm ${T.muted}`}>Going to the wrong theatre is the biggest entry problem, so the ticket itself needs to say where to go.</p>
            </Card>
          </div>
        </Section>

        <Section id="interviews" title="Interviews" T={T} intro="15+ interviews put words to the numbers.">
          <div className="grid gap-4 sm:grid-cols-2">
            {QUOTES.map((q) => (
              <Card T={T} key={q.tag}>
                <Quote className={`h-5 w-5 ${T.accent}`} />
                <p className="font-display mt-3 text-lg leading-snug">“{q.text}”</p>
                <span className={`mt-4 inline-flex rounded-full border px-2.5 py-0.5 text-xs ${T.chip}`}>{q.tag}</span>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="discoveries" title="Discoveries" T={T} intro="Three patterns came out of the research. Each one maps to a design change.">
          <div className="grid gap-4 md:grid-cols-3">
            {DISCOVERIES.map((d, i) => (
              <Card T={T} key={d.title} className="flex flex-col">
                <span className={`font-display text-3xl opacity-50`}>{i + 1}</span>
                <h3 className="font-display mt-2 text-xl font-semibold">{d.title}</h3>
                <p className={`mt-2 flex-1 text-sm leading-relaxed ${T.muted}`}>{d.text}</p>
                <button onClick={() => goTo(d.to)} className={`mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold underline-offset-4 hover:underline ${T.accent}`}>
                  {d.cta} <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="personas" title="Personas" T={T} intro="Two very different people who book tickets, with different goals and different frustrations.">
          <div className="grid gap-5 md:grid-cols-2">
            <Fig T={T} onZoom={onZoom} src={img("persona-jason")} alt="Persona: Jason Bennett"
              caption="Jason, 24, freelance photographer. Hunts for niche screenings and off-peak deals, and expects the app to work smoothly on public Wi-Fi." />
            <Fig T={T} onZoom={onZoom} src={img("persona-philip")} alt="Persona: Philip Lang"
              caption="Philip, 67, retired teacher. Prefers his tablet, enlarges text, and wants clear information and a booking process without extra steps." />
          </div>
        </Section>

        <Section id="userflow" title="User flow" T={T}
          intro="The original flow is kept and extended. Green marks the original and redesigned steps, yellow marks the added solution.">
          <Fig T={T} onZoom={onZoom} src={img("flow-overview")} alt="User flow overview" />
          <div className="mt-8">
            <Segmented T={T} value={stage} onChange={setStage}
              options={FLOW_STAGES.map((s, i) => ({ value: i, label: s.n }))} />
            <Card T={T} className="mt-4">
              <div key={stage} className="fade-in grid items-center gap-6 md:grid-cols-[1fr_1.2fr]">
                <div>
                  <h3 className="font-display text-xl font-semibold">{FLOW_STAGES[stage].name}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${T.muted}`}>{FLOW_STAGES[stage].text}</p>
                </div>
                <button onClick={() => onZoom(img(FLOW_STAGES[stage].src), FLOW_STAGES[stage].name)} className="overflow-hidden rounded-2xl">
                  <img src={img(FLOW_STAGES[stage].src)} alt={`User flow ${FLOW_STAGES[stage].n}: ${FLOW_STAGES[stage].name}`} loading="lazy" className="w-full" />
                </button>
              </div>
            </Card>
          </div>
        </Section>

        <Section id="lofi" title="Low fidelity" T={T} intro="Paper sketches to settle structure before any visual style.">
          <Fig T={T} onZoom={onZoom} src={img("lofi")} alt="Low fidelity sketches"
            caption="Hand-drawn screens for advertising, alerts, the ticket process, payment and sharing." />
        </Section>

        <Section id="midfi" title="Mid fidelity" T={T} intro="Grey-box frames in Figma to test layout and flow.">
          <div className="space-y-6">
            <Fig T={T} onZoom={onZoom} src={img("mid-1")} alt="Mid fidelity: advertising and alerts" caption="Advertising pop-up, home screen deals, notification and the two alerts (one seat left, VIP 19+)." />
            <Fig T={T} onZoom={onZoom} src={img("mid-2")} alt="Mid fidelity: ticket process" caption="Sold-out state, ticket booking, seat choosing, the “seats not together” warning and payment." />
            <Fig T={T} onZoom={onZoom} src={img("mid-3")} alt="Mid fidelity: ticket and sharing" caption="Ticket generation, Apple Wallet confirmation and the three sharing options." />
          </div>
        </Section>

        <Section id="hifi" title="High fidelity" T={T}
          intro="The final screens, compared with the original app. Use the toggle to switch between before and after, and click any image to enlarge it.">
          <div className="space-y-16">
            <div id="stage-ads" className="scroll-mt-24 lg:scroll-mt-8">
              <h3 className="font-display text-2xl font-semibold">Stage 1: Advertising</h3>
              <p className={`mb-5 mt-2 max-w-2xl leading-relaxed ${T.muted}`}>
                Deals used to be buried. Now a promo pop-up, a push notification and a Deals section on the home screen tell people about offers like $5 Tuesdays.
              </p>
              <Compare T={T} onZoom={onZoom} before={img("hifi-ad-before")} after={img("hifi-ad-after")} alt="Advertising" />
            </div>

            <div id="stage-alerts" className="scroll-mt-24 lg:scroll-mt-8">
              <h3 className="font-display text-2xl font-semibold">Stage 1: Alerts</h3>
              <p className={`mb-5 mt-2 max-w-2xl leading-relaxed ${T.muted}`}>
                Before a showtime is chosen, the app now warns about one seat remaining, VIP 19+ theatres and accessibility seats, and marks sold-out showtimes clearly.
              </p>
              <Fig T={T} onZoom={onZoom} src={img("hifi-alert")} alt="Alerts before and after" caption="Left: the original showtime list. Right: the new alerts and the sold-out state." />
            </div>

            <div id="stage-ticket" className="scroll-mt-24 lg:scroll-mt-8">
              <h3 className="font-display text-2xl font-semibold">Stage 2: Ticket process</h3>
              <p className={`mb-5 mt-2 max-w-2xl leading-relaxed ${T.muted}`}>
                A highlighted step indicator (Tickets, Seats, Payment), the movie poster and key details on every step, a seat legend above the map, and a warning when chosen seats are not next to each other.
              </p>
              <Compare T={T} onZoom={onZoom} before={img("hifi-ticket-before")} after={img("hifi-ticket-after")} alt="Ticket process" />
            </div>

            <div id="stage-wallet" className="scroll-mt-24 lg:scroll-mt-8">
              <h3 className="font-display text-2xl font-semibold">Stage 3: Tickets</h3>
              <p className={`mb-5 mt-2 max-w-2xl leading-relaxed ${T.muted}`}>
                One clear confirmation with auditorium and seat numbers next to a scannable QR code. Tickets can go to Apple Wallet or be shared with friends through the Cineplex app, a contact or another app.
              </p>
              <Compare
                T={T}
                onZoom={onZoom}
                before={img("hifi-wallet-before")}
                after={img("hifi-wallet-after")}
                alt="Tickets"
                className="mx-auto w-full max-w-6xl"
              />
            </div>
          </div>
        </Section>

        <Section id="conclusion" title="Conclusion" T={T}
          intro="Each discovery from the research now has a concrete answer in the app.">
          <div className="grid gap-4">
            {[
              ["Cluttered pages, low contrast", "A step indicator, the poster and key details on every screen, and a clearer seat legend keep people oriented from tickets to payment."],
              ["Unclear information", "Alerts for one seat left, VIP 19+ and accessibility seats, a seats-together warning, and deals surfaced on the home screen and by notification."],
              ["Error-prone scanning", "A confirmation ticket that leads with auditorium and seats, plus Apple Wallet and easy sharing, so people arrive at the right theatre and the right seat."],
            ].map(([a, b]) => (
              <Card T={T} key={a} className="grid gap-2 md:grid-cols-[14rem_1fr] md:gap-6">
                <h3 className="font-display text-lg font-semibold">{a}</h3>
                <p className={`text-sm leading-relaxed ${T.muted}`}>{b}</p>
              </Card>
            ))}
          </div>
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
