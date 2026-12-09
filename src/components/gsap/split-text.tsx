"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SplitTextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  /** If true, triggers on scroll. If false, triggers immediately (for hero). */
  onScroll?: boolean;
  triggerRef?: React.RefObject<HTMLElement | null>;
  stagger?: number;
}

/**
 * Splits text into word spans, each wrapped in an overflow-hidden mask.
 * Words animate up from below — the classic Awwwards mask reveal.
 */
export function SplitTextReveal({
  text,
  as: Tag = "h2",
  className = "",
  delay = 0,
  onScroll = true,
  triggerRef,
  stagger = 0.08,
}: SplitTextRevealProps) {
  const containerRef = useRef<HTMLElement>(null);

  const words = text.split(" ");

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const wordEls = el.querySelectorAll<HTMLSpanElement>(".word-inner");

    const animProps: gsap.TweenVars = {
      y: 0,
      opacity: 1,
      skewY: 0,
      duration: 0.85,
      ease: "power4.out",
      stagger,
      delay,
    };

    if (onScroll) {
      animProps.scrollTrigger = {
        trigger: triggerRef?.current ?? el,
        start: "top 82%",
        once: true,
      };
    }

    gsap.fromTo(
      wordEls,
      { y: "110%", opacity: 0, skewY: 3 },
      animProps
    );
  }, [delay, onScroll, stagger, triggerRef]);

  return (
    // @ts-expect-error dynamic tag
    <Tag ref={containerRef} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden leading-[1.1] mr-[0.25em] last:mr-0"
          aria-hidden="true"
        >
          <span className="word-inner inline-block" style={{ transform: "translateY(110%)", opacity: 0 }}>
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Animates a single line — used for eyebrow labels, subtitles.
 * Fades + slides up on scroll.
 */
export function LineReveal({
  children,
  className = "",
  delay = 0,
  triggerRef,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  triggerRef?: React.RefObject<HTMLElement | null>;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.fromTo(
      el,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        delay,
        scrollTrigger: {
          trigger: triggerRef?.current ?? el,
          start: "top 84%",
          once: true,
        },
      }
    );
  }, [delay, triggerRef]);

  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}
