export interface MediaKitMetric {
  id: string;
  value: string;
  label: string;
  sublabel: string;
  highlight?: string;
}

export interface StatBarItem {
  label: string;
  valueText: string;
  percent: number;
  accent?: string;
}

export interface ProofScreenshot {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  tag: string;
}

export interface MediaKitPackage {
  id: 'test' | 'monthly' | 'partner';
  name: string;
  badge: string;
  recommended?: boolean;
  period: string;
  priceLabel: string;
  summary: string;
  defaultBudgetOption: string;
  deliverables: string[];
  accentColor: string;
  glowColor: string;
}

export const mediaKitHeroMeta = {
  founders: 'Marcelo & Raffi',
  region: 'Trollhättan / Västra Götaland',
  channels: 'Instagram (@futsalboys.se) • TikTok',
  infographicImage: '/statistik/stats.webp',
};

export const mediaKitKpis: MediaKitMetric[] = [
  {
    id: 'views-2m',
    value: '205 587',
    label: 'VISNINGAR (SENASTE PERIODEN)',
    sublabel: '+102,5 % tillväxt på bara två månader',
    highlight: '190 295 visningar (+100,6 %) på 30 dagar',
  },
  {
    id: 'unique-viewers',
    value: '27 431',
    label: 'UNIKA TITTARE (30 DAGAR)',
    sublabel: '+87,0 % nya ögon i Västra Götaland & Sverige',
    highlight: '329 följare (+113 nettoföljare)',
  },
  {
    id: 'sweden-share',
    value: '98,7 %',
    label: 'PUBLIK I SVERIGE',
    sublabel: '93,1 % svensktalande publik utan bottar',
    highlight: 'Stark lokal förankring i Trollhättan',
  },
  {
    id: 'core-age',
    value: '~83 %',
    label: 'ÅLDER 18–44 ÅR',
    sublabel: 'Köpstark kärnpublik som stannar upp för formaten',
    highlight: 'Mest aktiv kl. 12:00–21:00 (topp kl. 18)',
  },
];

export const formatBreakdownBars: StatBarItem[] = [
  { label: 'Reels (Kortvideo)', valueText: '100 000 visningar (toppklipp 11 000+)', percent: 92, accent: '#10ff60' },
  { label: 'Händelser (Stories)', valueText: '66 000 visningar', percent: 66, accent: '#00e5ff' },
  { label: 'Inlägg (Karuseller & Foto)', valueText: '43 000 visningar', percent: 43, accent: '#ffd700' },
];

export const audienceAgeBars: StatBarItem[] = [
  { label: '25–34 år', valueText: '34,8 %', percent: 34.8, accent: '#10ff60' },
  { label: '35–44 år', valueText: '26,0 %', percent: 26.0, accent: '#10ff60' },
  { label: '18–24 år', valueText: '22,4 %', percent: 22.4, accent: '#10ff60' },
  { label: '45–54 år', valueText: '7,6 %', percent: 7.6, accent: '#00e5ff' },
  { label: '55+ / 13–17 år', valueText: '9,2 %', percent: 9.2, accent: '#94a3b8' },
];

export const audienceGeoLanguageBars: StatBarItem[] = [
  { label: 'Plats: Sverige', valueText: '98,7 %', percent: 98.7, accent: '#10ff60' },
  { label: 'Språk: Svenska', valueText: '93,1 %', percent: 93.1, accent: '#00e5ff' },
  { label: 'Kön: Män / Kvinnor (aktivt breddad)', valueText: '83,6 % / 16,4 %', percent: 83.6, accent: '#ffd700' },
];

export const workPillars = [
  {
    id: 'no-flat-ads',
    title: 'Inga platta reklamklipp',
    description:
      'Vi bygger tävlingar, blindtester, lagdueller och publikaktiveringar som naturligt driver kommentarer, delningar och autentiskt intresse.',
  },
  {
    id: 'multi-channel',
    title: 'Flerkanalig spridning',
    description:
      'Materialet klipps och anpassas för att leva på både Instagram (@futsalboys.se) och TikTok parallellt – vilket maximerar den organiska räckvidden.',
  },
  {
    id: 'live-power',
    title: 'Live-kraft på plats',
    description:
      'Erfarenhet av cuper, publikspel och stora lokala event som Mellandagscupen, Färgelanda Futsal Cup och julinsamlingar i Trollhättan.',
  },
  {
    id: 'proactive-followup',
    title: 'Proaktiv uppföljning efter 3–3,5 veckor',
    description:
      'Efter cirka 3–3,5 veckor i ett samarbete sammanställer vi tydlig statistik över räckvidd och engagemang samt föreslår nästa steg utifrån utfallet.',
  },
];

