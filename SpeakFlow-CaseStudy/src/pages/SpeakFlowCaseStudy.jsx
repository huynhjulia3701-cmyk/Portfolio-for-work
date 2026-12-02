import React from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Mic,
  Languages,
  Highlighter,
  LayoutPanelLeft,
  BookOpen,
  Sparkles,
  Users,
  CheckCircle2,
  Cpu,
  Layers,
  Quote,
} from "lucide-react";
import CaseStudyShell, { Section, Card, Fig, Hero, goTo } from "../../../TTE-case-studies/src/CaseStudyShell.jsx";

/* ==========================================================================
   EDIT YOUR CONTENT HERE
   Images are located in: /public/speakflow/
   ========================================================================== */

const BASE = import.meta.env.BASE_URL;
const asset = (file) => `${BASE.endsWith("/") ? BASE : `${BASE}/`}speakflow-case-study/${file}`;

const META = {
  title: "SpeakFlow",
  backHash: "#work", // where "Back to projects" goes on the landing page
  dot: { dark: "#818cf8", light: "#4f46e5" }, // SpeakFlow Indigo for the active nav dot
  figmaUrl: "https://www.figma.com/design/mvpK17IqXIFg9GVkiGvGqk/FlowState?node-id=0-1&t=zBKHh8OPktMlSmJW-1",
};

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "competitors", label: "Market research" },
  { id: "personas", label: "Personas & scenarios" },
  { id: "requirements", label: "Requirements" },
  { id: "process", label: "Design process" },
  { id: "mockups", label: "UI mockups" },
  { id: "implementation", label: "Business & tech" },
];

const COMPETITORS = [
  {
    name: "Otter.ai",
    tag: "Meeting Notetaker",
    strengths: "Strong real-time collaboration, reliable English accuracy, and mature integrations.",
    weaknesses: "Primarily English-focused and built for office meetings rather than structured language study.",
  },
  {
    name: "Notta",
    tag: "Multilingual Transcription",
    strengths: "High transcription accuracy (~98%), fast translation, and strong code-switching support.",
    weaknesses: "Productivity-driven workflow that lacks interactive vocabulary or guided learning tools.",
  },
  {
    name: "Microsoft Teams",
    tag: "Enterprise Communication",
    strengths: "Reliable live captions deeply integrated into corporate meeting environments.",
    weaknesses: "High cognitive load with complex UI and minimal customization for individual learners.",
  },
  {
    name: "Google Docs Voice Typing",
    tag: "Browser Speech-to-Text",
    strengths: "Free, fast, zero installation, and virtually zero learning curve.",
    weaknesses: "No structured transcript layout, speaker detection, annotation tools, or AI learning feedback.",
  },
];

const PERSONAS = [
  {
    name: "Aiko Tanaka",
    role: "Global Learner · 24 y.o. Graduate Student (Japan)",
    avatar: "persona-aiko.jpg",
    quote: "“I understand better when I can both hear and see the language.”",
    pain: "Struggles with diverse English accents (US, UK) and fast lecture delivery.",
    scenario:
      "Uses SpeakFlow during online lectures for real-time English transcripts with optional native-language translation, highlighting key academic terms on the spot.",
  },
  {
    name: "Carlos Ramirez",
    role: "Multilingual Professional · 35 y.o. Project Manager (Mexico)",
    avatar: "persona-carlos.png",
    quote: "“I don't want to replay meetings just to understand what was said.”",
    pain: "Misses critical nuances when cross-border meetings switch rapidly between English and Spanish.",
    scenario:
      "Relies on real-time bilingual adaptation to follow live discussions, bookmark key decisions, and export notes without rewatching recordings.",
  },
];

