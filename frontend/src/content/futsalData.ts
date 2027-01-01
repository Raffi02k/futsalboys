export interface Player {
  id: string;
  name: string;
  number: number;
  position: 'MÅLVAKT' | 'FÖRSVAR' | 'MITTFÄLT' | 'FORWARD' | 'LEDARE';
  roleCategory: 'ALL' | 'PLAYERS' | 'MANAGEMENT';
  image: string;
  isLeader?: boolean;
  nickname?: string;
  stats?: {
    matches: number;
    goals?: number;
    assists?: number;
    cleanSheets?: number;
  };
  quote?: string;
}

export const squadData: Player[] = [
  {
    id: 'wictor',
    name: 'Wictor',
    number: 24,
    position: 'FÖRSVAR',
    roleCategory: 'PLAYERS',
    image: '/images/players/wictor24B.JPG',
    isLeader: false,
    nickname: 'Järnmuren',
    stats: { matches: 12, goals: 4, assists: 6 },
    quote: 'Fysisk pondus och resoluta brytningar i defensiven.',
  },
  {
    id: 'tro',
    name: 'Tro',
    number: 22,
    position: 'FÖRSVAR',
    roleCategory: 'PLAYERS',
    image: '/images/players/tro22B.JPG',
    isLeader: false,
    nickname: 'Klippan',
    stats: { matches: 10, goals: 3, assists: 5 },
    quote: 'Stabil i försvaret och brytsäker i varje närkamp.',
  },
  {
    id: 'mehdi',
    name: 'Mehdi',
    number: 11,
    position: 'MITTFÄLT',
    roleCategory: 'PLAYERS',
    image: '/images/players/mehdi11K.JPG',
    isLeader: false,
    nickname: 'Teknikern',
    stats: { matches: 11, goals: 8, assists: 10 },
    quote: 'Fina fötter, snabb acceleration och vassa inspel längs kanten.',
  },
  {
    id: 'stefan',
    name: 'Stefan',
    number: 9,
    position: 'FORWARD',
    roleCategory: 'PLAYERS',
    image: '/images/players/stefan9A.JPG',
    isLeader: false,
    nickname: 'Sniper',
    stats: { matches: 12, goals: 14, assists: 6 },
    quote: 'Hårt skott och kliniska avslut när läget uppstår.',
  },
  {
    id: 'raffi',
    name: 'Raffi Medz',
    number: 7,
    position: 'MITTFÄLT',
    roleCategory: 'PLAYERS',
    image: '/images/players/raffi7K.JPG',
    isLeader: true,
    nickname: 'Magikern',
    stats: { matches: 14, goals: 11, assists: 15 },
    quote: 'Leder laget med passion och taktisk blick för spelet.',
  },
  {
    id: 'wael',
    name: 'Wael',
    number: 6,
    position: 'FORWARD',
    roleCategory: 'PLAYERS',
    image: '/images/players/wael6A.PNG',
    isLeader: false,
    nickname: 'Speedy',
    stats: { matches: 11, goals: 9, assists: 7 },
    quote: 'Explosiv snabbhet och oberäknelig i offensiven.',
  },
  {
    id: 'hugo',
    name: 'Hugo',
    number: 4,
    position: 'FORWARD',
    roleCategory: 'PLAYERS',
    image: '/images/players/hugo4A.JPG',
    isLeader: false,
    nickname: 'Måltjuven',
    stats: { matches: 10, goals: 12, assists: 5 },
    quote: 'Kyla i avsluten och ständigt hot framför kassen.',
  },
  {
    id: 'marcelo',
    name: 'Marcelo Villa',
    number: 3,
    position: 'FÖRSVAR',
    roleCategory: 'PLAYERS',
    image: '/images/players/marcelo3B.PNG',
    isLeader: true,
    nickname: 'Generalen',
    stats: { matches: 12, goals: 6, assists: 8 },
    quote: 'Kompromisslös ledare och hårdhet i varje duell.',
  },
  {
    id: 'elvis',
    name: 'Elvis Mesic',
    number: 1,
    position: 'MÅLVAKT',
    roleCategory: 'PLAYERS',
    image: '/images/players/elvis1M.JPG',
    isLeader: true,
    nickname: 'El Maestro',
    stats: { matches: 12, cleanSheets: 7, assists: 2 },
    quote: 'Snabbhet på små ytor och stenhård vinnarmentalitet.',
  },
];

export interface CupGroupTeam {
  name: string;
  alias?: string;
  isFutsalBoys?: boolean;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalsDisplay?: string;
  diff: number;
  points: number;
}

export interface CupGroupMatch {
  matchNo: number;
  date: string;
  time: string;
  homeTeam: string;
  awayTeam: string;
  pitch: string;
  result?: string;
  involvesFutsalBoys: boolean;
}

export interface CupGroupData {
  cupName: string;
  division: string;
  groupName: string;
  registeredTeamName: string;
  shortAlias?: string;
  proCupGroupUrl: string;
  proCupTeamUrl?: string;
  teams: CupGroupTeam[];
  matches: CupGroupMatch[];
}

export interface ScheduleEvent {
  id: string;
  slug: string;
  type: 'TRÄNING' | 'MATCH' | 'CUP';
  title: string;
  dayOfWeek: string;
  date: string;
  isoDate: string; // YYYY-MM-DD used for dynamic today-forward filtering
  fullDate: string;
  time: string;
  venue: string;
  city: string;
  address: string;
  gatheringTime: string;
  opponent?: string;
  description: string;
  longDescription: string[];
  focusAreas?: string[];
  scheduleTimeline?: Array<{ time: string; text: string }>;
  equipment?: string[];
  leaders: string[];
  spectatorInfo?: string;
  mapsUrl: string;
  proCupUrl?: string;
  externalUrl?: string;
  organizer?: string;
  classes?: string;
  isUpcoming?: boolean;
  image?: string;
  posterImage?: string;
  blogUrl?: string;
  importantNotice?: string;
  trainingPhases?: TrainingPhase[];
  cupGroup?: CupGroupData;
}

export const fargelandaCupGroupF: CupGroupData = {
  cupName: 'Färgelanda Futsal Cup 2026',
  division: 'Herrar 16+',
  groupName: 'Grupp F',
  registeredTeamName: 'Trollhättans Fotbollsförening:6',
  shortAlias: 'TFF:6',
  proCupGroupUrl:
    'https://www.procup.se/cup/cupresclassgroup_skin04.php?ev=40774&lang=SVE&Klass=Herrar%2016%2B',
  proCupTeamUrl:
    'https://www.procup.se/cup/cupresgeneric_skin04.php?ev=40774&lang=SVE&LAG=Trollh%C3%A4ttans%20Fotbollsf%C3%B6rening%3A6&class=Herrar%2016%2B',
  teams: [
    {
      name: 'Park City FC',
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      diff: 0,
      points: 0,
    },
    {
      name: 'Trollhättans Fotbollsförening:6',
      alias: 'Futsal Boys',
      isFutsalBoys: true,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      diff: 0,
      points: 0,
    },
    {
      name: 'Torp GOIF',
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      diff: 0,
      points: 0,
    },
    {
      name: 'Främmestad IK',
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      diff: 0,
      points: 0,
    },
    {
      name: 'Skjetten/Oslo Futsal',
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      diff: 0,
      points: 0,
    },
  ],
  matches: [
    {
      matchNo: 58,
      date: 'Lör 19/12',
      time: '13:00',
      homeTeam: 'Park City FC',
      awayTeam: 'Trollhättans Fotbollsförening:6',
      pitch: 'Sporthallen',
      involvesFutsalBoys: true,
    },
    {
      matchNo: 51,
      date: 'Lör 19/12',
      time: '13:15',
      homeTeam: 'Torp GOIF',
      awayTeam: 'Främmestad IK',
      pitch: 'Sporthallen',
      involvesFutsalBoys: false,
    },
    {
      matchNo: 55,
      date: 'Lör 19/12',
      time: '14:00',
      homeTeam: 'Skjetten/Oslo Futsal',
      awayTeam: 'Park City FC',
      pitch: 'Sporthallen',
      involvesFutsalBoys: false,
    },
    {
      matchNo: 54,
      date: 'Lör 19/12',
      time: '14:15',
      homeTeam: 'Främmestad IK',
      awayTeam: 'Trollhättans Fotbollsförening:6',
      pitch: 'Sporthallen',
      involvesFutsalBoys: true,
    },
    {
      matchNo: 60,
      date: 'Lör 19/12',
      time: '15:00',
      homeTeam: 'Främmestad IK',
      awayTeam: 'Park City FC',
      pitch: 'Sporthallen',
      involvesFutsalBoys: false,
    },
    {
      matchNo: 59,
      date: 'Lör 19/12',
      time: '15:15',
      homeTeam: 'Torp GOIF',
      awayTeam: 'Skjetten/Oslo Futsal',
      pitch: 'Sporthallen',
      involvesFutsalBoys: false,
    },
    {
      matchNo: 53,
      date: 'Lör 19/12',
      time: '16:00',
      homeTeam: 'Park City FC',
      awayTeam: 'Torp GOIF',
      pitch: 'Sporthallen',
      involvesFutsalBoys: false,
    },
    {
      matchNo: 52,
      date: 'Lör 19/12',
      time: '16:15',
      homeTeam: 'Trollhättans Fotbollsförening:6',
      awayTeam: 'Skjetten/Oslo Futsal',
      pitch: 'Sporthallen',
      involvesFutsalBoys: true,
    },
    {
      matchNo: 56,
      date: 'Lör 19/12',
      time: '17:00',
      homeTeam: 'Trollhättans Fotbollsförening:6',
      awayTeam: 'Torp GOIF',
      pitch: 'Sporthallen',
      involvesFutsalBoys: true,
    },
    {
      matchNo: 57,
      date: 'Lör 19/12',
      time: '17:15',
      homeTeam: 'Skjetten/Oslo Futsal',
      awayTeam: 'Främmestad IK',
      pitch: 'Sporthallen',
      involvesFutsalBoys: false,
    },
  ],
};

export const mellandagsCupGroup4: CupGroupData = {
  cupName: 'MellandagsCupen 2026',
  division: 'Herr',
  groupName: 'Grupp 4',
  registeredTeamName: 'trollhättans FF',
  shortAlias: 'TFF',
  proCupGroupUrl:
    'https://www.procup.se/cup/cupresclass_skin03.php?ev=40664&lang=SVE&Grp=4&Klass=Herr',
  teams: [
    {
      name: 'IFK Trollhättan',
      played: 3,
      won: 1,
      drawn: 2,
      lost: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      goalsDisplay: '-',
      diff: 1,
      points: 5,
    },
    {
      name: 'FC Trollhättan',
      played: 3,
      won: 1,
      drawn: 1,
      lost: 1,
      goalsFor: 0,
      goalsAgainst: 0,
      goalsDisplay: '-',
      diff: 0,
      points: 4,
    },
    {
      name: 'trollhättans FF',
      alias: 'Futsal Boys',
      isFutsalBoys: true,
      played: 3,
      won: 1,
      drawn: 1,
      lost: 1,
      goalsFor: 2,
      goalsAgainst: 2,
      goalsDisplay: '2 - 2',
      diff: 0,
      points: 4,
    },
    {
      name: 'Trollhättans IF',
      played: 3,
      won: 1,
      drawn: 0,
      lost: 2,
      goalsFor: 0,
      goalsAgainst: 0,
      goalsDisplay: '-',
      diff: -1,
      points: 3,
    },
  ],
  matches: [
    {
      matchNo: 54,
      date: 'Mån 28/12',
      time: '19:40',
      homeTeam: 'IFK Trollhättan',
      awayTeam: 'trollhättans FF',
      pitch: 'Arena Älvhögsborg A hall',
      result: '0 - 0',
      involvesFutsalBoys: true,
    },
    {
      matchNo: 55,
      date: 'Mån 28/12',
      time: '20:00',
      homeTeam: 'Trollhättans IF',
      awayTeam: 'FC Trollhättan',
      pitch: 'Arena Älvhögsborg A hall',
      involvesFutsalBoys: false,
    },
    {
      matchNo: 19,
      date: 'Mån 28/12',
      time: '20:45',
      homeTeam: 'IFK Trollhättan',
      awayTeam: 'Trollhättans IF',
      pitch: 'Arena Älvhögsborg A hall',
      involvesFutsalBoys: false,
    },
    {
      matchNo: 20,
      date: 'Mån 28/12',
      time: '21:00',
      homeTeam: 'trollhättans FF',
      awayTeam: 'FC Trollhättan',
      pitch: 'Arena Älvhögsborg A hall',
      result: '0 - 1',
      involvesFutsalBoys: true,
    },
    {
      matchNo: 23,
      date: 'Mån 28/12',
      time: '21:45',
      homeTeam: 'IFK Trollhättan',
      awayTeam: 'FC Trollhättan',
      pitch: 'Arena Älvhögsborg A hall',
      involvesFutsalBoys: false,
    },
    {
      matchNo: 24,
      date: 'Mån 28/12',
      time: '22:00',
      homeTeam: 'trollhättans FF',
      awayTeam: 'Trollhättans IF',
      pitch: 'Arena Älvhögsborg A hall',
      result: '2 - 1',
      involvesFutsalBoys: true,
    },
  ],
};

