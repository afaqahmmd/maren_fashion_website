"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { onLoaded, scrollToTarget, useBagCount, getLenis } from "@/lib/store";

const LINKS = [
  { href: "#philosophy", label: "Philosophy" },
  { href: "#actives", label: "Actives" },
  { href: "#ritual", label: "Ritual" },
  { href: "#results", label: "Results" },
];

export default function Nav() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const bag = useBagCount();
  const bagRef = useRef<HTMLSpanElement>(null);

  // intro + hide on scroll down / show on scroll up
  useEffect(() => {
    const el = ref.current!;
    gsap.set(el, { yPercent: -120 });
    const off = onLoaded(() => gsap.to(el, { yPercent: 0, duration: 1.2, ease: "expo.out", delay: 0.6 }));

    let last = 0;
    let hidden = false;
    const onScroll = () => {
      const y = window.scrollY;
      const down = y > last && y > 200;
      if (down !== hidden) {
        hidden = down;
        gsap.to(el, { yPercent: down ? -120 : 0, duration: 0.6, ease: "power3.out" });
      }
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      off();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // bump the bag counter when it changes
  useEffect(() => {
    if (bag > 0 && bagRef.current)
      gsap.fromTo(bagRef.current, { scale: 1.6 }, { scale: 1, duration: 0.8, ease: "elastic.out(1,0.4)" });
  }, [bag]);

  useEffect(() => {
    const l = getLenis();
    if (open) l?.stop();
    else l?.start();
  }, [open]);

  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setOpen(false);
    scrollToTarget(href);
  };

  return (
    <>
      <header ref={ref} className="nav">
        <a href="#top" className="nav-logo" onClick={(e) => go(e, "#top")}>
          MAREN<sup>®</sup>
        </a>
        <nav className="nav-links" aria-label="Primary">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)} className="roll">
              <span data-text={l.label}>{l.label}</span>
            </a>
          ))}
        </nav>
        <div className="nav-right">
          <a href="#shop" className="roll" onClick={(e) => go(e, "#shop")}>
            <span data-text={`Bag (${bag})`}>
              Bag (<span ref={bagRef} className="bag-n">{bag}</span>)
            </span>
          </a>
          <button className="nav-menu" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <div className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        {[...LINKS, { href: "#shop", label: "Shop" }].map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            onClick={(e) => go(e, l.href)}
            style={{ transitionDelay: open ? `${0.1 + i * 0.06}s` : "0s" }}
            tabIndex={open ? 0 : -1}
          >
            <small>0{i + 1}</small>
            {l.label}
          </a>
        ))}
      </div>
    </>
  );
}
