"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "../lib/data";

// On phones, the main action stays one tap away at the bottom of the screen.
export default function MobileBar() {
  const path = usePathname();
  if (path === "/reserve") return null;

  return (
    <div className="mbar">
      <Link className="btn" href="/reserve">Reserve a table</Link>
      <a className="btn ghost" href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">Directions</a>
    </div>
  );
}
