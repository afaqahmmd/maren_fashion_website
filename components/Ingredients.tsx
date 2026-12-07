"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitReveal from "./SplitReveal";

gsap.registerPlugin(ScrollTrigger);

const ACTIVES = [
  {
    name: "Ceramide NP, AP & EOP",
    short: "Ceramides",
    pct: "3%",
    tone: "sand",
    body: "The three ceramides found naturally in your stratum corneum, in the 3:1:1 ratio skin uses to seal moisture in.",
    tag: "Barrier repair",
    atoms: 7,
  },
  {
    name: "Niacinamide",
    short: "Vitamin B3",
    pct: "5%",
    tone: "sage",
    body: "Signals skin to produce more of its own ceramides while visibly evening tone and refining texture.",
    tag: "Tone & texture",
    atoms: 5,
  },
  {
    name: "Olive Squalane",
    short: "Lipid",
    pct: "8%",
    tone: "clay",
    body: "A weightless, skin-identical oil that replenishes the lipids lost to sun, wind and over-cleansing.",
    tag: "Softness",
    atoms: 9,
  },
  {
    name: "Bakuchiol",
    short: "Retinol alternative",
    pct: "1%",
    tone: "ink",
    body: "A plant-derived renewal active with retinol-like results — gentle enough for every night, pregnancy-safe.",
    tag: "Renewal",
    atoms: 6,
  },
];

function Molecule({ atoms }: { atoms: number }) {
  const pts = Array.from({ length: atoms }).map((_, i) => {
    const a = (i / atoms) * Math.PI * 2;
    const r = i % 2 ? 70 : 110;
    return { x: 150 + Math.cos(a) * r, y: 150 + Math.sin(a) * r, r: i % 3 === 0 ? 14 : 8 };
  });
  return (
    <svg viewBox="0 0 300 300" className="ing-mol" aria-hidden>
      <circle cx="150" cy="150" r="128" className="mol-ring" />
      {pts.map((p, i) => {
        const n = pts[(i + 1) % pts.length];
        return <line key={`l${i}`} x1={p.x} y1={p.y} x2={n.x} y2={n.y} className="mol-bond" />;
      })}
      {pts.map((p, i) => (
        <line key={`c${i}`} x1="150" y1="150" x2={p.x} y2={p.y} className="mol-bond is-faint" />
      ))}
      <circle cx="150" cy="150" r="22" className="mol-core" />
      {pts.map((p, i) => (
        <circle key={`a${i}`} cx={p.x} cy={p.y} r={p.r} className="mol-atom" />
      ))}
    </svg>
  );
}

export default function Ingredients() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        const t = track.current!;
        const dist = () => t.scrollWidth - window.innerWidth;
        const scroll = gsap.to(t, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: ".ing-pin",
            start: "top top",
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>(".ing-card").forEach((card) => {
          gsap.fromTo(
            card.querySelector(".ing-mol"),
            { rotate: -60, scale: 0.7 },
            {
              rotate: 60,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: scroll,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        });
        gsap.to(".ing-progress i", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: ".ing-pin", start: "top top", end: () => `+=${dist()}`, scrub: true },
        });
      });
      mm.add("(max-width: 899px)", () => {
        gsap.utils.toArray<HTMLElement>(".ing-mol").forEach((m) =>
          gsap.fromTo(m, { rotate: -40 }, { rotate: 40, ease: "none", scrollTrigger: { trigger: m, scrub: true } })
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="actives" className="ingredients">
      <div className="ing-pin">
        <div ref={track} className="ing-track">
          <div className="ing-intro">
            <div className="section-label">
              <span>(02)</span>
              <span>Actives</span>
            </div>
            <SplitReveal as="h2" className="display" text={"Four actives.\n*Nothing* to hide."} />
            <p className="ing-intro-p">
              Every ingredient in Dew Theory earns its place. Each is dosed at the concentration clinically shown to
              work &mdash; no fairy-dusting, no fillers, no fragrance.
            </p>
            <span className="ing-hint hide-sm">Keep scrolling →</span>
          </div>
          {ACTIVES.map((a, i) => (
            <article key={a.name} className={`ing-card tone-${a.tone}`} data-cursor="Active">
              <div className="ing-top">
                <span className="ing-num">0{i + 1}</span>
                <span className="ing-tag">{a.tag}</span>
              </div>
              <Molecule atoms={a.atoms} />
              <div className="ing-pct">{a.pct}</div>
              <div className="ing-bottom">
                <small>{a.short}</small>
                <h3>{a.name}</h3>
                <p>{a.body}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="ing-progress hide-sm" aria-hidden>
          <i />
        </div>
      </div>
    </section>
  );
}
