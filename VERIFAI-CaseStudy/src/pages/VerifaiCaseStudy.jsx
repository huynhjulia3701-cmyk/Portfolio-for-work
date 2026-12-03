import React from "react";
import {
  ArrowLeft,
  ShieldCheck,
  Users,
  Trophy,
  MessageSquarePlus,
  GraduationCap,
  HeartHandshake,
  Sparkles,
  AlertTriangle,
  Layers,
  Smartphone,
} from "lucide-react";
import CaseStudyShell, { Section, Card, Fig, Hero, goTo } from "../../../TTE-case-studies/src/CaseStudyShell.jsx";

/* ==========================================================================
   EDIT YOUR CONTENT HERE
   Images are located in: /public/verifai/
   ========================================================================== */

const BASE = import.meta.env.BASE_URL;
const asset = (file) => `${BASE.endsWith("/") ? BASE : `${BASE}/`}verifai/${file}`;

const META = {
  title: "VERIFAI",
  backHash: "#work", // where "Back to projects" goes on the landing page
  dot: { dark: "#735DEF", light: "#481AD7" }, // VERIFAI Primary Violet
};

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "The problem" },
  { id: "personas", label: "Personas & journeys" },
  { id: "epics", label: "Epics & MVP" },
  { id: "architecture", label: "Site map & wireframes" },
  { id: "styleguide", label: "Style guide" },
  { id: "prototype", label: "Hi-Fi screens" },
];

const PROBLEM_STATS = [
  {
    big: "45%",
    label: "less likely to question manipulated visuals among older adults",
    source: "2024 Oxford Internet Institute report",
  },
  {
    big: "2×",
    label: "more likely to share manipulated visuals online",
    source: "2024 Oxford Internet Institute report",
  },
  {
    big: "61%",
    label: "social media adoption among adults over 60 (up from 27% in 2015)",
    source: "Pew Research Center, 2023",
  },
];

const PERSONAS = [
  {
    name: "Mark Solis",
    role: "51 y.o. · Project Manager (Mississauga, ON)",
    avatar: "persona-mark.jpg",
    journey: "journey-mark.jpg",
    quote: "“I'd like to stay connected online but I'm confused on what's real or not.”",
    pain: "Finds it time-consuming to verify suspicious posts alone, feels overwhelmed by conflicting news, and prefers not to rely on his kids for help.",
    goal: "Wants credible sources, a reputable community to fact-check with, and a way to raise awareness against AI misinformation.",
  },
  {
    name: "Joana Gomes",
    role: "65 y.o. · Seamstress (Whitby, ON)",
    avatar: "persona-joana.png",
    journey: "journey-joana.jpg",
    quote: "“I share things that are important to me, I wanna be sure I'm sharing the truth.”",
    pain: "Feels anxious and embarrassed after unknowingly sharing fake news, and hesitates to ask basic AI questions on hostile forums.",
    goal: "Seeks a safe, non-judgmental community with gentle streaks and badges to build confidence spotting AI content.",
  },
  {
    name: "Raymond Carter",
    role: "70 y.o. · Semi-Retired College Teacher (Hamilton, ON)",
    avatar: "persona-raymond.jpg",
    journey: "journey-raymond.jpg",
    quote: "“I want less noise and panic in my feeds. Just show me content that's human, reliable, and not emotionally manipulative.”",
    pain: "Feels mentally drained by doom-scrolling through sensational AI-boosted clips and clickbait across Reddit and YouTube.",
    goal: "Wants clear AI/human content indicators, bite-sized quizzes, and calm digital hygiene habits.",
  },
];

const EPICS = [
  {
    icon: Users,
    num: "Epic 01",
    t: "User Accounts & Safety",
    x: "Guided onboarding to select interests and accessibility options, semi-private profile controls, tier levels, badges, and block/report tools.",
  },
  {
    icon: Trophy,
    num: "Epic 02",
    t: "Reputation & Gamification",
    x: "Point-based reward system featuring contribution points, daily streaks, course verifications, badges, and a public leaderboard.",
  },
  {
    icon: MessageSquarePlus,
    num: "Epic 03",
    t: "Create & Fact-Check Posts",
    x: "Upload suspicious screenshots, videos, links, or voice notes with topic tags and visibility controls to ask the community for verification.",
  },
  {
    icon: GraduationCap,
    num: "Epic 04",
    t: "Interactive AI Learning",
    x: "Structured beginner-friendly courses with progress bars, completion rewards, and interactive minigames like Odd 1 Out and Misinformation Maze.",
  },
  {
    icon: HeartHandshake,
    num: "Epic 05",
    t: "Community Engagement",
    x: "Upvote/downvote credibility signals, threaded discussions, @mentions, multimedia replies, and cross-platform sharing.",
  },
];

