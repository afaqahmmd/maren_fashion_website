"use client";

import { Fragment, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// [pill:n] inserts an inline gradient capsule; *word* = italic
const COPY =
  "Great skin isn’t [pill:1] made. It’s *kept.* Dew Theory rebuilds the lipid barrier your skin already knows how to make [pill:2] so it can hold water, calm itself, and *glow* on its own terms. [pill:3] No fragrance. No filler. Nothing your skin has to *forgive.*";

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mf-word",
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: ".mf-text", start: "top 80%", end: "bottom 45%", scrub: true },
        }
      );
      gsap.utils.toArray<HTMLElement>(".mf-pill").forEach((p) => {
        gsap.fromTo(
          p,
          { width: 0 },
          {
            width: "1.9em",
            ease: "expo.out",
            duration: 1.4,
            scrollTrigger: { trigger: p, start: "top 75%" },
          }
        );
      });
      gsap.to(".mf-orb", {
        yPercent: -60,
        rotate: 120,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const tokens = COPY.split(" ");

  return (
    <section ref={root} id="philosophy" className="manifesto section">
      <div className="section-label">
        <span>(01)</span>
        <span>Philosophy</span>
      </div>
      <div className="mf-orb" aria-hidden />
      <p className="mf-text">
        {tokens.map((tok, i) => {
          const pill = tok.match(/^\[pill:(\d)\]$/);
          if (pill) return <span key={i} className={`mf-pill p${pill[1]}`} aria-hidden />;
          const italic = tok.startsWith("*");
          return (
            <Fragment key={i}>
              <span className={`mf-word${italic ? " is-italic" : ""}`}>{tok.replace(/\*/g, "")}</span>{" "}
            </Fragment>
          );
        })}
      </p>
      <div className="mf-foot">
        <p>
          Formulated with dermatologists in Lisbon and tested on every skin type from I to VI. Every batch is numbered,
          every bottle refillable.
        </p>
        <span className="mf-sig">— Inês Maren, founder</span>
      </div>
    </section>
  );
}
