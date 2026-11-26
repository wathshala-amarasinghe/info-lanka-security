"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

const entranceTargets = [
  ".hero-inner", ".sub-hero-inner", ".not-found-inner", ".section-title",
  ".sub-section-heading", ".contact-copy", ".privacy-topic",
].join(", ");

export function SiteMotion({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = frame.current;
    if (!container) return;
    let previousY = Math.max(0, window.scrollY);
    let revealTimer: number | undefined;

    const revealHeader = () => container.removeAttribute("data-header-hidden");
    const updateTopButton = (y: number) => container.toggleAttribute("data-can-scroll-top", y > 320);

    const handleScroll = () => {
      const y = Math.max(0, window.scrollY);
      window.clearTimeout(revealTimer);
      updateTopButton(y);

      if (y > 100 && y > previousY) {
        container.setAttribute("data-header-hidden", "");
        revealTimer = window.setTimeout(revealHeader, 200);
      } else {
        revealHeader();
      }
      previousY = y;
    };

    updateTopButton(previousY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.clearTimeout(revealTimer);
    };
  }, []);

  useEffect(() => {
    if (!frame.current || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-motion-entered", "");
        observer.unobserve(target);
      }
    }, { threshold: 0.15 });

    for (const target of frame.current.querySelectorAll(entranceTargets)) {
      if (!target.hasAttribute("data-motion-entered")) observer.observe(target);
    }

    return () => observer.disconnect();
  }, []);

  function scrollToTop() {
    frame.current?.querySelector<HTMLElement>(".site-header .brand")?.focus({ preventScroll: true });
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
  }

  return (
    <div className="site-frame" ref={frame}>
      {children}
      <button type="button" className="back-to-top" aria-label="Back to top" onClick={scrollToTop}>
        <ArrowUp aria-hidden="true" />
      </button>
    </div>
  );
}
