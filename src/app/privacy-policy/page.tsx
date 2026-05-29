import { SITE } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy – Claudio Bozzini Fotografo",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#FDF2F8] pt-28 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <h1
          className="font-script text-[#831843] mb-8 leading-none"
          style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
        >
          Privacy Policy
        </h1>
        <div className="divider-gold mb-10 mx-0" style={{ margin: "0 0 2.5rem 0" }} />
        <div className="font-serif text-[#1C1917]/70 leading-relaxed space-y-4" style={{ fontSize: "1rem" }}>
          <p>Titolare del trattamento: <strong>{SITE.fullName}</strong> — {SITE.fullAddress} — {SITE.piva}</p>
          <p>
            I dati personali raccolti tramite questo sito (nome, numero di telefono, email)
            sono trattati esclusivamente per rispondere alle richieste di contatto e
            preventivo. I dati non vengono ceduti a terzi.
          </p>
          <p>
            Per esercitare i diritti di accesso, rettifica o cancellazione dei propri dati,
            è possibile contattare il titolare al numero {SITE.phone}.
          </p>
          <p className="text-[#1C1917]/40 text-xs font-sans-cb uppercase tracking-widest">
            Ultimo aggiornamento: 2024
          </p>
        </div>
      </div>
    </div>
  );
}
