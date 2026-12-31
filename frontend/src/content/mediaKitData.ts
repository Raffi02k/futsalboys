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
  infographicImage: '/statistik/mediastats.JPEG',
};

export const mediaKitKpis: MediaKitMetric[] = [
  {
    id: 'views-30d',
    value: '355 306',
    label: 'VISNINGAR (30 DAGAR)',
    sublabel: '+175,3 % tillväxt jämfört med föregående period',
    highlight: '9 800+ profilbesök senaste 30 dagarna',
  },
  {
    id: 'unique-viewers',
    value: '59 962',
    label: 'UNIKA TITTARE (30 DAGAR)',
    sublabel: '+218,3 % fler nådda tittare i Sverige',
    highlight: '478 följare (+224 nettoföljare, +110,6 %)',
  },
  {
    id: 'sweden-share',
    value: '98,7 %',
    label: 'PUBLIK I SVERIGE',
    sublabel: '51,9 % i Trollhättan • 94,2 % svensktalande publik',
    highlight: '8,0 % Göteborg • 4,4 % Uddevalla • 4,2 % Vänersborg',
  },
  {
    id: 'core-age',
    value: '80,2 %',
    label: 'ÅLDER 18–44 ÅR',
    sublabel: 'Köpstark kärnpublik (19,2 % kvinnor / 80,8 % män)',
    highlight: '25–34 år största gruppen (34,0 %)',
  },
];

export const formatBreakdownBars: StatBarItem[] = [
  { label: 'Reels (Kortvideo)', valueText: '219 000 visningar', percent: 94, accent: '#10ff60' },
  { label: 'Händelser (Stories)', valueText: '89 000 visningar', percent: 42, accent: '#00e5ff' },
  { label: 'Inlägg (Karuseller & Foto)', valueText: '42 000 visningar', percent: 22, accent: '#ffd700' },
];

export const audienceAgeBars: StatBarItem[] = [
  { label: '25–34 år', valueText: '34,0 %', percent: 34.0, accent: '#10ff60' },
  { label: '35–44 år', valueText: '25,3 %', percent: 25.3, accent: '#10ff60' },
  { label: '18–24 år', valueText: '20,9 %', percent: 20.9, accent: '#10ff60' },
  { label: '45–54 år', valueText: '9,6 %', percent: 9.6, accent: '#00e5ff' },
  { label: '55+ / 13–17 år', valueText: '10,2 %', percent: 10.2, accent: '#94a3b8' },
];

export const audienceGeoLanguageBars: StatBarItem[] = [
  { label: 'Plats: Sverige', valueText: '98,7 %', percent: 98.7, accent: '#10ff60' },
  { label: 'Språk: Svenska', valueText: '94,2 %', percent: 94.2, accent: '#00e5ff' },
  { label: 'Trollhättans kommun', valueText: '51,9 %', percent: 51.9, accent: '#ffd700' },
  { label: 'Kön: Män / Kvinnor', valueText: '80,8 % / 19,2 %', percent: 80.8, accent: '#10ff60' },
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
      'Materialet klipps och anpassas för att leva på både Instagram (@futsalboys.se) och TikTok parallellt för maximal organisk räckvidd.',
  },
  {
    id: 'live-power',
    title: 'Live-kraft på plats',
    description:
      'Erfarenhet av cuper, publikspel och stora lokala event som Mellandagscupen, Färgelanda Futsal Cup och julinsamlingar i Trollhättan.',
  },
  {
    id: 'proactive-followup',
    title: 'Proaktiv uppföljning',
    description:
      'Efter cirka 3 till 3,5 veckor i ett samarbete sammanställer vi tydlig statistik över räckvidd och engagemang samt föreslår nästa steg.',
  },
];

