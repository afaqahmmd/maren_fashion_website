"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "./Magnetic";
import { scrollToTarget } from "@/lib/store";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".ft-brand span", {
        yPercent: 100,
        ease: "expo.out",
        duration: 1.6,
        stagger: 0.06,
        scrollTrigger: { trigger: ".ft-brand", start: "top 95%" },
      });
      gsap.from(".ft-inner", {
        yPercent: -30,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={root} className="footer is-dark">
      <div className="ft-inner">
        <div className="ft-top">
          <div className="ft-news">
            <h3>
              Join the <em>dew list.</em>
            </h3>
            <p>Early access to small batches, skin science without the jargon. Twice a month, never more.</p>
            {done ? (
              <p className="ft-thanks">Thank you — check your inbox to confirm. ✦</p>
            ) : (
              <form
                className="ft-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.includes("@")) setDone(true);
                }}
              >
                <label htmlFor="email" className="sr-only">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" aria-label="Subscribe">
                  →
                </button>
              </form>
            )}
          </div>

          <div className="ft-cols">
            <div>
              <h4>Shop</h4>
              <a href="#shop">Dew Theory</a>
              <a href="#shop">Refills</a>
              <a href="#shop">Gift cards</a>
            </div>
            <div>
              <h4>Studio</h4>
              <a href="#philosophy">Philosophy</a>
              <a href="#actives">Ingredients</a>
              <a href="#results">Clinicals</a>
            </div>
            <div>
              <h4>Follow</h4>
              <a href="#" onClick={(e) => e.preventDefault()}>Instagram</a>
              <a href="#" onClick={(e) => e.preventDefault()}>TikTok</a>
              <a href="#" onClick={(e) => e.preventDefault()}>Journal</a>
            </div>
          </div>
        </div>

        <div className="ft-mid">
          <span>© 2026 MAREN Skin Studio, Lisbon</span>
          <span className="hide-sm">Designed with care, not fragrance.</span>
          <Magnetic>
            <button className="circle-btn is-light" onClick={() => scrollToTarget(0)} aria-label="Back to top" data-cursor="Top">
              ↑
            </button>
          </Magnetic>
        </div>

        <div className="ft-brand" aria-hidden>
          {"MAREN".split("").map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
