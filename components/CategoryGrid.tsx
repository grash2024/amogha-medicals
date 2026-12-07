"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Baby, Cross, HeartPulse, Leaf, MessageCircle, Pill, Sprout } from "lucide-react";
import { Drawer } from "./Drawer";
import { KineticButton } from "./KineticButton";
import { whatsappLink } from "@/lib/pharmacy";

const categories = [
  {
    name: "Prescription Medicines", icon: Pill,
    description: "Prescribed treatments and regular refills.",
    items: ["Prescription tablets and capsules", "Prescribed creams and drops", "Regular prescription refills"],
  },
  {
    name: "Diabetes & Cardiac Care", icon: HeartPulse,
    description: "Supplies for everyday monitoring and care.",
    items: ["Blood glucose meters", "Test strips and lancets", "Blood pressure monitors"],
  },
  {
    name: "Baby & Mother Care", icon: Baby,
    description: "Essentials for mothers and little ones.",
    items: ["Baby wipes and diapers", "Baby skincare", "Nursing and maternity essentials"],
  },
  {
    name: "Surgical & First Aid", icon: Cross,
    description: "Dressings, supports and first-aid supplies.",
    items: ["Sterile gauze and dressings", "Adhesive bandages and medical tape", "Supports and braces"],
  },
  {
    name: "Wellness & Supplements", icon: Sprout,
    description: "Vitamins and daily wellness essentials.",
    items: ["Multivitamins", "Mineral supplements", "Oral rehydration products"],
  },
  {
    name: "Ayurvedic & Daily OTC", icon: Leaf,
    description: "Traditional care and over-the-counter essentials.",
    items: ["Ayurvedic personal care", "Cough lozenges", "Everyday topical balms"],
  },
] as const;

export function CategoryGrid({ whatsapp }: { whatsapp: string }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const [selected, setSelected] = useState<(typeof categories)[number] | null>(null);

  return (
    <>
      <div className="category-grid" onPointerLeave={() => setHovered(null)}>
        {categories.map(({ name, icon: Icon, description }, index) => (
          <button
            type="button"
            key={name}
            className="category"
            aria-haspopup="dialog"
            onPointerEnter={(event) => { if (event.pointerType !== "touch") setHovered(index); }}
            onFocus={(event) => {
              setFocused(index);
              if (event.currentTarget.matches(":focus-visible")) setHovered(null);
            }}
            onBlur={() => setFocused(null)}
            onClick={() => setSelected(categories[index])}
          >
            {(hovered ?? focused) === index && <motion.span className="category-hover" layoutId="category-hover" aria-hidden="true" />}
            <span className="category-icons">
              <Icon size={27} strokeWidth={1.5} aria-hidden="true" />
              <ArrowUpRight size={19} strokeWidth={1.5} className="category-arrow" aria-hidden="true" />
            </span>
            <span className="category-title">{name}</span>
            <span className="category-description">{description}</span>
          </button>
        ))}
      </div>
      <Drawer open={selected !== null} onClose={() => setSelected(null)} id="inquiry-title" title={selected?.name ?? ""} eyebrow="Quick inquiry">
        {selected && (
          <div className="category-inquiry">
            <p>Ask the pharmacy about these common items and any specific brands you need.</p>
            <ul>{selected.items.map((item) => <li key={item}>{item}</li>)}</ul>
            {whatsapp ? (
              <KineticButton
                href={whatsappLink(whatsapp, `Hello Amogha Medicals, I’d like to check availability for ${selected.name}. Can you help?`)}
                target="_blank"
                icon={<MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />}
              >
                Ask Availability on WhatsApp
              </KineticButton>
            ) : (
              <>
                <KineticButton disabled>Ask Availability on WhatsApp</KineticButton>
                <p className="form-note">The pharmacy’s WhatsApp number is awaiting confirmation.</p>
              </>
            )}
          </div>
        )}
      </Drawer>
    </>
  );
}
