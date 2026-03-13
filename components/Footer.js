"use client";

import Link from "next/link";
import { NAV_LINKS } from "./navLinks";

const POLICY_LINKS = [
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

export default function Footer({ links = NAV_LINKS }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0b121b]/80 px-4 py-10 backdrop-blur sm:px-6 md:px-12 lg:px-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="bg-gradient-to-r from-[#7cffb2] via-[#00c2a8] to-[#ffb84d] bg-clip-text text-2xl font-extrabold tracking-tight text-transparent">
            ALLUVI
          </p>
          <p className="mt-2 text-sm text-slate-300">Advanced pharmaceutical innovation for global healthcare.</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-emerald-100/75 transition hover:text-emerald-200"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-6 w-full max-w-7xl border-t border-white/10 pt-5">
        <div className="mb-4 flex flex-wrap items-center gap-4">
          {POLICY_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs tracking-[0.08em] text-slate-300 transition hover:text-emerald-200 uppercase"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <p className="text-xs tracking-[0.16em] text-slate-400 uppercase">
          Copyright {year} Alluvi Biopharma. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
