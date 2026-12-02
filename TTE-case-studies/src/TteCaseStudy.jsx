import React, { useEffect, useRef } from "react";
import { ArrowLeft, MapPin, Sparkles, Wallet, Receipt, Users, WifiOff, MessageCircle } from "lucide-react";
import CaseStudyShell, { Section, Card, Fig, Hero, goTo } from "./CaseStudyShell";
import ttePrototype from "../../src/TTE app.mp4";

/* ==========================================================================
   EDIT YOUR CONTENT HERE
   ========================================================================== */

const META = {
  title: "Time To Eat (TTE)",
  backHash: "#work", // where "Back to projects" goes on the landing page
  dot: { dark: "#fb923c", light: "#ea580c" }, // TTE orange for the active nav dot
};

const BASE = (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.BASE_URL) || "/";
const asset = (f) => `${BASE}tte/${f}`;

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "problems", label: "Problems" },
  { id: "market", label: "Market research" },
  { id: "audience", label: "Target audience" },
  { id: "features", label: "Key features" },
  { id: "requirements", label: "Requirements" },
  { id: "prototype", label: "Prototype" },
  { id: "mockups", label: "Mockups" },
];

const PROBLEMS = [
  { t: "High commission & delivery fees", x: "Restaurants lose significant profit margins to apps, while customers pay higher prices.", big: "20–35%", bigLabel: "of each order goes to the app as commission" },
  { t: "Inconsistent delivery times", x: "Users often experience delays, vague ETAs or cold food." },
  { t: "Limited personalization", x: "Current apps rarely learn from customer preferences beyond “recent orders.”" },
  { t: "Poor customer service", x: "Refunds and complaints take too long to resolve." },
  { t: "Opaque pricing", x: "Hidden fees, like small order fees and service charges, frustrate customers." },
  { t: "Low driver incentives", x: "Riders and drivers often feel underpaid, which leads to poor service quality." },
];

const AUDIENCE = [
  { t: "Busy professionals", age: "Age 22–40", x: "Need fast, reliable food delivery during work hours." },
  { t: "University students", age: "Age 18–25", x: "Price-sensitive. Look for budget meals and group discounts." },
  { t: "Families", age: "Age 30–50", x: "Prefer scheduled deliveries, family bundles and healthier options." },
  { t: "Health-conscious users", age: "All ages", x: "Want transparent nutritional info and diet-based filters such as vegan, keto and halal." },
];

const FEATURES = [
  { icon: MapPin, t: "Real-time tracking", x: "Accurate ETA updates." },
  { icon: Sparkles, t: "AI-based recommendations", x: "Based on order history and dietary preferences." },
  { icon: Wallet, t: "Flexible payment methods", x: "Cash, cards and e-wallets." },
  { icon: Receipt, t: "Split bill", x: "Friends can share payments directly in the app." },
  { icon: Users, t: "Group order", x: "Multiple people add items to a single order." },
  { icon: WifiOff, t: "Offline ordering mode", x: "Pre-set favourite meals can be ordered via SMS in low-internet zones." },
  { icon: MessageCircle, t: "In-app chat support", x: "Quick-resolution bots with human backup." },
];

const MODULES = [
  { t: "User module", items: ["Registration and login via email, phone or social media.", "Profile setup with preferences: diet, payment, delivery addresses.", "Order placement, tracking and history management."] },
  { t: "Restaurant module", items: ["Menu management: items, prices, availability.", "Order acceptance and preparation time updates.", "Analytics dashboard: sales, popular items."] },
  { t: "Delivery module", items: ["Rider app with optimized routes (GPS integration).", "Earnings and incentive tracking.", "SOS and emergency support for drivers."] },
  { t: "Admin module", items: ["Commission and pricing control.", "Dispute management and refunds.", "Analytics: customer trends, restaurant performance, delivery times."] },
];

/* ==========================================================================
   PAGE
   ========================================================================== */

function AutoVideo({ src, poster, T }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!v || reduce) return;
    const io = new IntersectionObserver(([e]) => { e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: 0.5 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <div className={`overflow-hidden rounded-3xl border backdrop-blur-md ${T.glass}`}>
      <video ref={ref} src={src} poster={poster} muted loop playsInline controls preload="metadata"
        className="block w-full bg-black" style={{ aspectRatio: "1468 / 1346" }} />
    </div>
  );
}

