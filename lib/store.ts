"use client";

import type Lenis from "lenis";
import { useSyncExternalStore } from "react";

/* ---------- smooth scroll instance ---------- */
let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => {
  lenis = l;
};
export const getLenis = () => lenis;

export function scrollToTarget(target: string | number | HTMLElement) {
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.6 });
    return;
  }
  if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
  else {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: "smooth" });
  }
}

/* ---------- preloader gate ---------- */
let loaded = false;
const loadSubs = new Set<() => void>();

export function markLoaded() {
  if (loaded) return;
  loaded = true;
  // Defer so subscribers don't run inside the preloader's gsap.context
  // (GSAP scopes selector strings to the context that owns the callback).
  setTimeout(() => {
    loadSubs.forEach((fn) => fn());
    loadSubs.clear();
  }, 0);
}

export const isLoaded = () => loaded;

/** Runs cb once the preloader has finished (immediately if it already has). */
export function onLoaded(cb: () => void) {
  if (loaded) {
    cb();
    return () => {};
  }
  loadSubs.add(cb);
  return () => {
    loadSubs.delete(cb);
  };
}

/* ---------- bag ---------- */
let bagCount = 0;
const bagSubs = new Set<() => void>();

export function addToBag(qty: number) {
  bagCount += qty;
  bagSubs.forEach((fn) => fn());
}

export function useBagCount() {
  return useSyncExternalStore(
    (cb) => {
      bagSubs.add(cb);
      return () => bagSubs.delete(cb);
    },
    () => bagCount,
    () => 0
  );
}
