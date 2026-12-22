export interface SponsorVideo {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  thumbnail: string;
  instagramUrl: string;
  badge: string;
  highlightPoints?: string[];
}

export interface Sponsor {
  id: string;
  name: string;
  category: string;
  image: string;
  logoBg?: string;
  logoFit?: 'contain' | 'cover';
  url: string;
  displayUrl: string;
  tagline: string;
  description: string;
  accentColor: string;
  glowColor: string;
  instagramHandle: string;
  videoCampaigns?: SponsorVideo[];
}

export const sponsorsList: Sponsor[] = [
  {
    id: 'abnormal',
    name: 'ABNORMAL',
    category: 'FUNKTIONSDRYCK & ENERGI',
    image: '/brand/drinkabnormal.jpeg',
    logoBg: '#060a10',
    logoFit: 'contain',
    url: 'https://drinkabnormal.com',
    displayUrl: 'drinkabnormal.com',
    tagline: 'Bad at being ordinary • Svensk funktionsenergi',
    description: 'Svensk kolsyrad funktionsdryck och energidryck med hög koffeinhalt (55mg/100ml), vitaminer och djärva smaker som ger 100% energi till futsalplanen.',
    accentColor: '#00e5ff',
    glowColor: 'rgba(0, 229, 255, 0.45)',
    instagramHandle: '@drinkabnormal',
    videoCampaigns: [
      {
        id: 'abnormal-tavling',
        title: 'Burk-Challenge: Futsal Boys vs Ellenö',
        shortTitle: 'Prickskytte vs Ellenö',
        tagline: 'Vem träffar Abnormal-burken från halva plan först?',
        description: 'Fyra prickskyttar (Raffi & Marcelo mot Elias & Ahmad från Ellenö IK), en Abnormal-burk och halva planen emellan. Klarar någon av utmaningen eller blir det bara snedträffar?',
        thumbnail: '/images/sponsers/abnormal_tavling.JPG',
        instagramUrl: 'https://www.instagram.com/p/DgaptBgg-Yw/',
        badge: 'SPONSOR CHALLENGE',
      },
      {
        id: 'abnormal-testa',
        title: 'Stort Smaktest med Futsal Boys',
        shortTitle: 'Smaktest: Alla 3 smaker',
        tagline: 'Futsal Boys testar alla smaker av Abnormal Energy!',
        description: 'Hela laget får säga sitt när vi testar smakerna Smithy (grönt äpple), Peach och Cherrange. Vilken smak koras till lagets absoluta favorit?',
        thumbnail: '/images/sponsers/abnormal_testa.JPG',
        instagramUrl: 'https://www.instagram.com/p/DgXnnv2N1jh/',
        badge: 'PRODUKTTEST REEL',
      },
    ],
  },
  {
    id: 'wildchips',
    name: 'WILD CHIPS',
    category: 'SVENSKT VILTKÖTT & SNACKS',
    image: '/brand/wildships.jpg',
    logoBg: '#ffffff',
    logoFit: 'contain',
    url: 'https://wildchips.com',
    displayUrl: 'wildchips.com',
    tagline: 'Lättrökt viltkött från älg, hjort och ren (42% protein)',
    description: 'Traditionellt lättrökt och torkat svenskt viltkött. Sockerfritt, nyckelhålsmärkt och packat med 42% naturligt protein, perfekt bränsle vid träning.',
    accentColor: '#ff9900',
    glowColor: 'rgba(255, 153, 0, 0.45)',
    instagramHandle: '@wildchips',
    videoCampaigns: [
      {
        id: 'wildchips-matte-challenge',
        title: 'Matte Challenge: Förloraren äter stark Buldak-sås!',
        shortTitle: 'Matte Challenge + Buldak',
        tagline: 'Fuskade Marcelo eller vann rätt man? Förloraren äter Buldak-sås!',
        description: 'I samarbete med Wild Chips körde Futsal Boys en stenhård Matte Challenge där förloraren fick äta superstark Buldak-sås – betydligt svettigare än Wild Chips proteinrika och goda viltköttssnacks!',
        thumbnail: '/images/sponsers/wildships.JPG',
        instagramUrl: 'https://www.instagram.com/p/Dgu2vo1gpmy/',
        badge: 'CHALLENGE & REEL',
      },
    ],
  },
  {
    id: 'adamas',
    name: 'ADAMAS',
    category: 'PRESTATION & BENSKYDD',
    image: '/brand/adamswear.jpeg',
    logoBg: '#ffffff',
    logoFit: 'contain',
    url: 'https://adamaswear.com',
    displayUrl: 'adamswear.com',
    tagline: 'Ultralätta benskydd & performance gear för vinnare',
    description: 'Svenska ultralätta benskydd (endast ~25g) med stötdämpande hexteknologi och kompressionspassform utan behov av tejp. Skapat för maximal rörelsefrihet.',
    accentColor: '#10ff60',
    glowColor: 'rgba(16, 255, 96, 0.45)',
    instagramHandle: '@adamaswear',
    videoCampaigns: [
      {
        id: 'adamas-25g',
        title: 'Adamas 25g Benskydd Challenge',
        shortTitle: '25g Benskydd Challenge',
        tagline: 'Hur lite kan ett par benskydd egentligen väga? Bara 25 gram!',
        description: 'I samarbete med Adamas Wear körde Futsal Boys en live-vågchallenge i truppen: vem gissar närmast vikten på de sjukt lätta 25-grams-skydden? Vinnaren kammade hem ett par benskydd!',
        thumbnail: '/images/sponsers/Adamawear_sponser.JPG',
        instagramUrl: 'https://www.instagram.com/p/DgK3AzitYTU/',
        badge: 'SPONSORKAMPANJ',
        highlightPoints: [
          'Kreativa reels & challenges anpassade för sociala medier',
          'Genuin produktplacering som används av spelarna på planen',
          'Direkt exponering till tusentals engagerade sport- och futsalintresserade',
        ],
      },
    ],
  },
  {
    id: 'julmustjakten-partners',
    name: 'STILLON • GULDTANDS • GORESTYLES',
    category: 'KLOCKOR • PODCAST • GIVEAWAY',
    image: '/brand/guldmans_stillonwatches_gorestyles.JPEG',
    logoBg: '#060a10',
    logoFit: 'cover',
    url: 'https://www.instagram.com/p/DhKyFKnNWrd/',
    displayUrl: 'instagram.com/p/DhKyFKnNWrd',
    tagline: 'Julmustjakten i Trollhättan • Stillon Watch (4 995 kr) + träningsdag',
    description:
      'I betalt samarbete med @guldtandspodcast, @gorestyles och @stillonwatches gömde Futsal Boys 5 burkar julmust i Trollhättan söndag 20/12 kl. 12:00 – med en Stillon Black Ops Watch (4 995 kr) och träningsdag med laget i potten.',
    accentColor: '#ffd700',
    glowColor: 'rgba(255, 215, 0, 0.42)',
    instagramHandle: '@stillonwatches • @guldtandspodcast • @gorestyles',
    videoCampaigns: [
      {
        id: 'julmustjakten-trollhattan',
        title: 'Julmustjakten i Trollhättan: Stillon Black Ops Watch',
        shortTitle: 'Julmustjakten (Tävling)',
        tagline: '5 gömda burkar julmust • Vinn Stillon Watch (4 995 kr) + träningsdag!',
        description:
          'Söndag 20/12 kl. 12:00 släpptes första ledtråden och sedan nya ledtrådar var 30:e minut på Story! Foto eller video med burken, Story-tagg och DM till Futsal Boys säkrade plats i den stora lottningen.',
        thumbnail: '/brand/guldmans_stillonwatches_gorestyles.JPEG',
        instagramUrl: 'https://www.instagram.com/p/DhKyFKnNWrd/',
        badge: 'SAMARBETE & GIVEAWAY',
        highlightPoints: [
          '5 gömda burkar julmust runt om i Trollhättan',
          'Vinst: Stillon Black Ops Watch (värde 4 995 kr) + träningsdag med Futsal Boys',
          'Tillsammans med @guldtandspodcast, @gorestyles & @stillonwatches',
        ],
      },
    ],
  },
];
