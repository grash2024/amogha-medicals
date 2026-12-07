"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";

export const easing = [0.22, 1, 0.36, 1] as const;

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [smooth, setSmooth] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setSmooth(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return (
    <MotionConfig reducedMotion="user" transition={{ ease: easing, duration: 0.45 }}>
      {smooth && <ReactLenis root options={{ autoRaf: true, lerp: 0.105, stopInertiaOnNavigate: true }} />}
      {children}
    </MotionConfig>
  );
}
