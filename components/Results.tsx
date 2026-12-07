"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitReveal from "./SplitReveal";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { v: 97, suffix: "%", dec: 0, label: "felt instantly more hydrated after the first application" },
  { v: 2.4, suffix: "×", dec: 1, label: "stronger skin barrier, measured by TEWL, after 28 days" },
  { v: 83, suffix: "%", dec: 0, label: "saw visibly less redness and reactivity within two weeks" },
];

export default function Results() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".rs-num").forEach((el) => {
        const target = Number(el.dataset.v);
        const dec = Number(el.dataset.dec);
        const o = { v: 0 };
        gsap.to(o, {
          v: target,
          duration: 2.2,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => (el.textContent = o.v.toFixed(dec)),
        });
      });

      const path = document.querySelector<SVGPathElement>(".rs-line")!;
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: { trigger: ".rs-chart", start: "top 80%", end: "bottom 50%", scrub: 1 },
      });
      gsap.from(".rs-dot", {
        scale: 0,
        transformOrigin: "center",
        stagger: 0.15,
        ease: "back.out(3)",
        scrollTrigger: { trigger: ".rs-chart", start: "top 60%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // TEWL (water loss) falling over 28 days — lower is better
  const pts = [
    [0, 40],
    [7, 120],
    [14, 175],
    [21, 205],
    [28, 222],
  ];
  const x = (d: number) => 40 + (d / 28) * 900;
  const d = pts
    .map(([day, y], i) => {
      if (i === 0) return `M${x(day)},${y}`;
      const [pd, py] = pts[i - 1];
      const cx = (x(pd) + x(day)) / 2;
      return `C${cx},${py} ${cx},${y} ${x(day)},${y}`;
    })
    .join(" ");

  return (
    <section ref={root} id="results" className="results section is-dark">
      <div className="rs-head">
        <div className="section-label">
          <span>(04)</span>
          <span>Results, measured</span>
        </div>
        <SplitReveal as="h2" className="display" text={"Proof you can *feel.*\nNumbers you can trust."} />
      </div>

      <div className="rs-stats">
        {STATS.map((s) => (
          <div key={s.label} className="rs-stat">
            <div className="rs-value">
              <span className="rs-num" data-v={s.v} data-dec={s.dec}>
                0
              </span>
              <span className="rs-suffix">{s.suffix}</span>
            </div>
            <p>{s.label}</p>
          </div>
        ))}
      </div>

      <div className="rs-chart">
        <div className="rs-chart-head">
          <span>Trans-epidermal water loss</span>
          <span>↓ Lower is better</span>
        </div>
        <svg viewBox="0 0 980 260" aria-label="Water loss decreases steadily over 28 days of use">
          {[0, 7, 14, 21, 28].map((day) => (
            <g key={day}>
              <line x1={x(day)} x2={x(day)} y1="20" y2="240" className="rs-grid" />
              <text x={x(day)} y="258" className="rs-axis" textAnchor="middle">
                Day {day}
              </text>
            </g>
          ))}
          <path d={d} className="rs-line" />
          {pts.map(([day, y]) => (
            <circle key={day} cx={x(day)} cy={y} r="7" className="rs-dot" />
          ))}
        </svg>
      </div>
      <p className="rs-foot">
        *Independent clinical study, 42 participants aged 21–64 with Fitzpatrick skin types I–VI, twice-daily use over 4
        weeks. Results are illustrative for this concept site.
      </p>
    </section>
  );
}
