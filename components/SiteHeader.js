"use client";

import { useState } from "react";
import Link from "next/link";
import { NAV_LINKS } from "./navLinks";

export default function SiteHeader({ activePath = "/" }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-3 left-1/2 z-50 w-[94%] max-w-6xl -translate-x-1/2">
      <nav className="flex h-[50px] items-center justify-between rounded-full border border-emerald-300/20 bg-[#0f1822]/90 px-4 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-6">
        <Link
          href="/"
          className="bg-gradient-to-r from-[#7cffb2] via-[#00c2a8] to-[#ffb84d] bg-clip-text text-xl font-extrabold tracking-tight text-transparent md:text-2xl"
        >
          ALLUVI
        </Link>
        <div className="hidden items-center gap-10 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`text-sm font-medium transition ${
                activePath === link.href
                  ? "text-emerald-200"
                  : "text-emerald-100/75 hover:text-emerald-200"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <button
          type="button"
          className="rounded-md border border-emerald-300/30 px-3 py-1 text-xs text-emerald-100 md:hidden"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          Menu
        </button>
      </nav>
      {mobileMenuOpen && (
        <div className="mt-2 rounded-2xl border border-emerald-300/20 bg-[#0f1822]/95 p-3 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm ${
                  activePath === link.href
                    ? "bg-white/10 text-emerald-200"
                    : "text-emerald-100/80 hover:bg-white/5 hover:text-emerald-200"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