export interface TrainingPhase {
  step: number;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
}

export const standardTrainingStructure: TrainingPhase[] = [
  {
    step: 1,
    icon: 'ℹ️',
    title: 'Information',
    subtitle: 'Genomgång av passet',
    description: 'Vi startar med lite kort info om dagens träning och annat viktigt.',
  },
  {
    step: 2,
    icon: '🏃‍♂️',
    title: 'Uppvärmning: Kvadden (Kvadraten)',
    subtitle: 'Fötter och huvud igång direkt',
    description: 'Vi sätter igång fötterna och huvudet direkt med lite klassisk kvadrat.',
  },
  {
    step: 3,
    icon: '⚽️',
    title: 'Passningar & Sula (Surling)',
    subtitle: 'Futsal-teknik & sulkontroll',
    description: 'Fokus på enkla passningsövningar och att träna på att "sula" bollen – viktigt på futsalgolvet!',
  },
  {
    step: 4,
    icon: '🔄',
    title: 'Rörelse & Utsparksvariant',
    subtitle: 'Rörelsemönster & fasta situationer',
    description: 'Två olika övningar där vi nöter rörelsemönster och tränar på en specifik variant vid utsparkar.',
  },
  {
    step: 5,
    icon: '🏆',
    title: 'Match: Tre-lags-turnering (Kvicken)',
    subtitle: 'Sista 60 min intensiv match',
    description: 'Sista 60 minuterna blir det match! Vi delar upp oss i tre lag och kör intensivt.',
  },
  {
    step: 6,
    icon: '🧘‍♂️',
    title: 'Avslutning: Stretching',
    subtitle: 'Nedvarvning & återhämtning',
    description: 'Vi rundar av passet tillsammans med en ordentlig stretching för att återhämta oss.',
  },
];

