import React, { useEffect, useRef, useState, useCallback } from "react";
import { ArrowLeft, ArrowUpRight, Sun, Moon, X } from "lucide-react";
import { PiscesBackground } from "../../Portfolio.jsx";

/* Shared layout for every case-study page: koi background, left sidebar nav,
   mobile chip nav, progress bar, light/dark toggle and image lightbox. */

export const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

export function useInView(th = 0.25) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); io.disconnect(); } }, { threshold: th });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [th]);
  return [ref, v];
}

export const ticketMask = (y) => {
  const m = `radial-gradient(circle 13px at left ${y}, #0000 97%, #000) left/51% 100% no-repeat, radial-gradient(circle 13px at right ${y}, #0000 97%, #000) right/51% 100% no-repeat`;
  return { WebkitMask: m, mask: m };
};

export function Section({ id, title, intro, T, children }) {
  return (
    <section id={id} className="scroll-mt-24 py-14 lg:scroll-mt-8">
      <h2 className="font-display text-3xl font-semibold sm:text-4xl">{title}</h2>
      {intro && <p className={`mt-3 max-w-2xl leading-relaxed ${T.muted}`}>{intro}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}

export function Card({ T, className = "", children }) {
  return <div className={`rounded-3xl border p-5 backdrop-blur-md sm:p-6 ${T.glass} ${className}`}>{children}</div>;
}

export function Fig({ src, alt, caption, onZoom, T, className = "" }) {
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

export function Hero({ T, eyebrow, title, subtitle, ctas, meta, stats }) {
  return (
    <section id="overview" className="scroll-mt-24 pb-6 lg:scroll-mt-8">
      <div className="grid items-center gap-8 pt-6 md:grid-cols-[1.25fr_1fr] lg:pt-14">
        <div className="rise">
          <span className={`inline-flex rounded-full border px-3 py-1 text-xs backdrop-blur-md ${T.chip}`}>{eyebrow}</span>
          <h2 className="font-display mt-5 text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl">{title}</h2>
          <p className={`mt-5 max-w-md text-lg leading-relaxed ${T.muted}`}>{subtitle}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {ctas.map((c, i) => (
              <button key={c.to} onClick={() => goTo(c.to)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${i === 0 ? T.btn : `border backdrop-blur-md ${T.ghost}`}`}>
                {c.label} {i === 0 && <ArrowUpRight className="h-4 w-4" />}
              </button>
            ))}
          </div>
        </div>
        <div className="rise" style={{ animationDelay: "150ms" }}>
          <div className={`grid grid-rows-[1.6fr_1fr] rounded-3xl border backdrop-blur-md ${T.glass}`} style={ticketMask("61.5%")}>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-4 p-6 text-sm">
              {meta.map(([k, v]) => (
                <div key={k}><dt className={`text-xs ${T.muted}`}>{k}</dt><dd className="mt-0.5 font-semibold">{v}</dd></div>
              ))}
            </dl>
            <div className="grid grid-cols-2 gap-px border-t border-dashed border-current/25 p-6 pt-5">
              {stats.map(([n, l]) => (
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

/* meta: { title, backHash, dot: { dark, light } }   nav: [{ id, label, children? }]
   children: (ctx) => JSX   where ctx = { T, onZoom } */
export default function CaseStudyShell({ meta, nav, children }) {
  const IDS = nav.flatMap((n) => [n.id, ...(n.children || []).map((c) => c.id)]);
  const [dark, setDark] = useState(() => {
    try { const s = localStorage.getItem("theme"); if (s) return s === "dark"; return window.matchMedia("(prefers-color-scheme: dark)").matches; }
    catch { return true; }
  });
  const [active, setActive] = useState(nav[0].id);
  const [progress, setProgress] = useState(0);
  const [zoom, setZoom] = useState(null);
  const navRef = useRef(null);
  const onZoom = useCallback((src, alt) => setZoom({ src, alt }), []);
  const closeZoom = useCallback(() => setZoom(null), []);

  useEffect(() => { try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {} }, [dark]);
  useEffect(() => { document.title = `${meta.title} · Case study`; }, [meta.title]);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-30% 0px -62% 0px" });
    IDS.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const onScroll = () => {
      const h = document.documentElement;
      setProgress(Math.min(1, window.scrollY / Math.max(1, h.scrollHeight - h.clientHeight)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    const top = nav.find((n) => n.id === active || (n.children || []).some((c) => c.id === active));
    navRef.current?.querySelector(`[data-chip="${top?.id}"]`)?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [active, nav]);

  const T = dark
    ? {
        glass: "bg-slate-950/40 border-white/10 text-slate-100 shadow-[0_8px_40px_rgba(0,10,40,0.45)]",
        muted: "text-slate-300", chip: "bg-white/10 border-white/15 text-slate-100",
        btn: "bg-cyan-300 text-slate-900 hover:bg-cyan-200", onBtn: "text-slate-900",
        ghost: "bg-white/10 border-white/20 text-slate-100 hover:bg-white/20",
        accent: "text-cyan-300", bar: "bg-gradient-to-r from-cyan-300 to-violet-300", dot: meta.dot.dark,
      }
    : {
        glass: "bg-white/55 border-white/70 text-slate-800 shadow-[0_8px_40px_rgba(30,110,160,0.18)]",
        muted: "text-slate-600", chip: "bg-white/70 border-white/90 text-slate-700",
        btn: "bg-slate-900 text-white hover:bg-slate-700", onBtn: "text-white",
        ghost: "bg-white/60 border-white/90 text-slate-800 hover:bg-white/90",
        accent: "text-sky-700", bar: "bg-gradient-to-r from-sky-500 to-violet-400", dot: meta.dot.light,
      };

  const groupActive = (n) => active === n.id || (n.children || []).some((c) => c.id === active);
  const back = () => { window.location.hash = meta.backHash; };
  const toggle = (
    <button onClick={() => setDark((d) => !d)} aria-label="Toggle light / dark mode" className={`shrink-0 rounded-full border p-2 transition ${T.ghost}`}>
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );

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

      <div className="fixed inset-x-0 top-0 z-50 h-0.5">
        <div className="h-full origin-left bg-gradient-to-r from-cyan-300 via-violet-300 to-amber-300" style={{ transform: `scaleX(${progress})` }} />
      </div>

      {/* mobile / tablet nav */}
      <div className={`fixed inset-x-3 top-3 z-40 flex items-center gap-2 rounded-full border px-2 py-1.5 backdrop-blur-md lg:hidden ${T.glass}`}>
        <button onClick={back} aria-label="Back to projects" className={`shrink-0 rounded-full border p-2 ${T.ghost}`}><ArrowLeft className="h-4 w-4" /></button>
        <nav ref={navRef} className="no-scrollbar flex flex-1 gap-1 overflow-x-auto text-sm">
          {nav.map((n) => (
            <button key={n.id} data-chip={n.id} onClick={() => goTo(n.id)}
              className={`shrink-0 rounded-full px-3 py-1.5 transition ${groupActive(n) ? `${T.btn} ${T.onBtn} font-semibold` : "hover:bg-white/20"}`}>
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
            <h1 className="font-display mt-1 text-xl font-semibold leading-snug">{meta.title}</h1>
          </div>
          <nav className="no-scrollbar relative mt-6 flex-1 overflow-y-auto pr-1" aria-label="Case study sections">
            <span aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-current opacity-20" />
            <ul className="space-y-0.5">
              {nav.map((n) => {
                const on = groupActive(n);
                return (
                  <li key={n.id}>
                    <button onClick={() => goTo(n.id)} aria-current={active === n.id ? "true" : undefined}
                      className={`relative flex w-full items-center gap-4 rounded-xl py-1.5 pr-2 text-left text-sm transition ${on ? "font-semibold" : `${T.muted} hover:opacity-100`}`}>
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
            {toggle}
          </div>
        </div>
      </aside>

      <main className="mx-auto max-w-4xl px-4 pb-20 pt-20 sm:px-6 lg:ml-[19rem] lg:mr-auto lg:max-w-none lg:px-10 lg:pt-8 xl:max-w-[62rem]">
        {children({ T, onZoom, back })}
      </main>

      <Lightbox item={zoom} onClose={closeZoom} />
    </div>
  );
}
