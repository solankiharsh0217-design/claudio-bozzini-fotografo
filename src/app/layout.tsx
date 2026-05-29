import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${SITE.name} – Fotografo Matrimoni Varese`,
  description:
    "Claudio Bozzini fotografo per matrimoni in provincia di Varese. Servizi fotografici per matrimoni con stile spontaneo ed elegante in tutta la Lombardia, Italia e Svizzera.",
  keywords:
    "fotografo matrimoni varese, servizio fotografico nozze, fotografo matrimoni lombardia, claudio bozzini",
  openGraph: {
    title: `${SITE.name} – Fotografo Matrimoni Varese`,
    description: SITE.description,
    locale: "it_IT",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
