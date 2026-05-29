import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { GALLERY_IMAGES } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery – Claudio Bozzini Fotografo Matrimoni Varese",
  description:
    "Scopri la gallery fotografica di Claudio Bozzini: reportage matrimoniali, ritratti di sposi e momenti unici catturati con stile elegante in tutta la Lombardia.",
};

const ALL_GALLERY = [
  ...GALLERY_IMAGES,
  { src: "/images/g4.jpg",  alt: "Matrimonio romantico" },
  { src: "/images/g5.jpg",  alt: "Sposi in posa" },
  { src: "/images/g6.jpg",  alt: "Cerimonia" },
  { src: "/images/g7.jpg",  alt: "Dettaglio matrimonio" },
  { src: "/images/g8.jpg",  alt: "Ritratto sposi" },
  { src: "/images/g9.jpg",  alt: "Festa" },
  { src: "/images/g10.jpg", alt: "Location" },
  { src: "/images/g11.jpg", alt: "Momento romantico" },
  { src: "/images/g12.jpg", alt: "Emozione" },
].filter((v, i, a) => a.findIndex(x => x.src === v.src) === i);

export default function GalleryPage() {
  return (
    <div className="bg-[#FDF2F8] pt-28 pb-20">
      {/* Header */}
      <div className="text-center px-6 mb-14">
        <p className="font-sans-cb text-[10px] uppercase tracking-widest text-[#CA8A04] mb-3">
          Il mio lavoro
        </p>
        <h1
          className="font-script text-[#831843] leading-none mb-4"
          style={{ fontSize: "clamp(3rem, 7vw, 5rem)" }}
        >
          Gallery
        </h1>
        <div className="divider-gold mb-4" />
        <p className="font-serif text-[#1C1917]/60 max-w-lg mx-auto" style={{ fontSize: "1.05rem" }}>
          Ogni scatto racconta un'emozione unica. Qui trovi una selezione dei miei
          servizi fotografici per matrimoni.
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="columns-2 md:columns-3 lg:columns-4 gap-2 space-y-2">
          {ALL_GALLERY.map((img, i) => (
            <ScrollReveal key={img.src + i} delay={Math.min(i * 50, 400)}>
              <div className="gallery-item break-inside-avoid relative overflow-hidden bg-rose-50">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={800}
                  className="w-full h-auto object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
