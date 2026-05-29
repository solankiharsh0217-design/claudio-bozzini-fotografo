"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { FAQ_ITEMS, SITE } from "@/lib/constants";

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="bg-[#FDF2F8] pt-28 pb-20">
      {/* Header */}
      <div className="text-center px-6 mb-16">
        <p className="font-sans-cb text-[10px] uppercase tracking-widest text-[#CA8A04] mb-3">
          Domande frequenti
        </p>
        <h1
          className="font-script text-[#831843] leading-none mb-4"
          style={{ fontSize: "clamp(3rem, 7vw, 5rem)" }}
        >
          FAQ
        </h1>
        <div className="divider-gold mb-4" />
        <p className="font-serif text-[#1C1917]/60 max-w-lg mx-auto" style={{ fontSize: "1.05rem" }}>
          Hai una domanda? Qui trovi le risposte alle richieste più frequenti.
          Per qualsiasi altro dubbio, non esitare a contattarmi.
        </p>
      </div>

      {/* Accordion */}
      <div className="max-w-2xl mx-auto px-6">
        {FAQ_ITEMS.map((item, i) => (
          <ScrollReveal key={item.q} delay={i * 60}>
            <div className="border-b border-[#DB2777]/15">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between py-5 text-left cursor-pointer group"
              >
                <span
                  className="font-serif text-[#831843] pr-4 group-hover:text-[#DB2777] transition-colors"
                  style={{ fontSize: "1.05rem", fontWeight: 600 }}
                >
                  {item.q}
                </span>
                <ChevronDown
                  size={16}
                  className={`text-[#CA8A04] shrink-0 transition-transform duration-300 ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {open === i && (
                <div className="pb-5">
                  <p className="font-serif text-[#1C1917]/70 leading-relaxed" style={{ fontSize: "0.97rem" }}>
                    {item.a}
                  </p>
                </div>
              )}
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* CTA */}
      <ScrollReveal delay={200}>
        <div className="text-center mt-16 px-6">
          <p className="font-serif text-[#1C1917]/60 mb-6" style={{ fontSize: "1.05rem" }}>
            Non hai trovato risposta? Contattami direttamente.
          </p>
          <a
            href={SITE.phoneLink}
            className="font-sans-cb text-xs uppercase tracking-widest px-8 py-3 bg-[#DB2777] text-white hover:bg-[#831843] transition-colors duration-200 inline-block cursor-pointer"
          >
            Chiamami: {SITE.phone}
          </a>
        </div>
      </ScrollReveal>
    </div>
  );
}
