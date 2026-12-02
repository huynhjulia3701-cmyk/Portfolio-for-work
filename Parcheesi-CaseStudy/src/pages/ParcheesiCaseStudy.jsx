import React from "react";
import {
  ArrowLeft,
  Dices,
  Shield,
  Users,
  Crown,
  Ruler,
  Package,
  Compass,
  Sparkles,
} from "lucide-react";
import CaseStudyShell, { Section, Card, Fig, Hero, goTo } from "../../../TTE-case-studies/src/CaseStudyShell";

/* ==========================================================================
   EDIT YOUR CONTENT HERE
   Images are located in: /public/parcheesi/
   ========================================================================== */

const BASE = (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.BASE_URL) || "/";
const asset = (f) => `${BASE}parcheesi/${f}`;

const META = {
  title: "Harry Potter Parcheesi",
  backHash: "#work", // where "Back to projects" goes on the landing page
  dot: { dark: "#facc15", light: "#ca8a04" }, // Hogwarts Gold for the active nav dot
};

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "inspiration", label: "Inspiration" },
  { id: "gameplay", label: "How to play" },
  { id: "houses", label: "Hogwarts houses" },
  { id: "components", label: "Components" },
  { id: "board", label: "Board design" },
  { id: "renders", label: "3D renders" },
];

const RULES = [
  {
    t: "4-Player Race",
    x: "Parcheesi is a competitive race between four players, where each player commands four pawns starting inside their respective home base.",
    icon: Users,
  },
  {
    t: "Dice Movement",
    x: "Players roll two standard 6-sided cube dice (1–6 steps) to leave their starting blank circle and advance forward along the perimeter track.",
    icon: Dices,
  },
  {
    t: "Path to the Center",
    x: "Pawns travel a full lap around the board before turning into their house-colored home stretch toward the center sanctuary.",
    icon: Compass,
  },
  {
    t: "Victory Condition",
    x: "The first player to successfully navigate all four of their pawns into the center square wins the match.",
    icon: Crown,
  },
];

const HOUSES = [
  {
    name: "Gryffindor",
    color: "#991b1b",
    badge: "Crimson & Gold",
    banner: "banner-gryffindor.png",
    x: "Top-left quadrant featuring the Gryffindor lion crest, deep crimson home track, and warm sunset castle backdrop.",
  },
  {
    name: "Slytherin",
    color: "#166534",
    badge: "Emerald & Silver",
    banner: "banner-slytherin.png",
    x: "Top-right quadrant featuring the Slytherin serpent crest, emerald home track, and moonlit starry sky backdrop.",
  },
  {
    name: "Ravenclaw",
    color: "#1e40af",
    badge: "Sapphire & Bronze",
    banner: "banner-ravenclaw.png",
    x: "Bottom-left quadrant featuring the Ravenclaw eagle crest, deep blue home track, and misty lakeside backdrop.",
  },
  {
    name: "Hufflepuff",
    color: "#ca8a04",
    badge: "Gold & Black",
    banner: "banner-hufflepuff.png",
    x: "Bottom-right quadrant featuring the Hufflepuff badger crest, golden-ochre home track, and torch-lit courtyard backdrop.",
  },
];

const COMPONENTS = [
  {
    icon: Ruler,
    t: "Game Board (42 × 42 cm)",
    x: "Square foldable board layout with four Hogwarts house quadrants, circular perimeter spaces, and color-coded home paths.",
  },
  {
    icon: Shield,
    t: "16 Custom Pawns (4 per house)",
    x: "Glossy turned-style playing pieces color-matched to Gryffindor (red), Slytherin (green), Ravenclaw (blue), and Hufflepuff (yellow).",
  },
  {
    icon: Dices,
    t: "2 Cube Dice (1–6 steps)",
    x: "Pair of six-sided dice used on every turn to determine pawn deployment and step progression around the track.",
  },
  {
    icon: Package,
    t: "Collector's Game Box",
    x: "Matte black rigid packaging emblazoned with the Hogwarts crest and custom wizarding typography.",
  },
];

/* ==========================================================================
   PAGE
   ========================================================================== */

