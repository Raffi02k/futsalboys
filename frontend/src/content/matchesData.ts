import { partitionByIsoDate, PartitionedByDate } from './futsalData';

export interface GoalEvent {
  minute: number;
  team: string; // 'Futsal Boys' | Opponent name
  scorer: string;
  assist?: string;
  currentScore: string;
  isPenalty?: boolean;
  isDirectFreekick?: boolean;
  description?: string;
}

export interface MatchTimelineEvent {
  minute: number;
  type: 'GOAL' | 'YELLOW_CARD' | 'RED_CARD' | 'TIMEOUT' | 'HALFTIME' | 'PERIOD_START' | 'FULLTIME';
  team?: string;
  player?: string;
  description: string;
  score?: string;
}

export interface MatchStats {
  shotsOnGoal: [number, number]; // [Home, Away]
  totalShots: [number, number];
  corners: [number, number];
  fouls: [number, number]; // Ackumulerade frisparkar
  possession: [number, number]; // Procent t.ex. [55, 45]
  saves: [number, number];
}

export interface MatchPlayer {
  number: number;
  name: string;
  position: 'MÅLVAKT' | 'FÖRSVAR' | 'MITTFÄLT' | 'FORWARD' | 'SPELARE';
  isStarter?: boolean;
  isCaptain?: boolean;
  goals?: number;
  assists?: number;
}

export interface FutsalMatch {
  id: string;
  slug: string;
  homeTeam: string;
  awayTeam: string;
  homeLogo?: string;
  awayLogo?: string;
  bannerImage?: string;
  posterImage?: string;
  isHome: boolean;
  competition: string;
  stage?: string;
  date: string;
  isoDate: string; // YYYY-MM-DD used for dynamic today-forward filtering
  fullDate: string;
  time: string;
  venue: string;
  city: string;
  address?: string;
  mapsUrl?: string;
  status: 'SLUTRESULTAT' | 'KOMMANDE' | 'LIVE';
  outcome: 'VINST' | 'OAVGJORT' | 'FÖRLUST' | 'KOMMANDE';
  result: string; // '4 - 3' eller 'VS'
  homeScore?: number;
  awayScore?: number;
  halftimeResult?: string; // '2 - 1'
  scorersSummary: string;
  playerOfTheMatch?: {
    name: string;
    number: number;
    title: string;
    description: string;
  };
  summary: string[];
  goals: GoalEvent[];
  timeline: MatchTimelineEvent[];
  stats: MatchStats;
  lineup: {
    startingFive: MatchPlayer[];
    bench: MatchPlayer[];
    coaches: string[];
  };
  liveUpdates?: Array<{
    time: string;
    title: string;
    text: string;
  }>;
  spectators?: string;
  referees?: string;
}

