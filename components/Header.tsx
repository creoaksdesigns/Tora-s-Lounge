"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const path = usePathname();
  const current = (href: string) => (path === href ? { "aria-current": "page" as const } : {});

  return (
    <header>
      <div className="wrap bar">
        <Link className="brand" href="/" aria-label="Tora's Lounge home">
          <Image src="/assets/logo-light.png" alt="Tora's Lounge" width={900} height={303} priority />
        </Link>
        <nav aria-label="Pages">
          <Link href="/" {...current("/")}>Home</Link>
          <Link href="/menu" {...current("/menu")}>Menu</Link>
        </nav>
        <Link className="btn sm" href="/reserve" {...current("/reserve")}>Reserve</Link>
      </div>
    </header>
  );
}
