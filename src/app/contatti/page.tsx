import { Phone, MapPin, Clock } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SITE } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contatti – Claudio Bozzini Fotografo Matrimoni Varese",
  description:
    "Contatta Claudio Bozzini per il servizio fotografico del tuo matrimonio. Disponibile in tutta la Lombardia, Italia e Svizzera.",
};

export default function ContattiPage() {
  return (
    <div className="bg-[#FDF2F8] pt-28 pb-20">
      {/* Header */}
      <div className="text-center px-6 mb-16">
        <p className="font-sans-cb text-[10px] uppercase tracking-widest text-[#CA8A04] mb-3">
          Parliamo del vostro giorno speciale
        </p>
        <h1
          className="font-script text-[#831843] leading-none mb-4"
          style={{ fontSize: "clamp(3rem, 7vw, 5rem)" }}
        >
          Contatti
        </h1>
        <div className="divider-gold" />
      </div>

      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">
        {/* Contact info */}
        <ScrollReveal>
          <div className="bg-white p-10 shadow-sm">
            <h2
              className="font-script text-[#831843] mb-8 leading-none"
              style={{ fontSize: "2rem" }}
            >
              Come contattarmi
            </h2>

            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 border border-[#CA8A04]/40 flex items-center justify-center shrink-0">
                  <Phone size={14} className="text-[#CA8A04]" />
                </div>
                <div>
                  <p className="font-sans-cb text-[9px] uppercase tracking-widest text-[#CA8A04] mb-1">
                    Telefono / WhatsApp
                  </p>
                  <a
                    href={SITE.phoneLink}
                    className="font-serif text-[#831843] hover:text-[#DB2777] transition-colors cursor-pointer"
                    style={{ fontSize: "1.1rem" }}
                  >
                    {SITE.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-9 h-9 border border-[#CA8A04]/40 flex items-center justify-center shrink-0">
                  <MapPin size={14} className="text-[#CA8A04]" />
                </div>
                <div>
                  <p className="font-sans-cb text-[9px] uppercase tracking-widest text-[#CA8A04] mb-1">
                    Sede
                  </p>
                  <a
                    href={SITE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-[#831843] hover:text-[#DB2777] transition-colors cursor-pointer"
                  >
                    {SITE.address}
                    <br />
                    {SITE.city}
                  </a>
                  <p className="font-sans-cb text-[9px] text-[#1C1917]/40 mt-1 uppercase tracking-widest">
                    {SITE.piva}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-9 h-9 border border-[#CA8A04]/40 flex items-center justify-center shrink-0">
                  <Clock size={14} className="text-[#CA8A04]" />
                </div>
                <div>
                  <p className="font-sans-cb text-[9px] uppercase tracking-widest text-[#CA8A04] mb-1">
                    Zona di copertura
                  </p>
                  <p className="font-serif text-[#831843]">{SITE.area}</p>
                  <p className="font-sans-cb text-[9px] text-[#1C1917]/40 mt-1 uppercase tracking-widest">
                    Supplemento per distanze oltre 80km
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-[#DB2777]/15">
              <p className="font-sans-cb text-[9px] uppercase tracking-widest text-[#CA8A04] mb-3">
                Come prenotare
              </p>
              <p className="font-serif text-[#1C1917]/70 leading-relaxed text-sm">
                Chiamami o scrivimi su WhatsApp per verificare la disponibilità
                per la vostra data. La prenotazione si fissa con un acconto di{" "}
                <span className="text-[#DB2777]">{SITE.deposit}</span>. Preferisco
                sempre incontrare la coppia di persona per conoscerci.
              </p>
            </div>

            <div className="mt-8 flex gap-4">
              <a
                href={SITE.phoneLink}
                className="font-sans-cb text-xs uppercase tracking-widest px-6 py-3 bg-[#DB2777] text-white hover:bg-[#831843] transition-colors duration-200 cursor-pointer"
              >
                Chiama ora
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans-cb text-xs uppercase tracking-widest px-6 py-3 border border-[#CA8A04] text-[#CA8A04] hover:bg-[#CA8A04] hover:text-white transition-colors duration-200 cursor-pointer"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* Map embed placeholder / info box */}
        <ScrollReveal delay={150}>
          <div className="h-full min-h-[400px] bg-[#831843]/5 border border-[#DB2777]/15 flex flex-col items-center justify-center p-10 text-center">
            <div
              className="font-script text-[#DB2777] mb-4 leading-none"
              style={{ fontSize: "2.5rem" }}
            >
              Biandronno (VA)
            </div>
            <p className="font-sans-cb text-[9px] uppercase tracking-widest text-[#CA8A04] mb-6">
              Provincia di Varese · Lombardia
            </p>
            <p className="font-serif text-[#1C1917]/60 leading-relaxed mb-8 text-sm">
              {SITE.address}
              <br />
              {SITE.city}
            </p>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans-cb text-xs uppercase tracking-widest px-6 py-3 border border-[#831843]/30 text-[#831843] hover:bg-[#831843] hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Apri su Google Maps
            </a>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