export default function TteCaseStudy() {
  return (
    <CaseStudyShell meta={META} nav={NAV}>
      {({ T, onZoom, back }) => (
        <>
          <Hero T={T} eyebrow="UX/UI case study" title="Time To Eat (TTE) app"
            subtitle="A food delivery app that puts fair prices, fast delivery and real personalization first."
            ctas={[{ label: "See the problems", to: "problems" }, { label: "Watch the prototype", to: "prototype" }]}
            meta={[["Role", "UX/UI Designer"], ["Platform", "Mobile app"], ["Type", "Main project"], ["Focus", "Research, UI, prototype"]]} // <- edit
            stats={[[PROBLEMS.length, "problems found"], [AUDIENCE.length, "audience groups"], [FEATURES.length, "key features"], [MODULES.length, "system modules"]]} />

          <Section id="problems" title="Problems with current delivery apps" T={T}
            intro="Delivery apps changed how people get meals, but customers, restaurants and riders all still run into the same six problems.">
            <div className="grid gap-4 md:grid-cols-3">
              {PROBLEMS.map((p, i) => (
                <Card T={T} key={p.t} className={p.big ? "md:col-span-2" : ""}>
                  {p.big && (
                    <div className="mb-4 flex items-baseline gap-3">
                      <span className="font-display text-5xl font-semibold" style={{ color: T.dot }}>{p.big}</span>
                      <span className={`text-sm ${T.muted}`}>{p.bigLabel}</span>
                    </div>
                  )}
                  <h3 className="font-display text-xl font-semibold">{p.t}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${T.muted}`}>{p.x}</p>
                </Card>
              ))}
            </div>
          </Section>

          <Section id="market" title="Market research" T={T}>
            <Card T={T}>
              <p className="max-w-3xl leading-relaxed">
                Apps such as Uber Eats, DoorDash and GrabFood have revolutionized how people access meals. Despite their success, they still face persistent problems.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["High delivery fees", "Delayed deliveries", "Limited personalization", "Weak loyalty systems"].map((c) => (
                  <span key={c} className={`rounded-full border px-3 py-1 text-sm ${T.chip}`}>{c}</span>
                ))}
              </div>
              <p className="font-display mt-6 max-w-3xl text-xl leading-snug">
                TTE aims to position itself as a customer-centric platform that prioritizes affordable, fast and personalized food delivery.
              </p>
            </Card>
          </Section>

          <Section id="audience" title="Target audience" T={T} intro="Four groups, each with a different reason to open a delivery app.">
            <div className="grid gap-4 sm:grid-cols-2">
              {AUDIENCE.map((a) => (
                <Card T={T} key={a.t}>
                  <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs ${T.chip}`}>{a.age}</span>
                  <h3 className="font-display mt-3 text-xl font-semibold">{a.t}</h3>
                  <p className={`mt-1.5 text-sm leading-relaxed ${T.muted}`}>{a.x}</p>
                </Card>
              ))}
            </div>
          </Section>

          <Section id="features" title="Key features" T={T}>
            <div className="grid gap-4 sm:grid-cols-2">
              {FEATURES.map((f, i) => (
                <Card T={T} key={f.t} className={`flex gap-4 ${i === FEATURES.length - 1 ? "sm:col-span-2" : ""}`}>
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${T.chip}`}>
                    <f.icon className="h-5 w-5" style={{ color: T.dot }} />
                  </span>
                  <div>
                    <h3 className="font-semibold">{f.t}</h3>
                    <p className={`mt-0.5 text-sm leading-relaxed ${T.muted}`}>{f.x}</p>
                  </div>
                </Card>
              ))}
            </div>
          </Section>

          <Section id="requirements" title="Functional requirements" T={T}
            intro="TTE is a system of four connected modules, not just a customer app.">
            <div className="grid gap-4 md:grid-cols-2">
              {MODULES.map((m) => (
                <Card T={T} key={m.t}>
                  <h3 className="font-display text-xl font-semibold">{m.t}</h3>
                  <ul className={`mt-3 space-y-2 text-sm leading-relaxed ${T.muted}`}>
                    {m.items.map((it) => (
                      <li key={it} className="flex gap-3">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: T.dot }} />
                        {it}
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </Section>

          <Section id="prototype" title="Prototype" T={T}
            intro="A walkthrough of the main screens: splash, sign-in, diet preferences, home, search and a dish page.">
            <AutoVideo T={T} src={ttePrototype} poster={asset("prototype-poster.jpg")} />
            <p className={`mt-3 text-sm ${T.muted}`}>Plays automatically while in view. Use the controls to pause or scrub.</p>
          </Section>

          <Section id="mockups" title="Mockups" T={T}>
            <Fig T={T} onZoom={onZoom} src={asset("mockup.jpg")} alt="TTE sign-in mockups"
              caption="The splash and sign-in screens: sign in, or sign up for 10% off the first order, with Gmail, Facebook and WhatsApp as quick options." />
            <div className="mt-10 flex flex-wrap gap-3">
              <button onClick={back} className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${T.btn}`}>
                <ArrowLeft className="h-4 w-4" /> Back to all projects
              </button>
              <button onClick={() => goTo("overview")} className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold backdrop-blur-md transition ${T.ghost}`}>
                Back to top
              </button>
            </div>
          </Section>
        </>
      )}
    </CaseStudyShell>
  );
}