export const partnerValueItems = [
  {
    category: 'FÖRETAG & VARUMÄRKEN',
    title: 'Vad som passar bäst',
    description:
      'Sport- och energiprodukter (med tydlig 18-årsgräns där relevant), kosttillskott & pulverpåsar, dryck, träningsutrustning, merch och spårbara kampanjkoder till publiken.',
  },
  {
    category: 'FÖRENINGAR & ARRANGÖRER',
    title: 'Match- & cuppartnerskap',
    description:
      'Match- och cuppartnerskap, mediabevakning från hallen, intervjuer med spelare & domare, gemensamma giveaways, biljettsläpp och sponsrade segment.',
  },
  {
    category: 'LUCKA I VÄSTRA GÖTALAND',
    title: 'Lokal kraft & räckvidd',
    description:
      'Många lokala aktörer inom sport och hälsa har stark närvaro i verkligheten men saknar modernt genomslag socialt. Vi fyller det glappet med snabb produktion.',
  },
];

export const proofScreenshots: ProofScreenshot[] = [
  {
    id: 'proof-views',
    title: '355 306 Visningar (+175,3 %)',
    subtitle: '1 dec till 30 dec • 478 följare (+224 nettoföljare, +110,6 %)',
    image: '/statistik/visningpermanad.PNG',
    tag: 'VERIFIERADE SIFFROR',
  },
  {
    id: 'proof-formats',
    title: '59 962 Tittare (+218,3 %) & Format',
    subtitle: 'Reels (219 tn), Händelser (89 tn) och Inlägg (42 tn) senaste 30 dagarna',
    image: '/statistik/reelsinlaggstory.PNG',
    tag: 'REELS & STORIES',
  },
  {
    id: 'proof-cities-lang',
    title: 'Lokala Orter & Språk (94,2 %)',
    subtitle: 'Trollhättan 51,9 %, Göteborg 8,0 %, Uddevalla 4,4 %, Vänersborg 4,2 %',
    image: '/statistik/stadochsprak.PNG',
    tag: 'VÄSTRA GÖTALAND',
  },
  {
    id: 'proof-age-land',
    title: 'Ålder (80,2 % 18–44) & Sverige (98,7 %)',
    subtitle: 'Stark svensk målgrupp med störst topp i 25–34 och 35–44 år',
    image: '/statistik/alderochland.PNG',
    tag: 'ÅLDER & LAND',
  },
  {
    id: 'proof-gender-growth',
    title: 'Följartillväxt & Könsfördelning',
    subtitle: '478 följare (+110,6 %) • 19,2 % kvinnor och 80,8 % män',
    image: '/statistik/konochalder.PNG',
    tag: 'TILLVÄXT & KÖN',
  },
  {
    id: 'proof-profile',
    title: '@futsalboys.se Officiell Profil',
    subtitle: '78 inlägg, 477 följare och 355,3 tn visningar senaste 30 dagarna',
    image: '/statistik/profil.PNG',
    tag: 'INSTAGRAM-PROFIL',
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
    defaultBudgetOption: 'Produktbyte / Riktat arvode (Event)',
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
    period: '1–3 månader',
    priceLabel: 'Från 2 500 kr/mån + produkter',
    summary:
      'Vår rekommenderade startnivå med konsekvent närvaro, tydliga leverabler och avdragsgill faktura (+ moms).',
    defaultBudgetOption: 'Start: 2 500 kr/mån + produkter',
    deliverables: [
      'Löpande Reels, Stories/Händelser & gemensamma giveaways',
      'Flerkanalig spridning på både Instagram & TikTok',
      'Uppföljning efter 3 till 3,5 veckor med statistik & nästa steg',
      'Möjlighet att skala till 5 000–10 000 kr/mån för fler klipp',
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
      'Fullt ambassadörskap med cupaktiveringar, kampanjkoder, hemsidesplats och eventuella annonsrättigheter.',
    defaultBudgetOption: 'Helhet: 5 000–10 000+ kr/mån (+ moms)',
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
  'Produktbyte / Riktat arvode (Event)',
  'Start: 2 500 kr/mån + produkter',
  'Mellan: 5 000–10 000 kr/mån (+ moms)',
  'Helhet: 10 000+ kr/mån (Exklusivitet)',
];
