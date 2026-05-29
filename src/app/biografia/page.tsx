import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SITE } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Biografia – Claudio Bozzini Fotografo Matrimoni Varese",
  description:
    "Scopri la storia di Claudio Bozzini: dalla prima reflex nel 1983 a oltre 40 anni di passione per la fotografia matrimoniale in Lombardia.",
};

const TIMELINE = [
  { year: "1983", text: "Acquisto della prima fotocamera reflex completamente manuale. A soli quindici anni iniziavo già ad aiutare fotografi professionisti di Varese." },
  { year: "~1987", text: "A diciotto anni realizzai il mio primo servizio matrimoniale. Gli sposi rimasero molto soddisfatti." },
  { year: "1999", text: "Inizio dell'affiancamento della fotocamera digitale a quella a pellicola. Un mondo nuovo e affascinante." },
  { year: "2001", text: "Fotografo e tecnico correttore in fotografia digitale. Utilizzo di programmi professionali per colori perfetti, vividi e unici." },
  { year: "Oggi", text: "Oltre 40 anni di passione. Servizi matrimoniali in tutta la Lombardia, Italia e Svizzera con doppio corredo Nikon professionale." },
];

export default function BiografiaPage() {
  return (
    <div className="bg-[#FDF2F8] pt-28 pb-20">
      {/* Header */}
      <div className="text-center px-6 mb-16">
        <p className="font-sans-cb text-[10px] uppercase tracking-widest text-[#CA8A04] mb-3">
          Chi sono
        </p>
        <h1
          className="font-script text-[#831843] leading-none mb-4"
          style={{ fontSize: "clamp(3rem, 7vw, 5rem)" }}
        >
          Biografia
        </h1>
        <div className="divider-gold" />
      </div>

      {/* Main content */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start mb-20">
        <ScrollReveal>
          <div className="relative">
            <Image
              src="/images/claudio.png"
              alt="Claudio Bozzini - Fotografo"
              width={540}
              height={660}
              className="object-cover w-full shadow-2xl"
            />
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#CA8A04]/30 pointer-events-none" />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <p className="font-sans-cb text-[10px] uppercase tracking-widest text-[#CA8A04] mb-4">
            La mia storia
          </p>
          <blockquote
            className="font-script text-[#DB2777] mb-6 leading-snug"
            style={{ fontSize: "1.8rem" }}
          >
            "La fotografia è una passione che porto dentro di me da più di quarant'anni."
          </blockquote>
          <div className="space-y-4 font-serif text-[#1C1917]/75 leading-relaxed" style={{ fontSize: "1.02rem" }}>
            <p>
              Ho iniziato a conoscere e amare la fotografia grazie ad uno zio che, durante
              le sere d'estate, proiettava le diapositive delle sue vacanze su un telo bianco
              in giardino: il cortile s'illuminava di colori, d'immagini meravigliose e la
              serata si animava con i vicini di casa che, incuriositi, partecipavano allo
              spettacolo rimanendo piacevolmente sorpresi.
            </p>
            <p>
              Nel 1983 l'acquisto della mia prima fotocamera reflex, completamente manuale,
              segnò l'inizio della mia carriera professionale: a soli quindici anni aiutavo
              già alcuni fotografi professionisti di Varese.
            </p>
            <p>
              Avevo solo diciotto anni quando accettai di realizzare il servizio fotografico
              per il matrimonio di un amico. Gli sposi rimasero molto soddisfatti del mio
              lavoro. Da quel momento iniziai, anno dopo anno, a migliorare i miei scatti,
              a perfezionare il mio lavoro e ad approfondire nuove tecniche per gli album.
            </p>
            <p>
              Nel 1999 iniziai ad affiancare alla fotocamera con pellicola quella digitale.
              Dal 2001 sono fotografo e tecnico correttore in fotografia digitale, usando
              solo programmi di ultima generazione per rendere ogni album con colori
              perfetti, vividi e unici.
            </p>
            <p>
              Personalmente elaboro colori, saturazioni, contrasti, luci e tutti i parametri
              che ritengo opportuni per ottenere le fotografie perfette da inserire negli
              impaginati grafici per i miei album.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-[#DB2777]/20">
            <p className="font-script text-[#831843]" style={{ fontSize: "1.6rem" }}>
              Claudio Bozzini
            </p>
            <p className="font-sans-cb text-[9px] uppercase tracking-widest text-[#CA8A04] mt-1">
              {SITE.role}
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Timeline */}
      <div className="max-w-3xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2
              className="font-script text-[#831843] leading-none mb-4"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Il percorso
            </h2>
            <div className="divider-gold" />
          </div>
        </ScrollReveal>

        <div className="relative pl-8 border-l border-[#CA8A04]/30">
          {TIMELINE.map((item, i) => (
            <ScrollReveal key={item.year} delay={i * 100}>
              <div className="mb-10 relative">
                <div className="absolute -left-[2.35rem] w-3 h-3 rounded-full bg-[#CA8A04] border-2 border-[#FDF2F8]" />
                <p className="font-sans-cb text-[10px] uppercase tracking-widest text-[#CA8A04] mb-2">
                  {item.year}
                </p>
                <p className="font-serif text-[#1C1917]/70 leading-relaxed">
                  {item.text}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