const HIFI_GROUPS = [
  {
    heading: "Onboarding & Personalization",
    screens: [
      { src: "hifi-onboarding-welcome.png", alt: "VERIFAI welcome screen with mascot", cap: "Welcome — Introducing the VERIFAI detective mascot and digital literacy mission." },
      { src: "hifi-onboarding-signin.png", alt: "VERIFAI sign in screen", cap: "Sign In — Email/phone login alongside quick Gmail, Facebook, and WhatsApp access." },
      { src: "hifi-onboarding-modules.png", alt: "Onboarding learning modules preview", cap: "Guided Tour — Highlighting bite-sized AI awareness modules." },
      { src: "hifi-onboarding-forums.png", alt: "Onboarding forums preview", cap: "Community Intro — Connecting with peers to verify suspicious content." },
      { src: "hifi-onboarding-goals.png", alt: "Goal selection onboarding screen", cap: "Goal Setup — Tailoring experience around misinformation, AI tools, or fact-checking." },
      { src: "hifi-onboarding-topics.png", alt: "Topic interest selection screen", cap: "Topic Interests — Customizing feeds with Digital Literacy, Deepfakes, and Online Safety." },
    ],
  },
  {
    heading: "Home Feed, Forum & Verification Threads",
    screens: [
      { src: "hifi-home.png", alt: "VERIFAI home dashboard screen", cap: "Home Dashboard — Quick resume cards ('Jump back in'), search, and personalized 'For You' feed." },
      { src: "hifi-menu.png", alt: "VERIFAI navigation drawer", cap: "Side Menu — One-tap access to Community, Leaderboard, Saved posts, Games, and Language." },
      { src: "hifi-notifications.png", alt: "VERIFAI notifications screen", cap: "Notifications — Alerts for thread replies, @mentions, course reminders, and new followers." },
      { src: "hifi-forum.png", alt: "VERIFAI discussions forum screen", cap: "Discussion Forum — Popular topics, keyword search, and community fact-check requests." },
      { src: "hifi-discussion-thread.png", alt: "VERIFAI fact-check thread detail screen", cap: "Fact-Check Thread — Community members upvote reliable explanations and debunk chain messages." },
      { src: "hifi-create-post.png", alt: "VERIFAI create a post screen", cap: "Create a Post — Upload suspicious screenshots, links, or videos under specific topics." },
    ],
  },
  {
    heading: "Courses, Minigames & Reputation",
    screens: [
      { src: "hifi-courses.png", alt: "VERIFAI courses and minigames hub", cap: "Learn Hub — Track active courses alongside interactive games (Odd 1 Out, Misinformation Maze)." },
      { src: "hifi-module-detail.png", alt: "VERIFAI Module 1 Introduction to AI screen", cap: "Course Syllabus — Clear lesson breakdown (12 lessons, 5 quizzes, 3 hours) with progress tracking." },
      { src: "hifi-minigame-odd1out.png", alt: "Odd 1 Out AI image detection game screen", cap: "Odd 1 Out Minigame — Practice spotting AI-generated visuals in a 20-round visual challenge." },
      { src: "hifi-leaderboard.png", alt: "VERIFAI daily leaderboard screen", cap: "Leaderboard — Daily, monthly, and all-time rankings rewarding helpful community contributors." },
      { src: "hifi-streak-badge.png", alt: "3 Day Streak badge unlock modal", cap: "Streaks & Badges — Gentle positive reinforcement celebrating 3-day learning streaks." },
      { src: "hifi-profile.png", alt: "VERIFAI user profile and badges screen", cap: "User Profile — Showcase earned badges, posts, comments, and community reputation." },
    ],
  },
];

/* ==========================================================================
   PAGE
   ========================================================================== */

