"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ClipboardCheck, FileUp, PackageCheck } from "lucide-react";
import { PrescriptionTrigger } from "./PrescriptionDrawer";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const steps = [
  { title: "Send Prescription", icon: FileUp, description: "Share a clear photo of your prescription or tell us which everyday essentials you need." },
  { title: "Pharmacist Verification", icon: ClipboardCheck, description: "The pharmacist reviews your prescription and confirms availability before you place the order." },
  { title: "Pickup or Delivery", icon: PackageCheck, description: "Collect your order on Budihal Road or ask about doorstep delivery in your area." },
];

export function OrderSteps() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".step-progress", { scaleY: 0 }, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".steps-list",
          start: "top 65%",
          end: "bottom 65%",
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".order-step").forEach((step) => {
        const number = step.querySelector(".step-number-active");
        gsap.fromTo(number, { opacity: 0 }, {
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: step, start: "top 69%", end: "top 59%", scrub: true },
        });
      });
    });
    return () => media.revert();
  }, { scope });

  return (
    <section className="order-section" id="how-to-order" aria-labelledby="order-title" ref={scope}>
      <div className="frame order-layout">
        <div className="order-intro">
          <p className="eyebrow section-kicker"><span /> Ordering</p>
          <h2 id="order-title">How to order.</h2>
          <p>From prescription to pickup or local delivery in three steps.</p>
          <PrescriptionTrigger />
        </div>
        <div className="steps-list">
          <span className="step-track" aria-hidden="true"><span className="step-progress" /></span>
          <ol>
            {steps.map(({ title, icon: Icon, description }, index) => (
              <li className="order-step" key={title}>
                <span className="step-number" aria-hidden="true">
                  0{index + 1}
                  <span className="step-number-active">0{index + 1}</span>
                </span>
                <div>
                  <Icon size={25} strokeWidth={1.5} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
