"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const QUOTES = [
  {
    q: "My skin stopped arguing with me. Two weeks in, the redness around my nose just… left.",
    n: "Amara O.",
    m: "Combination skin, Type V",
  },
  {
    q: "It’s the first serum that made my moisturiser work better instead of fighting it. Quietly brilliant.",
    n: "Leonor S.",
    m: "Dry, sensitive skin, Type II",
  },
  {
    q: "I threw out four products after a month. This is the only bottle on my shelf now.",
    n: "Julian K.",
    m: "Oily, acne-prone skin, Type III",
  },
  {
    q: "That ‘lit from inside’ thing people talk about? I finally get it. And it smells like nothing at all.",
    n: "Mei-Lin T.",
    m: "Normal skin, Type IV",
  },
];

const DURATION = 7;

export default function Testimonials() {
  const [i, setI] = useState(0);
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const words = quoteRef.current?.querySelectorAll(".tm-w");
    let ctx: gsap.Context | undefined;
    ctx = gsap.context(() => {
      if (!first.current && words)
        gsap.fromTo(
          words,
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.02 }
        );
      first.current = false;
      gsap.fromTo(
        barRef.current!.querySelectorAll("i")[i],
        { scaleX: 0 },
        { scaleX: 1, duration: DURATION, ease: "none", onComplete: () => setI((v) => (v + 1) % QUOTES.length) }
      );
    });
    return () => ctx?.revert();
  }, [i]);

  const cur = QUOTES[i];

  return (
    <section className="testimonials section" aria-roledescription="carousel" aria-label="Customer stories">
      <div className="section-label">
        <span>(05)</span>
        <span>In their words</span>
      </div>

      <blockquote ref={quoteRef} className="tm-quote" key={i} aria-live="polite">
        <span className="tm-mark" aria-hidden>
          “
        </span>
        {cur.q.split(" ").map((w, k) => (
          <Fragment key={k}>
            <span className="tm-mask">
              <span className="tm-w">{w}</span>
            </span>{" "}
          </Fragment>
        ))}
      </blockquote>

      <div className="tm-foot">
        <div className="tm-who">
          <strong>{cur.n}</strong>
          <span>{cur.m}</span>
        </div>
        <div className="tm-nav">
          <div className="tm-bars" ref={barRef}>
            {QUOTES.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={`Show story ${k + 1}`}
                className={k < i ? "is-done" : ""}
              >
                <i />
              </button>
            ))}
          </div>
          <div className="tm-arrows">
            <button
              className="circle-btn"
              aria-label="Previous story"
              onClick={() => setI((v) => (v - 1 + QUOTES.length) % QUOTES.length)}
            >
              ←
            </button>
            <button className="circle-btn" aria-label="Next story" onClick={() => setI((v) => (v + 1) % QUOTES.length)}>
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
