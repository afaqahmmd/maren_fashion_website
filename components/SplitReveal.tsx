"use client";

import { createElement, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { onLoaded } from "@/lib/store";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  delay?: number;
  stagger?: number;
  /** "scroll" animates when scrolled into view, "load" right after the preloader */
  mode?: "scroll" | "load";
  /** words wrapped in *asterisks* are rendered italic */
};

/** Masked word-by-word reveal. Wrap words in *asterisks* to italicise them. */
export default function SplitReveal({
  text,
  as = "h2",
  className,
  delay = 0,
  stagger = 0.06,
  mode = "scroll",
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>(".sr-word");
    gsap.set(words, { yPercent: 115, rotate: 4 });

    let tween: gsap.core.Tween | undefined;
    const play = () => {
      tween = gsap.to(words, {
        yPercent: 0,
        rotate: 0,
        duration: 1.2,
        ease: "expo.out",
        stagger,
        delay,
        scrollTrigger: mode === "scroll" ? { trigger: el, start: "top 88%" } : undefined,
      });
    };
    const off = mode === "load" ? onLoaded(play) : (play(), () => {});

    return () => {
      off();
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  }, [delay, stagger, mode, text]);

  const lines = text.split("\n");

  return createElement(
    as,
    { ref, className: `split ${className ?? ""}`, "aria-label": text.replace(/\*/g, "") },
    lines.map((line, li) => (
      <span className="sr-line" key={li} aria-hidden>
        {line.split(" ").map((w, wi) => {
          const italic = w.startsWith("*") && w.endsWith("*");
          const clean = w.replace(/\*/g, "");
          return (
            <span className="sr-mask" key={wi}>
              <span className={`sr-word${italic ? " is-italic" : ""}`}>{clean}</span>
              {wi < line.split(" ").length - 1 ? " " : ""}
            </span>
          );
        })}
      </span>
    ))
  );
}
