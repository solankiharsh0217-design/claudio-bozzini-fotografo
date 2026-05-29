import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy – Claudio Bozzini Fotografo",
};

export default function CookiePolicyPage() {
  return (
    <div className="bg-[#FDF2F8] pt-28 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <h1
          className="font-script text-[#831843] mb-8 leading-none"
          style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
        >
          Cookie Policy
        </h1>
        <div className="divider-gold mb-10 mx-0" style={{ margin: "0 0 2.5rem 0" }} />
        <div className="font-serif text-[#1C1917]/70 leading-relaxed space-y-4" style={{ fontSize: "1rem" }}>
          <p>
            Questo sito utilizza esclusivamente cookie tecnici necessari al corretto
            funzionamento delle pagine. Non vengono utilizzati cookie di profilazione
            o tracciamento di terze parti.
          </p>
          <p>
            I cookie tecnici non richiedono il consenso dell'utente ai sensi
            del D.Lgs. 196/2003 e successive modifiche.
          </p>
          <p className="text-[#1C1917]/40 text-xs font-sans-cb uppercase tracking-widest">
            Ultimo aggiornamento: 2024
          </p>
        </div>
      </div>
    </div>
  );
}