export default function VerifaiCaseStudy() {
  return (
    <CaseStudyShell meta={META} nav={NAV}>
      {({ T, onZoom, back }) => (
        <>
          <Hero
            T={T}
            eyebrow="Mobile product design · Communicating Design"
            title="VERIFAI"
            subtitle="A social learning mobile app that empowers older adults and everyday users to recognize AI-generated misinformation through interactive courses, minigames, and a supportive fact-checking community."
            ctas={[
              { label: "Explore Hi-Fi screens", to: "prototype" },
              { label: "See user research", to: "personas" },
            ]}
            meta={[
              ["Team", "Khujasta, Maxine, Julia, Doyun, Qateel"],
              ["Timeline", "Dec 2025"],
              ["Platform", "iOS Mobile App"],
              ["Focus", "UX Research, IA, Figma Prototype"],
            ]}
            stats={[
              ["45%", "less likely to question fakes"],
              ["3", "user personas"],
              ["5", "core product epics"],
              ["18", "Hi-Fi mobile screens"],
            ]}
          />

          {/* 02 OVERVIEW & THE PROBLEM */}
          <Section
            id="problem"
            title="Closing the AI literacy gap for older adults"
            T={T}
            intro="While smartphone and social media adoption among adults over 60 has surged, digital literacy tools have lagged behind the rapid rise of generative AI."
          >
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                {PROBLEM_STATS.map((s) => (
                  <Card T={T} key={s.big} className="flex flex-col justify-between">
                    <div>
                      <span className="font-display text-4xl font-semibold" style={{ color: T.dot }}>
                        {s.big}
                      </span>
                      <p className="mt-2 font-medium leading-snug">{s.label}</p>
                    </div>
                    <p className={`mt-4 text-xs ${T.muted}`}>{s.source}</p>
                  </Card>
                ))}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <Card T={T} className="flex flex-col justify-between">
                  <div>
                    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${T.chip}`}>
                      <Sparkles className="h-3.5 w-3.5" style={{ color: T.dot }} /> Our Response · MVP Goal
                    </span>
                    <h3 className="font-display mt-4 text-2xl font-semibold">
                      Social learning meets community fact-checking
                    </h3>
                    <p className={`mt-3 leading-relaxed ${T.muted}`}>
                      VERIFAI combines structured, non-intimidating courses and visual minigames with a moderated
                      discussion forum. Users learn to spot signs of AI-generated content, verify suspicious posts
                      without fear of judgment, and build responsible sharing habits.
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Identify AI Signs", "Self-Check Tools", "Guided Courses", "Safe Community", "Gamified Streaks"].map(
                      (tag) => (
                        <span key={tag} className={`rounded-full border px-3 py-1 text-xs ${T.chip}`}>
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </Card>

                <Fig
                  T={T}
                  onZoom={onZoom}
                  src={asset("mascot-welcome.jpg")}
                  alt="VERIFAI welcome screen mockup with detective robot mascot"
                  caption="Introducing VERIFAI: approachable visual identity anchored by a friendly detective mascot designed to reduce tech anxiety."
                />
              </div>
            </div>
          </Section>

          {/* 03 PERSONAS & JOURNEY MAPS */}
          <Section
            id="personas"
            title="User personas & journey maps"
            T={T}
            intro="Three research personas representing distinct attitudes toward online misinformation, from cautious professionals to older adults seeking a calmer, safer internet."
          >
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                {PERSONAS.map((p) => (
                  <Card T={T} key={p.name} className="flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3.5">
                        <button
                          type="button"
                          onClick={() => onZoom && onZoom(asset(p.avatar), p.name)}
                          className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-white/20 transition hover:scale-105"
                        >
                          <img src={asset(p.avatar)} alt={p.name} className="h-full w-full object-cover" loading="lazy" />
                        </button>
                        <div>
                          <h3 className="font-display text-lg font-semibold">{p.name}</h3>
                          <p className={`text-xs ${T.muted}`}>{p.role}</p>
                        </div>
                      </div>

                      <blockquote className="font-display mt-4 text-base font-medium leading-snug" style={{ color: T.dot }}>
                        {p.quote}
                      </blockquote>

                      <p className={`mt-3 text-sm leading-relaxed ${T.muted}`}>
                        <strong className="font-semibold">Pain point:</strong> {p.pain}
                      </p>
                      <p className={`mt-2 text-sm leading-relaxed ${T.muted}`}>
                        <strong className="font-semibold">Goal:</strong> {p.goal}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {PERSONAS.map((p) => (
                  <Fig
                    key={p.journey}
                    T={T}
                    onZoom={onZoom}
                    src={asset(p.journey)}
                    alt={`${p.name} user journey map across 5 stages`}
                    caption={`${p.name} Journey Map — Awareness → Exploration → Solution → Retention → Advocacy.`}
                  />
                ))}
              </div>
            </div>
          </Section>

          {/* 04 EPICS & MVP FEATURES */}
          <Section
            id="epics"
            title="Product epics & MVP architecture"
            T={T}
            intro="Five core functional epics translating user pain points into an accessible, mobile-first learning and verification ecosystem."
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {EPICS.map((e) => (
                <Card T={T} key={e.t}>
                  <div className="flex items-center justify-between">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${T.chip}`}>
                      <e.icon className="h-5 w-5" style={{ color: T.dot }} />
                    </span>
                    <span className={`rounded-full border px-2.5 py-0.5 text-xs ${T.chip}`}>{e.num}</span>
                  </div>
                  <h3 className="font-display mt-4 text-xl font-semibold">{e.t}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${T.muted}`}>{e.x}</p>
                </Card>
              ))}
            </div>
          </Section>

          {/* 05 INFORMATION ARCHITECTURE & WIREFRAMES */}
          <Section
            id="architecture"
            title="Site map & wireframing progression"
            T={T}
            intro="Structuring six core app hubs—Onboarding, Home, Create, Forum, Learn, and Account—from low-fidelity flows to mid-fidelity layouts."
          >
            <div className="space-y-4">
              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("Sitemap 1.png")}
                alt="VERIFAI full information architecture site map"
                caption="Complete Site Map — Connecting Onboarding, Home Feed, Post Creation, Discussion Forum, Gamified Learning, and Profile/Notifications."
              />

              <div className="grid gap-4 md:grid-cols-2">
                <Fig
                  T={T}
                  onZoom={onZoom}
                  src={asset("lofi-wireframes.jpg")}
                  alt="VERIFAI low-fidelity wireframes"
                  caption="Low-Fidelity Wireframes — Early structural exploration of navigation tabs, card density, and feed hierarchy."
                />
                <Fig
                  T={T}
                  onZoom={onZoom}
                  src={asset("midfi-wireframes.jpg")}
                  alt="VERIFAI mid-fidelity wireframes"
                  caption="Mid-Fidelity Wireframes — Refining thread replies, leaderboard rankings, course modules, and post creation flows."
                />
              </div>
            </div>
          </Section>

          {/* 06 STYLE GUIDE */}
          <Section
            id="styleguide"
            title="Design system & style guide"
            T={T}
            intro="High-contrast typography (DM Sans & Inter) paired with approachable violet tones (#481AD7, #735DEF) for clarity and warmth."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("styleguide-colors-type.jpg")}
                alt="VERIFAI color palette and typography scale"
                caption="Color & Typography — Primary #481AD7 & Secondary #735DEF paired with DM Sans headings and legible Inter body text."
              />
              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("styleguide-components.jpg")}
                alt="VERIFAI UI components and navigation bar library"
                caption="UI Components — Reusable post cards, topic pills, voting controls, search bars, and bottom navigation states."
              />
            </div>
          </Section>

          {/* 07 HIGH-FIDELITY PROTOTYPE */}
          <Section
            id="prototype"
            title="High-fidelity mobile screens"
            T={T}
            intro="Click any screen to inspect the full interactive mobile prototype across onboarding, community fact-checking, and AI literacy games."
          >
            <div className="space-y-10">
              {HIFI_GROUPS.map((group) => (
                <div key={group.heading}>
                  <h3 className="font-display mb-4 text-xl font-semibold">{group.heading}</h3>
                  <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                    {group.screens.map((s) => (
                      <Fig key={s.src} T={T} onZoom={onZoom} src={asset(s.src)} alt={s.alt} caption={s.cap} />
                    ))}
                  </div>
                </div>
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