export const partnerValueItems = [
  {
    category: 'FÖRETAG & VARUMÄRKEN',
    title: 'Vad som passar bäst',
    description:
      'Sport- och energiprodukter (med tydlig 18+-hantering där relevant), kosttillskott & pulverpåsar, dryck, träningsutrustning, merch och spårbara kampanjkoder direkt till publiken.',
  },
  {
    category: 'FÖRENINGAR & ARRANGÖRER',
    title: 'Match-, cup- & eventpartnerskap',
    description:
      'Match- och cuppartnerskap, mediabevakning från hallen, intervjuer med spelare & domare, gemensamma giveaways, biljettsläpp och sponsrade segment.',
  },
  {
    category: 'LUCKA I VÄSTRA GÖTALAND',
    title: 'Lokal trovärdighet med räckvidd',
    description:
      'Många lokala aktörer inom sport och hälsa har stark närvaro i verkligheten men saknar modernt genomslag socialt. Vi fyller det glappet med snabb produktion folk stannar upp för.',
  },
];

export const proofScreenshots: ProofScreenshot[] = [
  {
    id: 'proof-views',
    title: '205 587 Visningar & Tillväxt',
    subtitle: 'Instagram Insights • +102,5 % på 30 dagar & +113 nettoföljare',
    image: '/statistik/visningar.PNG',
    tag: 'VERIFIERADE SIFFROR',
  },
  {
    id: 'proof-age-geo',
    title: 'Ålder (83 % 18–44) & Sverige (98,7 %)',
    subtitle: 'Instagram Målgrupp • Nästan 100 % svensk publik i köpstark ålder',
    image: '/statistik/konochland.PNG',
    tag: 'DEMOGRAFI & PLATS',
  },
  {
    id: 'proof-lang-time',
    title: 'Språk (93,1 % Svenska) & Aktivitetstider',
    subtitle: 'Högst aktivitet kl. 12:00–21:00 med tydlig topp runt kl. 18:00',
    image: '/statistik/spraktid.PNG',
    tag: 'SVENSK MÅLGRUPP',
  },
  {
    id: 'proof-clips',
    title: 'Toppklipp & Bevisad Engagemangskraft',
    subtitle: 'Reels & intervjuer från hallen och stan med tusentals visningar per klipp',
    image: '/statistik/proof.png',
    tag: 'INNEHÅLLSSPRIDNING',
  },
];

export const mediaKitPackages: MediaKitPackage[] = [
  {
    id: 'test',
    name: 'TEST / AKTIVERING',
    badge: '1 VECKA / EVENT',
    period: '1 vecka eller enskilt event',
    priceLabel: 'Produktbyte eller riktat arvode',
    summary:
      'Perfekt som första test för mindre lokala aktörer eller för att prova ett nytt varumärke inför en större kampanj.',
    defaultBudgetOption: 'Test / Aktivering (Produktbyte eller riktat arvode)',
    deliverables: [
      '1 skräddarsydd challenge, blindtest eller eventklipp',
      'Publicering på Instagram (@futsalboys.se) + Story-serie',
      'Kort statistisk uppföljning efter genomfört test',
    ],
    accentColor: '#00e5ff',
    glowColor: 'rgba(0, 229, 255, 0.35)',
  },
  {
    id: 'monthly',
    name: 'MÅNADSPAKET',
    badge: 'REKOMMENDERAD START',
    recommended: true,
    period: '1–3 månader löpande',
    priceLabel: 'Från 2 500 kr/mån + produkter',
    summary:
      'Vår rekommenderade startnivå: konsekvent närvaro, tydliga leverabler och avdragsgill faktura (+ moms) utan lång bindning.',
    defaultBudgetOption: 'Startpaket – Från 2 500 kr/mån + produkter (+ moms)',
    deliverables: [
      'Löpande Reels, Stories/Händelser & gemensamma giveaways',
      'Flerkanalig spridning på både Instagram & TikTok',
      'Uppföljning efter 3–3,5 veckor med statistik & nästa steg',
      'Möjlighet att skala till 5 000–10 000 kr/mån för fler klipp & aktivering',
    ],
    accentColor: '#10ff60',
    glowColor: 'rgba(16, 255, 96, 0.42)',
  },
  {
    id: 'partner',
    name: 'PARTNER / HELÅR',
    badge: 'HELHETSKONCEPT',
    period: '6–12 månader',
    priceLabel: 'Skräddarsytt (5 000–10 000+ kr/mån)',
    summary:
      'Fullt ambassadörskap med cupaktiveringar, kampanjkoder, hemsidesplats och ev. annons-/whitelistingrättigheter.',
    defaultBudgetOption: 'Helhetskoncept – 5 000–10 000+ kr/mån + produkter (+ moms)',
    deliverables: [
      'Långsiktigt ambassadörskap, logga på hemsida & cupnärvaro',
      'Stora cup- och eventaktiveringar (t.ex. Mellandagscupen)',
      'Unika kampanjkoder, prioriterad bevakning & branschexklusivitet',
      'Tilläggsmöjlighet: Annonsrättigheter / Whitelisting & butiksmaterial',
    ],
    accentColor: '#ffd700',
    glowColor: 'rgba(255, 215, 0, 0.38)',
  },
];

export const budgetTierOptions = [
  'Test / Aktivering (Produktbyte eller riktat arvode)',
  'Startpaket – Från 2 500 kr/mån + produkter (+ moms)',
  'Mellannivå – 5 000–10 000 kr/mån + produkter (+ moms)',
  'Helhetskoncept – 10 000+ kr/mån (Exklusivitet & annonsrättigheter)',
];
