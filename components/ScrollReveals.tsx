"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";

gsap.registerPlugin(useGSAP, CustomEase, ScrollTrigger);

export function ScrollReveals() {
  useLenis(() => ScrollTrigger.update());

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ease = CustomEase.create("apothecary", "0.22, 1, 0.36, 1");
      gsap.from("[data-grid-draw]", {
        scaleX: 0,
        duration: 1.1,
        stagger: 0.11,
        ease,
      });

      gsap.from("[data-location-reveal]", {
        y: 24,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease,
        scrollTrigger: { trigger: "#visit", start: "top 82%", once: true },
      });

      gsap.from("[data-footer-reveal]", {
        yPercent: 28,
        opacity: 0,
        duration: 0.9,
        ease,
        scrollTrigger: { trigger: ".footer-wordmark", start: "top 98%", once: true },
      });
    });

    return () => media.revert();
  });

  return null;
}