export const winterSchedule: ScheduleEvent[] = [
  {
    id: 'ev-1',
    slug: 'traning-sylte',
    type: 'TRÄNING',
    title: 'Träning i Sylte',
    dayOfWeek: 'Söndag',
    date: '1 NOV',
    isoDate: '2026-11-01',
    fullDate: '1 november 2026',
    time: '15:00–17:00',
    venue: 'Syltehallen',
    city: 'Sylte, Trollhättan',
    address: 'Klockarevägen 4, 461 54 Trollhättan',
    gatheringTime: '14:30 (30 minuter innan)',
    description: 'Se till att komma i god tid! Insläpp i Syltehallen kräver tagg. Träningen drar igång kl 15:00 prick!',
    importantNotice: 'Se till att komma i god tid! Man kommer bara in i Syltehallen med tagg, så det är jätteviktigt att alla är på plats i tid. Träningen drar igång klockan 15:00 prick!',
    longDescription: [
      'Se till att komma i god tid! Man kommer bara in i Syltehallen med tagg, så det är jätteviktigt att alla är på plats i tid. Träningen drar igång klockan 15:00 prick!',
      'Passet genomförs enligt Futsal Boys standard träningsupplägg med 6 fokuserade moment: genomgång & info, uppvärmning med Kvadden (kvadraten), passningar och att "sula" bollen (surling), rörelsemönster och utsparksvarianter, följt av 60 minuters tre-lags-turnering (Kvicken) och avslutande ordentlig stretching.',
      'Nu ser vi till att hålla fokus, ge allt och ha riktigt roligt! Nu taggar vi till, FUTSAL BOYS!',
    ],
    focusAreas: [
      '1. Info & genomgång av dagens pass',
      '2. Kvadden (Kvadraten – fötter och huvud igång direkt)',
      '3. Passningar & Sula bollen (Surling på futsalgolvet)',
      '4. Rörelsemönster & utsparksvariant',
      '5. Match: Tre-lags-turnering (Kvicken – sista 60 min)',
      '6. Avslutning: Stretching & återhämtning',
    ],
    scheduleTimeline: [
      { time: '14:30', text: 'Samling utanför Syltehallen (Obs: Insläpp endast med tagg!)' },
      { time: '15:00', text: '1. Information – Kort info om dagens träning och annat viktigt' },
      { time: '15:10', text: '2. Uppvärmning: Kvadden (Kvadraten – igång med fötter och huvud)' },
      { time: '15:25', text: '3. Passningar & Sula (Surling – träna på att sula bollen)' },
      { time: '15:45', text: '4. Rörelse & Utsparksvariant (Nöta rörelsemönster & utspark)' },
      { time: '16:00', text: '5. Match: Tre-lags-turnering / Kvicken (Sista 60 min intensiv match)' },
      { time: '16:55', text: '6. Avslutning: Stretching & gemensam återhämtning' },
    ],
    trainingPhases: standardTrainingStructure,
    equipment: [
      'Futsalskor för inomhusbruk (non-marking)',
      'Benskydd (obligatoriskt)',
      'Futsal Boys träningskläder',
      'Vattenflaska',
    ],
    leaders: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    spectatorInfo: 'Vänner och anhöriga är välkomna att titta på från läktaren.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Syltehallen+Trollhättan',
    isUpcoming: true,
  },
  {
    id: 'ev-2',
    slug: 'traning-torsbohallen',
    type: 'TRÄNING',
    title: 'Träning i Torsbohallen',
    dayOfWeek: 'Fredag',
    date: '6 NOV',
    isoDate: '2026-11-06',
    fullDate: '6 november 2026',
    time: '20:00–22:00',
    venue: 'Torsbohallen',
    city: 'Trollhättan',
    address: 'Torsbovägen 2, 461 44 Trollhättan',
    gatheringTime: '19:30 (30 minuter innan)',
    description: 'Kvällsträning i Torsbohallen enligt Futsal Boys standard träningsupplägg med 60 minuters tre-lags-turnering (Kvicken).',
    longDescription: [
      'Fredagsträning i Torsbohallen med fullt fokus på intensitet, teknik och samspel inför de stundande träningsmatcherna och cupäventyret!',
      'Passet genomförs enligt Futsal Boys standard träningsupplägg med 6 fokuserade moment: genomgång & info, uppvärmning med Kvadden (kvadraten), passningar och att "sula" bollen (surling), rörelsemönster och utsparksvarianter, följt av 60 minuters tre-lags-turnering (Kvicken) och avslutande stretching.',
      'Nu ser vi till att hålla fokus, ge allt och ha riktigt roligt! Nu taggar vi till, FUTSAL BOYS!',
    ],
    focusAreas: [
      '1. Info & genomgång av dagens pass',
      '2. Kvadden (Kvadraten – fötter och huvud igång direkt)',
      '3. Passningar & Sula bollen (Surling på futsalgolvet)',
      '4. Rörelse & Utsparksvariant (Rörelsemönster & fasta varianter)',
      '5. Match: Tre-lags-turnering (Kvicken – sista 60 min)',
      '6. Avslutning: Stretching & återhämtning',
    ],
    scheduleTimeline: [
      { time: '19:30', text: 'Samling i omklädningsrummet och förberedelser' },
      { time: '20:00', text: '1. Information – Genomgång av dagens träning och annat viktigt' },
      { time: '20:10', text: '2. Uppvärmning: Kvadden (Kvadraten – igång med fötter och huvud)' },
      { time: '20:25', text: '3. Passningar & Sula (Surling – träna på att sula bollen)' },
      { time: '20:45', text: '4. Rörelse & Utsparksvariant (Nöta rörelsemönster & utspark)' },
      { time: '21:00', text: '5. Match: Tre-lags-turnering / Kvicken (Sista 60 min intensiv match!)' },
      { time: '21:55', text: '6. Avslutning: Stretching & gemensam återhämtning' },
    ],
    equipment: [
      'Inomhusskor för futsal',
      'Benskydd',
      'Träningsställ i klubbens färger',
      'Vattenflaska',
    ],
    leaders: ['Elvis Mesic', 'Marcelo Villa', 'Raffi Medz'],
    spectatorInfo: 'Öppen träning, välkomna att titta.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Torsbohallen+Trollhättan',
    trainingPhases: standardTrainingStructure,
    isUpcoming: true,
  },
  {
    id: 'ev-3',
    slug: 'traning-nevshallen',
    type: 'TRÄNING',
    title: 'Träning i Nevshallen',
    dayOfWeek: 'Lördag',
    date: '14 NOV',
    isoDate: '2026-11-14',
    fullDate: '14 november 2026',
    time: '16:00–18:00',
    venue: 'Nevshallen',
    city: 'Trollhättan',
    address: 'Flygfältsvägen, Saab-området, 461 38 Trollhättan',
    gatheringTime: '15:30 (30 minuter innan)',
    description: 'Helgträning i Nevshallen enligt Futsal Boys standard träningsupplägg med 60 minuters matchspel inför Funk.',
    longDescription: [
      'Lördagsträning i Nevshallen som fungerar som sista formtoppningen inför träningsmatchen mot Funk den 20 november.',
      'Passet genomförs enligt Futsal Boys standard träningsupplägg med 6 fokuserade moment: genomgång & info, uppvärmning med Kvadden (kvadraten), passningar och att "sula" bollen (surling), rörelsemönster och utsparksvarianter, följt av 60 minuters tre-lags-turnering (Kvicken) och avslutande stretching.',
      'Nu ser vi till att hålla fokus, ge allt och ha riktigt roligt! Nu taggar vi till, FUTSAL BOYS!',
    ],
    focusAreas: [
      '1. Info & matchfokus inför Funk',
      '2. Kvadden (Kvadraten – fötter och huvud igång direkt)',
      '3. Passningar & Sula bollen (Surling på futsalgolvet)',
      '4. Rörelse & Utsparksvariant (Finputsning av matchplanen)',
      '5. Match: Tre-lags-turnering (Kvicken – 60 min högt matchtempo)',
      '6. Avslutning: Stretching & matchuttagning',
    ],
    scheduleTimeline: [
      { time: '15:30', text: 'Samling i omklädningsrummet och taktiksnack' },
      { time: '16:00', text: '1. Information – Matchfokus och genomgång av dagens pass' },
      { time: '16:10', text: '2. Uppvärmning: Kvadden (Kvadraten – fötter och huvud igång)' },
      { time: '16:25', text: '3. Passningar & Sula (Surling – träna på att sula bollen)' },
      { time: '16:45', text: '4. Rörelse & Utsparksvariant (Nöta rörelsemönster & varianter)' },
      { time: '17:00', text: '5. Match: Tre-lags-turnering / Kvicken (Sista 60 min intensiv match!)' },
      { time: '17:55', text: '6. Avslutning: Stretching & matchuttagning inför Funk' },
    ],
    equipment: [
      'Inomhusskor (futsal)',
      'Benskydd',
      'Träningsställ',
      'Vattenflaska',
    ],
    leaders: ['Raffi Medz', 'Elvis Mesic'],
    spectatorInfo: 'Välkomna att kika på träningen från läktarplats.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Nevshallen+Trollhättan',
    trainingPhases: standardTrainingStructure,
    isUpcoming: true,
  },
  {
    id: 'ev-4',
    slug: 'match-funk',
    type: 'MATCH',
    title: 'Träningsmatch mot Funkgrabbarna (Slut: 0–3)',
    dayOfWeek: 'Fredag',
    date: '20 NOV',
    isoDate: '2026-11-20',
    fullDate: '20 november 2026',
    time: '20:00–22:00',
    venue: 'Torsbohallen',
    city: 'Trollhättan',
    address: 'Torsbovägen 2, 461 44 Trollhättan',
    gatheringTime: '19:15 (45 minuter innan matchstart)',
    opponent: 'Funkgrabbarna',
    description: 'Träningsmatch i Torsbohallen. Slutresultat: 0–3 till Funkgrabbarna efter en fartfylld och lärorik drabbning.',
    longDescription: [
      'Vintersäsongens första träningsmatch mot Funkgrabbarna slutade 0–3 efter en intensiv och sevärd match i Torsbohallen.',
      'Funkgrabbarna var kliniska i sina avslut medan Futsal Boys skapade flera fina anfall och målchanser.',
      'Matchen gav värdefulla lärdomar inför kommande matcher och vinterns cupspel.',
    ],
    focusAreas: [
      'Intensivt formtest mot skickligt motstånd',
      'Försvars- och presspel under 40 minuters futsal',
      'Erfarenhet av jokerspel och matchtempo',
      'Gemenskap och vinnarmentalitet',
    ],
    scheduleTimeline: [
      { time: '19:15', text: 'Truppen samlas i omklädningsrummet' },
      { time: '19:30', text: 'Taktikgenomgång' },
      { time: '19:40', text: 'Matchuppvärmning' },
      { time: '20:00', text: 'Avspark: Futsal Boys vs Funkgrabbarna' },
      { time: '21:35', text: 'Slutsignal: 0–3 till Funkgrabbarna' },
    ],
    equipment: [
      'Officiellt matchställ Futsal Boys',
      'Benskydd (obligatoriskt)',
      'Futsalskor',
      'Vattenflaska och personliga tillbehör',
    ],
    leaders: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    spectatorInfo: 'Tack till alla supportrar som hejade fram Futsal Boys i Torsbohallen!',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Torsbohallen+Trollhättan',
    isUpcoming: false,
  },
  {
    id: 'ev-match-fargelanda',
    slug: 'match-fargelanda',
    type: 'MATCH',
    title: 'Träningsmatch mot Färgelanda (Slut: 11–3)',
    dayOfWeek: 'Tisdag',
    date: '24 NOV',
    isoDate: '2026-11-24',
    fullDate: '24 november 2026',
    time: '19:00–21:00',
    venue: 'Färgelanda Sporthall',
    city: 'Färgelanda',
    address: 'Allévägen / Håvesten, 458 30 Färgelanda',
    gatheringTime: '18:00 (avresa Trollhättan) / 18:15 på plats',
    opponent: 'Färgelanda IF',
    description: 'Bortamatch i Färgelanda Sporthall. Slutresultat: 11–3 efter ett tufft och lärorikt formtest mot starkt motstånd. Mål: John, Estefan, Emin.',
    longDescription: [
      'Tisdagen den 24 november reste Futsal Boys till Färgelanda Sporthall för en tuff bortadrabbning mot starka Färgelanda IF.',
      'Matchen slutade 11–3 till hemmalaget efter en intensiv kamp i högt tempo. Futsal Boys mål gjordes av John, Estefan och Emin, med Estefan som matchens lirare (MVP).',
      'Ett oerhört lärorikt formtest som gav laget värdefull erfarenhet inför Färgelanda Futsal Cup i december!',
    ],
    focusAreas: [
      'Bekanta sig med hallen och golvet inför Färgelanda cup',
      'Snabbt passningsspel och defensiv disciplin',
      'Effektivitet på kontringar och fasta situationer',
      'Vinnaranda på bortaplan',
    ],
    scheduleTimeline: [
      { time: '18:00', text: 'Samling i Trollhättan för samåkning mot Färgelanda' },
      { time: '18:15', text: 'Ankomst Färgelanda Sporthall & ombyte' },
      { time: '18:30', text: 'Taktiksnack inför bortamatchen' },
      { time: '18:40', text: 'Gemensam matchuppvärmning' },
      { time: '19:00', text: 'Avspark: Färgelanda vs Futsal Boys' },
      { time: '20:45', text: 'Slutsignal: 11–3 till Färgelanda IF' },
    ],
    equipment: [
      'Officiellt matchställ Futsal Boys',
      'Benskydd (obligatoriskt)',
      'Futsalskor',
      'Vattenflaska',
    ],
    leaders: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    spectatorInfo: 'Öppen publik i Färgelanda Sporthall. Välkomna att heja fram grabbarna!',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Färgelanda+Sporthall',
    isUpcoming: false,
  },
  {
    id: 'ev-match-framstad',
    slug: 'match-framstad',
    type: 'MATCH',
    title: 'Träningsmatch mot Främestad (Slut: 4–8)',
    dayOfWeek: 'Lördag',
    date: '28 NOV',
    isoDate: '2026-11-28',
    fullDate: '28 november 2026',
    time: '20:00–22:00',
    venue: 'Nevshallen',
    city: 'Trollhättan',
    address: 'Flygfältsvägen, Saab-området, 461 38 Trollhättan',
    gatheringTime: '19:15 (45 minuter innan matchstart)',
    opponent: 'Främestad',
    description: 'Slutresultat: 4–8 mot Främestad i Nevshallen efter en intensiv och fartfylld lördagsmatch.',
    longDescription: [
      'Lördagen den 28 november kl 20:00–22:00 tog Futsal Boys emot Främestad i Nevshallen.',
      'Matchen bjöd på högt bolltempo, tuffa dueller och många mål. Slutresultatet skrevs till 4–8 till Främestad.',
      'Ett lärorikt formtest där grabbarna fick testa spelsystem och bygga viktig fysik inför stundande cupspel.',
    ],
    focusAreas: [
      'Sätta högt bolltempo och använda Nevshallens ytor',
      'Träna på fasta situationer och utsparksvarianter',
      'Rotera runt och ge matchtempo åt hela truppen',
      'Lärdomar i försvars- och omställningsspelet',
    ],
    scheduleTimeline: [
      { time: '19:15', text: 'Samling i omklädningsrummet i Nevshallen' },
      { time: '19:30', text: 'Genomgång av matchplan och roller' },
      { time: '19:40', text: 'Matchuppvärmning' },
      { time: '20:00', text: 'Avspark: Futsal Boys vs Främestad' },
      { time: '21:35', text: 'Slutsignal: 4–8 till Främestad' },
    ],
    equipment: [
      'Officiellt matchställ Futsal Boys',
      'Benskydd (obligatoriskt)',
      'Futsalskor',
      'Vattenflaska',
    ],
    leaders: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    spectatorInfo: 'Tack till alla supportrar som kom och stöttade oss i Nevshallen!',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Nevshallen+Trollhättan',
    isUpcoming: false,
  },
  {
    id: 'ev-match-frandefors',
    slug: 'match-elleno',
    type: 'MATCH',
    title: 'Träningsmatch mot Ellenö IK (Slut: 0–1)',
    dayOfWeek: 'Söndag',
    date: '29 NOV',
    isoDate: '2026-11-29',
    fullDate: '29 november 2026',
    time: '19:00–21:00',
    venue: 'Syltehallen',
    city: 'Trollhättan',
    address: 'Klockarevägen 4, 461 54 Trollhättan',
    gatheringTime: '18:15 (45 minuter innan matchstart)',
    opponent: 'Ellenö IK',
    description: 'Söndagsmatch i Syltehallen. Ellenö IK ersatte Frändefors på grund av sjukdom. Slutresultat: 0–1 efter en tät och målsnål kamp.',
    longDescription: [
      'Söndagen den 29 november avslutades helgens dubbelmatcher i Syltehallen.',
      'Då Frändefors tvingades lämna återbud med kort varsel på grund av sjukdom klev Ellenö IK in som ersättare.',
      'Matchen blev en oerhört tät och disciplinerad tillställning som stod 0–0 i halvtid. Ellenö IK lyckades avgöra med ett mål i andra halvlek till 0–1 trots en stark forcering från Futsal Boys i slutminuterna.',
    ],
    focusAreas: [
      'Fysisk uthållighet och snabb återhämtning i dubbelmatchhelg',
      'Starkt och disciplinerat positionsförsvar',
      'Variation i anfallsspelet och djupledslöpningar',
      'Kämpaglöd och sammanhållning',
    ],
    scheduleTimeline: [
      { time: '18:15', text: 'Samling i Syltehallen' },
      { time: '18:30', text: 'Taktikgenomgång inför matchen mot Ellenö IK' },
      { time: '18:40', text: 'Matchuppvärmning' },
      { time: '19:00', text: 'Avspark: Futsal Boys vs Ellenö IK' },
      { time: '20:45', text: 'Slutsignal: 0–1 till Ellenö IK' },
    ],
    equipment: [
      'Officiellt matchställ Futsal Boys',
      'Benskydd (obligatoriskt)',
      'Futsalskor',
      'Vattenflaska',
    ],
    leaders: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    spectatorInfo: 'Tack till publiken i Syltehallen för fint stöd!',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Syltehallen+Trollhättan',
    image: '/images/blogg/elleno-futsalboys.jpg',
    blogUrl: '/blogg/matchrapport-elleno-0-1',
    isUpcoming: false,
  },
  {
    id: 'ev-polhem-4dec',
    slug: 'traning-polhem-4dec',
    type: 'TRÄNING',
    title: 'Träning i Polhem',
    dayOfWeek: 'Fredag',
    date: '4 DEC',
    isoDate: '2026-12-04',
    fullDate: '4 december 2026',
    time: '18:00–20:00',
    venue: 'Polhem',
    city: 'Trollhättan',
    address: 'Polhemsgatan, Trollhättan',
    gatheringTime: '17:30 (30 minuter innan)',
    description: 'Fredagsträning i Polhem kl 18:00 enligt Futsal Boys standard träningsupplägg inför söndagens match mot TIF i Syltehallen kl 21:00.',
    longDescription: [
      'Fredagsträning i Polhem den 4 december kl 18:00–20:00. Ett viktigt pass där vi finslipar matchdetaljerna inför söndagens match mot TIF i Syltehallen kl 21:00 den 6 december.',
      'Passet genomförs enligt Futsal Boys standard träningsupplägg med 6 fokuserade moment: genomgång & info, uppvärmning med Kvadden (kvadraten), passningar och att "sula" bollen (surling), rörelsemönster och utsparksvarianter, följt av 60 minuters tre-lags-turnering (Kvicken) och avslutande stretching.',
      'Nu ser vi till att hålla fokus, ge allt och ha riktigt roligt! Nu taggar vi till, FUTSAL BOYS!',
    ],
    focusAreas: [
      '1. Info & förberedelser inför TIF-matchen',
      '2. Kvadden (Kvadraten – fötter och huvud igång direkt)',
      '3. Passningar & Sula bollen (Surling på futsalgolvet)',
      '4. Rörelse & Utsparksvariant (Finputsning av matchplan & varianter)',
      '5. Match: Tre-lags-turnering (Kvicken – 60 min intensiv match med högt tempo)',
      '6. Avslutning: Stretching & återhämtning',
    ],
    scheduleTimeline: [
      { time: '17:30', text: 'Samling i omklädningsrummet i Polhem' },
      { time: '18:00', text: '1. Information – Genomgång av passet och matchfokus mot TIF' },
      { time: '18:10', text: '2. Uppvärmning: Kvadden (Kvadraten – fötter och huvud igång)' },
      { time: '18:25', text: '3. Passningar & Sula (Surling – träna på att sula bollen)' },
      { time: '18:45', text: '4. Rörelse & Utsparksvariant (Nöta rörelsemönster & fasta varianter)' },
      { time: '19:00', text: '5. Match: Tre-lags-turnering / Kvicken (Sista 60 min match!)' },
      { time: '19:55', text: '6. Avslutning: Stretching och summering inför söndag' },
    ],
    equipment: [
      'Inomhusskor (futsal)',
      'Benskydd',
      'Träningsställ',
      'Vattenflaska',
    ],
    leaders: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    spectatorInfo: 'Välkomna att kika på träningen från läktaren.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Polhem+Trollhättan',
    trainingPhases: standardTrainingStructure,
    isUpcoming: true,
  },
  {
    id: 'ev-5',
    slug: 'match-tif-polhem',
    type: 'MATCH',
    title: 'Träningsmatch mot TIF (Slut: 3–7)',
    dayOfWeek: 'Söndag',
    date: '6 DEC',
    isoDate: '2026-12-06',
    fullDate: '6 december 2026',
    time: '21:00–22:30',
    venue: 'Syltehallen',
    city: 'Trollhättan',
    address: 'Klockarevägen 4, 461 54 Trollhättan',
    gatheringTime: '20:15 (45 minuter innan matchstart)',
    opponent: 'TIF',
    description: 'Vårt allra första premiärevenemang i Syltehallen! Massor av skapade chanser och jämna steg i 30 minuter mot ett starkt TIF. Slutresultat: 3–7 (7–3 till TIF).',
    longDescription: [
      'Vilken kväll vi fick i Syltehallen under Futsal Boys allra första evenemang! Kvällen bjöd på massor av skratt, publiktävlingar och en fantastisk stämning på läktaren.',
      'På planen ställdes vi mot ett riktigt bra Trollhättans IF (@tif_herr). Vi skapade massor av chanser men stötte på en storspelande Edvin Hedlund i TIF-målet som höll dem kvar i matchen.',
      'Futsal Boys höll jämna steg i ungefär 30 minuter innan tunga ben började synas efter en lång Tanums cup dagen innan. Matchen slutade 3–7 (7–3 till TIF) – en tuff och otroligt lärorik kväll som vi bygger vidare på inför Färgelanda Cup!',
    ],
    focusAreas: [
      'Premiärevenemang med publikaktiviteter & tävlingar',
      'Fartfyllt spel och hög chansproduktion mot starkt motstånd',
      'Uthållighet och matchtempo inför Färgelanda cup',
      'Gemenskap, respekt och kärleken till sporten',
    ],
    scheduleTimeline: [
      { time: '20:15', text: 'Samling i omklädningsrummet i Syltehallen' },
      { time: '20:45', text: 'Uppvärmning & publiktävlingar i Syltehallen' },
      { time: '21:00', text: 'Avspark: Futsal Boys vs TIF inför härlig stämning' },
      { time: '21:35', text: 'Jämna steg efter ca 30 minuters intensiv futsal' },
      { time: '22:30', text: 'Slutsignal: 3–7 (7–3 till TIF) & tack till publiken' },
    ],
    equipment: [
      'Officiellt matchställ Futsal Boys',
      'Benskydd',
      'Futsalskor',
      'Vattenflaska',
    ],
    leaders: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    spectatorInfo: 'Stort tack till alla som kom till vårt allra första evenemang i Syltehallen!',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Syltehallen+Trollhättan',
    image: '/images/matchBaner/tifmatch.JPG',
    posterImage: '/images/matchBaner/match_baner_2.JPG',
    blogUrl: '/blogg/matchrapport-tif-3-7',
    isUpcoming: false,
  },
  {
    id: 'ev-match-herrestad',
    slug: 'match-herrestad',
    type: 'MATCH',
    title: 'Bortamatch mot Herrestads IF (Slut: 8–4)',
    dayOfWeek: 'Söndag',
    date: '13 DEC',
    isoDate: '2026-12-13',
    fullDate: '13 december 2026',
    time: '19:00–20:00',
    venue: 'Lintgatan 5',
    city: 'Uddevalla',
    address: 'Lintgatan 5, Uddevalla',
    gatheringTime: '18:00 i Trollhättan (samåkning) / 18:25 på plats i Uddevalla',
    opponent: 'Herrestads IF',
    description: 'Bortamatch i Uddevalla (Lintgatan 5) mot Herrestads IF. Slutresultat: 8–4 till hemmalaget (4–8 förlust) i sista genrepet inför Färgelanda Cup.',
    longDescription: [
      'Söndagen den 13 december reste Futsal Boys västerut till Uddevalla för genrep borta mot Herrestads IF på Lintgatan 5.',
      'Matchen bjöd på högt tempo och totalt tolv mål där hemmalaget till slut drog det längsta strået och vann med 8–4.',
      'Grabbarna tar med sig fyra gjorda mål och viktiga lärdomar inför lördagens stora höjdpunkt Färgelanda Futsal Cup!',
    ],
    focusAreas: [
      'Sista genrepet inför Färgelanda Futsal Cup',
      'Kompakt försvarsspel och vassa omställningar på bortaplan',
      'Kliniska avslut och fasta situationer',
      'Matchtempo i benen inför cuphelgen',
    ],
    scheduleTimeline: [
      { time: '18:00', text: 'Samling i Trollhättan för samåkning mot Uddevalla' },
      { time: '18:25', text: 'Ankomst till Lintgatan 5, Uddevalla & ombyte' },
      { time: '18:35', text: 'Taktikgenomgång & matchplan' },
      { time: '18:45', text: 'Gemensam uppvärmning' },
      { time: '19:00', text: 'Avspark: Herrestads IF vs Futsal Boys' },
      { time: '20:00', text: 'Slutsignal: 8–4 till Herrestads IF' },
    ],
    equipment: [
      'Officiellt matchställ Futsal Boys',
      'Benskydd (obligatoriskt)',
      'Futsalskor',
      'Vattenflaska',
    ],
    leaders: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    spectatorInfo: 'Spelades på Lintgatan 5 i Uddevalla kl 19:00–20:00.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lintgatan+5+Uddevalla',
    image: '/images/matchBaner/image.png',
    isUpcoming: false,
  },
  {
    id: 'ev-6',
    slug: 'fargelanda-cup',
    type: 'CUP',
    title: 'Färgelanda cup',
    dayOfWeek: 'Lördag',
    date: '19 DEC',
    isoDate: '2026-12-19',
    fullDate: '19 december 2026',
    time: '13:00–17:30 (Gruppspel) + Slutspel',
    venue: 'Färgelanda Sporthall',
    city: 'Färgelanda',
    address: 'Allévägen / Håvesten, 458 30 Färgelanda',
    gatheringTime: '11:45 i Trollhättan (gemensam samåkning) eller 12:15 på plats i Sporthallen',
    opponent: 'Grupp F: Park City FC, Främmestad IK, Skjetten/Oslo Futsal & Torp GOIF',
    description: 'Vinterns stora cupäventyr! Futsal Boys kliver in i Herrar 16+ Grupp F med första match kl 13:00 i Sporthallen.',
    longDescription: [
      'Vintersäsongens absoluta höjdpunkt! Lördagen den 19 december åker Futsal Boys till Färgelanda för att spela anrika Färgelanda Futsal Cup 2026.',
      'Laget spelar i klassen Herrar 16+ Grupp F. Motståndarna i gruppen är Park City FC, Främmestad IK, norska Skjetten/Oslo Futsal och Torp GOIF.',
      'Laget kliver in med en stark 11-mannatrupp: John, Hugo, Stefan, Wictor, Wael, Raffi, Tro, Mehdi, Armend, Marcelo och Lareb.',
      'Alla gruppmatcher avgörs i Sporthallen under lördagseftermiddagen med avspark 13:00, 14:15, 16:15 och 17:00 för Futsal Boys innan slutspelet tar vid.',
      'Följ liverapporteringen under hela cupdagen på lagets Instagram (@futsalboys.se) och tabellen i realtid på ProCup.',
    ],
    focusAreas: [
      '4 tuffa gruppmatcher mot Park City, Främmestad, Skjetten/Oslo och Torp GOIF',
      'Maximal skärpa från första avspark kl 13:00',
      'Kompakt försvarsspel och snabba kontringar',
      'Lagets gemenskap & vidare avancemang till slutspel!',
    ],
    scheduleTimeline: [
      { time: '11:45', text: 'Samling i Trollhättan för gemensam samåkning' },
      { time: '12:15', text: 'Ankomst till Färgelanda Sporthall & ombyte' },
      { time: '13:00', text: 'Match #58 (Grupp F): Park City FC – Futsal Boys' },
      { time: '14:15', text: 'Match #54 (Grupp F): Främmestad IK – Futsal Boys' },
      { time: '16:15', text: 'Match #52 (Grupp F): Futsal Boys – Skjetten/Oslo Futsal' },
      { time: '17:00', text: 'Match #56 (Grupp F): Futsal Boys – Torp GOIF' },
      { time: 'Kväll', text: 'Slutspelsfas & finalspel i Sporthallen' },
    ],
    equipment: [
      'Futsal Boys matchtröjor (hemma & borta)',
      'Benskydd & futsalskor',
      'Överdragskläder, extra strumpor & handduk',
      'Mellanmål, energi & vattenflaska',
    ],
    leaders: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    spectatorInfo: 'Gruppspelet avgörs i Sporthallen lördag 19 dec kl 13:00–17:30 följt av slutspel! Kiosk och café finns på plats.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Färgelanda+Sporthall',
    proCupUrl: 'https://www.procup.se/cup/cupresclassgroup_skin04.php?ev=40774&lang=SVE&Klass=Herrar%2016%2B',
    organizer: 'Färgelanda IF',
    classes: 'Herrar 16+ • Grupp F',
    image: '/images/fergelanda_cup.JPG',
    blogUrl: '/blogg/fargelanda-cup-2026',
    cupGroup: fargelandaCupGroupF,
    isUpcoming: true,
  },
  {
    id: 'ev-traning-torsbo-22dec',
    slug: 'traning-torsbohallen-22-dec',
    type: 'TRÄNING',
    title: 'Träning i Torsbohallen',
    dayOfWeek: 'Tisdag',
    date: '22 DEC',
    isoDate: '2026-12-22',
    fullDate: '22 december 2026',
    time: '21:00–23:00',
    venue: 'Torsbohallen (Idrottshallen)',
    city: 'Trollhättan',
    address: 'Torsbovägen 2, 461 44 Trollhättan',
    gatheringTime: '20:30 (30 minuter innan)',
    description: 'Kvällsträning i Torsbohallen (Idrottshallen) kl. 21:00–23:00 enligt Futsal Boys standard träningsupplägg inför jul och nyår.',
    longDescription: [
      'Tisdagsträning i Torsbohallen (Idrottshallen) kl. 21:00–23:00 där vi laddar om efter helgens cupspel i Färgelanda och håller tempot uppe inför mellandagarna och Ytterby Cup.',
      'Passet genomförs enligt Futsal Boys standard träningsupplägg med 6 fokuserade moment: genomgång & info, uppvärmning med Kvadden (kvadraten), passningar och att "sula" bollen (surling), rörelsemönster och utsparksvarianter, följt av 60 minuters tre-lags-turnering (Kvicken) och avslutande stretching.',
      'Nu ser vi till att hålla fokus, ge allt och ha riktigt roligt! Nu taggar vi till, FUTSAL BOYS!',
    ],
    focusAreas: [
      '1. Info & genomgång av dagens pass',
      '2. Kvadden (Kvadraten – fötter och huvud igång direkt)',
      '3. Passningar & Sula bollen (Surling på futsalgolvet)',
      '4. Rörelse & Utsparksvariant (Rörelsemönster & fasta varianter)',
      '5. Match: Tre-lags-turnering (Kvicken – sista 60 min)',
      '6. Avslutning: Stretching & återhämtning',
    ],
    scheduleTimeline: [
      { time: '20:30', text: 'Samling i omklädningsrummet och förberedelser' },
      { time: '21:00', text: '1. Information – Genomgång av dagens träning' },
      { time: '21:10', text: '2. Uppvärmning: Kvadden (Kvadraten – igång med fötter och huvud)' },
      { time: '21:25', text: '3. Passningar & Sula (Surling – träna på att sula bollen)' },
      { time: '21:45', text: '4. Rörelse & Utsparksvariant (Nöta rörelsemönster & utspark)' },
      { time: '22:00', text: '5. Match: Tre-lags-turnering / Kvicken (Sista 60 min intensiv match!)' },
      { time: '22:55', text: '6. Avslutning: Stretching & gemensam återhämtning' },
    ],
    equipment: [
      'Inomhusskor för futsal',
      'Benskydd',
      'Träningsställ i klubbens färger',
      'Vattenflaska',
    ],
    leaders: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    spectatorInfo: 'Plats: Torsbohallen, Idrottshallen. Öppen träning, välkomna att titta.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Torsbohallen+Trollhättan',
    trainingPhases: standardTrainingStructure,
    isUpcoming: true,
  },
  {
    id: 'ev-traning-torsbo-27dec',
    slug: 'traning-torsbohallen-27-dec',
    type: 'TRÄNING',
    title: 'Träning i Torsbohallen',
    dayOfWeek: 'Söndag',
    date: '27 DEC',
    isoDate: '2026-12-27',
    fullDate: '27 december 2026',
    time: '13:00–15:00',
    venue: 'Torsbohallen (Idrottshallen)',
    city: 'Trollhättan',
    address: 'Torsbovägen 2, 461 44 Trollhättan',
    gatheringTime: '12:30 (30 minuter innan)',
    description: 'Söndagsträning i Torsbohallen (Idrottshallen) kl. 13:00–15:00 enligt Futsal Boys standard träningsupplägg inför Ytterby Cup.',
    longDescription: [
      'Mellandagsträning på söndagseftermiddagen i Torsbohallen (Idrottshallen) kl. 13:00–15:00 med fullt fokus på att slipa detaljerna inför nyårets Ytterby Cup!',
      'Passet genomförs enligt Futsal Boys standard träningsupplägg med 6 fokuserade moment: genomgång & info, uppvärmning med Kvadden (kvadraten), passningar och att "sula" bollen (surling), rörelsemönster och utsparksvarianter, följt av 60 minuters tre-lags-turnering (Kvicken) och avslutande stretching.',
      'Nu ser vi till att hålla fokus, ge allt och ha riktigt roligt! Nu taggar vi till, FUTSAL BOYS!',
    ],
    focusAreas: [
      '1. Info & genomgång av dagens pass',
      '2. Kvadden (Kvadraten – fötter och huvud igång direkt)',
      '3. Passningar & Sula bollen (Surling på futsalgolvet)',
      '4. Rörelse & Utsparksvariant (Rörelsemönster & fasta varianter)',
      '5. Match: Tre-lags-turnering (Kvicken – sista 60 min)',
      '6. Avslutning: Stretching & återhämtning',
    ],
    scheduleTimeline: [
      { time: '12:30', text: 'Samling i omklädningsrummet och förberedelser' },
      { time: '13:00', text: '1. Information – Genomgång av dagens träning' },
      { time: '13:10', text: '2. Uppvärmning: Kvadden (Kvadraten – igång med fötter och huvud)' },
      { time: '13:25', text: '3. Passningar & Sula (Surling – träna på att sula bollen)' },
      { time: '13:45', text: '4. Rörelse & Utsparksvariant (Nöta rörelsemönster & utspark)' },
      { time: '14:00', text: '5. Match: Tre-lags-turnering / Kvicken (Sista 60 min intensiv match!)' },
      { time: '14:55', text: '6. Avslutning: Stretching & gemensam återhämtning' },
    ],
    equipment: [
      'Inomhusskor för futsal',
      'Benskydd',
      'Träningsställ i klubbens färger',
      'Vattenflaska',
    ],
    leaders: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    spectatorInfo: 'Plats: Torsbohallen, Idrottshallen. Öppen träning, välkomna att titta.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Torsbohallen+Trollhättan',
    trainingPhases: standardTrainingStructure,
    isUpcoming: true,
  },
  {
    id: 'ev-mellandagscupen',
    slug: 'mellandagscupen',
    type: 'CUP',
    title: 'MellandagsCupen 2026',
    dayOfWeek: 'Måndag',
    date: '28 DEC',
    isoDate: '2026-12-28',
    fullDate: '28 december 2026',
    time: '19:40–22:20 (Gruppspel)',
    venue: 'Arena Älvhögsborg (A hall)',
    city: 'Trollhättan',
    address: 'Storgatan 1, 461 30 Trollhättan',
    gatheringTime: '18:55 i Arena Älvhögsborg',
    opponent: 'Grupp 4: IFK Trollhättan, FC Trollhättan & Trollhättans IF',
    description: 'Hemmacup på Arena Älvhögsborg! Futsal Boys tog imponerande 4 poäng i tuffa Grupp 4 (0–0 mot cupvinnarna IFK Trollhättan, 0–1 mot Div 1-laget FCT och 2–1-seger mot TIF).',
    longDescription: [
      'Måndagen den 28 december spelade Futsal Boys hemmaturneringen MellandagsCupen 2026 på Arena Älvhögsborg (A hall), arrangerad av Trollhättans BoIS.',
      'I Grupp 4 ställdes vi mot tunga motståndare: Div 1-laget FC Trollhättan, Div 4-laget IFK Trollhättan (som dessutom gick hela vägen och vann hela cupen!) och Div 5-laget Trollhättans IF.',
      'På bara två månader som lag stod Futsal Boys för en imponerande insats med 4 poäng (0–0 mot cupmästarna IFK Trollhättan, 0–1 mot FC Trollhättan i en tajt match med svajiga domarbeslut och 2–1-vinst mot Trollhättans IF). Vi slutade på 3:e plats med exakt samma poäng och målskillnad som tvåan FC Trollhättan.',
      'Tack till alla supportrar, motståndare och alla som ställde upp på intervjuer för en oförglömlig kväll fylld av gemenskap och respekt!',
    ],
    focusAreas: [
      '4 poäng i tuffa Grupp 4 (3:e plats på samma poäng som Div 1-laget FCT)',
      '0–0 och nolla hållen mot blivande cupvinnarna IFK Trollhättan',
      'Stark 2–1-seger mot Trollhättans IF',
      'Gemenskap, respekt och intervjuer med supportrar & motståndare',
    ],
    scheduleTimeline: [
      { time: '18:55', text: 'Samling i Arena Älvhögsborg (A hall) & ombyte' },
      { time: '19:40', text: 'Match #54 (Grupp 4): IFK Trollhättan vs Futsal Boys (0 - 0)' },
      { time: '21:00', text: 'Match #20 (Grupp 4): Futsal Boys vs FC Trollhättan (0 - 1)' },
      { time: '22:00', text: 'Match #24 (Grupp 4): Futsal Boys vs Trollhättans IF (2 - 1)' },
    ],
    equipment: [
      'Futsal Boys matchtröjor (hemma & borta)',
      'Benskydd & futsalskor',
      'Överdragskläder & vattenflaska',
    ],
    leaders: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    spectatorInfo: 'Spelades på hemmaplan i Arena Älvhögsborg A hall den 28 december inför fantastisk publik!',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Arena+Älvhögsborg+Trollhättan',
    proCupUrl: 'https://www.procup.se/cup/cupresclass_skin03.php?ev=40664&lang=SVE&Grp=4&Klass=Herr',
    organizer: 'Trollhättans BoIS',
    classes: 'Herr • Grupp 4 (3:e plats, 4 poäng)',
    image: '/images/blogg/mellandagscupenbild.JPEG',
    blogUrl: '/blogg/mellandagscupen-2026-highlights',
    cupGroup: mellandagsCupGroup4,
    isUpcoming: false,
  },
  {
    id: 'ev-7',
    slug: 'ytterby-cup',
    type: 'CUP',
    title: 'Ytterby Cup – Futsal 2027',
    dayOfWeek: 'Söndag',
    date: '3 JAN',
    isoDate: '2027-01-03',
    fullDate: '2–3 januari 2027 (Senior: 3 jan)',
    time: 'Heldag',
    venue: 'Kastellegårdshallen / Ytterby',
    city: 'Ytterby / Kungälv',
    address: 'Kastellegårdsvägen, 442 53 Ytterby',
    gatheringTime: 'Enligt spelschema på ProCup (meddelas inför cuphelgen)',
    opponent: 'Seniorlag & futsallag via ProCup',
    description: 'Ytterby IS arrangerar populära Ytterby Cup Futsal 2027. Seniorklassen avgörs söndagen den 3 januari!',
    longDescription: [
      'Futsal Boys inleder det nya året 2027 med att delta i Ytterby Cup som arrangeras av Ytterby IS.',
      'Turneringen spelas i Ytterby (Kastellegårdshallen) den 2 till 3 januari 2027, där seniorklassen avgörs under söndagen den 3 januari.',
      'Truppen är spikad med 11 uttagna spelare: Betele, Tro, Raffi, Lareb, Villa, Mehdi, Ashraf, Mentor, Musami, KC och Estefan.',
      'Fullständigt spelschema och lottning finns via ProCup inför cupstarten.',
    ],
    focusAreas: [
      'Årets första futsalturnering 2027',
      'Intensivt gruppspel och snabba matcher mot Göteborgsmotstånd',
      'Högt bolltempo och maximal energi',
      'Slutspelsavancemang',
    ],
    scheduleTimeline: [
      { time: 'TBA', text: 'Samling och avresa mot Ytterby/Kungälv' },
      { time: 'TBA', text: 'Registrering och uppvärmning i hallen' },
      { time: 'Söndag', text: 'Gruppspelsmatcher seniorklass' },
      { time: 'Eftermiddag', text: 'A- och B-slutspel' },
      { time: 'Kväll', text: 'Finalspel & prisutdelning' },
    ],
    equipment: [
      'Futsal Boys officiella matchtröjor',
      'Benskydd & inomhusskor för futsal',
      'Överdragskläder och klubbmerch',
      'Energi, mellanmål & vattenflaska',
    ],
    leaders: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    spectatorInfo: 'Öppet för supportrar med fin stämning och kiosk i hallen. Följ även cupen via ProCup!',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kastellegårdshallen+Ytterby',
    proCupUrl: 'https://www.procup.se/cup/40601.htm',
    externalUrl: 'https://www.ytterbyis.nu/nyheter/?ID=40598&NID=1359459',
    organizer: 'Ytterby IS',
    classes: 'Senior: Söndag 3 jan 2027 • Juniorer: Lördag 2 jan 2027',
    image: '/images/ytterby_cup.JPG',
    blogUrl: '/blogg/ytterby-cup-2027',
    isUpcoming: true,
  },
  {
    id: 'ev-traning-nevs-9jan',
    slug: 'traning-nevshallen-9-jan',
    type: 'TRÄNING',
    title: 'Träning i Nevshallen',
    dayOfWeek: 'Lördag',
    date: '9 JAN',
    isoDate: '2027-01-09',
    fullDate: '9 januari 2027',
    time: '13:00–14:00',
    venue: 'Nevshallen (Idrottshallen)',
    city: 'Trollhättan',
    address: 'Flygfältsvägen, Saab-området, 461 38 Trollhättan',
    gatheringTime: '12:30 (30 minuter innan)',
    description: 'Intensiv lördagsträning i Nevshallen (Idrottshallen) kl. 13:00–14:00 enligt Futsal Boys träningsupplägg inför Tössecupen.',
    longDescription: [
      'Lördagsträning i Nevshallen (Idrottshallen) kl. 13:00–14:00 där vi håller igång tempot i januari efter Ytterby Cup och bygger vidare mot Tössecupen!',
      'Ett fokuserat entimmespass med hög intensitet från minut ett: genomgång & info, uppvärmning med Kvadden (kvadraten), passningar och att "sula" bollen (surling), rörelsemönster samt matchspel i högt tempo.',
      'Nu ser vi till att hålla fokus, ge allt och ha riktigt roligt! Nu taggar vi till, FUTSAL BOYS!',
    ],
    focusAreas: [
      '1. Info & genomgång av dagens pass',
      '2. Kvadden (Kvadraten – fötter och huvud igång direkt)',
      '3. Passningar & Sula bollen (Surling på futsalgolvet)',
      '4. Rörelse, speltempo & matchspel',
      '5. Avslutning: Stretching & återhämtning',
    ],
    scheduleTimeline: [
      { time: '12:30', text: 'Samling i omklädningsrummet och förberedelser' },
      { time: '13:00', text: 'Information & uppvärmning: Kvadden (Kvadraten)' },
      { time: '13:15', text: 'Passningar, surling & rörelsemönster' },
      { time: '13:30', text: 'Intensivt matchspel på hela planen' },
      { time: '13:55', text: 'Avslutning: Stretching & gemensam återhämtning' },
    ],
    equipment: [
      'Inomhusskor för futsal',
      'Benskydd',
      'Träningsställ i klubbens färger',
      'Vattenflaska',
    ],
    leaders: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    spectatorInfo: 'Plats: Nevshallen, Idrottshallen. Öppen träning, välkomna att titta.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Nevshallen+Trollhättan',
    trainingPhases: standardTrainingStructure,
    isUpcoming: true,
  },
  {
    id: 'ev-8',
    slug: 'tossecupen',
    type: 'CUP',
    title: 'Tössecupen 2027',
    dayOfWeek: 'Söndag',
    date: '31 JAN',
    isoDate: '2027-01-31',
    fullDate: '30–31 januari 2027 (Herrseniorer: 31 jan)',
    time: 'Heldag',
    venue: 'Karlbergs idrottshall',
    city: 'Åmål',
    address: 'Karlbergs idrottshall, 662 31 Åmål',
    gatheringTime: 'Enligt spelschema från Tösse IF (meddelas i januari)',
    opponent: 'Herrseniorer & futsallag via Tösse IF',
    description: 'Traditionsenliga Tössecupen i Karlbergs idrottshall i Åmål. Futsal Boys kliver in i herrseniorklassen under cupens avslutande söndag!',
    longDescription: [
      'Sista helgen i januari 2027 åker Futsal Boys norrut till Åmål för att spela anrika Tössecupen som arrangeras av Tösse IF i Karlbergs idrottshall.',
      'Turneringen spelas enligt SvFF:s officiella futsalregler. Lördagen vigs åt juniorer och damer, medan herrseniorerna (uppdelat i divisioner och futsallag) gör upp under söndagen den 31 januari.',
      'Tössecupen är känd för sin fantastiska stämning, välfyllda läktare och tuffa drabbningar på parketten.',
      'Följ lottning, spelschema och resultat via Tösse IF:s officiella cupsida.',
    ],
    focusAreas: [
      'SvFF:s officiella futsalregler och hög matchintensitet',
      'Tuffa fysiska och tekniska matcher mot Dalslands & Värmlands futsalelit',
      'Taktisk disciplin och snabba avslut',
      'Cupguld!',
    ],
    scheduleTimeline: [
      { time: 'TBA', text: 'Gemensam samling och avresa till Åmål' },
      { time: 'TBA', text: 'Samling i Karlbergs idrottshall & taktik' },
      { time: 'Söndag', text: 'Gruppspelsmatcher för herrseniorer' },
      { time: 'Eftermiddag', text: 'Slutspelsmatcher och cupslutspel' },
      { time: 'Kväll', text: 'Final och medaljutdelning' },
    ],
    equipment: [
      'Futsal Boys matchställ (hemma & borta)',
      'Benskydd & futsalskor',
      'Överdragskläder & handduk',
      'Vattenflaska och personlig energi',
    ],
    leaders: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    spectatorInfo: 'Härlig cupatmosfär i Karlbergs idrottshall med cafeteria, kiosk och engagerad publik.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Karlbergs+idrottshall+Åmål',
    externalUrl: 'https://www.tosseif.com/Page/398307',
    organizer: 'Tösse IF',
    classes: 'Herrseniorer: Söndag 31 jan 2027 • Juniorer & Damer: Lördag 30 jan',
    image: '/images/tosse_cup.JPG',
    blogUrl: '/blogg/tossecupen-2027',
    isUpcoming: true,
  },
];

