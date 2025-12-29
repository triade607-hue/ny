"use client";

import Link from "next/link";
import Image from "next/image";

export function Logo() {
  return (
    <Link href="/" className="block">
      <Image
        src="/images/logo.png"
        alt="Nyquist-Shannon"
        width={200}
        height={50}
        priority
        style={{ height: "70px", width: "auto" }}
      />
    </Link>
  );
}
