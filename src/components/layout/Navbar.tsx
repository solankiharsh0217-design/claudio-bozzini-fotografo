"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 navbar-blur ${
        scrolled
          ? "bg-[#FDF2F8]/90 shadow-md shadow-rose-100/40 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 cursor-pointer">
          <Image
            src="/images/logo.png"
            alt={SITE.name}
            width={48}
            height={48}
            className="object-contain mix-blend-multiply"
          />
          <div className="hidden sm:block">
            <div
              className="font-script text-[#DB2777] leading-none"
              style={{ fontSize: "1.5rem" }}
            >
              {SITE.name}
            </div>
            <div
              className="font-sans-cb text-[#831843] uppercase tracking-widest"
              style={{ fontSize: "0.6rem" }}
            >
              {SITE.role}
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-sans-cb text-xs uppercase tracking-widest transition-colors duration-200 cursor-pointer ${
                pathname === link.href
                  ? "text-[#DB2777]"
                  : "text-[#831843] hover:text-[#DB2777]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={SITE.phoneLink}
            className="font-sans-cb text-xs uppercase tracking-widest px-4 py-2 border border-[#CA8A04] text-[#CA8A04] hover:bg-[#CA8A04] hover:text-white transition-colors duration-200 cursor-pointer"
          >
            Contattami
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-[#831843] cursor-pointer p-1"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#FDF2F8]/95 navbar-blur border-t border-rose-100 px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-sans-cb text-sm uppercase tracking-widest py-2 cursor-pointer ${
                pathname === link.href
                  ? "text-[#DB2777]"
                  : "text-[#831843] hover:text-[#DB2777]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={SITE.phoneLink}
            className="font-sans-cb text-sm uppercase tracking-widest py-2 text-[#CA8A04] cursor-pointer"
          >
            {SITE.phone}
          </a>
        </div>
      )}
    </header>
  );
}
