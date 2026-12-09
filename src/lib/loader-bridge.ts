/**
 * Loader bridge — pure module-level refs, zero React overhead.
 * 
 * Pattern: layout mounts both loader and hero, then calls playIntro().
 * playIntro() runs the master GSAP timeline which coordinates both.
 */

type VoidFn = () => void;

let _heroStart: VoidFn | null = null;
let _playFn: VoidFn | null = null;
let _loaderDone = false;

export function setHeroStart(fn: VoidFn) { _heroStart = fn; }
export function setPlayFn(fn: VoidFn)    { _playFn = fn; }
export function callHeroStart()          { _heroStart?.(); }
export function playIntro()              { _playFn?.(); }
export function isLoaderDone()           { return _loaderDone; }
export function markBridgeDone()         { _loaderDone = true; }
export function resetBridge() {
  _heroStart = null;
  _playFn = null;
  // _loaderDone intentionally preserved — loader only runs once per session
}
