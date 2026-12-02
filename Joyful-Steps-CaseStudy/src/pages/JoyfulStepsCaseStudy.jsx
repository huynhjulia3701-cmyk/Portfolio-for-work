import React from "react";
import {
  ArrowLeft,
  Sparkles,
  Heart,
  ShieldCheck,
  Compass,
  Users,
  Calendar,
  Ticket,
  HandHelping,
  Award,
  MessageSquare,
  Globe,
  Palette,
  Type,
  Layers,
} from "lucide-react";
import CaseStudyShell, { Section, Card, Fig, Hero } from "../../../TTE-case-studies/src/CaseStudyShell.jsx";

/* ==========================================================================
   EDIT YOUR CONTENT HERE
   Images are located in: /public/joyful-steps/
   ========================================================================== */

const BASE = (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.BASE_URL) || "/";
const asset = (f) => `${BASE.endsWith("/") ? BASE : `${BASE}/`}joyful-steps/${f}`;

const META = {
  title: "Joyful Steps — ACAPO Folklore Portugal",
  backHash: "#work", // where "Back to projects" goes on the landing page
  dot: { dark: "#34d399", light: "#008C5E" }, // Portugal Green (#008C5E)
};

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "values", label: "Values & voice" },
  { id: "identity", label: "Logo & visual system" },
  { id: "styleguide", label: "Color & typography" },
  { id: "features", label: "Platform features" },
  { id: "web-prototype", label: "Web prototype" },
  { id: "mobile-prototype", label: "Mobile prototype" },
  { id: "reflection", label: "Reflection" },
];

const VALUES = [
  {
    icon: ShieldCheck,
    t: "Heritage Preservation",
    x: "Documenting, protecting, and revitalizing Portugal's folk traditions with local communities, elders, and artists so songs, stories, and rituals endure.",
  },
  {
    icon: Compass,
    t: "Cultural Authenticity",
    x: "Respecting regional differences from Minho to the Azores and Madeira—presenting folklore true to its roots without cliché or stereotyping.",
  },
  {
    icon: Sparkles,
    t: "Creativity & Storytelling",
    x: "Blending tradition with contemporary design, performance, and digital media to tell emotionally resonant stories for modern audiences.",
  },
  {
    icon: Heart,
    t: "Community & Craftsmanship",
    x: "Collaborating with artisans, performers, and cultural associations to showcase the skill and human connection behind every costume and instrument.",
  },
];

const TONE = [
  {
    t: "Confident",
    x: "Grounded cultural guide with a clear point of view—assured and deeply respectful, never arrogant.",
  },
  {
    t: "Inspirational",
    x: "Inviting new generations to view folklore not as distant history, but as a living source of pride and identity.",
  },
  {
    t: "Approachable",
    x: "Warm, friendly, and inclusive—welcoming both lifelong community members and first-time festival visitors.",
  },
  {
    t: "Knowledgeable",
    x: "Translating well-researched history, symbols, and rituals into clear, accessible explanations.",
  },
];

const SWATCHES = [
  { name: "Portugal Green", hex: "#008C5E", role: "Primary · Tradition & Energy" },
  { name: "Crimson Red", hex: "#D62B2C", role: "Primary · Heritage & Festivity" },
  { name: "Parade Yellow", hex: "#F2EA37", role: "Accent · Warmth & Celebration" },
  { name: "Atlantic Blue", hex: "#4F5AA8", role: "Logo Accent · Movement & Depth" },
  { name: "Charcoal Black", hex: "#000000", role: "Typography & High Contrast" },
];

const PLATFORM_FEATURES = [
  {
    icon: Calendar,
    t: "Event Discovery",
    x: "Browse upcoming Portuguese festivals and ranchos folclóricos performances across Toronto, Mississauga, and BC with date, city, and type filters.",
  },
  {
    icon: Ticket,
    t: "Guest Ticketing & QR Check-In",
    x: "Purchase tickets directly on web or mobile, manage registered events in 'Your Events', and access scannable QR tickets offline.",
  },
  {
    icon: HandHelping,
    t: "Dual Guest / Volunteer Mode",
    x: "Toggle seamlessly between Participant and Volunteer mode in Profile to browse open roles (stage helper, info booth, usher) and track hours.",
  },
  {
    icon: Award,
    t: "Tiered Membership & Rewards",
    x: "Track community points toward Silver and Gold membership tiers, unlock event coupons, and view attendance/volunteer history.",
  },
  {
    icon: MessageSquare,
    t: "Event Channels & Live Chat",
    x: "Dedicated Registered and Volunteer group channels for Q&A, organizer updates, and post-event feedback.",
  },
  {
    icon: Globe,
    t: "Regional Cultural Hub",
    x: "Showcases ACAPO's regional clubs, festival photo/video archives, and local contact directories across Canada.",
  },
];

/* ==========================================================================
   PAGE
   ========================================================================== */

