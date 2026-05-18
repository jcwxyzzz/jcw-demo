"use client";

import { startTransition, useDeferredValue, useState } from "react";
import styles from "./page.module.css";

type PanelId = "projects" | "archive" | "lab" | "notes";

type Panel = {
  id: PanelId;
  label: string;
  title: string;
  eyebrow: string;
  intro: string;
  stats: Array<{ label: string; value: string }>;
  cards: Array<{
    name: string;
    meta: string;
    summary: string;
    tags: string[];
  }>;
};

const panels: Panel[] = [
  {
    id: "projects",
    label: "Selected projects",
    eyebrow: "Live commissions",
    title: "Showreel-ready worlds for fashion, music, and spatial brands.",
    intro:
      "Three current story systems staged like a designer's latest cuts: cinematic surfaces, reactive type, and social-first motion baked into each direction.",
    stats: [
      { label: "Active clients", value: "06" },
      { label: "Launch windows", value: "Q2-Q4 2026" },
      { label: "Avg. sprint", value: "12 days" },
    ],
    cards: [
      {
        name: "Astra House",
        meta: "Luxury retail / Paris to Seoul",
        summary:
          "A modular campaign system with mirrored video planes, tactile nav cues, and a responsive showroom mode for launch events.",
        tags: ["Art direction", "Spatial web", "Motion language"],
      },
      {
        name: "Mono No.5",
        meta: "Independent music identity",
        summary:
          "A night-drive release experience with lyric fragments, backstage stills, and a listening-room lightbox that shifts by track mood.",
        tags: ["Digital cover", "Story pacing", "Immersive UI"],
      },
      {
        name: "Northline Objects",
        meta: "Furniture capsule drop",
        summary:
          "A material-led commerce prototype built around grain scans, sculptural typography, and drag-to-reveal product studies.",
        tags: ["Commerce concept", "3D framing", "Conversion UX"],
      },
    ],
  },
  {
    id: "archive",
    label: "Archive",
    eyebrow: "Past identities",
    title: "A living archive of campaigns, installations, and visual systems.",
    intro:
      "Older work stays accessible inside a controlled lightbox instead of pushing the shell into a long scroll. It reads like drawers in a physical studio.",
    stats: [
      { label: "Years indexed", value: "2019-2025" },
      { label: "Artifacts", value: "48" },
      { label: "Formats", value: "Print / Web / Space" },
    ],
    cards: [
      {
        name: "Signal Season 03",
        meta: "Editorial refresh",
        summary:
          "Designed a serial layout language that let each issue flex between interview, product, and photo essay without losing identity.",
        tags: ["Editorial systems", "Print-to-web", "Typography"],
      },
      {
        name: "Fieldwork Residency",
        meta: "Installation toolkit",
        summary:
          "Mapped projection cues, wall labels, and ambient wayfinding into one kit that local teams could re-stage in different galleries.",
        tags: ["Exhibition design", "Toolkit", "Environment"],
      },
      {
        name: "Cinder Athletics",
        meta: "Campaign ecosystem",
        summary:
          "Built a high-contrast campaign frame that kept athlete stories personal while scaling across paid, owned, and event media.",
        tags: ["Campaign systems", "Brand voice", "Launch support"],
      },
    ],
  },
  {
    id: "lab",
    label: "Lab",
    eyebrow: "Prototype room",
    title: "Interaction studies where materials, sound, and code get tested first.",
    intro:
      "The lab section keeps experimental work visible: quick loops, tactile nav ideas, and interfaces that feel authored rather than template-led.",
    stats: [
      { label: "Weekly drops", value: "02" },
      { label: "Mediums", value: "WebGL / Type / Film" },
      { label: "Open studies", value: "11" },
    ],
    cards: [
      {
        name: "Chrome Bloom",
        meta: "Reactive type study",
        summary:
          "A pressure-sensitive headline system that blooms under pointer velocity and settles into sharp editorial lockups.",
        tags: ["Type motion", "Interaction", "Frontend study"],
      },
      {
        name: "Soft Grid",
        meta: "Editorial layout engine",
        summary:
          "Tested nested scroll containers and snap-based sequencing to keep dense content cinematic inside compact panels.",
        tags: ["Layout logic", "UX prototype", "Content systems"],
      },
      {
        name: "Afterlight",
        meta: "Color and film test",
        summary:
          "Explored copper, bone, and electric blue palettes across image treatments to set the portfolio's 2026 art direction.",
        tags: ["Palette system", "Image treatment", "Moodboard"],
      },
    ],
  },
  {
    id: "notes",
    label: "Notes",
    eyebrow: "Process memo",
    title: "Short-form thoughts on pacing, materiality, and how interfaces should feel.",
    intro:
      "These notes are intentionally dummy content for now, but they define the voice of the studio and prove the shell can hold text-heavy material internally.",
    stats: [
      { label: "Memos queued", value: "09" },
      { label: "Reading time", value: "3-5 min" },
      { label: "Formats", value: "Essays / Logs / Captions" },
    ],
    cards: [
      {
        name: "Interfaces Need Atmosphere",
        meta: "Journal 01",
        summary:
          "A reminder that the frame around content matters as much as the content itself; space, color, and movement all carry narrative weight.",
        tags: ["Design writing", "Atmosphere", "Direction"],
      },
      {
        name: "Kill the Endless Homepage",
        meta: "Journal 02",
        summary:
          "An argument for contained navigation: less dead scrolling, more intentional reveals, and clearer scene changes inside the viewport.",
        tags: ["Product thinking", "Navigation", "Interaction"],
      },
      {
        name: "Texture as Navigation",
        meta: "Journal 03",
        summary:
          "Testing whether materials, blur, and contrast can guide attention faster than conventional UI chrome.",
        tags: ["UX concept", "Texture", "Visual systems"],
      },
    ],
  },
];

