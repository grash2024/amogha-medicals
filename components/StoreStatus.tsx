"use client";

import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

const minutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

export function StoreStatus({ hours }: { hours?: string }) {
  const [open, setOpen] = useState<boolean>();

  useEffect(() => {
    const range = hours?.match(/^((?:[01]\d|2[0-3]):[0-5]\d)\s*-\s*((?:[01]\d|2[0-3]):[0-5]\d)$/);
    if (!range) return;
    const start = minutes(range[1]);
    const end = minutes(range[2]);
    const update = () => {
      const now = minutes(clock.format(new Date()));
      setOpen(start <= end ? now >= start && now < end : now >= start || now < end);
    };
    update();
    const timer = window.setInterval(update, 15000);
    return () => window.clearInterval(timer);
  }, [hours]);

  return (
    <span className="store-status eyebrow" data-open={open === true}>
      <span className="status-dot" aria-hidden="true" />
      {open === undefined ? "Hours to confirm" : open ? "Open today" : "Closed now"}
    </span>
  );
}
