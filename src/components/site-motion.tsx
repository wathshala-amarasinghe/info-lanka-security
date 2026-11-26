"use client";

import { useEffect, useRef, type ReactNode } from "react";

const entranceTargets = [
  ".hero-inner", ".sub-hero-inner", ".not-found-inner", ".section-title",
  ".sub-section-heading", ".contact-copy", ".privacy-topic",
].join(", ");

export function SiteMotion({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);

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

  return <div className="site-frame" ref={frame}>{children}</div>;
}
