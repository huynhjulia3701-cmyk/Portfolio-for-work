import React from "react";
import {
  ArrowLeft,
  BellOff,
  RefreshCw,
  Compass,
  GraduationCap,
  Mail,
  NotebookPen,
  CalendarDays,
  MessageCircle,
  MessagesSquare,
  Check,
  Quote,
  Mic,
  Hand,
  Ear,
  Rocket,
  Sparkles,
} from "lucide-react";
import CaseStudyShell, { Section, Card, Fig, Hero, goTo } from "../../../TTE-case-studies/src/CaseStudyShell.jsx";

/* ==========================================================================
   EDIT YOUR CONTENT HERE
   Images are located in: /public/focuffs/
   ========================================================================== */

const BASE = import.meta.env.BASE_URL;
const asset = (file) => `${BASE.endsWith("/") ? BASE : `${BASE}/`}focuffs/${file}`;

const META = {
  title: "Google Focuffs",
  backHash: "#work", // where "Back to projects" goes on the landing page
  dot: { dark: "#60a5fa", light: "#2563eb" }, // Google Blue for the active nav dot
  cta: { label: "Buy Now", href: "#" },
};

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "research", label: "Research" },
  { id: "commute", label: "Survival commute" },
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "product", label: "Product" },
  { id: "experience", label: "Experience" },
  { id: "gallery", label: "Gallery" },
];

const COMMUTE = [
  { label: "Laptop", color: "#34a853" },
  { label: "Charger", color: "#fbbc04" },
  { label: "Student Card", color: "#ea4335" },
  { label: "Headphones", color: "#4285f4" },
];

const TOOLS_CLOUD = [
  ["LMS", GraduationCap],
  ["Discord", MessagesSquare],
  ["WhatsApp", MessageCircle],
  ["Email", Mail],
  ["Notes", NotebookPen],
  ["Calendar", CalendarDays],
];

const FEATURES = [
  {
    icon: BellOff,
    t: "Notification Filtering",
    x: "Intelligent filtering and categorizing of alerts. Solves the “noise + notifications” issue that breaks deep work.",
  },
  {
    icon: RefreshCw,
    t: "Ecosystem Sync",
    x: "Seamless integration with Calendar, Drive, and Assistant. Eliminates the “shadow calendar” and fear of missing info.",
  },
  {
    icon: Compass,
    t: "Discreet Guidance",
    x: "Voice and haptic cues for next steps. Solves the embarrassment of “looking clueless” or getting lost.",
  },
];

const SPECS = [
  {
    t: "Form Factor",
    x: "Discrete ear-clip design.",
    icon: Ear,
  },
  {
    t: "Interaction",
    x: "Voice-activated (‘Hey Google’) and simple haptic commands.",
    icon: Mic,
  },
  {
    t: "Core Promise",
    x: "Organizes ecosystem chaos into one audio stream.",
    icon: Hand,
  },
];

/* ==========================================================================
   PAGE
   ========================================================================== */