/** Returns local calendar date as YYYY-MM-DD */
export const getLocalIsoDate = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/** Formats today's date concisely in Swedish, e.g. "2 dec" */
export const formatTodaySwedishShort = (date: Date = new Date()): string => {
  return new Intl.DateTimeFormat('sv-SE', {
    day: 'numeric',
    month: 'short',
  })
    .format(date)
    .replace('.', '');
};

export interface PartitionedByDate<T> {
  todayIso: string;
  todayLabel: string;
  upcoming: T[];
  past: T[];
}

export type PartitionedSchedule = PartitionedByDate<ScheduleEvent>;

/** Splits dated items into past (chronological ascending above today) vs today-and-forward (ascending). */
export const partitionByIsoDate = <T extends { isoDate: string }>(
  items: T[],
  referenceDate: Date = new Date()
): PartitionedByDate<T> => {
  const todayIso = getLocalIsoDate(referenceDate);
  const todayLabel = formatTodaySwedishShort(referenceDate);
  const upcoming = items
    .filter((item) => item.isoDate >= todayIso)
    .sort((a, b) => a.isoDate.localeCompare(b.isoDate));
  const past = items
    .filter((item) => item.isoDate < todayIso)
    .sort((a, b) => a.isoDate.localeCompare(b.isoDate));

  return { todayIso, todayLabel, upcoming, past };
};

