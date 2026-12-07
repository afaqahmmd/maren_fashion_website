"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Bottle from "./Bottle";
import SplitReveal from "./SplitReveal";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    t: "Cleanse, leave damp",
    when: "Morning & night",
    d: "Wash with lukewarm water and a gentle cleanser. Pat — don’t dry — your face. Ceramides bind best to skin that’s still holding water.",
  },
  {
    t: "Press three drops",
    when: "30 seconds",
    d: "Warm three drops between your fingertips and press into cheeks, forehead and neck. No rubbing; the serum absorbs in under a minute.",
  },
  {
    t: "Seal it in",
    when: "Every time",
    d: "Follow with your moisturiser, and SPF in the morning. Within seven days, your skin holds on to more of what you give it.",
  },
];

export default function Ritual() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".rt-step").forEach((step, i) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
      gsap.to(".rt-ring", {
        rotate: 360,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // drops fall each time a step becomes active
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".rt-fall",
        { y: -40, opacity: 0, scale: 0.6 },
        { y: 120, opacity: 1, scale: 1, duration: 1.1, ease: "power2.in", stagger: 0.18 }
      );
      gsap.fromTo(".rt-num-inner", { yPercent: 100 }, { yPercent: 0, duration: 0.9, ease: "expo.out" });
    }, root);
    return () => ctx.revert();
  }, [active]);

  return (
    <section ref={root} id="ritual" className="ritual section">
      <div className="rt-head">
        <div className="section-label">
          <span>(03)</span>
          <span>The ritual</span>
        </div>
        <SplitReveal as="h2" className="display" text={"Thirty seconds,\ntwice a *day.*"} />
      </div>

      <div className="rt-grid">
        <div className="rt-visual">
          <div className={`rt-stage stage-${active}`}>
            <svg viewBox="0 0 400 400" className="rt-ring" aria-hidden>
              <defs>
                <path id="rt-circle" d="M200,200 m-170,0 a170,170 0 1,1 340,0 a170,170 0 1,1 -340,0" />
              </defs>
              <text>
                <textPath href="#rt-circle" textLength="1060" lengthAdjust="spacing">
                  Morning ✦ Evening ✦ Always ✦ Morning ✦ Evening ✦ Always ✦
                </textPath>
              </text>
            </svg>
            <div className="rt-bottle">
              <Bottle className="bottle-svg" />
            </div>
            <div className="rt-drops" aria-hidden>
              {Array.from({ length: active + 1 }).map((_, i) => (
                <span key={`${active}-${i}`} className="rt-fall" />
              ))}
            </div>
            <div className="rt-num" aria-hidden>
              <span className="rt-num-inner">0{active + 1}</span>
            </div>
          </div>
        </div>

        <ol className="rt-steps">
          {STEPS.map((s, i) => (
            <li key={s.t} className={`rt-step ${i === active ? "is-active" : ""}`}>
              <span className="rt-step-n">Step 0{i + 1}</span>
              <h3>{s.t}</h3>
              <span className="rt-when">{s.when}</span>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
