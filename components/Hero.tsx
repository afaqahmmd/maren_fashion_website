"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Bottle from "./Bottle";
import SplitReveal from "./SplitReveal";
import Magnetic from "./Magnetic";
import { onLoaded, scrollToTarget } from "@/lib/store";

gsap.registerPlugin(ScrollTrigger);

const DROPS = [
  { x: "18%", y: "30%", s: 46, d: 1.6 },
  { x: "76%", y: "22%", s: 28, d: 2.2 },
  { x: "70%", y: "68%", s: 64, d: 1.2 },
  { x: "28%", y: "74%", s: 20, d: 2.8 },
  { x: "84%", y: "48%", s: 14, d: 3.2 },
  { x: "12%", y: "56%", s: 10, d: 3.6 },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      gsap.set(".hero-bottle-inner", { yPercent: 40, opacity: 0, rotate: -8 });
      gsap.set(".hero-blob", { scale: 0.4, opacity: 0 });
      gsap.set(".hero-fade", { opacity: 0, y: 20 });
      gsap.set(".drop", { scale: 0 });

      const off = onLoaded(() => {
        const tl = gsap.timeline({ delay: 0.15 });
        tl.to(".hero-blob", { scale: 1, opacity: 1, duration: 2.2, ease: "expo.out" }, 0)
          .to(".hero-bottle-inner", { yPercent: 0, opacity: 1, rotate: 0, duration: 1.8, ease: "expo.out" }, 0.25)
          .to(".drop", { scale: 1, duration: 1.4, ease: "elastic.out(1, 0.5)", stagger: 0.08 }, 0.8)
          .to(".hero-fade", { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.1 }, 0.9);
      });

      // scroll choreography
      const st = { trigger: el, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".ht-1", { xPercent: -14, ease: "none", scrollTrigger: st });
      gsap.to(".ht-2", { xPercent: 14, ease: "none", scrollTrigger: st });
      gsap.to(".hero-bottle-scroll", { yPercent: 28, rotate: 10, scale: 0.86, ease: "none", scrollTrigger: st });
      gsap.to(".hero-blob", { yPercent: 30, ease: "none", scrollTrigger: st });
      gsap.utils.toArray<HTMLElement>(".drop").forEach((d) => {
        gsap.to(d, { y: () => -window.innerHeight * 0.35 * Number(d.dataset.depth), ease: "none", scrollTrigger: st });
      });

      // pointer parallax
      if (!window.matchMedia("(pointer: coarse)").matches) {
        const bx = gsap.quickTo(".hero-bottle-tilt", "rotationY", { duration: 1.2, ease: "power3" });
        const by = gsap.quickTo(".hero-bottle-tilt", "rotationX", { duration: 1.2, ease: "power3" });
        const drops = gsap.utils.toArray<HTMLElement>(".drop-move").map((d) => ({
          x: gsap.quickTo(d, "x", { duration: 1.4, ease: "power3" }),
          y: gsap.quickTo(d, "y", { duration: 1.4, ease: "power3" }),
          depth: Number(d.dataset.depth),
        }));
        const move = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          bx(nx * 22);
          by(-ny * 12);
          drops.forEach((d) => {
            d.x(nx * 80 * d.depth);
            d.y(ny * 60 * d.depth);
          });
        };
        el.addEventListener("pointermove", move);
        return () => {
          off();
          el.removeEventListener("pointermove", move);
        };
      }
      return off;
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="top" className="hero">
      <div className="hero-blob" aria-hidden />

      <div className="hero-meta hero-fade">
        <span>(N°01) Ceramide Barrier Serum</span>
        <span className="hide-sm">Restores the skin barrier in 7 days*</span>
        <span>Est. 2026 — Lisbon</span>
      </div>

      <h1 className="hero-title">
        <span className="sr-only">Skin, restored to its own light.</span>
        <SplitReveal as="span" mode="load" delay={0.35} className="ht-line ht-1" text="Skin, restored" />
        <SplitReveal as="span" mode="load" delay={0.5} className="ht-line ht-2" text="to its own *light.*" />
      </h1>

      <div className="hero-bottle" aria-hidden>
        <div className="hero-bottle-scroll">
          <div className="hero-bottle-tilt">
            <div className="hero-bottle-inner float">
              <Bottle className="bottle-svg" />
            </div>
          </div>
        </div>
        {DROPS.map((d, i) => (
          <span
            key={i}
            className="drop"
            data-depth={d.d}
            style={{ left: d.x, top: d.y, width: d.s, height: d.s }}
          >
            <span className="drop-move" data-depth={d.d} />
          </span>
        ))}
      </div>

      <div className="hero-bottom">
        <p className="hero-lede hero-fade">
          Dew Theory is a barrier-first serum built on three skin-identical ceramides. It doesn&rsquo;t add a glow &mdash; it
          gives yours back.
        </p>
        <div className="hero-fade">
          <Magnetic>
            <a
              href="#shop"
              className="btn btn-dark"
              data-cursor="Shop"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#shop");
              }}
            >
              <span>Shop the serum — $68</span>
              <i className="btn-arrow">→</i>
            </a>
          </Magnetic>
        </div>
        <div className="scroll-cue hero-fade" aria-hidden>
          <span>Scroll</span>
          <i />
        </div>
      </div>
    </section>
  );
}
