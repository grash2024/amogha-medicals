import { Plus } from "lucide-react";

export function Brand() {
  return (
    <a href="#top" className="brand" aria-label="Amogha Medicals home">
      <span className="brand-mark"><Plus size={24} strokeWidth={1.5} aria-hidden="true" /></span>
      <span>Amogha<strong> Medicals</strong></span>
    </a>
  );
}