/** Splits schedule events into today-and-forward vs past (chronological ascending). */
export const partitionScheduleByDate = (
  events: ScheduleEvent[],
  referenceDate: Date = new Date()
): PartitionedSchedule => partitionByIsoDate(events, referenceDate);

export interface UpcomingMatch {
  homeTeam: string;
  awayTeam: string;
  homeLogo?: string;
  awayLogo?: string;
  bannerImage?: string;
  posterImage?: string;
  date: string;
  time: string;
  venue: string;
  competition: string;
  status: string;
}

export const upcomingMatch: UpcomingMatch = {
  homeTeam: 'FUTSAL BOYS',
  awayTeam: 'FÄRGELANDA CUP',
  bannerImage: '/images/fergelanda_cup.JPG',
  date: 'LÖRDAG, 19 DECEMBER 2026',
  time: 'GRUPP F • START 13:00',
  venue: 'FÄRGELANDA SPORTHALL',
  competition: 'NÄSTA STORA CUPÄVENTYR',
  status: 'KOMMANDE CUP',
};

export interface ClubNews {
  id: string;
  category: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
  paragraphs: string[];
  quote?: string;
  cupSlug?: string;
  scheduleSlug?: string;
  instagramUrl?: string;
}

export const clubNewsList: ClubNews[] = [
  {
    id: 'mellandagscupen-2026-highlights',
    category: 'CUPRAPPORT & HIGHLIGHTS',
    title: 'Vad vi står för & Highlights: 4 poäng i Mellandagscupen!',
    summary: 'Vilken dag på Mellandagscupen! På bara 2 månader som lag tog Futsal Boys imponerande 4 poäng i Grupp 4 mot Div 1-laget FCT (0-1), cupvinnarna IFK Trollhättan (0-0) och Div 5-laget TIF (2-1), och slutade trea på exakt samma poäng som FCT.',
    date: '30 DEC 2026',
    readTime: '3 MIN LÄSNING',
    author: 'Futsal Boys Trollhättan',
    image: '/images/blogg/mellandagscupenbild.JPEG',
    cupSlug: 'mellandagscupen',
    scheduleSlug: 'mellandagscupen',
    paragraphs: [
      'VAD VI STÅR FÖR HIGHLIGHTS! MELLANDAGSCUPEN ⚽🔥',
      'Vilken dag på Mellandagscupen! Vi i Futsal Boys vill tacka alla fantastiska supportrar som kom och stöttade oss i Arena Älvhögsborg, det betyder mer än ni tror. Tack också till våra motståndare och alla som ställde upp på intervjuer, ni visar verkligen hur fotbollen kan ena oss!',
      'Sportsligt var det en kväll vi sent kommer glömma. I Grupp 4 ställdes vi mot Div 1-laget FC Trollhättan, Div 4-laget IFK Trollhättan och Div 5-laget Trollhättans IF. Vi började med att hålla nollan och spela 0-0 mot IFK Trollhättan, som sedan gick hela vägen och blev vinnande laget för hela cupen!',
      'Mot FC Trollhättan blev det en tajt förlust med 0-1 efter lite svajiga domarbeslut i avgörande lägen, men i fotboll kan allt hända. Kvällen avslutades sedan på bästa sätt med en stark 2-1-seger mot Trollhättans IF! Därmed samlade vi ihop imponerande 4 poäng och knep tredjeplatsen på exakt samma poäng och målskillnad (0) som tvåan FC Trollhättan, där vi bara föll på målskillnadsdetaljer och till och med hade chansen att hamna etta i gruppen.',
      'Vi är superstolta över hur långt vi har kommit på bara 2 månader. Att kunna stå upp mot dessa lag är en riktig ära och visar precis hur roligt fotboll är!',
      'Det är precis det Futsal Boys står för: en gemenskap där ingen står ensam, kärlek till sporten och till varandra, glädje varje gång bollen rullar och respekt för alla både på och utanför planen. Vi kämpar hårt under matchen men tar varandra i hand efteråt, för det spelar ingen roll var du kommer ifrån eller vilket lag du spelar i. Futsal Boys är mer än fotboll, det är en familj, och det här är bara början! ❤️🤝🚀\n\n#FutsalBoys #Mellandagscupen #Futsal #Gemenskap #Respekt #Trollhättan #TrollhättanFutsalBoys #FutsalSverige',
    ],
    quote: 'Futsal Boys är mer än fotboll, det är en familj. Att på bara 2 månader plocka 4 poäng i en grupp med Div 1-lag och cupvinnarna IFK Trollhättan är en riktig ära!',
  },
  {
    id: 'fargelanda-cup-halsning-stjarnor',
    category: 'CUPUPPLADDNING & STÖD',
    title: 'Hälsning från stjärnorna inför Färgelanda Cupen!',
    summary: 'När tunga namn från fotbolls- och futsalvärlden skickar sina lyckönskningar till Futsal Boys vet man att det är dags att växla upp inför Färgelanda Cupen den 19 december!',
    date: '15 DEC 2026',
    readTime: '2 MIN LÄSNING',
    author: 'Futsal Boys Trollhättan',
    image: '/images/blogg/fargelanda_cup_halsning_stjarnor.JPG',
    cupSlug: 'fargelanda-cup',
    instagramUrl: 'https://www.instagram.com/p/Dg-e3nJtunZ/',
    paragraphs: [
      'HÄLSNING FRÅN STJÄRNORNA INFÖR FÄRGELANDA CUPEN! ⭐️⚽️🔥',
      'När tunga namn från fotbolls- och futsalvärlden skickar sina lyckönskningar till Futsal Boys vet man att det är dags att växla upp! 🚀🙌',
      'Ett enormt tack för stödet och energin inför Färgelanda Cupen den 19 december:\n🌟 Leonardo Chahine (@leonardochahine, @ikoddevold)\n🌟 Christer Andersson (@kri11eandersson, @skoftebynfutsal)\n🌟 Albert Hiseni (@ahiseni, @uddevallafutsal)\n🌟 Admir Bajrovic (@aadmirbajrovic, @olympiakosnicosiafc)\n🌟 Alibek Aliev (@fcucluj)\n🌟 Agon Beqiri (@agonbeqiri, @karlstadfutsal)',
      'Med den här uppbackningen i ryggen kliver vi in i turneringen med 100 % fokus och hjärta! 💚💪 Hur långt tror ni Futsal Boys går i Färgelanda Cupen? Skriv era tips och skicka ett LYCKA TILL i kommentarerna på Instagram (@fargelandaif)! 👇🏆\n\n#FutsalBoys #FärgelandaCupen #HälsningFrånStjärnorna #Trollhättan #FutsalSverige #TrollhättanFutsalBoys #Fotboll #Futsal',
    ],
    quote: 'Med den här uppbackningen i ryggen kliver vi in i Färgelanda Cupen den 19 december med 100 % fokus och hjärta!',
  },
  {
    id: 'matchrapport-tif-3-7',
    category: 'EVENEMANG & MATCHRAPPORT',
    title: 'Premiärevent & matchrapport mot TIF i Syltehallen (3-7)',
    summary: 'Vårt allra första evenemang i Syltehallen bjöd på massor av skratt, tävlingar och en grym stämning! På planen skapade vi mängder av chanser mot ett starkt TIF innan tröttheten efter Tanums cup tog ut sin rätt (3-7).',
    date: '07 DEC 2026',
    readTime: '3 MIN LÄSNING',
    author: 'Ledarstaben (Raffi, Elvis & Marcelo)',
    image: '/images/blogg/tif_futsalboys.JPG',
    scheduleSlug: 'match-tif-polhem',
    instagramUrl: 'https://www.instagram.com/p/DgoBj3DAhE1/',
    paragraphs: [
      'VÅRT ALLRA FÖRSTA EVENEMANG – TACK TILL ALLA SOM KOM! 🔥⚽️',
      'Vilken kväll vi fick i Syltehallen! Det bjöds på massor av skratt, tävlingar och en grym stämning på läktaren, och det vill ni verkligen inte missa nästa gång! Vi lovar dessutom att gå ut i ännu bättre tid inför nästa event, så att ännu fler har möjlighet att komma på plats.',
      'På planen ställdes vi mot ett riktigt bra Trollhättans IF (@tif_herr). Vi skapade massor av heta målchanser, men stort cred till TIF:s målvakt Edvin Hedlund (@edvin.hedlund) som stod för en strålande insats och hjälpte dem att hålla sig kvar i matchen!',
      'Vi höll jämna steg i ungefär 30 minuter innan tunga ben började synas i slutet efter en lång Tanums cup dagen innan, och matchen slutade till sist 3-7 (7-3 till TIF).',
      'Stort tack till TIF och publiken för en tuff och lärorik match. Vi tar med oss massor och bygger vidare, en match i taget! Det är precis det här fotboll handlar om: gemenskap, respekt och kärleken till spelet. ❤️\n\n#FutsalBoys #TrollhättansIF #Syltehallen #Premiärevent #Trollhättan #FutsalSverige #Gemenskap #Respekt',
    ],
    quote: 'Det bjöds på massor av skratt, tävlingar och en grym stämning i Syltehallen! Vi tar med oss massor och bygger vidare, en match i taget.',
  },
  {
    id: 'matchrapport-elleno-0-1',
    category: 'MATCHRAPPORT',
    title: 'Matchrapport: 0-1 mot Ellenö IK, ett stort steg i rätt riktning!',
    summary: 'Efter två skakiga matcher visade Futsal Boys upp ett lysande försvarsspel mot skickliga Ellenö IK i Syltehallen. Trots massvis med chanser ville bollen inte in ikväll, men vi tar med oss mycket positivt framåt med generalen Marcelo Villa som matchens lirare!',
    date: '30 NOV 2026',
    readTime: '3 MIN LÄSNING',
    author: 'Ledarstaben (Raffi, Elvis & Marcelo)',
    image: '/images/blogg/elleno-futsalboys.jpg',
    scheduleSlug: 'match-elleno',
    instagramUrl: 'https://www.instagram.com/p/DgV2e1ANAsX/',
    paragraphs: [
      '1-0-förlust (0-1), men ett stort steg i rätt riktning! ⚽️🔥',
      'Efter två skakiga matcher låg fullt fokus på försvarsspelet: att stänga ytor, spela kompakt och göra jobbet för varandra över hela banan. Mot ett skickligt och snabbfotat Ellenö IK höll vi ihop laget riktigt bra och visade en helt annan defensiv stadga och lagmoral.',
      'Vi skapade dessutom massvis med lägen och heta chanser framåt. Men precis som för Hammarby så ville den bara inte in ikväll! Deras målvakt stod för en riktig dunderkväll mellan stolparna och lyckades hålla nollan trots flera farliga skott och omställningar från grabbarna.',
      '⭐️ Matchens lirare (MVP): Generalen MARCELO VILLA! 🛡️ Visade enorm pondus och ledarskap i backlinjen, styrde försvarsspelet felfritt och vann i stort sett varenda duell på planen.',
      'Stort tack till Ellenö IK som ställde upp på kort varsel och gav oss en grym genomkörare inför helgens cuper och matcher! 💪 Och extra kul att se publiken som kom och stöttade oss på plats i Syltehallen, mer sånt! Vi uppskattar verkligen varenda en som tog sig dit för att stötta laget.',
      'Det finns otroligt mycket positivt att ta med oss från denna drabbning. Nu laddar vi om batterierna inför helgen med träning i Polhem på fredag och genrep mot TIF i Syltehallen kl 21:00 på söndag! ❤️💚 Alltid kärlek och respekt!\n\n#FutsalBoys #EllenöIK #Träningsmatch #FutsalSverige #SvenskFutsal #Syltehallen #Trollhättan',
    ],
    quote: 'Efter två skakiga matcher höll vi ihop laget riktigt bra och skapade massvis med chanser. Bollen ville inte in ikväll, men vi tar med oss enormt mycket positivt framåt!',
  },
  {
    id: 'matchrapport-fargelanda-11-3',
    category: 'MATCHRAPPORT',
    title: 'Matchrapport: Tuff och lärorik drabbning mot Färgelanda IF (11-3)',
    summary: 'Futsal Boys testade krafterna mot ett mycket starkt Färgelanda IF. Matchen slutade 11-3 efter mål av John, Estefan och Emin, med Estefan som matchens lirare!',
    date: '25 NOV 2026',
    readTime: '3 MIN LÄSNING',
    author: 'Ledarstaben (Raffi, Elvis & Marcelo)',
    image: '/images/blogg/fergelandamatchen.jpg',
    instagramUrl: 'https://www.instagram.com/p/Dgl-FE_Ny4c/',
    paragraphs: [
      'Stort tack till Färgelanda IF för en riktigt grym match ikväll! ⚽️🔥 Vi ville testa oss mot det bästa motståndet och det var precis vad vi fick. Resultatet skrevs till 11-3 till hemmalaget efter en fartfylld och intensiv match i Färgelanda Sporthall.',
      'Men det är exakt den här typen av tuffa matcher vi behöver för att starta igång laget på riktigt, lära av våra misstag och växa inför vinterns cupäventyr. Inställningen fanns där hela vägen och killarna kämpade för varandra i varje duell.',
      '⚽️ Dagens målskyttar för Futsal Boys:\n• John: kyligt avslut efter snabb spelvändning\n• Estefan: stark genombrytning och säkert mål\n• Emin: distinkt skott i krysset',
      '⭐️ Matchens lirare (MVP): Estefan! 🔥 Slet kopiöst över hela parketten, skapade ständig oreda i offensiven och krönte sin fina insats med ett välförtjänt mål.',
      'Viktigast av allt: kärleken till sporten är alltid där! ❤️ Sjukt kul också att se så många på läktaren som kom och stöttade oss på plats i Färgelanda. Vi ses snart igen Färgelanda, alltid kärlek och respekt! Nu laddar vi om inför lördagens hemmadrabbning mot Främstad i Nevshallen kl 20:00! 💪\n\n#FutsalBoys #FärgelandaIF #Träningsmatch #FutsalSverige #Respekt',
    ],
    quote: 'Vi ville testa oss mot det bästa motståndet och det var precis vad vi fick. Resultatet skrevs till 11-3 till Färgelanda, men det är exakt den här typen av tuffa matcher vi behöver för att starta igång laget, lära av våra misstag och växa. Kärleken till sporten är alltid där!',
  },
  {
    id: 'p4-vast-julinsamling',
    category: 'JULINSAMLING & P4 VÄST',
    title: 'Futsal Boys gästade P4 Väst live: Julinsamling för unga och människor i nöd',
    summary: 'I morse gästade vi P4 Väst live för att berätta om Futsal Boys julinsamling. Vi samlar in julklappar till unga och stöttar familjer i nöd i Trollhättan. Läs mer om hur du kan hjälpa till eller söka anonymt stöd.',
    date: '24 NOV 2026',
    readTime: '3 MIN LÄSNING',
    author: 'Futsal Boys Trollhättan',
    image: '/images/blogg/radiobild.JPG',
    instagramUrl: 'https://www.instagram.com/p/DgH6Bxat46d/',
    paragraphs: [
      'I morse klockan 09:00 gästade Futsal Boys direktsändningen hos Sveriges Radio P4 Väst live tillsammans med @rgyllin! I studion fick vi berätta om det allra viktigaste vi gör just nu vid sidan av planen: Futsal Boys stora julinsamling för unga och människor i nöd i Trollhättan med omnejd.',
      'Julen ska vara en tid för glädje, trygghet och gemenskap, men för alltför många barn och familjer innebär december en tung ekonomisk och psykisk stress. Ingen ska behöva känna sig bortglömd eller lämnad utanför i jul. Som lag och förening vill vi ta ett genuint samhällsansvar och ge tillbaka till människorna i staden som stöttar oss.',
      '✨ KAN DU HJÄLPA TILL MED PRESENTER OCH GÅVOR?\nVi tar tacksamt emot leksaker, sportprylar, böcker, presentkort och oöppnade julklappar som kan sätta ett leende på ett barns läppar. Vill du eller ditt företag vara med och bidra? Hör av dig till oss via DM på Instagram (@futsalboys.se) eller via mail på futsalboys2026@gmail.com så ordnar vi överlämning!',
      '💌 BEHÖVER DU ELLER DIN FAMILJ HJÄLP INFÖR JULEN?\nAtt be om hjälp kan kännas svårt, men vi finns här för dig helt utan dömande. Skriv privat till oss i DM på Instagram (@futsalboys.se). All kontakt hanteras 100% anonymt, diskret och med full respekt och omtanke.',
      'Hela radiointervjun finns tillgänglig i vår Instagram-story och via länk i bion. Tack till P4 Väst för att ni uppmärksammar initiativet! Dela gärna inlägget och sprid ordet, tillsammans gör vi en verklig skillnad! 💚❤️🎁\n\n#FutsalBoys #P4Väst #Julinsamling #Trollhättan #TillsammansÄrViStarka',
    ],
    quote: 'Fotboll och futsal förenar oss på planen, men det största vi kan göra är att finnas där för varandra utanför den när det verkligen behövs. Tillsammans gör vi skillnad i Trollhättan.',
  },
  {
    id: 'historisk-premiar-forsta-traningen',
    category: 'HISTORISK PREMIÄR',
    title: 'HISTORISK PREMIÄR: Allra första träningen med Trollhättan Futsal Boys!',
    summary: 'Äntligen är det dags för vår allra första träning med Trollhättan Futsal Boys i Syltehallen. Första kapitlet skrivs idag, NU KÖR VI! 💚⚽️🔥',
    date: '01 NOV 2026',
    readTime: '2 MIN LÄSNING',
    author: 'Ledarstaben (Raffi, Elvis & Marcelo)',
    image: '/images/blogg/forstatraning.jpeg',
    scheduleSlug: 'traning-sylte',
    instagramUrl: 'https://www.instagram.com/p/DfNgKC8NTd9/',
    paragraphs: [
      'HISTORISK PREMIÄR! ⚽️🔥 Äntligen är det dags för vår allra första träning med Trollhättan Futsal Boys. Första kapitlet i klubbens historia skrivs idag när grabbarna samlas på parketten i Syltehallen för att kicka igång säsongen på allvar. NU KÖR VI! 💚',
      '📍 Plats: Syltehallen, Trollhättan\n🕒 Tid: 15:00–17:00 (Kom i god tid!)\nℹ️ VIKTIGT: Du behöver tagg för att komma in i hallen. Var på plats i god tid så att ingen blir utelåst, vi blåser igång träningen exakt klockan 15:00! ⏳⚠️',
      '🏃‍♂️ DAGENS SCHEMA I SYLTEHALLEN:\n💬 15:00 | Samling & Info: Kort info om dagens träning och annat viktigt.\n⚽️ 15:05 | Uppvärmning: Kvadden (Kvadraten): Fötter och huvuden igång direkt med klassisk kvadrat.\n👟 15:20 | Passningar & Sula (Surling): Fokus på passningsövningar och att sula bollen på futsalgolvet.\n🔄 15:35 | Rörelse & Utsparksvariant: Nöta rörelsemönster och specifik variant vid utsparkar.\n🏆 15:55 | Tre-lags-turnering ”Kvicken”: Sista 60 minuterna kör vi intensiv match med tre lag!\n🧘‍♂️ 16:55 | Avslutning & Stretch: Vi rundar av passet tillsammans med ordentlig stretching för bra återhämtning.',
      'Första kapitlet skrivs idag. Låt oss hålla 100% fokus, ge allt för varandra och ha riktigt roligt på planen! 🙌 Kommentera ”🔥” om du är taggad och ”🟢” om vi ses där på vår officiella Instagram (@futsalboys.se)! 👇\n\n#TrollhättanFutsalBoys #FutsalSverige #Futsal #Trollhättan #Syltehallen',
    ],
    quote: 'Första kapitlet skrivs idag. Låt oss hålla 100% fokus, ge allt för varandra och ha riktigt roligt på planen! NU TAGGAR VI TILL, FUTSAL BOYS! 💚⚽️',
  },
  {
    id: 'fargelanda-cup-2026',
    category: 'CUPNYHET',
    title: 'Färgelanda Futsal Cup: Truppen, spelschemat och cupäventyret!',
    summary: 'Lördagen den 19 december kliver Futsal Boys in i prestigefyllda Färgelanda Futsal Cup med 11 uttagna spelare redo att slåss om cupguldet!',
    date: '31 OKT 2026',
    readTime: '3 MIN LÄSNING',
    author: 'Ledarstaben (Raffi, Elvis & Marcelo)',
    image: '/images/fergelanda_cup.JPG',
    cupSlug: 'fargelanda-cup',
    paragraphs: [
      'Vintersäsongens första stora cupäventyr närmar sig med stormsteg! Lördagen den 19 december åker Futsal Boys till Färgelanda Sporthall för att delta i anrika Färgelanda Futsal Cup.',
      'Ledarstaben har nu officiellt fastställt cuptruppen som består av 11 uttagna krigare: John, Hugo (#4), Stefan (#9), Wictor (#24), Wael (#6), Raffi (#7), Tro (#22), Mehdi (#11), Armend, Marcelo (#3) och Lareb.',
      'Turneringen är en officiell ProCup-turnering där Futsal Boys har lottats in i Herrar 16+ Grupp F tillsammans med Park City FC, Främmestad IK, Skjetten/Oslo Futsal och Torp GOIF. Första avspark går kl 13:00 i Sporthallen följt av slutspel på kvällen.',
      'Förberedelserna har inletts med träningspass i Sylte, Torsbohallen och Nevshallen samt två träningsmatcher mot Funk (20 nov) och TIF (6 dec). På cupdagen kan supportrar följa varje mål och match live via vår officiella Instagram (@futsalboys.se) och spelschemat på ProCup!',
    ],
    quote: 'Färgelanda blir första stora testet för vår sammansvetsade trupp. Vi reser dit med en enda målsättning: att ge allt och gå för guldet!',
  },
  {
    id: 'ytterby-cup-2027',
    category: 'CUPNYHET',
    title: 'Klart: Futsal Boys kliver in i Ytterby Cup 2027 i Kungälv',
    summary: 'Nyårsturneringen i Kastellegårdshallen: Söndagen den 3 januari 2027 spelar Futsal Boys seniorklassen i populära Ytterby Cup.',
    date: '31 OKT 2026',
    readTime: '2 MIN LÄSNING',
    author: 'Ledarstaben (Raffi, Elvis & Marcelo)',
    image: '/images/ytterby_cup.JPG',
    cupSlug: 'ytterby-cup',
    paragraphs: [
      'Direkt efter nyårsfirandet rivstartar Futsal Boys 2027 med deltagande i Ytterby Cup (Futsal), som arrangeras av Ytterby IS i Kastellegårdshallen i Ytterby/Kungälv.',
      'Turneringen avgörs den 2–3 januari 2027, där juniorklasserna spelas under lördagen och herrseniorklassen avgörs under söndagen den 3 januari. Det innebär högklassigt motstånd mot flera av de bästa lagen från Göteborg och Bohuslän.',
      'Turneringen administreras via ProCup och sista anmälningsdag är 9 december 2026. Lottning och detaljerat matchschema publiceras så fort spelschemat spikats.',
      'Vi ser fram emot att ta med oss Trollhätte-andan till Kungälv och inleda det nya året med fartfylld futsal och kompromisslös energi!',
    ],
    quote: 'Ytterby Cup blir en perfekt start på 2027. Vi vill mäta oss med starka lag och fortsätta bygga vår vinnarmentalitet.',
  },
  {
    id: 'tossecupen-2027',
    category: 'CUPNYHET',
    title: 'Klart: Futsal Boys intar traditionsenliga Tössecupen 2027 i Åmål',
    summary: 'Klassiska Tössecupen i Karlbergs idrottshall väntar helgen 30–31 januari 2027. Futsal Boys gör upp i herrseniorklassen under cupens sista dag.',
    date: '31 OKT 2026',
    readTime: '2 MIN LÄSNING',
    author: 'Ledarstaben (Raffi, Elvis & Marcelo)',
    image: '/images/tosse_cup.JPG',
    cupSlug: 'tossecupen',
    paragraphs: [
      'Under den sista helgen i januari 2027 åker Futsal Boys norrut till Åmål för anrika Tössecupen, som arrangeras av Tösse IF i Karlbergs idrottshall (30–31 januari 2027).',
      'Turneringen spelas enligt SvFF:s officiella futsalregler. Lördagen vigs åt juniorer och damer, medan herrseniorerna gör upp under söndagen den 31 januari.',
      'Tössecupen har en stolt historia och är känd för sin fantastiska cupstämning, fullsatta läktare och kompromisslösa närkamper på parketten.',
      'Med tre spikade cuper i vinter (Färgelanda den 19 dec, Ytterby den 3 jan och Tössecupen den 31 jan) får klubben en komplett och fantastisk säsong fylld med utmaningar.',
    ],
    quote: 'Tössecupen är en sann klassiker. Vi åker dit med full energi, teknisk futsal och siktet inställt på toppen!',
  },
  {
    id: 'nya-cuper-2027',
    category: 'CUPNYHET',
    title: 'Klart: Futsal Boys klara för Ytterby Cup och Tössecupen 2027!',
    summary: 'Futsal Boys utökar cupäventyret med två prestigefyllda turneringar i januari: Ytterby Cup i Kungälv och klassiska Tössecupen i Åmål.',
    date: '31 OKT 2026',
    readTime: '2 MIN LÄSNING',
    author: 'Ledarstaben (Raffi, Elvis & Marcelo)',
    image: '/images/ytterby_cup.JPG',
    paragraphs: [
      'Det står nu klart att Futsal Boys kliver in i ytterligare två cuper under vintersäsongen 2026/2027. Utöver Färgelanda cup den 19 december har klubben säkrat deltagande i Ytterby Cup och Tössecupen i januari 2027!',
      'Ytterby Cup avgörs den 2–3 januari 2027 i Ytterby/Kungälv, där Futsal Boys deltar i seniorklassen under söndagen den 3 januari. Turneringen administreras via ProCup och lockar högklassigt futsalmotstånd.',
      'I slutet av januari väntar sedan traditionsenliga Tössecupen i Karlbergs idrottshall i Åmål (30–31 januari 2027). Herrseniorklassen avgörs söndagen den 31 januari enligt SvFF:s officiella futsalregler.',
      'Med tre cuper, två träningsmatcher och intensiva träningspass i Trollhättan går grabbarna en fullspäckad och fantastisk futsalvinter till mötes!',
    ],
    quote: 'Vi vill möta de bästa lagen och utmana oss själva i varje cup. Laget är otroligt taggat!',
  },
  {
    id: 'vinterschema-2026',
    category: 'SCHEMA & NYHET',
    title: 'Vinterschemat klart: Fyra träningar, fem matcher och tre cuper!',
    summary: 'Schemat för Futsal Boys innehåller fyra träningar, fem heta träningsmatcher och tre prestigefyllda cuper.',
    date: '30 OKT 2026',
    readTime: '2 MIN LÄSNING',
    author: 'Ledarstaben (Raffi, Elvis & Marcelo)',
    image: '/images/players/Lagfoto.JPG',
    paragraphs: [
      'Schemat för Futsal Boys sträcker sig över vintern och innehåller fyra träningspass, fem träningsmatcher och tre cuper. Laget laddar nu för fullt inför säsongens alla utmaningar.',
      'Träningspassen genomförs den 1 november (15:00–17:00) i Sylte, den 6 november (20:00–22:00) i Torsbohallen, den 14 november (16:00–18:00) i Nevshallen samt den 4 december (18:00–20:00) i Polhem.',
      'Fem heta träningsmatcher väntar: mot Funkgrabbarna den 20 nov (20:00–22:00 i Torsbo), mot Färgelanda den 24 nov (19:00–21:00 borta), mot Främstad den 28 nov (20:00–22:00 i Nevshallen), mot Frändefors den 29 nov (19:00–21:00 i Syltehallen) och mot TIF den 6 dec (20:00–22:00 i Polhem). Dessutom kliver grabbarna in i Färgelanda Cup (19 dec), Ytterby Cup (3 jan) och Tössecupen (31 jan)!',
    ],
    quote: 'Ett stenhårt och roligt schema som ger grabbarna perfekta förutsättningar inför Färgelanda cup och vinterns cupspel.',
  },
  {
    id: 'intro-video',
    category: 'OFFICIELL INTRO',
    title: 'Premiär: Officiell introduktionsvideo för Futsal Boys är här!',
    summary: 'Se vår allra första officiella introduktionsvideo med ljudet på. Lär känna truppen och passionen som driver klubben framåt.',
    date: '24 OKT 2026',
    readTime: '3 MIN LÄSNING',
    author: 'Futsal Boys Trollhättan',
    image: '/images/startsida.JPG',
    paragraphs: [
      'Idag är en stor milstolpe för hela föreningen, vi släpper äntligen vår allra första officiella introduktionsvideo för Futsal Boys Trollhättan! I videon får ni en exklusiv presentation av laget, sammanhållningen och den kompromisslösa energi som präglar varje träning och match.',
      'Från starten har vår vision varit glasklar: att bygga Trollhättans mest sevärda och sammansvetsade futsallag. Med en trupp full av talang, passion och rutin är vi redo för säsongens alla cupäventyr och seriematcher i Arena Älvhögsborg.',
      'Se hela videon i full längd med ljudet på direkt här på sajten eller via våra sociala kanaler. Tack till alla supportrar som backar oss från dag ett, vi ses på parketten!',
    ],
    quote: 'Detta är bara början på resan. Vi spelar med hjärta, fart och stolthet för Trollhättan.',
  },
];