const REQUIREMENTS = [
  {
    icon: Mic,
    t: "Real-time speech-to-text",
    x: "Instant live transcription with waveform feedback and auto-scroll controls under 10 seconds latency.",
  },
  {
    icon: Languages,
    t: "Bilingual recognition & translation",
    x: "Side-by-side original transcript and preferred-language translation for rapid comprehension.",
  },
  {
    icon: Highlighter,
    t: "Interactive annotation & notes",
    x: "Select any phrase mid-session to highlight, color-code, view definitions, or save structured teaching notes.",
  },
  {
    icon: LayoutPanelLeft,
    t: "Adjustable low-load workspace",
    x: "Clean 3-column layout with session history, live transcript, and resizable formatting/study panels.",
  },
];

const MOCKUPS = [
  {
    id: "live-transcript",
    tab: "Live Transcript",
    src: "mockup-live-transcript.png",
    alt: "SpeakFlow live transcription and grammar highlight interface",
    title: "Live Session & Grammar Highlight",
    text: "Real-time speech capture paired with automatic keyword and grammar emphasis.",
  },
  {
    id: "highlight-note",
    tab: "Explain & Add Note",
    src: "mockup-highlight-note.png",
    alt: "SpeakFlow inline word selection toolbar for highlight, color, and note",
    title: "Explain Words & Add Note",
    text: "Highlight any phrase directly in the transcript to translate or attach a timestamped note.",
  },
  {
    id: "note-editing",
    tab: "Note Editing",
    src: "mockup-note-editing.png",
    alt: "SpeakFlow structured teaching note management sidebar",
    title: "Note Editing & Structured Support",
    text: "Organize vocabulary, grammar rules, and homework alongside the live transcript.",
  },
  {
    id: "bilingual",
    tab: "Bilingual",
    src: "mockup-bilingual.png",
    alt: "SpeakFlow bilingual translation mode showing English and Vietnamese",
    title: "Bilingual Translate Mode",
    text: "View real-time transcription in both the spoken language (EN) and learner's native language (VN).",
  },
  {
    id: "vocabulary",
    tab: "Vocabulary",
    src: "mockup-vocabulary.png",
    alt: "SpeakFlow dictionary and phonetic pronunciation panel",
    title: "Vocabulary & Definition Panel",
    text: "Instant UK/US phonetic transcriptions, definitions, and example usage without leaving the screen.",
  },
  {
    id: "summary",
    tab: "Summary",
    src: "mockup-summary.png",
    alt: "SpeakFlow session summary and PDF note export view",
    title: "Saved Notes & Session Summary",
    text: "Review extracted key vocabulary and export structured study notes to PDF.",
  },
];

const TECH_STACK = [
  {
    t: "Speech & Real-Time Engine",
    items: [
      "Google Speech-to-Text API for low-latency live transcription.",
      "WebSocket streaming for continuous, zero-delay transcript updates.",
    ],
  },
  {
    t: "Frontend & Architecture",
    items: [
      "React / Next.js powering resizable panels and interactive text selection.",
      "Tailwind CSS for high readability, clear hierarchy, and accessibility.",
    ],
  },
  {
    t: "Backend & Cloud",
    items: [
      "Node.js backend handling session persistence, notes, and AI summaries.",
      "Cloud deployment via Vercel or Firebase for scalable EdTech access.",
    ],
  },
  {
    t: "Freemium Business Model",
    items: [
      "Free tier with core real-time transcription for individual students.",
      "Premium tier unlocking bilingual translation, AI feedback, and cloud sync for learners & language centers.",
    ],
  },
];

/* ==========================================================================
   PAGE
   ========================================================================== */

