export const SITE = {
  name: "Claudio Bozzini",
  fullName: "Fotografia Bozzini Claudio",
  role: "Fotografo per Matrimoni",
  tagline: "La professionalità per il servizio fotografico del tuo matrimonio",
  description:
    "Claudio Bozzini fotografo, in provincia di Varese, realizza servizi fotografici per matrimoni ed altre manifestazioni in genere. Ogni matrimonio è un evento unico ed irripetibile.",
  phone: "+39 338 9234040",
  phoneLink: "tel:+393389234040",
  email: "",
  emailLink: "",
  whatsapp: "https://wa.me/393389234040",
  address: "Via Isola Virginia, 2b",
  city: "21024 Biandronno (VA)",
  fullAddress: "Via Isola Virginia, 2b – 21024 Biandronno (VA)",
  mapsUrl: "https://maps.google.com/?q=Via+Isola+Virginia+2b+Biandronno+VA",
  piva: "P.I. 03492850122",
  area: "Lombardia · Italia · Svizzera",
  deposit: "€200",
} as const;

export const NAV_LINKS = [
  { label: "Home",      href: "/" },
  { label: "Gallery",   href: "/gallery" },
  { label: "Biografia", href: "/biografia" },
  { label: "FAQ",       href: "/faq" },
  { label: "Contatti",  href: "/contatti" },
] as const;

export const AWARDS = [
  { year: "2018", src: "/images/award-2022.jpg", alt: "Wedding Award 2018" },
  { year: "2019", src: "/images/award-2022.jpg", alt: "Wedding Award 2019" },
  { year: "2020", src: "/images/award-2022.jpg", alt: "Wedding Award 2020" },
  { year: "2021", src: "/images/award-2022.jpg", alt: "Wedding Award 2021" },
  { year: "2022", src: "/images/award-2022.jpg", alt: "Wedding Award 2022" },
] as const;

export const SERVICES = [
  {
    title: "Servizio Matrimoniale",
    description:
      "Copertura completa della giornata dalla preparazione alla festa, con uno stile spontaneo, giovane ed elegante. Da 600 a oltre 1000 scatti.",
    icon: "heart",
  },
  {
    title: "Reportage Fotografico",
    description:
      "Ogni prezioso istante catturato con attenzione: la gioia, le carezze, gli sguardi d'amore, la felicità degli amici e l'affetto dei familiari.",
    icon: "camera",
  },
  {
    title: "Album su Misura",
    description:
      "Album a libro (24x30, 30x40) e tradizionali (35x35, 40x40). Copertine in ecopelle, cuoio, seta, satin, alcantara e molto altro.",
    icon: "book",
  },
  {
    title: "Post-Produzione",
    description:
      "Elaborazione personale di colori, saturazioni, contrasti e luci con programmi professionali. 100 foto in post-produzione incluse.",
    icon: "sparkles",
  },
] as const;

export const STATS = [
  { value: "40+", label: "Anni di esperienza" },
  { value: "600+", label: "Scatti per matrimonio" },
  { value: "5",   label: "Wedding Awards" },
  { value: "€200", label: "Acconto prenotazione" },
] as const;

export const FAQ_ITEMS = [
  {
    q: "Chi sei?",
    a: "Sono Claudio Bozzini, professionista specializzato in servizi matrimoniali dal 1983.",
  },
  {
    q: "Dove operi?",
    a: "Vivo a Biandronno (VA) e seguo servizi matrimoniali in tutta la Lombardia, in Italia e in Svizzera. Per distanze superiori agli 80km è previsto un supplemento.",
  },
  {
    q: "Con quale stile lavori e quanti scatti fai?",
    a: "Fotografo con uno stile spontaneo, giovane ed elegante. Il numero di scatti varia da 600 a oltre 1000, in base alla tipologia del matrimonio.",
  },
  {
    q: "Come si svolge il servizio?",
    a: "Il servizio copre tutta la giornata: dalla preparazione degli sposi fino alla fine della festa in location.",
  },
  {
    q: "Che attrezzatura usi?",
    a: "Utilizzo doppio corredo professionale Nikon reflex digitale con obiettivi molto luminosi, per garantire ottimi risultati anche in condizioni di scarsa illuminazione.",
  },
  {
    q: "Come si prenota il servizio?",
    a: "Contattami via telefono per verificare la disponibilità. È richiesto un acconto di €200 per fissare la data. Preferisco incontrare la coppia di persona per conoscerci e scegliere insieme l'album.",
  },
  {
    q: "Quanto costa un servizio fotografico per nozze?",
    a: "I prezzi variano in base alla tipologia di album scelto, dalla presenza di un secondo operatore e dalla distanza (oltre 80km è previsto un costo aggiuntivo). Contattami per un preventivo personalizzato.",
  },
  {
    q: "Lavori da solo?",
    a: "Preferisco lavorare da solo per avere una migliore sintonia con gli sposi. Porto un secondo operatore solo per matrimoni molto complessi o per servizi post-matrimonio.",
  },
  {
    q: "Che tipologie di album realizzi?",
    a: "Album a libro in formato 24x30 e 30x40, o tradizionali 35x35 e 40x40. Copertine personalizzabili in ecopelle con foto telata, cuoio, seta, satin, alcantara e altre (linea GEMMA). Disponibili anche album per i genitori.",
  },
  {
    q: "Quando consegni il materiale?",
    a: "Dopo 10 giorni consegno il CD con tutti gli scatti in bassa risoluzione più 100 foto post-prodotte. La bozza dell'album è pronta in 2 settimane dalla scelta definitiva. L'album rilegato viene consegnato in circa 30 giorni lavorativi.",
  },
] as const;

export const GALLERY_IMAGES = [
  { src: "/images/g4.jpg",  alt: "Matrimonio - momento romantico" },
  { src: "/images/g5.jpg",  alt: "Sposi - sguardi d'amore" },
  { src: "/images/g6.jpg",  alt: "Cerimonia - emozioni" },
  { src: "/images/g7.jpg",  alt: "Matrimonio - dettaglio" },
  { src: "/images/g8.jpg",  alt: "Sposi - ritratto" },
  { src: "/images/g9.jpg",  alt: "Festa - allegria" },
  { src: "/images/g10.jpg", alt: "Matrimonio - location" },
  { src: "/images/g11.jpg", alt: "Sposi - romantico" },
  { src: "/images/g12.jpg", alt: "Cerimonia - emozione" },
  { src: "/images/gallery1.jpg", alt: "Matrimonio Varese" },
  { src: "/images/gallery2.jpg", alt: "Reportage matrimoniale" },
  { src: "/images/gallery3.jpg", alt: "Foto di coppia" },
] as const;
