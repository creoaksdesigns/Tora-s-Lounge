"use client";

import { useEffect, useState } from "react";

// Same hours every day: 8am to midnight, Abuja time.
export default function OpenStatus() {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const hour =
        Number(
          new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: "Africa/Lagos" }).format(new Date())
        ) % 24;
      setOpen(hour >= 8);
    } catch {
      /* keep the neutral text */
    }
  }, []);

  const text =
    open === null ? "Open every day, 8am to midnight" : open ? "Open now, until midnight" : "Closed now, opens at 8am";

  return (
    <span className={"status" + (open ? " on" : "")}>
      <b />
      <span>{text}</span>
    </span>
  );
}
