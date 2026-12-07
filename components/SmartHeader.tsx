"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { Brand } from "./Brand";
import { KineticButton } from "./KineticButton";
import { PrescriptionTrigger } from "./PrescriptionDrawer";

export function SmartHeader({ orderLink }: { orderLink: string }) {
  const [compact, setCompact] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (position) => {
    if (position < 24) setCompact(false);
    else if (position > 72) setCompact(position >= (scrollY.getPrevious() ?? 0));
  });

  return (
    <header className="smart-header" data-compact={compact}>
      <div className="frame header-inner">
        <Brand />
        <nav aria-label="Main navigation" className="header-nav">
          <a href="#medicines">Medicines</a>
          <a href="#how-to-order">How to Order</a>
          <a href="#visit">Visit Us</a>
          <PrescriptionTrigger plain />
        </nav>
        <KineticButton className="header-cta" href={orderLink} icon={<MessageCircle size={17} strokeWidth={1.5} aria-hidden="true" />}>
          Order on WhatsApp
        </KineticButton>
      </div>
    </header>
  );
}
