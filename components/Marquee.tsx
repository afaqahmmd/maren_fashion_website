"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ROW_A = ["Fragrance free", "Clinically tested", "Skin-identical lipids", "Vegan & cruelty free"];
const ROW_B = ["pH 5.5", "Non-comedogenic", "Refillable glass", "Made in small batches"];

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const content = (
    <>
      {items.map((t, i) => (
        <span key={i} className="mq-item">
          <span className={i % 2 ? "is-italic" : ""}>{t}</span>
          <svg viewBox="0 0 24 32" className="mq-drop" aria-hidden>
            <path d="M12 1 C12 1 2 14 2 21 a10 10 0 0 0 20 0 C22 14 12 1 12 1Z" />
          </svg>
        </span>
      ))}
    </>
  );
  return (
    <div className={`mq-row ${reverse ? "is-reverse" : ""}`}>
      <div className="mq-track">
        {content}
        {content}
      </div>
    </div>
  );
}

export default function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tweens = gsap.utils.toArray<HTMLElement>(".mq-row").map((row) => {
        const rev = row.classList.contains("is-reverse");
        const track = row.querySelector(".mq-track")!;
        return gsap.fromTo(
          track,
          { xPercent: rev ? -50 : 0 },
          { xPercent: rev ? 0 : -50, duration: 28, ease: "none", repeat: -1 }
        );
      });
      // speed up + flip direction with scroll velocity
      let dir = 1;
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = self.getVelocity();
          if (self.direction !== dir) dir = self.direction;
          const boost = Math.min(Math.abs(v) / 300, 6);
          tweens.forEach((t) => {
            gsap.to(t, { timeScale: dir * (1 + boost), duration: 0.2, overwrite: true });
            gsap.to(t, { timeScale: dir, duration: 1.2, delay: 0.2, ease: "power2.out" });
          });
          gsap.to(".mq-row", { skewX: gsap.utils.clamp(-8, 8, -v / 250), duration: 0.4, overwrite: true });
          gsap.to(".mq-row", { skewX: 0, duration: 0.9, delay: 0.3, ease: "power3.out" });
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="marquee" aria-label="Product attributes">
      <Row items={ROW_A} />
      <Row items={ROW_B} reverse />
    </div>
  );
}