export interface InstagramProfile {
  handle: string;
  displayName: string;
  postsCount: number;
  followersCount: string;
  followingCount: number;
  bioLines: string[];
  avatar: string;
  posts: Array<{
    id: string;
    image: string;
    likes: number;
    caption: string;
  }>;
}

export const instagramData: InstagramProfile = {
  handle: 'futsalboys.se',
  displayName: 'FutsalBoys',
  postsCount: 19,
  followersCount: '1.4k',
  followingCount: 86,
  bioLines: [
    '⚽️ Officiella kontot för Trollhättan Futsal Boys',
    '🏆 Cuper • Matcher • Content',
    '📩 Samarbete / Kontakt: DM',
  ],
  avatar: '/images/futsalboys-logo.png',
  posts: [
    {
      id: 'p-fargelanda',
      image: '/images/blogg/fergelandamatchen.jpg',
      likes: 248,
      caption: 'Stort tack till Färgelanda IF för en riktigt grym match ikväll! ⚽️🔥 Resultatet skrevs till 11–3, men det är exakt den här typen av tuffa matcher vi behöver för att växa. Mål: John, Estefan, Emin. MVP: Estefan ⭐️',
    },
    {
      id: 'p-p4vast',
      image: '/images/blogg/radiobild.JPG',
      likes: 215,
      caption: 'I morse kl. 09:00 gästade vi P4 Väst live tillsammans med @rgyllin ! 🎙️ Vi pratade om det viktigaste vi gör just nu: Futsal Boys julinsamling för unga och människor i nöd. 🎁❤️',
    },
    {
      id: 'p-premiar',
      image: '/images/blogg/forstatraning.jpeg',
      likes: 242,
      caption: 'HISTORISK PREMIÄR! ⚽️🔥 Äntligen är det dags för vår allra första träning med Trollhättan Futsal Boys. NU KÖR VI! 💚📍 Syltehallen',
    },
    {
      id: 'p1',
      image: '/images/players/Lagfoto.JPG',
      likes: 184,
      caption: 'MÄSTARE! 🏆 Hela truppen samlad inför säsongens stora utmaningar. Tack till alla supportrar!',
    },
    {
      id: 'p2',
      image: '/images/startsida.JPG',
      likes: 198,
      caption: 'Futsal Boys Trollhättan! 100% passion och vinnarmentalitet på och utanför planen! 💚🖤',
    },
    {
      id: 'p3',
      image: '/images/players/Lagfoto.JPG',
      likes: 165,
      caption: 'Tillsammans mot toppen i Trollhättan. Vi förbereder oss inför cuphelgen med fullt fokus! ⚡️',
    },
  ],
};
