"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import "lenis/dist/lenis.css";

export function SmoothScroll() {
  const pathname = usePathname();
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | undefined;

    const updateMotion = () => {
      lenis?.destroy();
      lenis = undefined;
      if (!preference.matches) {
        lenis = new Lenis({ autoRaf: true, duration: 1.05, anchors: { offset: -80 } });
      }
    };

    updateMotion();
    preference.addEventListener("change", updateMotion);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".editorial-section, .editorial-closing, main > section:not(.page-hero), main > section:not(.page-hero) [class~=grid]").forEach((section) => observer.observe(section));

    return () => {
      preference.removeEventListener("change", updateMotion);
      observer.disconnect();
      lenis?.destroy();
    };
  }, [pathname]);

  return null;
}