const reelFrames = [
  {
    title: "Campaign Worlds",
    caption: "Hero films, product arcs, and landing scenes composed like opening credits.",
  },
  {
    title: "Spatial Interfaces",
    caption: "Room-scale navigation patterns adapted for galleries, pop-ups, and showrooms.",
  },
  {
    title: "Motion-led Systems",
    caption: "Type, image, and UI motion working as one authored rhythm instead of separate layers.",
  },
];

const contactMoments = [
  "Available for autumn 2026 launches",
  "Based between Bangkok and remote studio sessions",
  "Open to visual systems, digital direction, and immersive product stories",
];

export default function Home() {
  const [activePanel, setActivePanel] = useState<PanelId>("projects");
  const deferredPanelId = useDeferredValue(activePanel);
  const panel = panels.find((entry) => entry.id === deferredPanelId) ?? panels[0];

  return (
    <div className={styles.page}>
      <div className={styles.auroraOne} />
      <div className={styles.auroraTwo} />
      <main className={styles.shell}>
        <section className={styles.stage}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Designer portfolio / 2026 preview</p>
            <div className={styles.headlineBlock}>
              <p className={styles.statusPill}>Interactive shell / dummy content loaded</p>
              <h1>Designing digital worlds that feel like trailers, not pages.</h1>
              <p className={styles.deck}>
                An art-forward portfolio concept with a locked full-screen shell,
                internal lightbox sections, and a showreel rhythm built for fast review.
              </p>
            </div>

            <div className={styles.heroMetrics}>
              <article>
                <span>Focus</span>
                <strong>Visual systems</strong>
              </article>
              <article>
                <span>Mode</span>
                <strong>Interactive direction</strong>
              </article>
              <article>
                <span>Output</span>
                <strong>Web, campaign, spatial</strong>
              </article>
            </div>

            <div className={styles.reelStrip}>
              {reelFrames.map((frame, index) => (
                <article key={frame.title} className={styles.reelCard}>
                  <span>{`0${index + 1}`}</span>
                  <h2>{frame.title}</h2>
                  <p>{frame.caption}</p>
                </article>
              ))}
            </div>

            <div className={styles.contactDock}>
              {contactMoments.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>

          <aside className={styles.lightbox}>
            <div className={styles.lightboxHeader}>
              <div>
                <p className={styles.panelLabel}>{panel.eyebrow}</p>
                <h2>{panel.label}</h2>
              </div>
              <p className={styles.lightboxHint}>Scroll inside this panel</p>
            </div>

            <nav className={styles.panelNav} aria-label="Portfolio sections">
              {panels.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  className={entry.id === activePanel ? styles.panelButtonActive : styles.panelButton}
                  onClick={() => {
                    startTransition(() => {
                      setActivePanel(entry.id);
                    });
                  }}
                >
                  <span>{entry.label}</span>
                  <small>{entry.eyebrow}</small>
                </button>
              ))}
            </nav>

            <div className={styles.lightboxBody}>
              <section className={styles.storyPanel}>
                <p className={styles.panelLabel}>{panel.eyebrow}</p>
                <h3>{panel.title}</h3>
                <p className={styles.panelIntro}>{panel.intro}</p>
              </section>

              <section className={styles.statsRow}>
                {panel.stats.map((item) => (
                  <article key={item.label} className={styles.statCard}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </article>
                ))}
              </section>

              <section className={styles.cardStack}>
                {panel.cards.map((card) => (
                  <article key={card.name} className={styles.detailCard}>
                    <div className={styles.cardHeading}>
                      <div>
                        <p className={styles.cardMeta}>{card.meta}</p>
                        <h4>{card.name}</h4>
                      </div>
                      <span className={styles.cardChip}>Open lightbox</span>
                    </div>
                    <p className={styles.cardSummary}>{card.summary}</p>
                    <div className={styles.tagRow}>
                      {card.tags.map((tag) => (
                        <span key={tag} className={styles.tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </section>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}
