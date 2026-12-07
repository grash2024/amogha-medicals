"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useLenis } from "lenis/react";
import { X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

function DrawerSurface({
  id, title, eyebrow, onClose, children,
}: {
  id: string;
  title: string;
  eyebrow: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    const dialog = ref.current;
    const trigger = document.activeElement;
    dialog?.showModal();
    return () => {
      dialog?.close();
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    if (!lenis) return;
    lenis.stop();
    return () => lenis.start();
  }, [lenis]);

  return (
    <dialog
      className="drawer-dialog"
      aria-labelledby={id}
      ref={ref}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
    >
      <motion.div
        className="drawer-scrim"
        aria-hidden="true"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.62 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduce ? 0 : 0.28 }}
      />
      <motion.div
        className="drawer-panel"
        data-lenis-prevent
        initial={reduce ? false : { x: "100%" }}
        animate={{ x: "0%" }}
        exit={reduce ? {} : { x: "100%" }}
      >
        <div className="drawer-header">
          <p className="eyebrow">{eyebrow}</p>
          <button type="button" autoFocus className="icon-button" onClick={onClose} aria-label="Close drawer">
            <X size={22} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <h2 id={id}>{title}</h2>
        </div>
        <div className="drawer-content">{children}</div>
      </motion.div>
    </dialog>
  );
}

export function Drawer({ open, ...props }: React.ComponentProps<typeof DrawerSurface> & { open: boolean }) {
  return <AnimatePresence>{open && <DrawerSurface {...props} />}</AnimatePresence>;
}