export default function FocuffsProject() {
  return (
    <CaseStudyShell meta={META} nav={NAV}>
      {({ T, onZoom, back }) => (
        <>
          <Hero
            T={T}
            eyebrow="Product design case study"
            title="Google Focuffs"
            subtitle="One tap, endless possibilities. A wearable ear-clip coach that filters notification noise and unifies campus tools into one calm audio stream, protecting students' focus budget before class even begins."
            ctas={[
              { label: "See the research", to: "research" },
              { label: "Explore the product", to: "product" },
            ]}
            meta={[
              ["Role", "Product Designer"],
              ["Year", "2026"],
              ["Type", "Wearable Concept"],
              ["Tools", "Figma, Interviews, Prototyping"],
            ]}
            stats={[
              ["25", "participant interviews"],
              ["20%", "focus left on arrival"],
              [FEATURES.length, "core pillars"],
              [SPECS.length, "hardware specs"],
            ]}
          />

          {/* 02 RESEARCH */}
          <Section
            id="research"
            title="Students arrive on campus with their ‘focus budget’ already spent"
            T={T}
            intro="Design students describe their morning routine as a series of small panics involving transit transfers, mental inventory checks, and fear of missing updates."
          >
            <div className="grid gap-4 md:grid-cols-5">
              <Card T={T} className="flex flex-col justify-between md:col-span-3">
                <div>
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${T.chip}`}>
                    <Sparkles className="h-3.5 w-3.5" style={{ color: T.dot }} /> Project Brief & Insight
                  </span>
                  <p className={`mt-4 leading-relaxed ${T.muted}`}>
                    Based on 25 student interviews, Google Focuffs addresses the mental overhead of fragmented campus
                    platforms and chaotic morning commutes—turning scattered alerts, schedules, and checklist panics
                    into a single calm audio stream.
                  </p>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {[
                    ["25", "Participant interviews"],
                    ["3", "Daily panic points"],
                    ["1", "Shared feeling"],
                  ].map(([n, l]) => (
                    <div key={l} className={`rounded-2xl border p-3 ${T.chip}`}>
                      <p className="font-display text-2xl font-semibold" style={{ color: T.dot }}>
                        {n}
                      </p>
                      <p className={`mt-0.5 text-xs ${T.muted}`}>{l}</p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card T={T} className="flex flex-col justify-between md:col-span-2">
                <Quote className="h-7 w-7 opacity-40" style={{ color: T.dot }} />
                <blockquote className="font-display mt-3 text-xl font-medium leading-snug">
                  “By the time I arrive, I feel like I’ve already spent my ‘focus budget’.”
                </blockquote>
                <p className={`mt-5 text-xs ${T.muted}`}>— Synthesized from 25 Participant Interviews</p>
              </Card>
            </div>
          </Section>

          {/* 03 SURVIVAL COMMUTE */}
          <Section
            id="commute"
            title="The survival commute"
            T={T}
            intro="The mental checklist every student runs before they even reach class leaves only 20% of their energy for actual learning."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Card T={T}>
                <h3 className="font-display text-xl font-semibold">Morning mental inventory</h3>
                <ul className="mt-5 space-y-4">
                  {COMMUTE.map((c, i) => (
                    <li key={c.label} className="flex items-center gap-3.5">
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white shadow-sm"
                        style={{ background: c.color }}
                      >
                        <Check className="h-4 w-4" />
                      </span>
                      <span className="font-medium">{c.label}</span>
                      <span className={`ml-auto text-xs ${T.muted}`}>0{i + 1}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card T={T} className="flex flex-col items-center justify-center text-center">
                <div className="relative mt-2">
                  <div className="mx-auto h-3 w-12 rounded-t-md bg-[#34a853]" />
                  <div
                    className="h-56 w-28 rounded-2xl p-[4px]"
                    style={{
                      background: "linear-gradient(180deg, #34a853, #fbbc04 35%, #ea4335 70%, #4285f4)",
                    }}
                  >
                    <div className="flex h-full w-full flex-col gap-1.5 rounded-[0.85rem] bg-slate-950/85 p-1.5">
                      {[0, 1, 2, 3].map((i) => (
                        <div key={i} className="flex-1 rounded-lg bg-white/10" />
                      ))}
                      <div className="flex flex-1 items-center justify-center rounded-lg bg-[#4285f4] text-sm font-semibold text-white">
                        20%
                      </div>
                    </div>
                  </div>
                </div>
                <p className={`mt-4 text-sm ${T.muted}`}>Focus left on arrival</p>
              </Card>
            </div>
          </Section>

          {/* 04 PROBLEM */}
          <Section
            id="problem"
            title="“I’m not failing the work—I’m failing the coordination.”"
            T={T}
            intro="Students navigate a system full of secret steps, where conflicting instructions across disparate platforms create constant anxiety."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Card T={T} className="md:col-span-2">
                <h3 className="font-display text-xl font-semibold">Tool fragmentation</h3>
                <p className={`mt-1 text-sm ${T.muted}`}>
                  Critical updates scatter across six or more disconnected channels daily.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {TOOLS_CLOUD.map(([name, Icon]) => (
                    <span
                      key={name}
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm ${T.chip}`}
                    >
                      <Icon className="h-4 w-4" style={{ color: T.dot }} /> {name}
                    </span>
                  ))}
                </div>
              </Card>

              <Card T={T}>
                <h3 className="font-display text-xl font-semibold">Mental overhead</h3>
                <p className={`mt-2 text-sm leading-relaxed ${T.muted}`}>
                  Instructions are spread across disparate platforms, creating a persistent fear that the system is
                  lying or out of sync when schedules change last minute.
                </p>
              </Card>

              <Card T={T}>
                <h3 className="font-display text-xl font-semibold">The user voice</h3>
                <p className={`mt-2 text-sm leading-relaxed ${T.muted}`}>
                  “I want less mental overhead. I don’t need more motivation; I need fewer places to check.”
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Priya P06", "Marco P02"].map((p) => (
                    <span key={p} className={`rounded-full border px-2.5 py-0.5 text-xs ${T.chip}`}>
                      {p}
                    </span>
                  ))}
                </div>
              </Card>
            </div>
          </Section>

          {/* 05 SOLUTION */}
          <Section
            id="solution"
            title="How Focuffs restores focus"
            T={T}
            intro="Three targeted interventions designed to eliminate fragmentation without adding another screen to check."
          >
            <div className="grid gap-4 md:grid-cols-3">
              {FEATURES.map((f) => (
                <Card T={T} key={f.t}>
                  <span className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${T.chip}`}>
                    <f.icon className="h-5 w-5" style={{ color: T.dot }} />
                  </span>
                  <h3 className="font-display mt-4 text-xl font-semibold">{f.t}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${T.muted}`}>{f.x}</p>
                </Card>
              ))}
            </div>
          </Section>

          {/* 06 PRODUCT */}
          <Section
            id="product"
            title="A wearable coach for your daily rhythm"
            T={T}
            intro="Google Focuffs acts as a single source of truth, clipping comfortably to the ear to filter the noise."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("worn.jpg")}
                alt="Woman wearing Google Focuffs ear-clip wearable"
                caption="“I want support that feels like a coach, not a camera.” — Lightweight ear-clip form factor designed for all-day wear."
              />

              <div className="flex flex-col gap-4">
                {SPECS.map((s) => (
                  <Card T={T} key={s.t} className="flex flex-1 items-start gap-4">
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${T.chip}`}>
                      <s.icon className="h-5 w-5" style={{ color: T.dot }} />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold">{s.t}</h3>
                      <p className={`mt-1.5 text-sm leading-relaxed ${T.muted}`}>{s.x}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </Section>

          {/* 07 EXPERIENCE */}
          <Section
            id="experience"
            title="“If I’m doing fine, don’t bug me—just help me stay in a good rhythm.”"
            T={T}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("designer.jpg")}
                alt="Designer sketching at a desk while wearing Google Focuffs"
                caption="Product Design in context: quiet ambient support during studio work."
              />

              <Card T={T} className="flex flex-col justify-between">
                <div>
                  <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs ${T.chip}`}>
                    Calm Technology
                  </span>
                  <h3 className="font-display mt-3 text-2xl font-semibold">Google Focuffs</h3>
                  <p className={`mt-3 leading-relaxed ${T.muted}`}>
                    Focuffs isn’t about doing more work; it’s about removing the friction between you and your
                    creativity. It handles the inventory, the schedule, and the coordination, so you can focus on the
                    design.
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    href={META.cta.href}
                    className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${T.btn}`}
                  >
                    {META.cta.label} <Rocket className="h-4 w-4" />
                  </a>
                </div>
              </Card>
            </div>
          </Section>

          {/* 08 GALLERY */}
          <Section
            id="gallery"
            title="Design renders & concept hardware"
            T={T}
            intro="Click any render to inspect the hardware details up close."
          >
            <div className="grid gap-4 md:grid-cols-3">
              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("hero-ring.png")}
                alt="Google Focuffs white ring concept"
                caption="Concept silhouette: minimalist matte white ring geometry with brushed aluminum touch surface."
              />
              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("ear-clip.png")}
                alt="Google Focuffs ear-clip side render"
                caption="Ear-clip profile: ergonomic curve engineered for balanced, zero-fatigue wear."
              />
              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("ring-front.png")}
                alt="Google Focuffs one-tap button front render"
                caption="One-tap tactile surface: single-press haptic command and voice trigger."
              />
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <button
                onClick={back}
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${T.btn}`}
              >
                <ArrowLeft className="h-4 w-4" /> Back to all projects
              </button>
              <button
                onClick={() => goTo("overview")}
                className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold backdrop-blur-md transition ${T.ghost}`}
              >
                Back to top
              </button>
            </div>
          </Section>
        </>
      )}
    </CaseStudyShell>
  );
}
