"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

/** Dot + lagging ring. Elements with data-cursor="Label" expand the ring with a label. */
export default function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [state, setState] = useState<"idle" | "hover" | "label">("idle");

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    document.documentElement.classList.add("has-cursor");

    const dx = gsap.quickTo(dot.current, "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.12, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.55, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.55, ease: "power3" });

    const move = (e: PointerEvent) => {
      root.current?.classList.add("is-ready");
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      const labelled = t.closest<HTMLElement>("[data-cursor]");
      if (labelled) {
        setLabel(labelled.dataset.cursor ?? "");
        setState("label");
        return;
      }
      setState(t.closest("a, button, input, label, [role='button']") ? "hover" : "idle");
    };
    const leaveDoc = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.3 });
    const enterDoc = () => gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3 });

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    document.addEventListener("pointerleave", leaveDoc);
    document.addEventListener("pointerenter", enterDoc);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leaveDoc);
      document.removeEventListener("pointerenter", enterDoc);
    };
  }, []);

  return (
    <div ref={root} className="cursor" aria-hidden>
      <div ref={ring} className={`cursor-ring is-${state}`}>
        <span>{label}</span>
      </div>
      <div ref={dot} className={`cursor-dot is-${state}`} />
    </div>
  );
}
