// Images and downloads that change with the language.
// A language or step without its own file uses the Swedish one.

const svStepImages = [
  "/images/img-roles/sv/steg/Steg-1-Dela-ut-kort.webp",
  "/images/img-roles/sv/steg/Steg-2-Lagg-ut-en-dra-hog.webp",
  "/images/img-roles/sv/steg/Steg-3-Lagg-ut-forsta-kortet.webp",
  "/images/img-roles/sv/steg/Steg-4-Borja-spela-uno.webp",
  "/images/img-roles/sv/steg/Steg-5-Dra-ett-uno-kort.webp",
  "/images/img-roles/sv/steg/Steg-6-Uno-specialkort.webp",
  "/images/img-roles/sv/steg/Steg-7-glom-inte-att-saga-uno.webp",
  "/images/img-roles/sv/steg/Steg-8-vem-vinner-uno.webp",
  "/images/img-roles/sv/steg/Steg-9-rakna-poang-uno.webp",
];

// Brazilian Portuguese has no files of its own, it shares the Portuguese ones
const sharedFolders: Record<string, string> = { br: "pt" };

// One entry per step, in order (undefined = use the Swedish image)
const stepImages: Record<string, (string | undefined)[]> = {
  da: [
    "/images/img-roles/da/steps/Del-kort-ud.png",
    "/images/img-roles/da/steps/Lav-en-bunke-at-traekke-fra.png",
    "/images/img-roles/da/steps/Laeg-det-forste-kort.png",
    "/images/img-roles/da/steps/Begynd-at-spille-Uno.png",
    "/images/img-roles/da/steps/Traek-kort.png",
    "/images/img-roles/da/steps/Action-og-Joker-kort.png",
    "/images/img-roles/da/steps/Glem-ikke-at-sige-Uno.png",
    "/images/img-roles/da/steps/Hvem-vinder.png",
    "/images/img-roles/da/steps/point-uno.png",
  ],
  de: [
    "/images/img-roles/de/schritt/Schritt-1.webp",
    "/images/img-roles/de/schritt/Schritt-2.webp",
    "/images/img-roles/de/schritt/Schritt-3.webp",
    "/images/img-roles/de/schritt/Schritt-4.webp",
    "/images/img-roles/de/schritt/Schritt-5.webp",
    "/images/img-roles/de/schritt/Schritt-6.webp",
    "/images/img-roles/de/schritt/Schritt-7.webp",
    "/images/img-roles/de/schritt/Schritt-8.webp",
    "/images/img-roles/de/schritt/Schritt-9.webp",
  ],
  en: [
    "/images/img-roles/en/steps/STEP-1-Distribute-7-cards.webp",
    "/images/img-roles/en/steps/STEP-2-set-up-a-Draw-pil.webp",
    "/images/img-roles/en/steps/STEP-3-Lay-the-First-CARD.webp",
    "/images/img-roles/en/steps/STEP-4-START-PLAYING-UNO0.webp",
    "/images/img-roles/en/steps/STEP-5-DRAW-A-UNO-CARD-from-the-draw-pile.webp",
    "/images/img-roles/en/steps/STEP-6-uno-SPECIAL-CARDS.webp",
    "/images/img-roles/en/steps/STEP-7-DONT-FORGET-TO-YELL-UNO.webp",
    "/images/img-roles/en/steps/STEP-8-WHO-WINS.webp",
    "/images/img-roles/en/steps/STEP-9-COUNT-POINTS.webp",
  ],
  es: [
    "/images/img-roles/es/pasos/Paso-1-Reparte-7-cartas.webp",
    "/images/img-roles/es/pasos/Paso-2-Prepara-una-pila-para-robar.webp",
    "/images/img-roles/es/pasos/Paso-3-Coloca-la-primera-carta.webp",
    "/images/img-roles/en/steps/STEP-4-START-PLAYING-UNO.webp",
    "/images/img-roles/es/pasos/Paso-5-Roba-una-carta-de-Uno.webp",
    "/images/img-roles/es/pasos/Paso-6-Cartas-especiales-de-Uno.webp",
    "/images/img-roles/es/pasos/Paso-7-No-olvides-gritar-UNO.webp",
    "/images/img-roles/es/pasos/Paso-8-Quien-gana.webp",
    "/images/img-roles/es/pasos/Paso-9-Cuenta-los-puntos.webp",
  ],
  fi: [
    "/images/img-roles/fi/vaihe-1.webp",
    "/images/img-roles/fi/vaihe-2.webp",
    "/images/img-roles/fi/vaihe-3.webp",
    "/images/img-roles/fi/vaihe-4.webp",
    "/images/img-roles/fi/vaihe-5.webp",
    "/images/img-roles/fi/vaihe-6.webp",
    "/images/img-roles/fi/vaihe-7.webp",
    "/images/img-roles/fi/vaihe-8.webp",
    "/images/img-roles/fi/vaihe-9.webp",
  ],
  fr: [
    "/images/img-roles/fr/cards/Etape-1.webp",
    "/images/img-roles/fr/cards/Etape-2.webp",
    "/images/img-roles/fr/cards/Etape-3.webp",
    "/images/img-roles/fr/cards/Etape-4.webp",
    "/images/img-roles/fr/cards/Etape-5.webp",
    "/images/img-roles/fr/cards/Etape-6.webp",
    "/images/img-roles/fr/cards/Etape-7.webp",
    "/images/img-roles/fr/cards/Etape-8.webp",
    "/images/img-roles/fr/cards/Etape-9.webp",
  ],
  gr: [
    "/images/img-roles/gr/steps/ΒΗΜΑ-1.webp",
    "/images/img-roles/gr/steps/ΒΗΜΑ-2.webp",
    "/images/img-roles/gr/steps/ΒΗΜΑ-3.webp",
    "/images/img-roles/gr/steps/ΒΗΜΑ-4.webp",
    "/images/img-roles/gr/steps/ΒΗΜΑ-5.webp",
    "/images/img-roles/gr/steps/ΒΗΜΑ-6.webp",
    "/images/img-roles/gr/steps/ΒΗΜΑ-7.webp",
    "/images/img-roles/gr/steps/ΒΗΜΑ-8.webp",
    "/images/img-roles/gr/steps/ΒΗΜΑ-9.webp",
  ],
  it: [
    "/images/img-roles/it/steps/Passo-1.webp",
    "/images/img-roles/it/steps/Passo-2.webp",
    "/images/img-roles/it/steps/Passo-3.webp",
    "/images/img-roles/it/steps/Passo-4.webp",
    "/images/img-roles/it/steps/Passo-5.webp",
    "/images/img-roles/it/steps/Passo-6.webp",
    "/images/img-roles/it/steps/Passo-7.webp",
    "/images/img-roles/it/steps/Passo-8.webp",
    "/images/img-roles/it/steps/Passo-9.webp",
  ],
  nl: [
    "/images/img-roles/nl/Stap-1.webp",
    "/images/img-roles/nl/Stap-2.webp",
    "/images/img-roles/nl/Stap-3.webp",
    "/images/img-roles/nl/Stap-4.webp",
    "/images/img-roles/nl/Stap-5.webp",
    "/images/img-roles/nl/Stap-6.webp",
    "/images/img-roles/nl/Stap-7.webp",
    "/images/img-roles/nl/Stap-8.webp",
    "/images/img-roles/nl/Stap-9.webp",
  ],
  pt: [
    "/images/img-roles/pt/steps/Passo-1-1.webp",
    "/images/img-roles/pt/steps/Passo-2-1.webp",
    "/images/img-roles/pt/steps/Passo-3-1.webp",
    "/images/img-roles/pt/steps/Passo-4-1.webp",
    "/images/img-roles/pt/steps/Passo-5-1.webp",
    "/images/img-roles/pt/steps/Passo-6-1.webp",
    "/images/img-roles/pt/steps/Passo-7-1.webp",
    "/images/img-roles/pt/steps/Passo-8-1.webp",
    "/images/img-roles/pt/steps/Passo-9-1.webp",
  ],
};

const rulesPdfs: Record<string, string> = {
  sv: "/images/img-roles/sv/Uno-regler-PDF.pdf",
  da: "/images/img-roles/da/Uno-regler-PDF-dansk.pdf",
  de: "/images/img-roles/de/uno-regeln-pdf-deutsch.pdf",
  en: "/images/img-roles/en/Uno-Rules-PDF-download-in-english.pdf",
  fi: "/images/img-roles/fi/Uno-Saannot-FI-unoregler.com_.pdf",
  fr: "/images/img-roles/fr/les-regles-uno-pdf-francaise.pdf",
  gr: "/images/img-roles/gr/κανονες-uno-pdf.pdf",
  it: "/images/img-roles/it/Italiano-uno-regole-pdf.pdf",
  nl: "/images/img-roles/nl/uno-spelregels-pdf.pdf",
  pt: "/images/img-roles/pt/PDF-regras-do-uno.pdf",
};

export function getStepImages(lang: string): string[] {
  const own = stepImages[sharedFolders[lang] ?? lang];
  return svStepImages.map((fallback, step) => own?.[step] ?? fallback);
}

export function getRulesPdf(lang: string): string {
  return rulesPdfs[sharedFolders[lang] ?? lang] ?? rulesPdfs.sv;
}
