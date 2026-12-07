"use client";

import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { FileUp, MessageCircle, Upload, X } from "lucide-react";
import { Drawer } from "./Drawer";
import { KineticButton } from "./KineticButton";
import { whatsappLink } from "@/lib/pharmacy";

const PrescriptionContext = createContext<() => void>(() => {});

export function PrescriptionProvider({ whatsapp, children }: { whatsapp: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <PrescriptionContext.Provider value={() => setOpen(true)}>
      {children}
      <Drawer open={open} onClose={() => setOpen(false)} id="prescription-title" title="Upload prescription" eyebrow="Prescription inquiry">
        <PrescriptionForm whatsapp={whatsapp} />
      </Drawer>
    </PrescriptionContext.Provider>
  );
}

export function PrescriptionTrigger({ plain = false }: { plain?: boolean }) {
  const open = useContext(PrescriptionContext);
  return plain
    ? <button type="button" className="nav-trigger" onClick={open} aria-haspopup="dialog">Upload Prescription</button>
    : <KineticButton onClick={open} aria-haspopup="dialog" icon={<FileUp size={18} strokeWidth={1.5} aria-hidden="true" />}>Upload Prescription</KineticButton>;
}

type Preview = { file: File; url: string };

function PrescriptionForm({ whatsapp }: { whatsapp: string }) {
  const input = useRef<HTMLInputElement>(null);
  const source = useRef("");
  const [preview, setPreview] = useState<Preview>();
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  useEffect(() => () => { if (source.current) URL.revokeObjectURL(source.current); }, []);

  function removeImage() {
    if (source.current) URL.revokeObjectURL(source.current);
    source.current = "";
    setPreview(undefined);
    setError("");
    if (input.current) input.current.value = "";
  }

  function selectImage(file?: File) {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Choose a JPG, PNG, or WebP image.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("Choose an image under 10 MB.");
      return;
    }

    if (source.current) URL.revokeObjectURL(source.current);
    const url = URL.createObjectURL(file);
    source.current = url;
    setPreview({ file, url });
    setError("");
  }

  function dispatch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!whatsapp) return;
    const fields = new FormData(event.currentTarget);
    const field = (name: string) => String(fields.get(name) ?? "").trim();
    const name = field("patient");
    const contact = field("contact");
    const medicines = field("medicines");
    if (!name || !contact) {
      setError("Enter the patient name and phone or area in Davangere.");
      return;
    }

    const message = [
      "Hello Amogha Medicals, I’d like to check availability for my prescription.",
      `Patient: ${name}`,
      `Phone or area: ${contact}`,
      medicines && `Medicines: ${medicines}`,
      preview && "I’ll attach the prescription photo in this chat.",
    ].filter(Boolean).join("\n");
    window.open(whatsappLink(whatsapp, message), "_blank", "noopener,noreferrer");
  }

  return (
    <form className="prescription-form" onSubmit={dispatch}>
      <p>Share your details so the pharmacist can check your prescription and confirm availability.</p>
      <label>
        Patient name
        <input name="patient" autoComplete="name" maxLength={100} required />
      </label>
      <label>
        Phone or area in Davangere
        <input name="contact" maxLength={100} required />
      </label>
      <label>
        Medicine list <span>(optional)</span>
        <textarea name="medicines" maxLength={700} rows={3} />
      </label>
      <div
        className="drop-zone"
        data-dragging={dragging}
        onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
        onDragLeave={(event) => {
          if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setDragging(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          selectImage(event.dataTransfer.files[0]);
        }}
      >
        <input
          id="prescription-image"
          className="sr-only"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          aria-label="Choose a prescription image"
          ref={input}
          onChange={(event) => {
            selectImage(event.currentTarget.files?.[0]);
            event.currentTarget.value = "";
          }}
        />
        <label htmlFor="prescription-image" className="drop-label">
          <Upload size={21} strokeWidth={1.5} aria-hidden="true" />
          <strong>{preview ? "Replace prescription image" : "Drop a photo here or choose a file"}</strong>
          <span>JPG, PNG or WebP · Up to 10 MB</span>
        </label>
      </div>
      {preview && (
        <div className="file-preview">
          {/* Blob URLs are local to this browser and need no image optimization. */}
          <img src={preview.url} alt="Selected prescription preview" />
          <span>{preview.file.name}</span>
          <button type="button" className="icon-button" onClick={removeImage} aria-label="Remove image">
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      )}
      {error && <p className="field-error" role="alert">{error}</p>}
      <p className="form-note">The photo preview stays in this browser. Attach the photo in WhatsApp before sending your message.</p>
      {!whatsapp && <p className="form-note">Online ordering is pending a confirmed WhatsApp number.</p>}
      <KineticButton type="submit" disabled={!whatsapp} icon={<MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />}>
        Continue to WhatsApp
      </KineticButton>
    </form>
  );
}
