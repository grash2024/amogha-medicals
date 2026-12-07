"use client";

import { motion } from "motion/react";

export function HeroTitle() {
  return (
    <h1 id="hero-title">
      {["Genuine Medicines.", "Trusted Neighborhood", "Care."].map((line, index) => (
        <span key={line} className={`headline-mask ${index ? "headline-accent" : ""}`}>
          <motion.span
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{ delay: 0.045 + index * 0.07, duration: 0.85 }}
            className="headline-line"
          >
            {line}
          </motion.span>{" "}
        </span>
      ))}
    </h1>
  );
}
