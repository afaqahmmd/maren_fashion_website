"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { isLoaded, markLoaded } from "@/lib/store";

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current!;
    const finish = () => {
      document.documentElement.classList.remove("is-loading");
      markLoaded();
    };
    if (isLoaded()) {
      el.style.display = "none";
      finish();
      return;
    }

    const ctx = gsap.context(() => {
      const n = { v: 0 };
      const tl = gsap.timeline({ onComplete: () => (el.style.display = "none") });
      tl.from(".pl-word span", { yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.08 })
        .to(
          n,
          {
            v: 100,
            duration: 2,
            ease: "power3.inOut",
            onUpdate: () => {
              if (count.current) count.current.textContent = String(Math.round(n.v)).padStart(3, "0");
            },
          },
          0
        )
        .to(".pl-bar i", { scaleX: 1, duration: 2, ease: "power3.inOut" }, 0)
        .to(".pl-word span", { yPercent: -110, duration: 0.7, ease: "expo.in", stagger: 0.04 }, 2.05)
        .to(".pl-meta", { opacity: 0, duration: 0.4 }, 2.05)
        .to(el, { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.inOut" }, 2.5)
        .add(finish, 2.85);
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="preloader" aria-hidden>
      <div className="pl-center">
        <div className="pl-word">
          <span>Restoring</span>
        </div>
        <div className="pl-word is-italic">
          <span>your</span> <span>light</span>
        </div>
      </div>
      <div className="pl-meta">
        <span>MAREN — Dew Theory N°01</span>
        <span className="pl-count" ref={count}>
          000
        </span>
      </div>
      <div className="pl-bar">
        <i />
      </div>
    </div>
  );
}
