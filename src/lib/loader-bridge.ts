/**
 * Loader bridge — pure module-level refs, zero React overhead.
 * 
 * Pattern: layout mounts both loader and hero, then calls playIntro().
 * playIntro() runs the master GSAP timeline which coordinates both.
 */

type VoidFn = () => void;

// Hero registers its start function here
let _heroStart: VoidFn | null = null;

// Layout calls this once both loader and hero are mounted
let _playFn: VoidFn | null = null;

export function setHeroStart(fn: VoidFn) { _heroStart = fn; }
export function setPlayFn(fn: VoidFn)    { _playFn = fn; }
export function callHeroStart()          { _heroStart?.(); }
export function playIntro()              { _playFn?.(); }
export function resetBridge() {
  _heroStart = null;
  _playFn = null;
}
