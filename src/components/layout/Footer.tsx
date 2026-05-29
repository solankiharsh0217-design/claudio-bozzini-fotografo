import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import { SITE, NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-[#1C1917] text-[#FDF2F8]">
      {/* Top section */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div>
          <div
            className="font-script text-[#F472B6] mb-2 leading-none"
            style={{ fontSize: "2.2rem" }}
          >
            {SITE.name}
          </div>
          <div className="font-sans-cb text-[10px] uppercase tracking-widest text-[#CA8A04] mb-4">
            {SITE.role}
          </div>
          <p className="font-serif text-sm text-[#FDF2F8]/70 leading-relaxed">
            {SITE.description}
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="font-sans-cb text-[10px] uppercase tracking-widest text-[#CA8A04] mb-6">
            Navigazione
          </h4>
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-serif text-sm text-[#FDF2F8]/70 hover:text-[#F472B6] transition-colors duration-200 cursor-pointer"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-sans-cb text-[10px] uppercase tracking-widest text-[#CA8A04] mb-6">
            Contatti
          </h4>
          <div className="flex flex-col gap-4">
            <a
              href={SITE.phoneLink}
              className="flex items-center gap-3 font-serif text-sm text-[#FDF2F8]/70 hover:text-[#F472B6] transition-colors duration-200 cursor-pointer"
            >
              <Phone size={14} className="text-[#CA8A04] shrink-0" />
              {SITE.phone}
            </a>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 font-serif text-sm text-[#FDF2F8]/70 hover:text-[#F472B6] transition-colors duration-200 cursor-pointer"
            >
              <MapPin size={14} className="text-[#CA8A04] shrink-0 mt-0.5" />
              <span>
                {SITE.address}
                <br />
                {SITE.city}
              </span>
            </a>
            <p className="font-serif text-xs text-[#FDF2F8]/40 pl-5">
              {SITE.area}
            </p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[#CA8A04]/40 to-transparent" />
      </div>

      {/* Bottom */}
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] font-sans-cb uppercase tracking-widest text-[#FDF2F8]/30">
        <span>© {new Date().getFullYear()} {SITE.fullName} — {SITE.piva}</span>
        <div className="flex gap-4">
          <Link href="/privacy-policy" className="hover:text-[#F472B6] transition-colors cursor-pointer">
            Privacy Policy
          </Link>
          <Link href="/cookie-policy" className="hover:text-[#F472B6] transition-colors cursor-pointer">
            Cookie Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