export default function SpeakFlowCaseStudy() {
  const [mock, setMock] = React.useState(0);
  const m = MOCKUPS[mock];

  return (
    <CaseStudyShell meta={META} nav={NAV}>
      {({ T, onZoom, back }) => (
        <>
          <Hero
            T={T}
            eyebrow="AI EdTech & UX/UI case study"
            title="SpeakFlow"
            subtitle="An AI-powered live transcript interface that transforms real-time spoken language into interactive, visual learning content for students and educators."
            ctas={[
              { label: "Explore UI mockups", to: "mockups" },
              { label: "See user research", to: "competitors" },
            ]}
            meta={[
              ["Designer", "Julia Huynh"],
              ["Domain", "EdTech · AI Transcription"],
              ["Platform", "Web Application"],
              ["Deliverables", "Research, Wireframes, Figma UI"],
            ]}
            stats={[
              ["4", "competitors analyzed"],
              ["2", "core user personas"],
              ["6", "interactive UI views"],
              ["<10s", "real-time response"],
            ]}
          />

          {/* 02 OVERVIEW & VALUE PROPOSITION */}
          <Section
            id="overview"
            title="Bridging the gap between hearing and comprehension"
            T={T}
            intro="Existing speech-to-text tools are built for corporate meetings—SpeakFlow is purpose-built for language acquisition."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Card T={T} className="flex flex-col justify-between">
                <div>
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${T.chip}`}>
                    <Sparkles className="h-3.5 w-3.5" style={{ color: T.dot }} /> Value Proposition
                  </span>
                  <h3 className="font-display mt-4 text-2xl font-semibold">Interactive learning from live speech</h3>
                  <p className={`mt-3 leading-relaxed ${T.muted}`}>
                    For language learners and educators who struggle with fast speech, unfamiliar accents, or code-switching,
                    SpeakFlow turns passive listening into active study through live bilingual transcripts, instant
                    vocabulary lookup, and inline note-taking.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Live Transcript", "Bilingual Translation", "Inline Vocabulary", "Teaching Notes"].map((tag) => (
                    <span key={tag} className={`rounded-full border px-3 py-1 text-xs ${T.chip}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </Card>

              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("overview-waveform.png")}
                alt="SpeakFlow real-time audio waveform and recording controls"
                caption="Minimalist audio capture bar featuring real-time waveform visualization, one-click recording toggle, and auto-scroll lock."
              />
            </div>
          </Section>

          {/* 03 COMPETITIVE ANALYSIS */}
          <Section
            id="competitors"
            title="Market & competitive analysis"
            T={T}
            intro="While productivity tools transcribe accurately, none provide built-in scaffolding for vocabulary retention or bilingual study."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {COMPETITORS.map((c) => (
                <Card T={T} key={c.name}>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold">{c.name}</h3>
                    <span className={`rounded-full border px-2.5 py-0.5 text-xs ${T.chip}`}>{c.tag}</span>
                  </div>
                  <p className={`mt-3 text-sm leading-relaxed ${T.muted}`}>
                    <strong className="font-semibold">Strengths:</strong> {c.strengths}
                  </p>
                  <p className={`mt-2 text-sm leading-relaxed ${T.muted}`}>
                    <strong className="font-semibold">Gap:</strong> {c.weaknesses}
                  </p>
                </Card>
              ))}
            </div>
          </Section>

          {/* 04 PERSONAS & SCENARIOS */}
          <Section
            id="personas"
            title="User personas & real-world scenarios"
            T={T}
            intro="Grounded in two primary user archetypes navigating academic lectures and multilingual workplaces."
          >
            <div className="grid gap-4 md:grid-cols-2">
              {PERSONAS.map((p) => (
                <Card T={T} key={p.name} className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onZoom && onZoom(asset(p.avatar), p.name)}
                        className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/20 transition hover:scale-105"
                      >
                        <img src={asset(p.avatar)} alt={p.name} className="h-full w-full object-cover" loading="lazy" />
                      </button>
                      <div>
                        <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                        <p className={`text-xs ${T.muted}`}>{p.role}</p>
                      </div>
                    </div>

                    <blockquote className="font-display mt-4 text-lg font-medium leading-snug" style={{ color: T.dot }}>
                      {p.quote}
                    </blockquote>

                    <p className={`mt-3 text-sm leading-relaxed ${T.muted}`}>
                      <strong className="font-semibold">Pain point:</strong> {p.pain}
                    </p>
                    <p className={`mt-2 text-sm leading-relaxed ${T.muted}`}>
                      <strong className="font-semibold">Scenario:</strong> {p.scenario}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </Section>

          {/* 05 DESIGN REQUIREMENTS */}
          <Section
            id="requirements"
            title="Functional & usability requirements"
            T={T}
            intro="Four core pillars guiding the interface architecture to minimize cognitive load during live listening."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {REQUIREMENTS.map((r) => (
                <Card T={T} key={r.t} className="flex gap-4">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${T.chip}`}>
                    <r.icon className="h-5 w-5" style={{ color: T.dot }} />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{r.t}</h3>
                    <p className={`mt-1 text-sm leading-relaxed ${T.muted}`}>{r.x}</p>
                  </div>
                </Card>
              ))}
            </div>
          </Section>

          {/* 06 USER FLOW & DESIGN PROCESS */}
          <Section
            id="process"
            title="User flow, sketches & wireframes"
            T={T}
            intro="From frictionless 5-step session capture to paper sketches and low-fidelity Figma wireframes."
          >
            <div className="space-y-4">
              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("user-flow.png")}
                alt="SpeakFlow user flow diagram from opening app to saving session"
                caption="End-to-end User Flow: Open SpeakFlow → Start Recording → AI Speech Recognition generates Live Transcript → Highlight Text & Add Note/Translate → Save to Session."
              />

              <div className="grid gap-4 md:grid-cols-3">
                <Fig
                  T={T}
                  onZoom={onZoom}
                  src={asset("sketch.jpg")}
                  alt="Initial paper sketches of SpeakFlow layout"
                  caption="01. Paper Sketches — Exploring the 3-panel layout, language switcher, and waveform placement."
                />
                <Fig
                  T={T}
                  onZoom={onZoom}
                  src={asset("wireframe-1.png")}
                  alt="Low fidelity wireframes for real-time transcription and highlight interaction"
                  caption="02. Wireframes (Core Flow) — Testing real-time transcription, inline highlight popovers, and note panels."
                />
                <Fig
                  T={T}
                  onZoom={onZoom}
                  src={asset("wireframe-2.png")}
                  alt="Low fidelity wireframes for bilingual mode and vocabulary panel"
                  caption="03. Wireframes (Study Modes) — Structuring bilingual translation, dictionary lookup, and session summaries."
                />
              </div>
            </div>
          </Section>

          {/* 07 HIGH-FIDELITY UI MOCKUPS */}
          <Section id="mockups" title="Mockups" T={T}
            intro="Six screens from the interactive prototype. Pick a screen below, and click the image to enlarge it.">
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1" role="tablist">
              {MOCKUPS.map((x, i) => (
                <button key={x.id} role="tab" aria-selected={mock === i} onClick={() => setMock(i)}
                  className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold backdrop-blur-md transition ${mock === i ? `${T.btn} ${T.onBtn} border-transparent` : T.ghost}`}>
                  {x.tab}
                </button>
              ))}
            </div>
            <div key={m.id} className="fade-in mt-5">
              <Fig T={T} onZoom={onZoom} src={asset(m.src)} alt={m.alt} />
              <div className="mt-5 max-w-2xl">
                <h3 className="font-display text-2xl font-semibold">{m.title}</h3>
                <p className={`mt-2 leading-relaxed ${T.muted}`}>{m.text}</p>
              </div>
            </div>
            <a href={META.figmaUrl} target="_blank" rel="noreferrer"
              className={`mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${T.btn}`}>
              Open the prototype in Figma <ArrowUpRight className="h-4 w-4" />
            </a>
          </Section>

          {/* 08 BUSINESS & IMPLEMENTATION */}
          <Section
            id="implementation"
            title="Technical architecture & business model"
            T={T}
            intro="Built for scalability with modern real-time web technologies and a freemium EdTech model."
          >
            <div className="grid gap-4 md:grid-cols-2">
              {TECH_STACK.map((block) => (
                <Card T={T} key={block.t}>
                  <h3 className="font-display text-xl font-semibold">{block.t}</h3>
                  <ul className={`mt-3 space-y-2 text-sm leading-relaxed ${T.muted}`}>
                    {block.items.map((it) => (
                      <li key={it} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ background: T.dot }}
                        />
                        {it}
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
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
