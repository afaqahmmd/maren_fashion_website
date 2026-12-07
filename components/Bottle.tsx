"use client";

import { useId } from "react";

type Props = {
  className?: string;
  size?: string;
  tint?: "amber" | "rose" | "smoke";
};

const TINTS = {
  amber: { a: "#f2c7a5", b: "#d38a5c", c: "#9c5530", liquid: "#e7a46f" },
  rose: { a: "#f3cfc6", b: "#d99383", c: "#9e5648", liquid: "#e5a593" },
  smoke: { a: "#d9d2c8", b: "#a99b8a", c: "#6b5f52", liquid: "#c2b29d" },
};

/** Hand-drawn SVG dropper bottle — Dew Theory serum. */
export default function Bottle({ className, size = "30 ml", tint = "amber" }: Props) {
  const raw = useId().replace(/:/g, "");
  const id = (n: string) => `${raw}-${n}`;
  const t = TINTS[tint];

  return (
    <svg
      className={className}
      viewBox="0 0 220 560"
      fill="none"
      role="img"
      aria-label={`Dew Theory ceramide serum, ${size} dropper bottle`}
    >
      <defs>
        {/* glass body */}
        <linearGradient id={id("glass")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={t.c} />
          <stop offset="0.18" stopColor={t.b} />
          <stop offset="0.38" stopColor={t.a} />
          <stop offset="0.62" stopColor={t.b} />
          <stop offset="1" stopColor={t.c} />
        </linearGradient>
        <linearGradient id={id("liquid")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={t.liquid} stopOpacity="0.55" />
          <stop offset="1" stopColor={t.c} stopOpacity="0.85" />
        </linearGradient>
        {/* rubber bulb */}
        <linearGradient id={id("bulb")} x1="0" x2="1">
          <stop offset="0" stopColor="#0f0e0c" />
          <stop offset="0.35" stopColor="#3b3732" />
          <stop offset="0.55" stopColor="#24221f" />
          <stop offset="1" stopColor="#0b0a09" />
        </linearGradient>
        {/* brushed metal collar */}
        <linearGradient id={id("metal")} x1="0" x2="1">
          <stop offset="0" stopColor="#7d6a55" />
          <stop offset="0.25" stopColor="#e8dccb" />
          <stop offset="0.45" stopColor="#b59f84" />
          <stop offset="0.7" stopColor="#f2e8da" />
          <stop offset="1" stopColor="#6e5c49" />
        </linearGradient>
        {/* cylindrical shading over the label */}
        <linearGradient id={id("shade")} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.28" />
          <stop offset="0.22" stopColor="#000" stopOpacity="0" />
          <stop offset="0.32" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.85" stopColor="#000" stopOpacity="0.08" />
          <stop offset="1" stopColor="#000" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id={id("hl")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.05" />
        </linearGradient>
        <radialGradient id={id("shadow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#3a2416" stopOpacity="0.35" />
          <stop offset="1" stopColor="#3a2416" stopOpacity="0" />
        </radialGradient>
        <clipPath id={id("body")}>
          <rect x="24" y="196" width="172" height="344" rx="26" />
        </clipPath>
      </defs>

      {/* ground shadow */}
      <ellipse cx="110" cy="546" rx="104" ry="12" fill={`url(#${id("shadow")})`} />

      {/* bulb */}
      <path
        d="M70 128 C70 70 76 18 110 18 C144 18 150 70 150 128 Z"
        fill={`url(#${id("bulb")})`}
      />
      <path d="M86 40 C84 60 83 90 84 120" stroke="#fff" strokeOpacity="0.18" strokeWidth="5" strokeLinecap="round" />
      <rect x="64" y="122" width="92" height="12" rx="4" fill="#1a1816" />

      {/* collar */}
      <rect x="56" y="132" width="108" height="70" rx="8" fill={`url(#${id("metal")})`} />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={i} x1="56" x2="164" y1={140 + i * 7} y2={140 + i * 7} stroke="#000" strokeOpacity="0.06" />
      ))}

      {/* glass */}
      <rect x="24" y="196" width="172" height="344" rx="26" fill={`url(#${id("glass")})`} />
      <g clipPath={`url(#${id("body")})`}>
        {/* liquid */}
        <path d="M24 262 Q110 252 196 262 V540 H24 Z" fill={`url(#${id("liquid")})`} />
        {/* pipette */}
        <rect x="102" y="196" width="16" height="250" rx="8" fill="#fff" fillOpacity="0.18" />
        <path d="M104 440 Q110 470 116 440" fill="#fff" fillOpacity="0.2" />
        {/* label */}
        <rect x="24" y="318" width="172" height="160" fill="#f6efe6" />
        <text x="110" y="356" textAnchor="middle" fontFamily="var(--font-serif)" fontSize="24" letterSpacing="5" fill="#1c1a17">
          MAREN
        </text>
        <line x1="84" x2="136" y1="368" y2="368" stroke="#1c1a17" strokeOpacity="0.4" />
        <text x="110" y="398" textAnchor="middle" fontFamily="var(--font-serif)" fontStyle="italic" fontSize="21" fill="#1c1a17">
          Dew Theory
        </text>
        <text x="110" y="420" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="7.5" letterSpacing="2.2" fill="#1c1a17" fillOpacity="0.7">
          CERAMIDE BARRIER SERUM
        </text>
        <text x="110" y="458" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="7.5" letterSpacing="2" fill="#1c1a17" fillOpacity="0.55">
          N°01 — {size.toUpperCase()}
        </text>
        {/* body shading */}
        <rect x="24" y="196" width="172" height="344" fill={`url(#${id("shade")})`} />
        {/* specular */}
        <rect x="46" y="212" width="12" height="300" rx="6" fill={`url(#${id("hl")})`} opacity="0.7" />
        <rect x="64" y="220" width="4" height="250" rx="2" fill="#fff" opacity="0.35" />
        <rect x="170" y="230" width="6" height="270" rx="3" fill="#fff" opacity="0.18" />
      </g>
      {/* shoulder rim */}
      <rect x="24" y="196" width="172" height="344" rx="26" stroke="#fff" strokeOpacity="0.25" />
    </svg>
  );
}
