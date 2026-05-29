import Image from "next/image";
import Link from "next/link";
import { Phone, MapPin, Camera, Heart, BookOpen, Sparkles } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SITE, SERVICES, STATS, GALLERY_IMAGES } from "@/lib/constants";

const iconMap = {
  heart: Heart,
  camera: Camera,
  book: BookOpen,
  sparkles: Sparkles,
};

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="/images/hero.jpg"
          alt="Fotografo matrimoni Varese - Claudio Bozzini"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <p
            className="animate-fade-in font-sans-cb text-[10px] uppercase tracking-[0.3em] text-[#FDE68A] mb-4"
          >
            Fotografo per Matrimoni · Varese
          </p>
          <h1
            className="animate-fade-in animate-delay-200 font-script text-white mb-6 leading-none"
            style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}
          >
            {SITE.name}
          </h1>
          <div className="animate-fade-in animate-delay-300 divider-gold mb-6" />
          <p
            className="animate-fade-in animate-delay-400 font-serif text-white/85 mb-10 leading-relaxed"
            style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)" }}
          >
            {SITE.tagline}
          </p>
          <div className="animate-fade-in animate-delay-500 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={SITE.phoneLink}
              className="font-sans-cb text-xs uppercase tracking-widest px-8 py-3 bg-[#CA8A04] text-white hover:bg-[#a16207] transition-colors duration-200 cursor-pointer"
            >
              Contattami
            </a>
            <Link
              href="/gallery"
              className="font-sans-cb text-xs uppercase tracking-widest px-8 py-3 border border-white/60 text-white hover:bg-white/10 transition-colors duration-200 cursor-pointer"
            >
              Guarda la Gallery
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-white/60 animate-pulse" />
        </div>
      </section>

      {/* STATS BAR */}
      <section className="bg-[#831843] py-8">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map((s) => (
            <div key={s.label}>
              <div
                className="font-script text-[#FDE68A] leading-none mb-1"
                style={{ fontSize: "2.2rem" }}
              >
                {s.value}
              </div>
              <div className="font-sans-cb text-[9px] uppercase tracking-widest text-white/70">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INTRO / ABOUT PREVIEW */}
      <section className="section-pad bg-[#FDF2F8]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <div className="relative">
              <Image
                src="/images/claudio.png"
                alt="Claudio Bozzini - Fotografo"
                width={520}
                height={620}
                className="object-cover w-full rounded-none shadow-2xl"
              />
              {/* Gold frame accent */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#CA8A04]/40 pointer-events-none" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <p className="font-sans-cb text-[10px] uppercase tracking-widest text-[#CA8A04] mb-4">
              Il Fotografo
            </p>
            <h2
              className="font-script text-[#831843] leading-none mb-6"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
            >
              Una passione lunga 40 anni
            </h2>
            <div className="divider-gold mb-6 mx-0" style={{ margin: "0 0 1.5rem 0" }} />
            <p className="font-serif text-[#1C1917]/75 leading-relaxed mb-4" style={{ fontSize: "1.05rem" }}>
              Dal 1983 racconto il giorno più bello della vostra vita con uno stile
              spontaneo, giovane ed elegante. Ogni matrimonio è un evento unico
              ed irripetibile: il mio obiettivo è cogliere ogni emozione, ogni
              sguardo, ogni dettaglio che rimarrà per sempre.
            </p>
            <p className="font-serif text-[#1C1917]/75 leading-relaxed mb-8" style={{ fontSize: "1.05rem" }}>
              Opero in tutta la Lombardia, in Italia e in Svizzera con doppio
              corredo professionale Nikon e una cura personale in post-produzione
              che rende ogni album unico.
            </p>

            {/* Awards */}
            <div className="mb-8">
              <p className="font-sans-cb text-[9px] uppercase tracking-widest text-[#CA8A04] mb-3">
                Wedding Awards
              </p>
              <div className="flex gap-2 flex-wrap">
                {["2018","2019","2020","2021","2022"].map((y) => (
                  <span
                    key={y}
                    className="font-sans-cb text-[10px] px-3 py-1 border border-[#CA8A04]/50 text-[#831843]"
                  >
                    {y}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href="/biografia"
              className="font-sans-cb text-xs uppercase tracking-widest px-6 py-3 bg-[#DB2777] text-white hover:bg-[#831843] transition-colors duration-200 inline-block cursor-pointer"
            >
              Leggi la Biografia
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-pad bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="font-sans-cb text-[10px] uppercase tracking-widest text-[#CA8A04] mb-3">
                Cosa offro
              </p>
              <h2
                className="font-script text-[#831843] leading-none mb-4"
                style={{ fontSize: "clamp(2.5rem, 5vw, 3.5rem)" }}
              >
                I miei servizi
              </h2>
              <div className="divider-gold" />
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s, i) => {
              const Icon = iconMap[s.icon as keyof typeof iconMap];
              return (
                <ScrollReveal key={s.title} delay={i * 100}>
                  <div className="card-hover bg-[#FDF2F8] p-8 flex flex-col items-start h-full">
                    <div className="w-10 h-10 flex items-center justify-center mb-6 border border-[#CA8A04]/40">
                      <Icon size={18} className="text-[#CA8A04]" />
                    </div>
                    <h3
                      className="font-serif text-[#831843] mb-3"
                      style={{ fontSize: "1.15rem", fontWeight: 600 }}
                    >
                      {s.title}
                    </h3>
                    <p className="font-sans-cb text-xs text-[#1C1917]/60 leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="section-pad bg-[#FDF2F8]">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="font-sans-cb text-[10px] uppercase tracking-widest text-[#CA8A04] mb-3">
                Il mio lavoro
              </p>
              <h2
                className="font-script text-[#831843] leading-none mb-4"
                style={{ fontSize: "clamp(2.5rem, 5vw, 3.5rem)" }}
              >
                Gallery
              </h2>
              <div className="divider-gold" />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {GALLERY_IMAGES.slice(0, 6).map((img, i) => (
              <ScrollReveal key={img.src} delay={i * 80}>
                <div className="gallery-item aspect-square relative overflow-hidden bg-rose-50">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={200}>
            <div className="text-center mt-10">
              <Link
                href="/gallery"
                className="font-sans-cb text-xs uppercase tracking-widest px-8 py-3 border border-[#DB2777] text-[#DB2777] hover:bg-[#DB2777] hover:text-white transition-colors duration-200 inline-block cursor-pointer"
              >
                Vedi tutta la Gallery
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="relative py-24 overflow-hidden">
        <Image
          src="/images/gallery2.jpg"
          alt="Matrimonio"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#831843]/75" />
        <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
          <ScrollReveal>
            <p className="font-sans-cb text-[10px] uppercase tracking-widest text-[#FDE68A] mb-4">
              Prenota il tuo servizio
            </p>
            <h2
              className="font-script text-white mb-6 leading-none"
              style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
            >
              Il vostro giorno speciale merita il meglio
            </h2>
            <div className="divider-gold mb-8" />
            <p className="font-serif text-white/80 mb-10 leading-relaxed">
              Contattami per verificare la disponibilità per la vostra data. La
              prenotazione si fissa con un acconto di {SITE.deposit}.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={SITE.phoneLink}
                className="font-sans-cb text-xs uppercase tracking-widest px-8 py-3 bg-[#CA8A04] text-white hover:bg-[#a16207] transition-colors duration-200 flex items-center gap-2 cursor-pointer"
              >
                <Phone size={13} />
                {SITE.phone}
              </a>
              <Link
                href="/faq"
                className="font-sans-cb text-xs uppercase tracking-widest px-8 py-3 border border-white/50 text-white hover:bg-white/10 transition-colors duration-200 cursor-pointer"
              >
                Domande Frequenti
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CONTACT PREVIEW */}
      <section className="section-pad bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <p className="font-sans-cb text-[10px] uppercase tracking-widest text-[#CA8A04] mb-3">
              Dove trovarmi
            </p>
            <h2
              className="font-script text-[#831843] leading-none mb-4"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Contatti
            </h2>
            <div className="divider-gold mb-8" />
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 font-serif text-[#1C1917]/70">
              <a
                href={SITE.phoneLink}
                className="flex items-center gap-3 hover:text-[#DB2777] transition-colors cursor-pointer"
              >
                <Phone size={15} className="text-[#CA8A04]" />
                {SITE.phone}
              </a>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-[#DB2777] transition-colors cursor-pointer"
              >
                <MapPin size={15} className="text-[#CA8A04]" />
                {SITE.fullAddress}
              </a>
            </div>
            <p className="font-sans-cb text-[10px] uppercase tracking-widest text-[#831843]/40 mt-4">
              {SITE.area}
            </p>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
