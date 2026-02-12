"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/95 shadow-lg shadow-violet/5 backdrop-blur-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold uppercase tracking-wider text-offwhite">
            Velvet<span className="text-violet"> Edge</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-8 md:flex">
          <a
            href="/#about"
            className="text-sm font-medium uppercase tracking-wider text-zinc-400 transition-colors hover:text-violet"
          >
            About
          </a>
          <a
            href="/#services"
            className="text-sm font-medium uppercase tracking-wider text-zinc-400 transition-colors hover:text-violet"
          >
            Services
          </a>
          <a
            href="/#visit"
            className="text-sm font-medium uppercase tracking-wider text-zinc-400 transition-colors hover:text-violet"
          >
            Visit
          </a>
          <Link
            href="/services"
            className="rounded-full bg-violet px-6 py-2 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-violet-dark"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-6 bg-offwhite transition-all duration-300 ${
              mobileOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-offwhite transition-all duration-300 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-offwhite transition-all duration-300 ${
              mobileOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 top-0 z-40 bg-black transition-transform duration-300 md:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-2xl font-bold uppercase tracking-wider text-offwhite"
            onClick={() => setMobileOpen(false)}
          >
            Velvet<span className="text-violet"> Edge</span>
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="text-3xl text-offwhite"
          >
            &times;
          </button>
        </div>
        <div className="flex flex-col items-center gap-8 pt-16">
          <a
            href="/#about"
            className="text-xl font-medium uppercase tracking-wider text-zinc-400 hover:text-violet"
            onClick={() => setMobileOpen(false)}
          >
            About
          </a>
          <a
            href="/#services"
            className="text-xl font-medium uppercase tracking-wider text-zinc-400 hover:text-violet"
            onClick={() => setMobileOpen(false)}
          >
            Services
          </a>
          <a
            href="/#visit"
            className="text-xl font-medium uppercase tracking-wider text-zinc-400 hover:text-violet"
            onClick={() => setMobileOpen(false)}
          >
            Visit
          </a>
          <Link
            href="/services"
            className="rounded-full bg-violet px-8 py-3 text-lg font-bold uppercase tracking-wider text-white hover:bg-violet-dark"
            onClick={() => setMobileOpen(false)}
          >
            Book Now
          </Link>
        </div>
      </div>
    </nav>
  );
}
