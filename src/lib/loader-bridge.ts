"use client";

/**
 * Instead of React state (which requires re-render cycles),
 * we use a direct callback registry. The loader calls
 * triggerHeroStart() which immediately invokes whatever
 * the hero has registered — zero React overhead.
 */

type Callback = () => void;

let heroStartCallback: Callback | null = null;

export function registerHeroStart(cb: Callback) {
  heroStartCallback = cb;
}

export function triggerHeroStart() {
  heroStartCallback?.();
}

export function unregisterHeroStart() {
  heroStartCallback = null;
}