export default function JoyfulStepsCaseStudy() {
  return (
    <CaseStudyShell meta={META} nav={NAV}>
      {({ T, onZoom, back }) => (
        <>
          <Hero
            T={T}
            eyebrow="Branding, style guide & product prototype"
            title="Joyful Steps — Folklore Portugal"
            subtitle="Brand identity system, visual guidelines, and cross-platform event & community hub for ACAPO's Portuguese Folklore Clubs across Canada."
            ctas={[
              { label: "Explore brand identity", to: "identity" },
              { label: "View web & mobile UI", to: "web-prototype" },
            ]}
            meta={[
              ["Designer", "Julia Huynh"],
              ["Client / Org", "ACAPO · Folklore Portugal"],
              ["Regions", "Toronto, Mississauga, BC"],
              ["Deliverables", "Brand Guide, Logo, Web & App UI"],
            ]}
            stats={[
              ["3", "Canadian regions"],
              ["5", "brand colors"],
              ["6", "core platform modules"],
              ["2", "responsive platforms"],
            ]}
          />

          {/* 02 OVERVIEW */}
          <Section
            id="overview"
            title="Celebrating Portuguese folklore across Canada"
            T={T}
            intro="Bringing together ranchos folclóricos performers of all ages—from the vibrant dances of Minho to the soulful traditions of the Azores and Madeira."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Card T={T} className="flex flex-col justify-between">
                <div>
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${T.chip}`}>
                    <Sparkles className="h-3.5 w-3.5" style={{ color: T.dot }} /> Vision & Digital Ecosystem
                  </span>
                  <h3 className="font-display mt-4 text-2xl font-semibold">
                    Honouring heritage while speaking to modern lifestyles
                  </h3>
                  <p className={`mt-3 leading-relaxed ${T.muted}`}>
                    Affiliated with ACAPO, Portuguese Folklore Clubs across Toronto, Mississauga, and British Columbia
                    recreate rhythms, costumes, and stories passed down through generations. Joyful Steps unites a
                    festive visual identity with a centralized event, ticketing, and volunteer platform.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Brand Strategy", "Logo System", "Style Guide", "Web & Mobile Prototype"].map((tag) => (
                    <span key={tag} className={`rounded-full border px-3 py-1 text-xs ${T.chip}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </Card>

              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("prototype-mockup-laptop.jpg")}
                alt="Joyful Steps Folklore Portugal web platform displayed on laptop"
                caption="Joyful Steps web platform: connecting community members with upcoming Portuguese folklore festivals, tickets, and regional clubs."
              />
            </div>
          </Section>

          {/* 03 BRAND VALUES & TONE OF VOICE */}
          <Section
            id="values"
            title="Brand values & tone of voice"
            T={T}
            intro="Four core values and communication principles ensuring every touchpoint feels authentic, warm, and community-driven."
          >
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                {VALUES.map((v) => (
                  <Card T={T} key={v.t} className="flex gap-4">
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${T.chip}`}>
                      <v.icon className="h-5 w-5" style={{ color: T.dot }} />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold">{v.t}</h3>
                      <p className={`mt-1 text-sm leading-relaxed ${T.muted}`}>{v.x}</p>
                    </div>
                  </Card>
                ))}
              </div>

              <Card T={T}>
                <h3 className="font-display text-xl font-semibold">Tone of voice</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {TONE.map((item) => (
                    <div key={item.t} className={`rounded-2xl border p-4 ${T.chip}`}>
                      <p className="font-semibold" style={{ color: T.dot }}>
                        {item.t}
                      </p>
                      <p className={`mt-1.5 text-xs leading-relaxed ${T.muted}`}>{item.x}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </Section>

          {/* 04 LOGO & VISUAL SYSTEM */}
          <Section
            id="identity"
            title="Logo system & visual marks"
            T={T}
            intro="A stylized dancing figure built from flowing shapes in Portugal's national and parade colors, paired with the classic Plantagenet Cherokee serif wordmark."
          >
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <Fig
                  T={T}
                  onZoom={onZoom}
                  src={asset("logomark.jpg")}
                  alt="Joyful Steps primary dancing logomark and heritage emblem"
                  caption="Logomark & Heritage Emblem — Curved forms capture folk dance rhythm, movement, and cultural pride."
                />
                <Fig
                  T={T}
                  onZoom={onZoom}
                  src={asset("logo-general.jpg")}
                  alt="Joyful Steps logo variations, monochrome versions, and color specs"
                  caption="Logo Variations — Emblem, Primary Lockup, Text-only, Icon-only, and high-contrast Black/White versions."
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <Fig
                  T={T}
                  onZoom={onZoom}
                  src={asset("logo-lockup.jpg")}
                  alt="Joyful Steps primary logo lockup and clear space grid"
                  caption="Primary Lockup & Clear Space — Fixed spatial relationship between the dancing figure and wordmark."
                />
                <Fig
                  T={T}
                  onZoom={onZoom}
                  src={asset("logo-mockups.jpg")}
                  alt="Joyful Steps minimum size rules and embossed print mockups"
                  caption="Minimum Sizes & Print Mockups — Digital minimums (50px icon / 70px lockup) and debossed stationery applications."
                />
              </div>
            </div>
          </Section>

          {/* 05 COLOR & TYPOGRAPHY */}
          <Section
            id="styleguide"
            title="Color palette & typography scale"
            T={T}
            intro="High-contrast colors inspired by Portuguese parade posters paired with Playwrite PT script headlines and legible Inter UI typography."
          >
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {SWATCHES.map((s) => (
                  <Card T={T} key={s.hex} className="flex flex-col justify-between p-4">
                    <div
                      className="h-14 w-full rounded-xl border border-white/20 shadow-inner"
                      style={{ background: s.hex }}
                    />
                    <div className="mt-3">
                      <p className="font-semibold">{s.name}</p>
                      <p className="font-mono text-xs opacity-75">{s.hex}</p>
                      <p className={`mt-1 text-xs ${T.muted}`}>{s.role}</p>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <Fig
                  T={T}
                  onZoom={onZoom}
                  src={asset("color-guide.jpg")}
                  alt="Joyful Steps color style guide with CMYK, RGB, and tint ramps"
                  caption="Color Style Guide — Full 20%–100% tint scales for Green, Red, Yellow, and Neutrals ensuring outdoor readability."
                />
                <Fig
                  T={T}
                  onZoom={onZoom}
                  src={asset("type-scaling.jpg")}
                  alt="Joyful Steps typography scale featuring Playwrite PT and Inter"
                  caption="Typography Scale (1.25 ratio) — Expressive Playwrite PT script for festival headlines paired with clean Inter body copy."
                />
              </div>
            </div>
          </Section>

          {/* 06 PLATFORM FEATURES */}
          <Section
            id="features"
            title="Centralized event & volunteer platform"
            T={T}
            intro="Designed for both festival attendees and community volunteers across web and mobile."
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PLATFORM_FEATURES.map((f) => (
                <Card T={T} key={f.t}>
                  <span className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${T.chip}`}>
                    <f.icon className="h-5 w-5" style={{ color: T.dot }} />
                  </span>
                  <h3 className="font-display mt-4 text-lg font-semibold">{f.t}</h3>
                  <p className={`mt-1.5 text-sm leading-relaxed ${T.muted}`}>{f.x}</p>
                </Card>
              ))}
            </div>
          </Section>

          {/* 07 WEB PROTOTYPE */}
          <Section
            id="web-prototype"
            title="High-fidelity web prototype"
            T={T}
            intro="Click any screen board to inspect the end-to-end web experience—from festival discovery and QR ticket checkout to volunteer shift sign-up."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("hifi-web-overview.jpg")}
                alt="Joyful Steps Hi-Fi web screens from homepage to QR ticket page"
                caption="Web User Journey — Homepage, Sign In, Upcoming Events (May–August), Event Chat Channels, Your Events, QR Ticket, and Profile."
              />
              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("hifi-web-volunteer.jpg")}
                alt="Joyful Steps web volunteer mode switcher and role sign-up"
                caption="Volunteer Mode — Switching from Guest to Volunteer unlocks open festival roles, shift hours, and membership credits."
              />
              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("prototype-web-flow.jpg")}
                alt="Interactive web prototype screens inside laptop frames"
                caption="Interactive Web Flow — Desktop viewport walkthrough covering event registration, group channels, and QR ticket display."
              />
              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("prototype-web-feedback.jpg")}
                alt="Post-event participant feedback flow on web"
                caption="Post-Event Feedback Loop — Attendees earn +20 membership points by reviewing participated festivals."
              />
            </div>
          </Section>

          {/* 08 MOBILE PROTOTYPE & REFLECTION */}
          <Section
            id="mobile-prototype"
            title="High-fidelity mobile prototype"
            T={T}
            intro="Responsive mobile companion engineered for on-the-go QR ticket scanning, live event chat, and outdoor legibility."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("hifi-mobile-flow.jpg")}
                alt="Joyful Steps Hi-Fi mobile screens across 6 core views"
                caption="Mobile Hi-Fi Screens — Homepage, Sign In, Upcoming Events, Group Chat, QR Ticket Sold, and Volunteer Profile."
              />
              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("prototype-mobile-flow.jpg")}
                alt="Joyful Steps mobile prototype inside iPhone frames"
                caption="Interactive Mobile Prototype — Complete smartphone flow tailored for festival attendees and volunteers on site."
              />
            </div>
          </Section>

          <Section
            id="reflection"
            title="Design reflection"
            T={T}
          >
            <Card T={T}>
              <p className={`leading-relaxed ${T.muted}`}>
                Designing the brand identity, visual style guide, and cross-platform prototype for Folklore Portugal
                under ACAPO highlighted how cultural storytelling and functional UX reinforce each other. Starting from
                the joyful, communal movement of Portuguese folk dance shaped the flowing four-color logomark, while
                testing high-contrast color ramps and clear type hierarchies ensured event cards, volunteer schedules,
                and QR tickets remain effortlessly readable outdoors on mobile devices.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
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
            </Card>
          </Section>
        </>
      )}
    </CaseStudyShell>
  );
}