export default function ParcheesiCaseStudy() {
  return (
    <CaseStudyShell meta={META} nav={NAV}>
      {({ T, onZoom, back }) => (
        <>
          <Hero
            T={T}
            eyebrow="Board game & 3D product design"
            title="Harry Potter Parcheesi"
            subtitle="A wizarding-world reimagining of the classic cross-and-circle race game, pairing Hogwarts house rivalry with custom 3D-modeled pieces and packaging."
            ctas={[
              { label: "See the rules", to: "gameplay" },
              { label: "View 3D renders", to: "renders" },
            ]}
            meta={[
              ["Designer", "Maya Huynh"],
              ["Theme", "Harry Potter"],
              ["Dimensions", "42 × 42 cm"],
              ["Focus", "Board, 3D Assets, Packaging"],
            ]}
            stats={[
              ["4", "Hogwarts houses"],
              ["16", "custom pawns"],
              ["42cm", "square board"],
              ["2", "six-sided dice"],
            ]}
          />

          {/* 02 INSPIRATION */}
          <Section
            id="inspiration"
            title="Concept & wizarding inspiration"
            T={T}
            intro="Translating the classic tabletop mechanics of Parcheesi into the competitive atmosphere of the Hogwarts House Cup."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Card T={T} className="flex flex-col justify-between">
                <div>
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${T.chip}`}>
                    <Sparkles className="h-3.5 w-3.5" style={{ color: T.dot }} /> Classic Meets Wizarding World
                  </span>
                  <h3 className="font-display mt-4 text-2xl font-semibold">Reimagining traditional Parcheesi</h3>
                  <p className={`mt-3 leading-relaxed ${T.muted}`}>
                    Traditional Parcheesi divides the board into four neutral primary colors. By anchoring each corner
                    to one of the four Hogwarts houses—Gryffindor, Slytherin, Ravenclaw, and Hufflepuff—every race
                    becomes a themed battle for house pride.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["42 × 42 cm Board", "House Rivalry", "3D Rendered Assets", "Custom Packaging"].map((tag) => (
                    <span key={tag} className={`rounded-full border px-3 py-1 text-xs ${T.chip}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </Card>

              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("final-render.jpg")}
                alt="3D render of the Harry Potter Parcheesi board, game box, pawns, and dice"
                caption="Complete 3D tabletop set featuring the custom Hogwarts game box, 42 × 42 cm board, four house pawns, and pair of dice."
              />
            </div>
          </Section>

          {/* 03 HOW TO PLAY */}
          <Section
            id="gameplay"
            title="How to play"
            T={T}
            intro="Fast-paced tactical movement where players race all four of their pawns from their starting circle to the center."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {RULES.map((r, i) => (
                <Card T={T} key={r.t} className="flex gap-4">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${T.chip}`}>
                    <r.icon className="h-5 w-5" style={{ color: T.dot }} />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-semibold ${T.muted}`}>0{i + 1}</span>
                      <h3 className="font-display text-xl font-semibold">{r.t}</h3>
                    </div>
                    <p className={`mt-1.5 text-sm leading-relaxed ${T.muted}`}>{r.x}</p>
                  </div>
                </Card>
              ))}
            </div>
          </Section>

          {/* 04 HOGWARTS HOUSES */}
          <Section
            id="houses"
            title="The four Hogwarts houses"
            T={T}
            intro="Each player represents one house with four matching pawns, a custom crest banner, and a dedicated home runway."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {HOUSES.map((h) => (
                <Card T={T} key={h.name} className="flex items-start gap-4">
                  <button
                    type="button"
                    onClick={() => onZoom && onZoom(asset(h.banner), `${h.name} house banner`)}
                    className="shrink-0 overflow-hidden rounded-xl transition hover:scale-105"
                    title={`Click to zoom ${h.name} banner`}
                  >
                    <img
                      src={asset(h.banner)}
                      alt={`${h.name} house banner`}
                      className="h-28 w-14 object-contain"
                      loading="lazy"
                    />
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs ${T.chip}`}>
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: h.color }} />
                        {h.badge}
                      </span>
                      <span className={`text-xs ${T.muted}`}>4 Pawns</span>
                    </div>
                    <h3 className="font-display mt-3 text-xl font-semibold">{h.name}</h3>
                    <p className={`mt-1.5 text-sm leading-relaxed ${T.muted}`}>{h.x}</p>
                  </div>
                </Card>
              ))}
            </div>
          </Section>

          {/* 05 COMPONENTS */}
          <Section
            id="components"
            title="Game components"
            T={T}
            intro="Everything included inside the collector's box for a complete 4-player match."
          >
            <div className="grid gap-4 md:grid-cols-3">
              <div className="grid gap-4 sm:grid-cols-2 md:col-span-2">
                {COMPONENTS.map((c) => (
                  <Card T={T} key={c.t} className="flex gap-4">
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${T.chip}`}>
                      <c.icon className="h-5 w-5" style={{ color: T.dot }} />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold">{c.t}</h3>
                      <p className={`mt-1.5 text-sm leading-relaxed ${T.muted}`}>{c.x}</p>
                    </div>
                  </Card>
                ))}
              </div>
              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("dice-set.jpg")}
                alt="Wizarding style black and gold dice concept"
                caption="Gold-embossed wizarding dice inspiration (1–6 step cube dice used for gameplay)."
              />
            </div>
          </Section>

          {/* 06 BOARD DESIGN */}
          <Section
            id="board"
            title="Game board architecture (42 × 42 cm)"
            T={T}
            intro="Top-down graphic layout uniting atmospheric Hogwarts castle illustrations with clear circular pathing."
          >
            <Fig
              T={T}
              onZoom={onZoom}
              src={asset("game-board.jpg")}
              alt="Top-down graphic layout of the 42x42 cm Harry Potter Parcheesi board"
              caption="Top-down 42 × 42 cm board artwork: four diagonal house banners frame the Hogwarts castle, connected by circular perimeter tracks, starting blank circles, and color-coded home ladders."
            />
          </Section>

          {/* 07 3D RENDERS & PACKAGING */}
          <Section
            id="renders"
            title="Packaging & 3D product renders"
            T={T}
            intro="Click any visual to inspect the box typography, 3D pawn materials, and tabletop lighting."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("game-box.jpg")}
                alt="Harry Potter Parcheesi collector box design"
                caption="Retail box concept featuring matte black finishes, the golden Hogwarts crest, and Harry Potter Parcheesi title lettering."
              />
              <Fig
                T={T}
                onZoom={onZoom}
                src={asset("final-render.jpg")}
                alt="Final 3D render of Harry Potter Parcheesi set"
                caption="Final studio render showcasing the four glossy house pawns, two six-sided dice, unfolded board, and collector's box."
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
