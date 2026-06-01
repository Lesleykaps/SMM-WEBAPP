"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { siteConfig } from "@/data/site";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-[70] transition-all duration-300 ${
          mobileOpen
            ? "bg-transparent border-b border-transparent h-20"
            : scrolled
              ? "bg-surface-dim/95 backdrop-blur-md border-b border-outline-variant h-16"
              : "bg-surface-dim/80 backdrop-blur-md border-b border-outline-variant h-20"
        }`}
      >
        <div className="flex justify-between items-center max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop h-full">
          <Link
            href="/"
            className="text-headline-md font-bold text-primary tracking-tight z-50"
          >
            {siteConfig.name}
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-stack-lg">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-body-md transition-colors ${
                  pathname === link.href
                    ? "text-primary font-bold border-b-2 border-primary pb-1"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <Link
            href="/contact"
            className="hidden md:block bg-primary text-on-primary px-stack-md py-stack-sm rounded-full text-sm font-bold hover:opacity-80 transition-opacity"
          >
            Let&apos;s Talk
          </Link>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-primary p-2 z-50"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Fullscreen mobile menu */}
      <div
        className={`md:hidden fixed inset-0 z-[60] bg-black flex flex-col items-center justify-center transition-all duration-500 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[32px] font-bold tracking-tight transition-colors ${
                pathname === link.href
                  ? "text-primary"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="bg-primary text-on-primary px-10 py-4 rounded-full text-body-lg font-bold mt-4 hover:opacity-80 transition-opacity"
          >
            Let&apos;s Talk
          </Link>
        </div>

        <div className="absolute bottom-12 text-on-surface-variant text-body-md">
          {siteConfig.email}
        </div>
      </div>
    </>
  );
}