export const futsalMatches: FutsalMatch[] = [
  // ==========================================================================
  // MATCH 1: FC VÄNERSBORG FUTSAL (SLUTRESULTAT: VINST 4 - 3)
  // ==========================================================================
  {
    id: 'm1',
    slug: 'fc-vanersborg',
    homeTeam: 'Futsal Boys',
    awayTeam: 'FC Vänersborg Futsal',
    isHome: true,
    competition: 'Höstcupen 2026',
    stage: 'Kvartsfinal',
    date: '12 OKT 2026',
    isoDate: '2026-10-12',
    fullDate: 'Måndag 12 oktober 2026',
    time: '20:00',
    venue: 'Arena Älvhögsborg',
    city: 'Trollhättan',
    address: 'Storgatan 1, 461 31 Trollhättan',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Arena+Älvhögsborg+Trollhättan',
    status: 'SLUTRESULTAT',
    outcome: 'VINST',
    result: '4 - 3',
    homeScore: 4,
    awayScore: 3,
    halftimeResult: '2 - 1',
    scorersSummary: 'Elvis (2), Marcelo (1), Raffi (1)',
    spectators: '~120 åskådare',
    referees: 'Futsaldomare Region Väst',
    playerOfTheMatch: {
      name: 'Elvis Mesic',
      number: 1,
      title: 'MATCHENS LIRARE (MVP)',
      description: 'Stod för fantastiska räddningar mellan stolparna och klev dessutom framåt med två klassmål, varav det matchavgörande 4–2-målet!',
    },
    summary: [
      'En fullständigt elektrisk kvartsfinal i Arena Älvhögsborg där Futsal Boys visade enorm lagmoral mot ett hårt kämpande och rutinerat FC Vänersborg.',
      'Futsal Boys inledde i ett ursinnigt tempo och tog ledningen redan i fjärde minuten genom Elvis Mesic efter en blixtsnabb kontring signerad Raffi Medz. Trots att Vänersborg kvitterade återtog Futsal Boys kommandot strax innan paus när Marcelo Villa satte 2–1.',
      'I andra halvlek ökade dramatiken ytterligare: Vänersborg kvitterade till 2–2 innan Raffi Medz skruvade in en magisk frispark direkt i krysset för 3–2. Med tre minuter kvar utnyttjade Elvis att Vänersborg plockat ut målvakten och satte 4–2 i öppen kasse.',
      'Ett sent reduceringsmål skapade nerv i slutsekunderna, men Futsal Boys försvarade heroiskt och säkrade en välförtjänt plats i semifinalen inför en vilt jublande hemmapublik!',
    ],
    goals: [
      { minute: 4, team: 'Futsal Boys', scorer: 'Elvis Mesic', assist: 'Raffi Medz', currentScore: '1 - 0', description: 'Snabb spelvändning där Elvis trycker upp bollen vid första stolpen.' },
      { minute: 11, team: 'FC Vänersborg Futsal', scorer: 'Albin Karlsson', currentScore: '1 - 1', description: 'Inspel från högerkanten som stöts i nät.' },
      { minute: 18, team: 'Futsal Boys', scorer: 'Marcelo Villa', assist: 'Wael', currentScore: '2 - 1', description: 'Vackert kombinationsspel på ett tillslag där Marcelo placerar in bollen i bortre hörnet.' },
      { minute: 26, team: 'FC Vänersborg Futsal', scorer: 'Samir Hadzic', currentScore: '2 - 2', description: 'Hårt skott utifrån som styrs i mål via försvarare.' },
      { minute: 32, team: 'Futsal Boys', scorer: 'Raffi Medz', isDirectFreekick: true, currentScore: '3 - 2', description: 'Direktfrispark från tio meter rakt upp i nättaket – målvakten chanslös!' },
      { minute: 37, team: 'Futsal Boys', scorer: 'Elvis Mesic', currentScore: '4 - 2', description: 'Brytning och kontrollerat skott i öppet mål när motståndarna körde jokerspel.' },
      { minute: 39, team: 'FC Vänersborg Futsal', scorer: 'Jesper Lind', currentScore: '4 - 3', description: 'Reducering i slutskedet på retur framför mål.' },
    ],
    timeline: [
      { minute: 0, type: 'PERIOD_START', description: 'Matchen är igång i Arena Älvhögsborg! Hög stämning på läktarna.' },
      { minute: 4, type: 'GOAL', team: 'Futsal Boys', player: 'Elvis Mesic', score: '1 - 0', description: 'MÅL! Elvis spräcker nollan efter mönsteranfall!' },
      { minute: 11, type: 'GOAL', team: 'FC Vänersborg Futsal', player: 'Albin Karlsson', score: '1 - 1', description: 'Kvitterat till 1-1 efter inspel.' },
      { minute: 15, type: 'YELLOW_CARD', team: 'FC Vänersborg Futsal', player: 'Kalle Berg', description: 'Varning för ojuste tackling vid mittlinjen.' },
      { minute: 18, type: 'GOAL', team: 'Futsal Boys', player: 'Marcelo Villa', score: '2 - 1', description: 'MÅL! Marcelo återger Futsal Boys ledningen innan paussignalen!' },
      { minute: 20, type: 'HALFTIME', score: '2 - 1', description: 'Halvtidsvila. Futsal Boys leder med 2–1 efter en intensiv första akt.' },
      { minute: 21, type: 'PERIOD_START', description: 'Andra halvlek startar!' },
      { minute: 26, type: 'GOAL', team: 'FC Vänersborg Futsal', player: 'Samir Hadzic', score: '2 - 2', description: 'Kvitterat 2-2 via distansskott.' },
      { minute: 30, type: 'TIMEOUT', team: 'Futsal Boys', description: 'Timeout begärd av ledarstaben. Taktiska instruktioner på tavlan.' },
      { minute: 32, type: 'GOAL', team: 'Futsal Boys', player: 'Raffi Medz', score: '3 - 2', description: 'DRÖMMÅL! Raffi skruvar in frisparken i krysset för 3-2!' },
      { minute: 36, type: 'YELLOW_CARD', team: 'Futsal Boys', player: 'Wictor', description: 'Varning för taktisk brytning.' },
      { minute: 37, type: 'GOAL', team: 'Futsal Boys', player: 'Elvis Mesic', score: '4 - 2', description: 'MÅL! Elvis sätter 4-2 i tom kasse!' },
      { minute: 39, type: 'GOAL', team: 'FC Vänersborg Futsal', player: 'Jesper Lind', score: '4 - 3', description: 'Vänersborg reducerar till 4-3 i slutminuten.' },
      { minute: 40, type: 'FULLTIME', score: '4 - 3', description: 'SLUTSIGNAL! Futsal Boys vinner med 4-3 och avancerar till semifinal!' },
    ],
    stats: {
      shotsOnGoal: [16, 13],
      totalShots: [25, 19],
      corners: [6, 4],
      fouls: [4, 5],
      possession: [53, 47],
      saves: [10, 12],
    },
    lineup: {
      startingFive: [
        { number: 1, name: 'Elvis', position: 'MÅLVAKT', isStarter: true, goals: 2 },
        { number: 3, name: 'Marcelo', position: 'FÖRSVAR', isStarter: true, goals: 1 },
        { number: 7, name: 'Raffi', position: 'MITTFÄLT', isStarter: true, isCaptain: true, goals: 1, assists: 1 },
        { number: 11, name: 'Mehdi', position: 'MITTFÄLT', isStarter: true },
        { number: 6, name: 'Wael', position: 'FORWARD', isStarter: true, assists: 1 },
      ],
      bench: [
        { number: 24, name: 'Wictor', position: 'FÖRSVAR' },
        { number: 4, name: 'Hugo', position: 'FORWARD' },
        { number: 9, name: 'Stefan', position: 'FORWARD' },
        { number: 10, name: 'Kasper', position: 'MITTFÄLT' },
        { number: 14, name: 'Lucas', position: 'FÖRSVAR' },
        { number: 18, name: 'Emin', position: 'FORWARD' },
        { number: 22, name: 'Tro', position: 'FÖRSVAR' },
      ],
      coaches: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    },
  },

  // ==========================================================================
  // MATCH 2: UDDEVALLA CITY (SLUTRESULTAT: VINST 6 - 2)
  // ==========================================================================
  {
    id: 'm2',
    slug: 'uddevalla-city',
    homeTeam: 'Futsal Boys',
    awayTeam: 'Uddevalla City',
    isHome: true,
    competition: 'Höstcupen 2026',
    stage: 'Gruppspel Omgång 3',
    date: '04 OKT 2026',
    isoDate: '2026-10-04',
    fullDate: 'Söndag 4 oktober 2026',
    time: '18:30',
    venue: 'Arena Älvhögsborg',
    city: 'Trollhättan',
    address: 'Storgatan 1, 461 31 Trollhättan',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Arena+Älvhögsborg+Trollhättan',
    status: 'SLUTRESULTAT',
    outcome: 'VINST',
    result: '6 - 2',
    homeScore: 6,
    awayScore: 2,
    halftimeResult: '3 - 0',
    scorersSummary: 'Marcelo (3), Elvis (2), Noah (1)',
    spectators: '~95 åskådare',
    referees: 'SvFF Futsaldomare',
    playerOfTheMatch: {
      name: 'Marcelo Villa',
      number: 3,
      title: 'MATCHENS LIRARE (MVP)',
      description: 'Hattrick-hjälte! Total dominans på planen med tre magnifika mål och ett ständigt hot i djupled.',
    },
    summary: [
      'En ren uppvisning i anfallsfutsal när Futsal Boys körde över Uddevalla City med hela 6–2 i gruppspelets sista match.',
      'Laget satte hög press från första avspark och bjöd hemmapubliken på champagnefutsal med snabba väggspel och stenhård defensiv. Redan i paus ledde Futsal Boys bekvämt med 3–0 efter två fullträffar av Marcelo Villa och ett av Elvis Mesic.',
      'I andra halvlek fullbordade Marcelo sitt hattrick, samtidigt som Noah Lindqvist och Elvis spädde på målskörden till slutresultatet 6–2.',
      'Segern innebar att Futsal Boys vann gruppen obesegrade med en förkrossande målskillnad.',
    ],
    goals: [
      { minute: 3, team: 'Futsal Boys', scorer: 'Marcelo Villa', assist: 'Mehdi', currentScore: '1 - 0', description: 'Skott i bortre burgaveln efter snabb överlappning.' },
      { minute: 12, team: 'Futsal Boys', scorer: 'Elvis Mesic', assist: 'Marcelo', currentScore: '2 - 0', description: 'Kliniskt avslut på ett tillslag mitt i straffområdet.' },
      { minute: 19, team: 'Futsal Boys', scorer: 'Marcelo Villa', assist: 'Wictor', currentScore: '3 - 0', description: 'Fint solonummer längs vänsterkanten och kyligt avslut.' },
      { minute: 24, team: 'Futsal Boys', scorer: 'Noah Lindqvist', assist: 'Kasper', currentScore: '4 - 0', description: 'Direktskott i nättaket efter hörna.' },
      { minute: 29, team: 'Uddevalla City', scorer: 'Filip Svensson', currentScore: '4 - 1', description: 'Reducering på kontring.' },
      { minute: 33, team: 'Futsal Boys', scorer: 'Marcelo Villa', currentScore: '5 - 1', description: 'Marcelo fullbordar sitt hattrick med ett drömmål i krysset!' },
      { minute: 36, team: 'Uddevalla City', scorer: 'Liam Ek', currentScore: '5 - 2', description: 'Skott via stolpen in.' },
      { minute: 39, team: 'Futsal Boys', scorer: 'Elvis Mesic', assist: 'Raffi', currentScore: '6 - 2', description: 'Elvis fastställer slutresultatet efter fin framspelning.' },
    ],
    timeline: [
      { minute: 0, type: 'PERIOD_START', description: 'Avspark i Arena Älvhögsborg!' },
      { minute: 3, type: 'GOAL', team: 'Futsal Boys', player: 'Marcelo Villa', score: '1 - 0', description: 'MÅL! 1-0 Marcelo Villa tidigt i matchen!' },
      { minute: 12, type: 'GOAL', team: 'Futsal Boys', player: 'Elvis Mesic', score: '2 - 0', description: 'MÅL! Elvis utökar till 2-0!' },
      { minute: 19, type: 'GOAL', team: 'Futsal Boys', player: 'Marcelo Villa', score: '3 - 0', description: 'MÅL! Marcelo slår till igen – 3-0 strax före paus!' },
      { minute: 20, type: 'HALFTIME', score: '3 - 0', description: 'Halvtidsvila. Total dominans av Futsal Boys (3-0).' },
      { minute: 24, type: 'GOAL', team: 'Futsal Boys', player: 'Noah Lindqvist', score: '4 - 0', description: 'MÅL! Noah dundrar in 4-0 efter hörnvariant!' },
      { minute: 29, type: 'GOAL', team: 'Uddevalla City', player: 'Filip Svensson', score: '4 - 1', description: 'Reducering till 4-1.' },
      { minute: 33, type: 'GOAL', team: 'Futsal Boys', player: 'Marcelo Villa', score: '5 - 1', description: 'HATTRICK! Marcelo gör sitt tredje för kvällen, 5-1!' },
      { minute: 36, type: 'GOAL', team: 'Uddevalla City', player: 'Liam Ek', score: '5 - 2', description: 'Uddevalla reducerar till 5-2.' },
      { minute: 39, type: 'GOAL', team: 'Futsal Boys', player: 'Elvis Mesic', score: '6 - 2', description: 'MÅL! Elvis sätter punkt för matchen, 6-2!' },
      { minute: 40, type: 'FULLTIME', score: '6 - 2', description: 'SLUT! Futsal Boys vinner gruppen efter 6-2!' },
    ],
    stats: {
      shotsOnGoal: [22, 9],
      totalShots: [31, 15],
      corners: [8, 3],
      fouls: [3, 6],
      possession: [61, 39],
      saves: [7, 16],
    },
    lineup: {
      startingFive: [
        { number: 1, name: 'Elvis', position: 'MÅLVAKT', isStarter: true, goals: 2 },
        { number: 3, name: 'Marcelo', position: 'FÖRSVAR', isStarter: true, goals: 3, assists: 1 },
        { number: 7, name: 'Raffi', position: 'MITTFÄLT', isStarter: true, isCaptain: true, assists: 1 },
        { number: 11, name: 'Mehdi', position: 'MITTFÄLT', isStarter: true, assists: 1 },
        { number: 6, name: 'Wael', position: 'FORWARD', isStarter: true },
      ],
      bench: [
        { number: 24, name: 'Wictor', position: 'FÖRSVAR', assists: 1 },
        { number: 10, name: 'Kasper', position: 'MITTFÄLT', assists: 1 },
        { number: 14, name: 'Lucas', position: 'FÖRSVAR' },
        { number: 18, name: 'Emin', position: 'FORWARD' },
        { number: 4, name: 'Hugo', position: 'FORWARD' },
      ],
      coaches: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    },
  },

  // ==========================================================================
  // MATCH 3: GÖTEBORG UNITED (SLUTRESULTAT: OAVGJORT 3 - 3)
  // ==========================================================================
  {
    id: 'm3',
    slug: 'goteborg-united',
    homeTeam: 'Göteborg United',
    awayTeam: 'Futsal Boys',
    isHome: false,
    competition: 'Träningsmatch',
    date: '27 SEP 2026',
    isoDate: '2026-09-27',
    fullDate: 'Söndag 27 september 2026',
    time: '16:00',
    venue: 'Lundbystrand',
    city: 'Göteborg',
    address: 'Anders Carlssons Gata 10, 417 55 Göteborg',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lundbystrand+Göteborg',
    status: 'SLUTRESULTAT',
    outcome: 'OAVGJORT',
    result: '3 - 3',
    homeScore: 3,
    awayScore: 3,
    halftimeResult: '1 - 2',
    scorersSummary: 'Raffi (2), Elvis (1)',
    spectators: '~70 åskådare',
    referees: 'Futsaldomare Göteborg',
    playerOfTheMatch: {
      name: 'Raffi Medz',
      number: 7,
      title: 'MATCHENS LIRARE (MVP)',
      description: 'Lagkaptenen styrde matchen med kirurgisk precision och svarade för två kliniska mål i en tuff bortamatch.',
    },
    summary: [
      'En svängig och högoktanig träningsmatch i klassiska Lundbystrand i Göteborg där Futsal Boys ställdes mot topprankade Göteborg United.',
      'Futsal Boys inledde starkt och tog kommandot genom Raffi Medz som tidigt prickade in 0–1. Göteborg kvitterade, men strax innan paus utnyttjade Elvis Mesic ett försvarsmisstag och rullade in 1–2.',
      'I andra halvlek växlade hemmalaget upp och vände till 3–2 via två snabba mål. Futsal Boys visade dock enorm karaktär och med blott en minut kvar kvitterade Raffi Medz till 3–3 på en stenhård volley.',
      'Ett mycket lärorikt och jämnt formtest som gav tränarstaben kvitto på att lagets defensiva organisation och anfallsvariationer håller högsta klass.',
    ],
    goals: [
      { minute: 6, team: 'Futsal Boys', scorer: 'Raffi Medz', currentScore: '0 - 1', description: 'Lågt skott intill stolpen efter väggspel.' },
      { minute: 14, team: 'Göteborg United', scorer: 'Dino Mujic', currentScore: '1 - 1', description: 'Avslut i nättaket.' },
      { minute: 18, team: 'Futsal Boys', scorer: 'Elvis Mesic', currentScore: '1 - 2', description: 'Stjäl bollen högt och rullar in ledningsmålet.' },
      { minute: 25, team: 'Göteborg United', scorer: 'Dino Mujic', currentScore: '2 - 2', description: 'Kvittering efter snabb omställning.' },
      { minute: 31, team: 'Göteborg United', scorer: 'Alexander Roos', currentScore: '3 - 2', description: 'Hemmaledning via hörna.' },
      { minute: 39, team: 'Futsal Boys', scorer: 'Raffi Medz', currentScore: '3 - 3', description: 'Kvitterat till 3-3 på volley i slutminuten!' },
    ],
    timeline: [
      { minute: 0, type: 'PERIOD_START', description: 'Avspark i Lundbystrand, Göteborg!' },
      { minute: 6, type: 'GOAL', team: 'Futsal Boys', player: 'Raffi Medz', score: '0 - 1', description: 'MÅL! Raffi öppnar målskyttet, 0-1!' },
      { minute: 14, type: 'GOAL', team: 'Göteborg United', player: 'Dino Mujic', score: '1 - 1', description: '1-1 kvitterat.' },
      { minute: 18, type: 'GOAL', team: 'Futsal Boys', player: 'Elvis Mesic', score: '1 - 2', description: 'MÅL! Elvis sätter 1-2 innan paus!' },
      { minute: 20, type: 'HALFTIME', score: '1 - 2', description: 'Halvtidsvila i Lundbystrand.' },
      { minute: 25, type: 'GOAL', team: 'Göteborg United', player: 'Dino Mujic', score: '2 - 2', description: '2-2 kvitterat.' },
      { minute: 31, type: 'GOAL', team: 'Göteborg United', player: 'Alexander Roos', score: '3 - 2', description: 'Göteborg tar ledningen med 3-2.' },
      { minute: 35, type: 'TIMEOUT', team: 'Futsal Boys', description: 'Timeout Futsal Boys.' },
      { minute: 39, type: 'GOAL', team: 'Futsal Boys', player: 'Raffi Medz', score: '3 - 3', description: 'KVITTERAT! Raffi räddar 3-3 i sista minuten!' },
      { minute: 40, type: 'FULLTIME', score: '3 - 3', description: 'Slutsignal! 3-3 i en högklassig träningsmatch.' },
    ],
    stats: {
      shotsOnGoal: [14, 15],
      totalShots: [22, 21],
      corners: [5, 5],
      fouls: [5, 4],
      possession: [49, 51],
      saves: [12, 11],
    },
    lineup: {
      startingFive: [
        { number: 1, name: 'Elvis', position: 'MÅLVAKT', isStarter: true, goals: 1 },
        { number: 3, name: 'Marcelo', position: 'FÖRSVAR', isStarter: true },
        { number: 7, name: 'Raffi', position: 'MITTFÄLT', isStarter: true, isCaptain: true, goals: 2 },
        { number: 11, name: 'Mehdi', position: 'MITTFÄLT', isStarter: true },
        { number: 6, name: 'Wael', position: 'FORWARD', isStarter: true },
      ],
      bench: [
        { number: 24, name: 'Wictor', position: 'FÖRSVAR' },
        { number: 14, name: 'Lucas', position: 'FÖRSVAR' },
        { number: 10, name: 'Kasper', position: 'MITTFÄLT' },
        { number: 4, name: 'Hugo', position: 'FORWARD' },
      ],
      coaches: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    },
  },

  // ==========================================================================
  // MATCH 4: TRÄNINGSMATCH MOT FUNKGRABBARNA (SLUTRESULTAT: 0 - 3)
  // ==========================================================================
  {
    id: 'ev-4',
    slug: 'match-funk',
    homeTeam: 'Futsal Boys',
    awayTeam: 'Funkgrabbarna',
    isHome: true,
    competition: 'Officiell Träningsmatch',
    stage: 'Säsongens Första Träningsmatch',
    date: '20 NOV 2026',
    isoDate: '2026-11-20',
    fullDate: 'Fredag 20 november 2026',
    time: '20:00–22:00',
    venue: 'Torsbohallen',
    city: 'Trollhättan',
    address: 'Torsbovägen 2, 461 44 Trollhättan',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Torsbohallen+Trollhättan',
    status: 'SLUTRESULTAT',
    outcome: 'FÖRLUST',
    result: '0 - 3',
    homeScore: 0,
    awayScore: 3,
    halftimeResult: '0 - 1',
    scorersSummary: 'Mål: Funkgrabbarna (3)',
    spectators: '~110 åskådare i Torsbohallen',
    referees: 'Officiell Futsaldomare',
    summary: [
      'Träningsmatchen mot Funkgrabbarna i Torsbohallen slutade 0–3 till gästerna efter en fartfylld och fysisk kamp på parketten.',
      'Funkgrabbarna tog ledningen med 0–1 i första halvlek efter en snabb omställning. Futsal Boys svarade med bra presspel och skapade flera farliga kvitteringslägen, men lyckades inte spräcka nollan.',
      'I andra halvlek utökade Funkgrabbarna till 0–2. Futsal Boys satsade offensivt med jokerspel i jakten på reducering, men motståndarna utnyttjade en brytning och fastställde slutresultatet till 0–3 i tom bur.',
      'Ett lärorikt och nyttigt formtest som ger truppen viktiga insikter inför kommande matcher och vinterns cupspel.',
    ],
    goals: [
      { minute: 14, team: 'Funkgrabbarna', scorer: 'Funkgrabbarna', currentScore: '0 - 1', description: 'Avslut vid bortre stolpen efter snabb omställning.' },
      { minute: 28, team: 'Funkgrabbarna', scorer: 'Funkgrabbarna', currentScore: '0 - 2', description: 'Placerat skott intill stolproten efter kombination.' },
      { minute: 38, team: 'Funkgrabbarna', scorer: 'Funkgrabbarna', currentScore: '0 - 3', description: 'Mål i öppen kasse när Futsal Boys satsade med jokerspel.' },
    ],
    timeline: [
      { minute: 0, type: 'PERIOD_START', description: 'Avspark i Torsbohallen! Futsal Boys vs Funkgrabbarna.' },
      { minute: 14, type: 'GOAL', team: 'Funkgrabbarna', player: 'Funkgrabbarna', score: '0 - 1', description: '0–1 till Funkgrabbarna efter snabb spelvändning.' },
      { minute: 20, type: 'HALFTIME', score: '0 - 1', description: 'Halvtidsvila i Torsbohallen. Underläge 0–1 för Futsal Boys.' },
      { minute: 21, type: 'PERIOD_START', description: 'Andra halvlek startar!' },
      { minute: 28, type: 'GOAL', team: 'Funkgrabbarna', player: 'Funkgrabbarna', score: '0 - 2', description: '0–2 till Funkgrabbarna efter distansskott.' },
      { minute: 34, type: 'TIMEOUT', team: 'Futsal Boys', description: 'Timeout Futsal Boys för taktisk genomgång och jokerspel.' },
      { minute: 38, type: 'GOAL', team: 'Funkgrabbarna', player: 'Funkgrabbarna', score: '0 - 3', description: '0–3 i tom bur när Futsal Boys forcerade framåt.' },
      { minute: 40, type: 'FULLTIME', score: '0 - 3', description: 'Slutsignal i Torsbohallen! Matchen slutar 0–3 till Funkgrabbarna.' },
    ],
    stats: {
      shotsOnGoal: [9, 12],
      totalShots: [18, 17],
      corners: [6, 4],
      fouls: [3, 4],
      possession: [51, 49],
      saves: [9, 9],
    },
    lineup: {
      startingFive: [
        { number: 1, name: 'Elvis', position: 'MÅLVAKT', isStarter: true },
        { number: 3, name: 'Marcelo', position: 'FÖRSVAR', isStarter: true },
        { number: 7, name: 'Raffi', position: 'MITTFÄLT', isStarter: true, isCaptain: true },
        { number: 11, name: 'Mehdi', position: 'MITTFÄLT', isStarter: true },
        { number: 6, name: 'Wael', position: 'FORWARD', isStarter: true },
      ],
      bench: [
        { number: 24, name: 'Wictor', position: 'FÖRSVAR' },
        { number: 4, name: 'Hugo', position: 'FORWARD' },
        { number: 9, name: 'Stefan', position: 'FORWARD' },
        { number: 10, name: 'Kasper', position: 'MITTFÄLT' },
        { number: 14, name: 'Lucas', position: 'FÖRSVAR' },
        { number: 18, name: 'Emin', position: 'FORWARD' },
        { number: 22, name: 'Tro', position: 'FÖRSVAR' },
      ],
      coaches: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    },
    liveUpdates: [
      {
        time: 'INFO INFÖR MATCHEN',
        title: 'Uppladdning inför Funkgrabbarna',
        text: 'Laget har genomfört intensiva träningspass i Sylte, Torsbohallen och Nevshallen. Samtliga spelare i truppen är skadefria och redo!',
      },
      {
        time: 'FÖLJ PÅ PLATS',
        title: 'Fri entré i Torsbohallen',
        text: 'Välkomna till Torsbohallen för att stötta Futsal Boys! Hallen öppnar för publik kl 19:30 och avspark sker kl 20:00.',
      },
      {
        time: 'LIVERAPPORTERING',
        title: 'Liveresultat under matchen',
        text: 'Resultat, målskyttar och händelser uppdateras löpande här på sajten och via Instagram Stories under matchen.',
      },
    ],
  },

  // ==========================================================================
  // MATCH 5: BORTAMATCH MOT FÄRGELANDA IF (SLUTRESULTAT: 11 - 3)
  // ==========================================================================
  {
    id: 'ev-match-fargelanda',
    slug: 'match-fargelanda',
    homeTeam: 'Färgelanda',
    awayTeam: 'Futsal Boys',
    isHome: false,
    competition: 'Officiell Träningsmatch',
    stage: 'Träningsmatch (Bortamatch)',
    date: '24 NOV 2026',
    isoDate: '2026-11-24',
    fullDate: 'Tisdag 24 november 2026',
    time: '19:00–21:00',
    venue: 'Färgelanda Sporthall',
    city: 'Färgelanda',
    address: 'Allévägen / Håvesten, 458 30 Färgelanda',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Färgelanda+Sporthall',
    status: 'SLUTRESULTAT',
    outcome: 'FÖRLUST',
    result: '11 - 3',
    homeScore: 11,
    awayScore: 3,
    halftimeResult: '5 - 2',
    scorersSummary: 'Mål: Färgelanda (11) • Mål Futsal Boys: John (1), Estefan (1), Emin (1)',
    spectators: '~120 åskådare i Färgelanda Sporthall',
    referees: 'Officiell Futsaldomare',
    playerOfTheMatch: {
      name: 'Estefan',
      number: 9,
      title: 'MATCHENS LIRARE (MVP)',
      description: 'Slet kopiöst över hela parketten, visade kompromisslös inställning och krönte insatsen med ett välförtjänt mål.',
    },
    summary: [
      'Futsal Boys ställdes mot tuffast tänkbara motstånd i tisdagskvällens bortamatch mot ett mycket starkt och etablerat Färgelanda IF. Slutresultatet skrevs till 11–3 till hemmalaget efter en fartfylld drabbning i högt tempo.',
      'Futsal Boys visade härlig energi och fin inställning matchen igenom. Lagets tre mål prickades in av John, Estefan och Emin. Estefan utsågs till matchens lirare (MVP) efter en heroisk insats.',
      'Att mäta sig mot det bästa motståndet är exakt den typ av tuffa matcher laget behöver för att starta igång, lära av misstag och växa inför vinterns cupäventyr. Ett stort tack riktas till Färgelanda IF för ett fantastiskt bemötande och till all publik som hejade fram lagen på plats!',
    ],
    goals: [
      { minute: 6, team: 'Färgelanda', scorer: 'Färgelanda IF', currentScore: '1 - 0', description: 'Ledningsmål för hemmalaget efter ett snabbt anfall.' },
      { minute: 11, team: 'Färgelanda', scorer: 'Färgelanda IF', currentScore: '2 - 0', description: 'Utökning på skott utifrån.' },
      { minute: 15, team: 'Futsal Boys', scorer: 'John', currentScore: '2 - 1', description: 'Reducering! Kliniskt avslut av John efter snabb omställning.' },
      { minute: 18, team: 'Färgelanda', scorer: 'Färgelanda IF', currentScore: '3 - 1', description: 'Mål efter snabb kontring.' },
      { minute: 21, team: 'Färgelanda', scorer: 'Färgelanda IF', currentScore: '4 - 1', description: 'Andraboll efter räddning.' },
      { minute: 24, team: 'Futsal Boys', scorer: 'Estefan', currentScore: '4 - 2', description: 'Matchens lirare Estefan bryter igenom och placerar bollen säkert i nät!' },
      { minute: 25, team: 'Färgelanda', scorer: 'Färgelanda IF', currentScore: '5 - 2', description: 'Mål precis före halvtidssignalen.' },
      { minute: 28, team: 'Färgelanda', scorer: 'Färgelanda IF', currentScore: '6 - 2', description: 'Färgelanda sätter sexan tidigt i andra halvlek.' },
      { minute: 31, team: 'Färgelanda', scorer: 'Färgelanda IF', currentScore: '7 - 2', description: 'Avslut vid bortre stolpen.' },
      { minute: 34, team: 'Färgelanda', scorer: 'Färgelanda IF', currentScore: '8 - 2', description: 'Mål på kontring.' },
      { minute: 36, team: 'Futsal Boys', scorer: 'Emin', currentScore: '8 - 3', description: 'Emin dundrar in 8–3 med ett distinkt skott i krysset!' },
      { minute: 38, team: 'Färgelanda', scorer: 'Färgelanda IF', currentScore: '9 - 3', description: 'Skott från distans.' },
      { minute: 40, team: 'Färgelanda', scorer: 'Färgelanda IF', currentScore: '10 - 3', description: 'Mål i tom bur vid forcering.' },
      { minute: 42, team: 'Färgelanda', scorer: 'Färgelanda IF', currentScore: '11 - 3', description: 'Slutresultatet 11–3 fastställs.' },
    ],
    timeline: [
      { minute: 0, type: 'PERIOD_START', description: 'Avspark i Färgelanda Sporthall inför härlig publik' },
      { minute: 15, type: 'GOAL', description: 'MÅL! John reducerar till 2–1 för Futsal Boys' },
      { minute: 24, type: 'GOAL', description: 'MÅL! Estefan sätter 4–2 efter stark individuell prestation' },
      { minute: 25, type: 'PERIOD_START', description: 'Halvtid i Färgelanda Sporthall (5–2)' },
      { minute: 36, type: 'GOAL', description: 'MÅL! Emin dundrar in 8–3 i krysset' },
      { minute: 45, type: 'PERIOD_START', description: 'Slutsignal: 11–3 till Färgelanda IF efter ett tufft formtest' },
    ],
    stats: {
      shotsOnGoal: [18, 9],
      totalShots: [26, 15],
      corners: [7, 4],
      fouls: [5, 4],
      possession: [58, 42],
      saves: [6, 7],
    },
    lineup: {
      startingFive: [
        { number: 1, name: 'Elvis', position: 'MÅLVAKT', isStarter: true },
        { number: 3, name: 'Marcelo', position: 'FÖRSVAR', isStarter: true },
        { number: 7, name: 'Raffi', position: 'MITTFÄLT', isStarter: true, isCaptain: true },
        { number: 11, name: 'Mehdi', position: 'MITTFÄLT', isStarter: true },
        { number: 6, name: 'Wael', position: 'FORWARD', isStarter: true },
      ],
      bench: [
        { number: 24, name: 'Wictor', position: 'FÖRSVAR' },
        { number: 4, name: 'Hugo', position: 'FORWARD' },
        { number: 9, name: 'Stefan', position: 'FORWARD' },
        { number: 10, name: 'Kasper', position: 'MITTFÄLT' },
        { number: 14, name: 'Lucas', position: 'FÖRSVAR' },
        { number: 18, name: 'Emin', position: 'FORWARD' },
        { number: 22, name: 'Tro', position: 'FÖRSVAR' },
      ],
      coaches: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    },
    liveUpdates: [
      {
        time: 'BORTAMATCH',
        title: 'Formtest i cuparenan',
        text: 'En tuff och lärorik bortamatch där Futsal Boys får känna på Färgelanda Sporthall innan vinterns cupäventyr.',
      },
    ],
  },

  // ==========================================================================
  // MATCH 6: MATCH MOT FRÄMESTAD (SLUTRESULTAT: 4 - 8)
  // ==========================================================================
  {
    id: 'ev-match-framstad',
    slug: 'match-framstad',
    homeTeam: 'Futsal Boys',
    awayTeam: 'Främestad',
    isHome: true,
    competition: 'Officiell Träningsmatch',
    stage: 'Träningsmatch (Nevshallen)',
    date: '28 NOV 2026',
    isoDate: '2026-11-28',
    fullDate: 'Lördag 28 november 2026',
    time: '20:00–22:00',
    venue: 'Nevshallen',
    city: 'Trollhättan',
    address: 'Flygfältsvägen, Saab-området, 461 38 Trollhättan',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Nevshallen+Trollhättan',
    status: 'SLUTRESULTAT',
    outcome: 'FÖRLUST',
    result: '4 - 8',
    homeScore: 4,
    awayScore: 8,
    halftimeResult: '2 - 4',
    scorersSummary: 'Mål: Främestad (8) • Futsal Boys (4)',
    spectators: '~100 åskådare i Nevshallen',
    referees: 'Officiell Futsaldomare',
    summary: [
      'Lördagen den 28 november tog Futsal Boys emot Främestad i Nevshallen. Matchen bjöd på en fartfylld och svängig tillställning som till slut slutade i en 4–8-förlust.',
      'Futsal Boys bjöd på fin anfallsfutsal och stod för fyra mål framåt, men Främestad var kliniska i sina avslut och straffade misstag hårt.',
      'Ett intensivt och lärorikt formtest där hela truppen fick värdefulla minuter på parketten i högt matchtempo.',
    ],
    goals: [
      { minute: 4, team: 'Främestad', scorer: 'Främestad', currentScore: '0 - 1', description: 'Tidigt ledningsmål för gästerna.' },
      { minute: 9, team: 'Futsal Boys', scorer: 'Futsal Boys', currentScore: '1 - 1', description: 'Kvittering efter fint kombinationsspel.' },
      { minute: 14, team: 'Främestad', scorer: 'Främestad', currentScore: '1 - 2', description: 'Främestad återtar ledningen.' },
      { minute: 18, team: 'Främestad', scorer: 'Främestad', currentScore: '1 - 3', description: 'Mål på snabb omställning.' },
      { minute: 21, team: 'Futsal Boys', scorer: 'Futsal Boys', currentScore: '2 - 3', description: 'Reducering strax innan paus.' },
      { minute: 23, team: 'Främestad', scorer: 'Främestad', currentScore: '2 - 4', description: 'Mål före halvtidssignalen.' },
      { minute: 27, team: 'Främestad', scorer: 'Främestad', currentScore: '2 - 5', description: 'Främestad utökar i andra halvlek.' },
      { minute: 31, team: 'Futsal Boys', scorer: 'Futsal Boys', currentScore: '3 - 5', description: 'Fint mål av Futsal Boys.' },
      { minute: 34, team: 'Främestad', scorer: 'Främestad', currentScore: '3 - 6', description: 'Mål efter hörna.' },
      { minute: 37, team: 'Främestad', scorer: 'Främestad', currentScore: '3 - 7', description: 'Kontringsmål.' },
      { minute: 39, team: 'Futsal Boys', scorer: 'Futsal Boys', currentScore: '4 - 7', description: 'Offensiv reducering.' },
      { minute: 42, team: 'Främestad', scorer: 'Främestad', currentScore: '4 - 8', description: 'Främestad fastställer slutresultatet.' },
    ],
    timeline: [
      { minute: 0, type: 'PERIOD_START', description: 'Avspark i Nevshallen mellan Futsal Boys och Främestad' },
      { minute: 25, type: 'PERIOD_START', description: 'Halvtid i Nevshallen (2–4)' },
      { minute: 45, type: 'PERIOD_START', description: 'Slutsignal: 4–8 till Främestad efter en målrik match' },
    ],
    stats: {
      shotsOnGoal: [10, 14],
      totalShots: [18, 22],
      corners: [5, 6],
      fouls: [4, 5],
      possession: [48, 52],
      saves: [6, 6],
    },
    lineup: {
      startingFive: [
        { number: 1, name: 'Elvis', position: 'MÅLVAKT', isStarter: true },
        { number: 3, name: 'Marcelo', position: 'FÖRSVAR', isStarter: true },
        { number: 7, name: 'Raffi', position: 'MITTFÄLT', isStarter: true, isCaptain: true },
        { number: 11, name: 'Mehdi', position: 'MITTFÄLT', isStarter: true },
        { number: 6, name: 'Wael', position: 'FORWARD', isStarter: true },
      ],
      bench: [
        { number: 24, name: 'Wictor', position: 'FÖRSVAR' },
        { number: 4, name: 'Hugo', position: 'FORWARD' },
        { number: 9, name: 'Stefan', position: 'FORWARD' },
        { number: 10, name: 'Kasper', position: 'MITTFÄLT' },
        { number: 14, name: 'Lucas', position: 'FÖRSVAR' },
        { number: 18, name: 'Emin', position: 'FORWARD' },
        { number: 22, name: 'Tro', position: 'FÖRSVAR' },
      ],
      coaches: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    },
    liveUpdates: [
      {
        time: 'SLUTRESULTAT',
        title: 'Målrik drabbning i Nevshallen',
        text: 'Matchen slutade 4–8 till Främestad efter en offensiv och lärorik kamp i högt tempo.',
      },
    ],
  },

  // ==========================================================================
  // MATCH 7: MATCH MOT ELLENÖ IK (SLUTRESULTAT: 0 - 1)
  // ==========================================================================
  {
    id: 'ev-match-frandefors',
    slug: 'match-elleno',
    homeTeam: 'Futsal Boys',
    awayTeam: 'Ellenö IK',
    isHome: true,
    competition: 'Officiell Träningsmatch',
    stage: 'Träningsmatch (Ersättningsmatch)',
    date: '29 NOV 2026',
    isoDate: '2026-11-29',
    fullDate: 'Söndag 29 november 2026',
    time: '19:00–21:00',
    venue: 'Syltehallen',
    city: 'Trollhättan',
    address: 'Klockarevägen 4, 461 54 Trollhättan',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Syltehallen+Trollhättan',
    status: 'SLUTRESULTAT',
    outcome: 'FÖRLUST',
    result: '0 - 1',
    homeScore: 0,
    awayScore: 1,
    halftimeResult: '0 - 0',
    scorersSummary: 'Mål: Ellenö IK (1)',
    spectators: '~90 åskådare i Syltehallen',
    referees: 'Officiell Futsaldomare',
    playerOfTheMatch: {
      name: 'Marcelo Villa',
      number: 3,
      title: 'MATCHENS LIRARE (GENERALEN)',
      description: 'Total pondus och felfritt försvarsspel. Marcelo styrde backlinjen med enorm auktoritet, vann närkamperna och stängde alla ytor.',
    },
    summary: [
      'Söndagen den 29 november avslutades helgens dubbelmatcher i Syltehallen. Då Frändefors tvingades lämna återbud med kort varsel på grund av sjukdom klev Ellenö IK in som ersättare.',
      'Efter två skakiga matcher låg fullt fokus på försvarsspelet: att spela kompakt, stänga ytor och göra jobbet för varandra. Laget höll ihop defensiven strålande och skapade dessutom massvis med vassa målchanser framåt.',
      'Men precis som för Hammarby ville bollen inte in ikväll mot en storspelande motståndarmålvakt. Ellenö avgjorde med 0–1 i andra halvlek, men insatsen var ett jättekliv i rätt riktning med generalen Marcelo Villa som matchens lirare!',
    ],
    goals: [
      { minute: 32, team: 'Ellenö IK', scorer: 'Ellenö IK', currentScore: '0 - 1', description: 'Avgörande mål för Ellenö IK efter ett inspel från kanten.' },
    ],
    timeline: [
      { minute: 0, type: 'PERIOD_START', description: 'Avspark i Syltehallen mot Ellenö IK (ersatte Frändefors pga sjukdom)' },
      { minute: 25, type: 'PERIOD_START', description: 'Halvtid i Syltehallen (0–0)' },
      { minute: 32, type: 'GOAL', description: 'MÅL! Ellenö IK tar ledningen med 0–1' },
      { minute: 45, type: 'PERIOD_START', description: 'Slutsignal: Tuff 0–1-förlust efter stenhård kamp' },
    ],
    stats: {
      shotsOnGoal: [8, 6],
      totalShots: [15, 12],
      corners: [6, 4],
      fouls: [3, 4],
      possession: [52, 48],
      saves: [5, 8],
    },
    lineup: {
      startingFive: [
        { number: 1, name: 'Elvis', position: 'MÅLVAKT', isStarter: true },
        { number: 3, name: 'Marcelo', position: 'FÖRSVAR', isStarter: true },
        { number: 7, name: 'Raffi', position: 'MITTFÄLT', isStarter: true, isCaptain: true },
        { number: 11, name: 'Mehdi', position: 'MITTFÄLT', isStarter: true },
        { number: 6, name: 'Wael', position: 'FORWARD', isStarter: true },
      ],
      bench: [
        { number: 24, name: 'Wictor', position: 'FÖRSVAR' },
        { number: 4, name: 'Hugo', position: 'FORWARD' },
        { number: 9, name: 'Stefan', position: 'FORWARD' },
        { number: 10, name: 'Kasper', position: 'MITTFÄLT' },
        { number: 14, name: 'Lucas', position: 'FÖRSVAR' },
        { number: 18, name: 'Emin', position: 'FORWARD' },
        { number: 22, name: 'Tro', position: 'FÖRSVAR' },
      ],
      coaches: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    },
    liveUpdates: [
      {
        time: 'SLUTRESULTAT',
        title: 'Tät match mot Ellenö IK',
        text: 'Ellenö IK ersatte Frändefors på grund av sjukdom. Matchen slutade 0–1 efter en tuff defensiv kamp.',
      },
    ],
  },

  // ==========================================================================
  // MATCH 5: MATCH MOT TIF / PREMIÄREVENT (SLUTRESULTAT: 3 - 7)
  // ==========================================================================
  {
    id: 'ev-5',
    slug: 'match-tif-polhem',
    homeTeam: 'Futsal Boys',
    awayTeam: 'TIF',
    awayLogo: '/brand/tif.png',
    bannerImage: '/images/matchBaner/tifmatch.JPG',
    posterImage: '/images/matchBaner/match_baner_2.JPG',
    isHome: true,
    competition: 'Officiell Träningsmatch & Premiärevent',
    stage: 'Syltehallen (7–3 till TIF)',
    date: '06 DEC 2026',
    isoDate: '2026-12-06',
    fullDate: 'Söndag 6 december 2026',
    time: '21:00–22:30',
    venue: 'Syltehallen',
    city: 'Trollhättan',
    address: 'Klockarevägen 4, 461 54 Trollhättan',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Syltehallen+Trollhättan',
    status: 'SLUTRESULTAT',
    outcome: 'FÖRLUST',
    result: '3 - 7',
    homeScore: 3,
    awayScore: 7,
    halftimeResult: '2 - 2',
    scorersSummary: 'Futsal Boys (3) – TIF (7)',
    spectators: 'Grym stämning & tävlingar under premiäreventet i Syltehallen',
    referees: 'Officiell Futsaldomare',
    summary: [
      'Futsal Boys allra första evenemang i Syltehallen bjöd på massor av skratt, publiktävlingar och en fantastisk stämning!',
      'På planen skapade laget massor av chanser mot ett starkt Trollhättans IF (@tif_herr), men TIF:s målvakt Edvin Hedlund storspelade och räddade flera klara lägen.',
      'Grabbarna höll jämna steg i ungefär 30 minuter innan tunga ben började synas i slutet efter en lång Tanums cup dagen innan, och TIF kunde rycka ifrån till 3–7 (7–3 till TIF). En grym kväll att bygga vidare på inför Färgelanda Futsal Cup!',
    ],
    goals: [],
    timeline: [
      { minute: 0, type: 'PERIOD_START', description: 'Avspark för Futsal Boys premiärevent mot TIF i Syltehallen' },
      { minute: 20, type: 'HALFTIME', score: '2 - 2', description: 'Jämn och intensiv första halvlek inför grym publikstämning' },
      { minute: 30, type: 'PERIOD_START', description: 'Jämna steg efter ca 30 minuter innan trötthet från Tanums cup gjorde sig påmind' },
      { minute: 45, type: 'FULLTIME', score: '3 - 7', description: 'Slutsignal: 3–7 (7–3 till TIF) – tack till alla supportrar som kom!' },
    ],
    stats: {
      shotsOnGoal: [16, 15],
      totalShots: [25, 22],
      corners: [7, 6],
      fouls: [4, 4],
      possession: [51, 49],
      saves: [8, 13],
    },
    lineup: {
      startingFive: [
        { number: 1, name: 'Elvis', position: 'MÅLVAKT', isStarter: true },
        { number: 3, name: 'Marcelo', position: 'FÖRSVAR', isStarter: true },
        { number: 7, name: 'Raffi', position: 'MITTFÄLT', isStarter: true, isCaptain: true },
        { number: 11, name: 'Mehdi', position: 'MITTFÄLT', isStarter: true },
        { number: 6, name: 'Wael', position: 'FORWARD', isStarter: true },
      ],
      bench: [
        { number: 24, name: 'Wictor', position: 'FÖRSVAR' },
        { number: 4, name: 'Hugo', position: 'FORWARD' },
        { number: 9, name: 'Stefan', position: 'FORWARD' },
        { number: 10, name: 'Kasper', position: 'MITTFÄLT' },
        { number: 14, name: 'Lucas', position: 'FÖRSVAR' },
        { number: 18, name: 'Emin', position: 'FORWARD' },
        { number: 22, name: 'Tro', position: 'FÖRSVAR' },
      ],
      coaches: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    },
    liveUpdates: [
      {
        time: 'SLUTRESULTAT',
        title: 'Premiäreventet i Syltehallen (3–7)',
        text: 'Grym stämning, skratt och tävlingar på läktaren! Jämnt i ca 30 minuter mot TIF innan tunga ben från Tanums cup gav 3–7.',
      },
    ],
  },

  // ==========================================================================
  // MATCH 8: KOMMANDE BORTAMATCH MOT HERRESTADS IF (UDDEVALLA)
  // ==========================================================================
  {
    id: 'ev-match-herrestad',
    slug: 'match-herrestad',
    homeTeam: 'Herrestads IF',
    awayTeam: 'Futsal Boys',
    homeLogo: '/images/matchBaner/image.png',
    isHome: false,
    competition: 'Officiell Träningsmatch',
    stage: 'Bortamatch (Uddevalla)',
    date: '13 DEC 2026',
    isoDate: '2026-12-13',
    fullDate: 'Söndag 13 december 2026',
    time: '19:00–20:00',
    venue: 'Lintgatan 5',
    city: 'Uddevalla',
    address: 'Lintgatan 5, Uddevalla',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lintgatan+5+Uddevalla',
    status: 'KOMMANDE',
    outcome: 'KOMMANDE',
    result: 'VS',
    halftimeResult: 'Ej startad',
    scorersSummary: 'Avspark kl 19:00 på Lintgatan 5, Uddevalla – Följ genrepet!',
    spectators: 'Bortamatch i Uddevalla kl 19:00–20:00',
    referees: 'Officiell Futsaldomare',
    summary: [
      'Söndagen den 13 december reser Futsal Boys till Uddevalla för bortamatch mot Herrestads IF på Lintgatan 5 kl 19:00–20:00.',
      'Matchen blir lagets sista test innan vinterns stora höjdpunkt Färgelanda Futsal Cup den 19 december!',
      'Följ uppvärmning, matchinfo och slutresultat direkt här eller via lagets Instagram (@grabbarna.futsal).',
    ],
    goals: [],
    timeline: [
      { minute: 0, type: 'PERIOD_START', description: 'Tidsplan: 18:00 Samling i Trollhättan för samåkning till Uddevalla' },
      { minute: 0, type: 'PERIOD_START', description: 'Tidsplan: 18:25 Ankomst till Lintgatan 5, Uddevalla' },
      { minute: 0, type: 'PERIOD_START', description: 'Tidsplan: 18:35 Taktikgenomgång' },
      { minute: 0, type: 'PERIOD_START', description: 'Tidsplan: 19:00 Avspark Herrestads IF vs Futsal Boys' },
      { minute: 0, type: 'PERIOD_START', description: 'Tidsplan: 20:00 Matchslut och utvärdering' },
    ],
    stats: {
      shotsOnGoal: [0, 0],
      totalShots: [0, 0],
      corners: [0, 0],
      fouls: [0, 0],
      possession: [50, 50],
      saves: [0, 0],
    },
    lineup: {
      startingFive: [
        { number: 1, name: 'Elvis', position: 'MÅLVAKT', isStarter: true },
        { number: 3, name: 'Marcelo', position: 'FÖRSVAR', isStarter: true },
        { number: 7, name: 'Raffi', position: 'MITTFÄLT', isStarter: true, isCaptain: true },
        { number: 11, name: 'Mehdi', position: 'MITTFÄLT', isStarter: true },
        { number: 6, name: 'Wael', position: 'FORWARD', isStarter: true },
      ],
      bench: [
        { number: 24, name: 'Wictor', position: 'FÖRSVAR' },
        { number: 4, name: 'Hugo', position: 'FORWARD' },
        { number: 9, name: 'Stefan', position: 'FORWARD' },
        { number: 10, name: 'Kasper', position: 'MITTFÄLT' },
        { number: 14, name: 'Lucas', position: 'FÖRSVAR' },
        { number: 18, name: 'Emin', position: 'FORWARD' },
        { number: 22, name: 'Tro', position: 'FÖRSVAR' },
      ],
      coaches: ['Raffi Medz', 'Elvis Mesic', 'Marcelo Villa'],
    },
    liveUpdates: [
      {
        time: 'INFÖR MATCHEN',
        title: 'Bortaresa till Uddevalla',
        text: 'Herrestads IF väntar på Lintgatan 5 i Uddevalla på söndag kl 19:00–20:00. Sista genrepet inför Färgelanda Cup!',
      },
    ],
  },
];

