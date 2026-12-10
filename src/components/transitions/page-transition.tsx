"use client";

import { useEffect, useRef, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ── Module-level navigate ref ─────────────────────────────────────────────────
// Any component calls navigate(href) — overlay plays exit, then router.push
type NavFn = (href: string) => void;
let _navigate: NavFn | null = null;

export function navigate(href: string) {
  if (_navigate) {
    _navigate(href);
  } else {
    // Fallback if overlay not mounted yet
    window.location.href = href;
  }
}

// ── Overlay ───────────────────────────────────────────────────────────────────
export function PageTransitionOverlay() {
  const overlayRef   = useRef<HTMLDivElement>(null);
  const pathname     = usePathname();
  const router       = useRouter();
  const isEntering   = useRef(false);
  const isFirstMount = useRef(true);

  // ── Enter: new page mounted → slide overlay out ───────────────────────────
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    if (isFirstMount.current) {
      // First load — loader handles reveal, park overlay off-screen
      gsap.set(overlay, { yPercent: 100 });
      isFirstMount.current = false;
      return;
    }

    if (!isEntering.current) return;
    isEntering.current = false;

    // Slide up and out — reveal new page content
    gsap.fromTo(overlay,
      { yPercent: 0 },
      {
        yPercent: -100,
        duration: 0.5,
        ease: "power3.inOut",
        onComplete: () => {
          gsap.set(overlay, { yPercent: 100 }); // park below for next exit
        },
      }
    );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // ── Exit: intercept navigation → slide overlay in, then push route ────────
  const doNavigate = useCallback((href: string) => {
    const overlay = overlayRef.current;
    if (!overlay) { router.push(href); return; }

    isEntering.current = true;

    gsap.fromTo(overlay,
      { yPercent: 100 },
      {
        yPercent: 0,
        duration: 0.4,
        ease: "power3.inOut",
        onComplete: () => {
          // Kill all ScrollTriggers before navigating — prevents firing on unmounted elements
          ScrollTrigger.getAll().forEach((st) => st.kill());
          router.push(href);
        },
      }
    );
  }, [router]);

  useEffect(() => {
    _navigate = doNavigate;
    return () => { _navigate = null; };
  }, [doNavigate]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9990] bg-forest-deep pointer-events-none"
      aria-hidden="true"
      style={{ transform: "translateY(100%)" }}
    />
  );
}
