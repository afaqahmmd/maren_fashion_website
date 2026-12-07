"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Bottle from "./Bottle";
import Magnetic from "./Magnetic";
import SplitReveal from "./SplitReveal";
import { addToBag } from "@/lib/store";

gsap.registerPlugin(ScrollTrigger);

const SIZES = [
  { id: "15", label: "15 ml", price: 42, note: "Travel" },
  { id: "30", label: "30 ml", price: 68, note: "Most loved" },
  { id: "50", label: "50 ml", price: 96, note: "Best value" },
];

const TINTS = [
  { id: "amber", label: "Amber glass" },
  { id: "rose", label: "Rose glass" },
  { id: "smoke", label: "Smoke glass" },
] as const;

const DETAILS = [
  {
    h: "Full ingredients",
    b: "Aqua, Squalane, Niacinamide, Glycerin, Ceramide NP, Ceramide AP, Ceramide EOP, Bakuchiol, Phytosphingosine, Cholesterol, Sodium Hyaluronate, Panthenol, Sodium Lauroyl Lactylate, Carbomer, Xanthan Gum, Tocopherol, Ethylhexylglycerin, Phenoxyethanol.",
  },
  {
    h: "How to use",
    b: "Morning and night, press three drops into damp skin after cleansing. Follow with moisturiser, and SPF during the day.",
  },
  {
    h: "Shipping & refills",
    b: "Free carbon-neutral shipping over $60. Return the empty bottle with any refill order and we’ll clean, sterilise and reuse it.",
  },
];

export default function Shop() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(SIZES[1]);
  const [tint, setTint] = useState<(typeof TINTS)[number]["id"]>("amber");
  const [sub, setSub] = useState(false);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [openDetail, setOpenDetail] = useState<number | null>(0);

  const price = Math.round(size.price * (sub ? 0.85 : 1));

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".shop-stage", {
        clipPath: "inset(18% 12% 18% 12% round 400px)",
        ease: "expo.out",
        duration: 1.8,
        scrollTrigger: { trigger: ".shop-stage", start: "top 80%" },
      });
      gsap.from(".shop-info > *", {
        y: 40,
        opacity: 0,
        stagger: 0.08,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".shop-info", start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // 3D tilt on the product stage
  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const b = el.querySelector(".shop-bottle")!;
    const rx = gsap.quickTo(b, "rotationX", { duration: 0.9, ease: "power3" });
    const ry = gsap.quickTo(b, "rotationY", { duration: 0.9, ease: "power3" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 30);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 18);
    };
    const leave = () => {
      rx(0);
      ry(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  // bottle swap animation on variant change
  const firstSwap = useRef(true);
  useEffect(() => {
    if (firstSwap.current) {
      firstSwap.current = false;
      return;
    }
    gsap.fromTo(".shop-bottle-inner", { y: 30, opacity: 0.2, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: "expo.out" });
  }, [tint, size]);

  const add = () => {
    addToBag(qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  return (
    <section ref={root} id="shop" className="shop section">
      <div className="shop-head">
        <div className="section-label">
          <span>(06)</span>
          <span>Shop</span>
        </div>
        <SplitReveal as="h2" className="display" text={"Your skin,\n*kept.*"} />
      </div>

      <div className="shop-grid">
        <div ref={stage} className={`shop-stage tint-${tint}`} data-cursor="Tilt">
          <div className="shop-badge">
            <svg viewBox="0 0 120 120" className="spin" aria-hidden>
              <defs>
                <path id="badge-c" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
              </defs>
              <text>
                <textPath href="#badge-c">Refillable glass ✦ Batch N°0147 ✦ </textPath>
              </text>
            </svg>
            <span>♻</span>
          </div>
          <div className="shop-bottle">
            <div className="shop-bottle-inner">
              <Bottle className="bottle-svg" tint={tint} size={size.label} />
            </div>
          </div>
          <span className="shop-size-tag">{size.label}</span>
        </div>

        <div className="shop-info">
          <div className="shop-rating">
            <span aria-hidden>★★★★★</span> 4.9 · 2,318 reviews
          </div>
          <h3 className="shop-title">
            Dew Theory <em>Ceramide Barrier Serum</em>
          </h3>
          <div className="shop-price" aria-live="polite">
            <span className="shop-price-now">${price * qty}</span>
            {sub && <span className="shop-price-was">${size.price * qty}</span>}
          </div>

          <fieldset className="opt">
            <legend>Size</legend>
            <div className="opt-row">
              {SIZES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`chip ${size.id === s.id ? "is-on" : ""}`}
                  aria-pressed={size.id === s.id}
                  onClick={() => setSize(s)}
                >
                  <strong>{s.label}</strong>
                  <small>{s.note}</small>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="opt">
            <legend>Glass — {TINTS.find((t) => t.id === tint)!.label}</legend>
            <div className="opt-row">
              {TINTS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`swatch sw-${t.id} ${tint === t.id ? "is-on" : ""}`}
                  aria-label={t.label}
                  aria-pressed={tint === t.id}
                  onClick={() => setTint(t.id)}
                />
              ))}
            </div>
          </fieldset>

          <fieldset className="opt">
            <legend>Purchase</legend>
            <div className="toggle">
              <button type="button" className={!sub ? "is-on" : ""} onClick={() => setSub(false)} aria-pressed={!sub}>
                One-time
              </button>
              <button type="button" className={sub ? "is-on" : ""} onClick={() => setSub(true)} aria-pressed={sub}>
                Refill every 8 weeks <em>−15%</em>
              </button>
              <i className={`toggle-pill ${sub ? "is-right" : ""}`} aria-hidden />
            </div>
          </fieldset>

          <div className="shop-buy">
            <div className="qty">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                −
              </button>
              <span aria-live="polite">{qty}</span>
              <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(9, q + 1))}>
                +
              </button>
            </div>
            <Magnetic strength={0.2}>
              <button type="button" className={`btn btn-dark btn-wide ${added ? "is-added" : ""}`} onClick={add}>
                <span className="btn-swap">
                  <span>Add to bag — ${price * qty}</span>
                  <span>Added to your bag ✓</span>
                </span>
              </button>
            </Magnetic>
          </div>

          <ul className="shop-perks">
            <li>Free shipping over $60</li>
            <li>60-day skin guarantee</li>
            <li>Pause or skip anytime</li>
          </ul>

          <div className="acc">
            {DETAILS.map((d, k) => (
              <div key={d.h} className={`acc-item ${openDetail === k ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="acc-btn"
                  aria-expanded={openDetail === k}
                  onClick={() => setOpenDetail(openDetail === k ? null : k)}
                >
                  {d.h}
                  <span className="acc-icon" aria-hidden />
                </button>
                <div className="acc-panel">
                  <div>
                    <p>{d.b}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
