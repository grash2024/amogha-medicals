"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { address } from "@/lib/pharmacy";

export function CopyAddress() {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const reduce = useReducedMotion();

  useEffect(() => () => clearTimeout(reset.current), []);

  async function copyAddress() {
    clearTimeout(reset.current);
    try {
      await navigator.clipboard.writeText(address);
      setStatus("copied");
      reset.current = setTimeout(() => setStatus("idle"), 2300);
    } catch {
      setStatus("error");
    }
  }

  const Icon = status === "copied" ? Check : Copy;
  return (
    <>
      <button className="copy-button" type="button" onClick={copyAddress}>
        <span className="copy-icon">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span
              key={Icon === Check ? "check" : "copy"}
              initial={{ opacity: 0, y: reduce ? 0 : 7 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -7 }}
              transition={{ duration: reduce ? 0 : 0.24 }}
            >
              <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
            </motion.span>
          </AnimatePresence>
        </span>
        {status === "copied" ? "Address copied" : "Copy address"}
      </button>
      <span className="sr-only" role="status">{status === "copied" && "Address copied to clipboard."}</span>
      {status === "error" && <p className="form-note" role="status">Clipboard unavailable. Select the address to copy it.</p>}
    </>
  );
}