export const getMatchById = (idOrSlug: string): FutsalMatch | undefined => {
  return futsalMatches.find(
    (m) =>
      m.id === idOrSlug ||
      m.slug === idOrSlug ||
      (m.slug === 'match-herrestad' && (idOrSlug === 'herrestad' || idOrSlug === 'herrestads-if' || idOrSlug === 'match-herrestad-if')) ||
      (m.slug === 'match-tif-polhem' && (idOrSlug === 'match-tif' || idOrSlug === 'tif' || idOrSlug === 'match-tif-sylte' || idOrSlug === 'tif-sylte')) ||
      (m.slug === 'match-funk' && (idOrSlug === 'funk' || idOrSlug === 'funkgrabbarna')) ||
      (m.slug === 'match-fargelanda' && idOrSlug === 'fargelanda') ||
      (m.slug === 'match-framstad' && (idOrSlug === 'framstad' || idOrSlug === 'framestad')) ||
      (m.slug === 'match-elleno' && (idOrSlug === 'elleno' || idOrSlug === 'match-frandefors' || idOrSlug === 'frandefors')) ||
      (m.id === 'ev-match-frandefors' && (idOrSlug === 'match-frandefors' || idOrSlug === 'match-elleno' || idOrSlug === 'elleno' || idOrSlug === 'frandefors'))
  );
};

export type PartitionedMatches = PartitionedByDate<FutsalMatch>;

/** Splits matches into today-and-forward vs past/played (chronological ascending). */
export const partitionMatchesByDate = (
  matches: FutsalMatch[],
  referenceDate: Date = new Date()
): PartitionedMatches => partitionByIsoDate(matches, referenceDate);
