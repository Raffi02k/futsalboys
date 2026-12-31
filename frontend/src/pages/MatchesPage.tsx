import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  Clock,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  History,
  ExternalLink,
  ShieldCheck,
  Flame,
  Trophy,
  Users,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import {
  upcomingMatch,
  clubNewsList,
  winterSchedule,
  partitionScheduleByDate,
  ScheduleEvent,
  fargelandaCupGroupF,
  mellandagsCupGroup4,
  CupGroupData,
} from '../content/futsalData';
import {
  futsalMatches,
  partitionMatchesByDate,
  FutsalMatch,
} from '../content/matchesData';
import { siteConfig } from '../content/siteContent';

const INITIAL_UPCOMING_LIMIT = 5;
const INITIAL_MATCHES_WINDOW = 2;

// ============================================================================
// CUPTRUPPEN TILL FÄRGELANDA FUTSAL CUP 2026:
// 11 uttagna spelare enligt officiell cuptrupp
// ============================================================================
export interface CupPlayer {
  id: string;
  number?: number;
  initials?: string;
  name: string;
  position: 'MÅLVAKT' | 'FÖRSVAR' | 'MITTFÄLT' | 'FORWARD' | 'SPELARE';
  status: 'UTTAGEN' | 'RESERV';
}

export const fargelandaCupSquad: CupPlayer[] = [
  { id: 'c1', initials: 'J', name: 'John', position: 'SPELARE', status: 'UTTAGEN' },
  { id: 'c2', number: 4, initials: 'H', name: 'Hugo', position: 'FORWARD', status: 'UTTAGEN' },
  { id: 'c3', number: 9, initials: 'S', name: 'Stefan', position: 'FORWARD', status: 'UTTAGEN' },
  { id: 'c4', number: 24, initials: 'W', name: 'Wictor', position: 'FÖRSVAR', status: 'UTTAGEN' },
  { id: 'c5', number: 6, initials: 'W', name: 'Wael', position: 'FORWARD', status: 'UTTAGEN' },
  { id: 'c6', number: 7, initials: 'R', name: 'Raffi', position: 'MITTFÄLT', status: 'UTTAGEN' },
  { id: 'c8', number: 22, initials: 'T', name: 'Tro', position: 'FÖRSVAR', status: 'UTTAGEN' },
  { id: 'c9', number: 11, initials: 'M', name: 'Mehdi', position: 'MITTFÄLT', status: 'UTTAGEN' },
  { id: 'c10', initials: 'A', name: 'Armend', position: 'SPELARE', status: 'UTTAGEN' },
  { id: 'c11', number: 3, initials: 'M', name: 'Marcelo', position: 'FÖRSVAR', status: 'UTTAGEN' },
  { id: 'c12', initials: 'L', name: 'Lareb', position: 'SPELARE', status: 'UTTAGEN' },
];

// ============================================================================
// CUPTRUPP & KEDJEUPPSTÄLLNING TILL YTTERBY CUP 2027 (SÖN 3 JAN):
// 11 uttagna spelare uppdelade i Första kedjan, Andra kedjan, Målvakt & Avbytare
// ============================================================================
export interface RegisteredCupPlayer {
  id: string;
  number?: number;
  name: string;
  fullName: string;
  status: 'UTTAGEN';
}

export const ytterbyCupRegistered: RegisteredCupPlayer[] = [
  { id: 'y1', name: 'Betele', fullName: 'Målvakt', status: 'UTTAGEN' },
  { id: 'y2', number: 22, name: 'Tro', fullName: 'Första kedjan', status: 'UTTAGEN' },
  { id: 'y3', number: 7, name: 'Raffi', fullName: 'Första kedjan', status: 'UTTAGEN' },
  { id: 'y4', name: 'Lareb', fullName: 'Första kedjan', status: 'UTTAGEN' },
  { id: 'y5', number: 3, name: 'Villa', fullName: 'Första kedjan • Libero', status: 'UTTAGEN' },
  { id: 'y6', number: 11, name: 'Mehdi', fullName: 'Andra kedjan', status: 'UTTAGEN' },
  { id: 'y7', name: 'Ashraf', fullName: 'Andra kedjan', status: 'UTTAGEN' },
  { id: 'y8', name: 'Mentor', fullName: 'Andra kedjan', status: 'UTTAGEN' },
  { id: 'y9', name: 'Musami', fullName: 'Andra kedjan • Libero', status: 'UTTAGEN' },
  { id: 'y10', name: 'KC', fullName: 'Avbytare', status: 'UTTAGEN' },
  { id: 'y11', name: 'Estefan', fullName: 'Avbytare', status: 'UTTAGEN' },
];

export const YtterbyLineupBlock: React.FC = () => {
  const units = [
    {
      title: 'FÖRSTA KEDJAN',
      accent: 'var(--neon-green)',
      players: ['Tro (Topp)', 'Raffi', 'Lareb', 'Villa (Libero)', 'Betele (Mål)'],
    },
    {
      title: 'ANDRA KEDJAN',
      accent: '#00e5ff',
      players: ['Mehdi (Topp)', 'Ashraf', 'Mentor', 'Musami (Libero)', 'Betele (Mål)'],
    },
    {
      title: 'AVBYTARE',
      accent: '#ffd700',
      players: ['KC', 'Estefan'],
    },
  ];

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))',
        gap: '12px',
        marginBottom: '22px',
      }}
    >
      {units.map((unit) => (
        <div
          key={unit.title}
          style={{
            background: 'rgba(10, 14, 20, 0.85)',
            border: `1px solid ${unit.accent === 'var(--neon-green)' ? 'rgba(16, 255, 96, 0.35)' : `${unit.accent}55`}`,
            borderRadius: '12px',
            padding: '14px 16px',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '15px',
              letterSpacing: '0.08em',
              color: unit.accent,
              marginBottom: '10px',
            }}
          >
            {unit.title}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {unit.players.map((p) => (
              <span
                key={`${unit.title}-${p}`}
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  color: p.includes('(Mål)') ? '#07090b' : '#ffffff',
                  background: p.includes('(Mål)') ? 'var(--neon-green)' : 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                  borderRadius: '999px',
                  padding: '4px 10px',
                }}
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

// ============================================================================
// FEATURED CUPS FOR TOP CAROUSEL & DYNAMIC COUNTDOWN
// ============================================================================
export interface FeaturedCup {
  id: string;
  slug: string;
  shortName: string;
  image?: string;
  blogUrl?: string;
  titlePrimary: string;
  titleHighlight: string;
  targetDate: string; // ISO format
  description: string;
  dateLabel: string;
  venueLabel: string;
  organizerLabel: string;
  countdownHeader: string;
  countdownSubtext: string;
  detailUrl: string;
  proCupUrl?: string;
  externalUrl?: string;
  externalBtnLabel?: string;
  cupGroup?: CupGroupData;
}

export const featuredCups: FeaturedCup[] = [
  {
    id: 'fargelanda',
    slug: 'fargelanda-cup',
    shortName: 'Färgelanda Cup',
    image: '/images/fergelanda_cup.JPG',
    blogUrl: '/blogg/fargelanda-cup-2026',
    titlePrimary: 'FÄRGELANDA',
    titleHighlight: 'FUTSAL CUP',
    targetDate: '2026-12-19T13:00:00',
    description:
      'Futsal Boys spelar i Herrar 16+ Grupp F lördagen den 19 december i Sporthallen. Motståndare i gruppen är Park City FC, Främmestad IK, Skjetten/Oslo Futsal och Torp GOIF.',
    dateLabel: '19 December 2026 (Grupp F kl 13:00–17:30)',
    venueLabel: 'Färgelanda Sporthall, Färgelanda',
    organizerLabel: 'Arrangör: Färgelanda IF • Herrar 16+ Grupp F (ProCup)',
    countdownHeader: 'NEDRÄKNING TILL FÖRSTA AVSPARK (19 DEC KL 13:00)',
    countdownSubtext: 'Följ med och heja fram Futsal Boys på plats i Färgelanda Sporthall den 19 december!',
    detailUrl: '/schema/fargelanda-cup',
    proCupUrl: fargelandaCupGroupF.proCupGroupUrl,
    cupGroup: fargelandaCupGroupF,
  },
  {
    id: 'mellandagscupen',
    slug: 'mellandagscupen',
    shortName: 'MellandagsCupen',
    image: '/images/blogg/mellandagscupenbild.JPEG',
    blogUrl: '/blogg/mellandagscupen-2026-highlights',
    titlePrimary: 'MELLANDAGS',
    titleHighlight: 'CUPEN 2026',
    targetDate: '2026-12-28T19:40:00',
    description:
      'Hemmacup på Arena Älvhögsborg! På bara 2 månader tog Futsal Boys 4 poäng i tuffa Grupp 4: 0–0 mot cupvinnarna IFK Trollhättan, 0–1 mot Div 1-laget FCT och 2–1 mot TIF (3:e plats på samma poäng som FCT).',
    dateLabel: '28 December 2026 (4 poäng • 3:a i Grupp 4)',
    venueLabel: 'Arena Älvhögsborg (A hall), Trollhättan',
    organizerLabel: 'Arrangör: Trollhättans BoIS • Herr Grupp 4 (ProCup)',
    countdownHeader: 'MELLANDAGSCUPEN 2026 (SPELAD 28 DEC)',
    countdownSubtext: 'Futsal Boys slutade trea i Grupp 4 på imponerande 4 poäng och 0–0 mot cupmästarna IFK Trollhättan!',
    detailUrl: '/schema/mellandagscupen',
    proCupUrl: mellandagsCupGroup4.proCupGroupUrl,
    cupGroup: mellandagsCupGroup4,
  },
  {
    id: 'ytterby',
    slug: 'ytterby-cup',
    shortName: 'Ytterby Cup',
    image: '/images/ytterby_cup.JPG',
    blogUrl: '/blogg/ytterby-cup-2027',
    titlePrimary: 'YTTERBY CUP',
    titleHighlight: 'FUTSAL 2027',
    targetDate: '2027-01-03T08:00:00',
    description: 'Ytterby IS arrangerar populära Ytterby Cup i Kastellegårdshallen i Ytterby/Kungälv. Seniorklassen avgörs söndagen den 3 januari 2027 där Futsal Boys siktar på topplacering!',
    dateLabel: '2–3 Januari 2027 (Senior: Söndag 3 jan)',
    venueLabel: 'Kastellegårdshallen, Ytterby / Kungälv',
    organizerLabel: 'Arrangör: Ytterby IS • Officiell ProCup • Sista anmälan 9 dec 2026',
    countdownHeader: 'NEDRÄKNING TILL YTTERBY CUP (3 JAN)',
    countdownSubtext: 'Räkna ner till avspark i Kastellegårdshallen söndag 3 januari 2027!',
    detailUrl: '/schema/ytterby-cup',
    proCupUrl: 'https://www.procup.se/cup/40601.htm',
    externalUrl: 'https://www.ytterbyis.nu/nyheter/?ID=40598&NID=1359459',
    externalBtnLabel: 'YTTERBY IS INFO',
  },
  {
    id: 'tosse',
    slug: 'tossecupen',
    shortName: 'Tössecupen',
    image: '/images/tosse_cup.JPG',
    blogUrl: '/blogg/tossecupen-2027',
    titlePrimary: 'TÖSSECUPEN',
    titleHighlight: '2027',
    targetDate: '2027-01-31T08:00:00',
    description: 'Traditionsenliga Tössecupen arrangeras av Tösse IF i Karlbergs idrottshall i Åmål under sista helgen i januari. Herrseniorklassen avgörs söndagen den 31 januari!',
    dateLabel: '30–31 Januari 2027 (Herrsenior: Söndag 31 jan)',
    venueLabel: 'Karlbergs idrottshall, Åmål',
    organizerLabel: 'Arrangör: Tösse IF • Spelas enligt SvFF futsalregler',
    countdownHeader: 'NEDRÄKNING TILL TÖSSECUPEN (31 JAN)',
    countdownSubtext: 'Räkna ner till heta drabbningar i Karlbergs idrottshall den 31 januari 2027!',
    detailUrl: '/schema/tossecupen',
    externalUrl: 'https://www.tosseif.com/Page/398307',
    externalBtnLabel: 'TÖSSE IF HEMSIDA',
  },
];

export const MatchesPage: React.FC = () => {
  const [scheduleFilter, setScheduleFilter] = useState<'ALL' | 'TRÄNING' | 'MATCH' | 'CUP'>('ALL');
  const [showAllUpcomingSchedule, setShowAllUpcomingSchedule] = useState(false);
  const [showPastSchedule, setShowPastSchedule] = useState(false);
  const [showAllPastSchedule, setShowAllPastSchedule] = useState(false);
  const [showAllUpcomingMatches, setShowAllUpcomingMatches] = useState(false);
  const [showAllPastMatches, setShowAllPastMatches] = useState(false);
  const [currentCupIndex, setCurrentCupIndex] = useState(0);

  const currentCup = featuredCups[currentCupIndex];

  const handlePrevCup = () => {
    setCurrentCupIndex((prev) => (prev === 0 ? featuredCups.length - 1 : prev - 1));
  };

  const handleNextCup = () => {
    setCurrentCupIndex((prev) => (prev === featuredCups.length - 1 ? 0 : prev + 1));
  };

  // Live Countdown timer dynamically calculating for the currently selected cup
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const cupDate = new Date(currentCup.targetDate).getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = cupDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [currentCup.targetDate]);

  const { todayIso, todayLabel, upcoming: allUpcomingSchedule, past: allPastSchedule } = useMemo(
    () => partitionScheduleByDate(winterSchedule),
    []
  );

  const filteredUpcomingSchedule = allUpcomingSchedule.filter(
    (item) => scheduleFilter === 'ALL' || item.type === scheduleFilter
  );
  const filteredPastSchedule = allPastSchedule.filter(
    (item) => scheduleFilter === 'ALL' || item.type === scheduleFilter
  );

  const visibleUpcomingSchedule = showAllUpcomingSchedule
    ? filteredUpcomingSchedule
    : filteredUpcomingSchedule.slice(0, INITIAL_UPCOMING_LIMIT);
  const hasMoreUpcomingSchedule = filteredUpcomingSchedule.length > INITIAL_UPCOMING_LIMIT;

  const visiblePastSchedule = showAllPastSchedule
    ? filteredPastSchedule
    : filteredPastSchedule.slice(-INITIAL_UPCOMING_LIMIT);
  const hasMorePastSchedule = filteredPastSchedule.length > INITIAL_UPCOMING_LIMIT;

  const renderScheduleCard = (ev: ScheduleEvent, isPast: boolean) => {
    const [dayNum, monthStr] = ev.date.split(' ');
    const targetUrl = ev.type === 'MATCH' ? `/matcher/${ev.slug}` : `/schema/${ev.slug}`;
    const isToday = ev.isoDate === todayIso;

    return (
      <Link
        to={targetUrl}
        key={ev.id}
        className={`schedule-card schedule-card--clickable schedule-card--${ev.type === 'TRÄNING' ? 'training' : ev.type === 'MATCH' ? 'match' : 'cup'}`}
        style={{
          textDecoration: 'none',
          color: 'inherit',
          opacity: isPast ? 0.72 : 1,
          borderColor: isToday ? 'var(--neon-green)' : undefined,
        }}
      >
        {/* Date badge */}
        <div className="schedule-card__date-box">
          <span className="schedule-card__day">{dayNum}</span>
          <span className="schedule-card__month">{monthStr}</span>
          <span className="schedule-card__weekday">{ev.dayOfWeek}</span>
        </div>

        {/* Body content */}
        <div className="schedule-card__body">
          <div className="schedule-card__header-line">
            <span
              className={`schedule-badge ${ev.type === 'TRÄNING'
                ? 'schedule-badge--traning'
                : ev.type === 'MATCH'
                  ? 'schedule-badge--match'
                  : 'schedule-badge--cup'
                }`}
            >
              {ev.type === 'TRÄNING' && <Flame size={12} />}
              {ev.type === 'MATCH' && <ShieldCheck size={12} />}
              {ev.type === 'CUP' && <Trophy size={12} />}
              <span>
                {ev.type === 'MATCH' ? 'TRÄNINGSMATCH' : ev.type === 'CUP' ? 'CUP • HELDAG' : 'TRÄNING'}
              </span>
            </span>

            {isToday && (
              <span
                style={{
                  fontSize: '10.5px',
                  fontWeight: 800,
                  padding: '3px 8px',
                  borderRadius: '5px',
                  background: 'var(--neon-green)',
                  color: '#000',
                  letterSpacing: '0.06em',
                }}
              >
                IDAG
              </span>
            )}

            {isPast && (
              <span
                style={{
                  fontSize: '10.5px',
                  fontWeight: 700,
                  padding: '3px 8px',
                  borderRadius: '5px',
                  background: 'rgba(255, 255, 255, 0.08)',
                  color: 'var(--silver-dim)',
                  letterSpacing: '0.05em',
                }}
              >
                GENOMFÖRD
              </span>
            )}

            <span className="schedule-card__time">
              <Clock size={14} />
              <span>{ev.time}</span>
            </span>
          </div>

          <h3 className="schedule-card__title">{ev.title}</h3>

          <div className="schedule-card__venue">
            <MapPin size={15} className="text-neon" />
            <span>{ev.venue}, {ev.city}</span>
          </div>

          <p className="schedule-card__desc">{ev.description}</p>

          {ev.importantNotice && (
            <div
              style={{
                marginTop: '10px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 10px',
                borderRadius: '6px',
                background: 'rgba(255, 180, 0, 0.12)',
                border: '1px solid rgba(255, 180, 0, 0.35)',
                color: '#ffb400',
                fontSize: '12px',
                fontWeight: 700,
              }}
            >
              <span>⚠️ OBS: Insläpp endast med tagg – kom i god tid!</span>
            </div>
          )}
        </div>

        {/* Side action/status */}
        <div className="schedule-card__side">
          {ev.type === 'MATCH' && (
            <span className="schedule-status-pill schedule-status-pill--match">
              MOTSTÅND: {ev.opponent}
            </span>
          )}
          {ev.type === 'TRÄNING' && (
            <span className="schedule-status-pill schedule-status-pill--training">
              TRÄNINGSPASS
            </span>
          )}
          {ev.type === 'CUP' && (
            <span className="schedule-status-pill schedule-status-pill--cup">
              PROCUP TURNERING
            </span>
          )}

          <div className="schedule-card__readmore">
            <span>{ev.type === 'MATCH' ? 'FÖLJ RESULTAT & INFO' : 'LÄS MER & DETALJER'}</span>
            <ChevronRight size={14} />
          </div>
        </div>
      </Link>
    );
  };

  const { upcoming: upcomingMatchesList, past: pastMatchesList } = useMemo(
    () => partitionMatchesByDate(futsalMatches),
    []
  );

  const visibleUpcomingMatches = showAllUpcomingMatches
    ? upcomingMatchesList
    : upcomingMatchesList.slice(0, INITIAL_MATCHES_WINDOW);
  const hasMoreUpcomingMatches = upcomingMatchesList.length > INITIAL_MATCHES_WINDOW;

  const visiblePastMatches = showAllPastMatches
    ? pastMatchesList
    : pastMatchesList.slice(-INITIAL_MATCHES_WINDOW);
  const hasMorePastMatches = pastMatchesList.length > INITIAL_MATCHES_WINDOW;

  const renderMatchCard = (m: FutsalMatch, isPast: boolean) => {
    const isToday = m.isoDate === todayIso;
    const isWin = m.outcome === 'VINST';
    const isLoss = m.outcome === 'FÖRLUST';
    const isUpcoming = m.outcome === 'KOMMANDE';

    return (
      <div
        key={m.id}
        style={{
          background: 'var(--bg-card)',
          border: isToday ? '1px solid var(--neon-green)' : '1px solid var(--border-subtle)',
          borderRadius: '14px',
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
          opacity: isPast ? 0.85 : 1,
          transition: 'border-color 0.2s ease',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '28px',
              color: isWin ? 'var(--neon-green)' : isLoss ? '#ff6b6b' : isUpcoming ? 'var(--neon-green)' : '#fff',
              background: 'rgba(0,0,0,0.3)',
              padding: '6px 14px',
              borderRadius: '8px',
              border: '1px solid var(--border-subtle)',
              minWidth: '90px',
              textAlign: 'center',
            }}
          >
            {m.result}
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '11px', color: 'var(--neon-green)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                {m.stage ? `${m.competition} (${m.stage})` : m.competition} • {m.date}
              </span>
              {isToday && (
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 800,
                    padding: '2px 7px',
                    borderRadius: '4px',
                    background: 'var(--neon-green)',
                    color: '#000',
                    letterSpacing: '0.06em',
                  }}
                >
                  IDAG
                </span>
              )}
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', color: '#fff', margin: '2px 0 4px' }}>
              <Link to={`/matcher/${m.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                {m.homeTeam} vs {m.awayTeam}
              </Link>
            </h3>
            <span style={{ fontSize: '13px', color: 'var(--silver-dim)' }}>
              {isUpcoming ? `${m.venue} • ${m.scorersSummary}` : `Målskyttar: ${m.scorersSummary}`}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div
            style={{
              padding: '4px 12px',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: 800,
              letterSpacing: '0.08em',
              background: isWin
                ? 'rgba(16,255,96,0.15)'
                : isLoss
                  ? 'rgba(255,107,107,0.15)'
                  : isUpcoming
                    ? 'rgba(16,255,96,0.12)'
                    : 'rgba(255,255,255,0.08)',
              color: isWin ? 'var(--neon-green)' : isLoss ? '#ff6b6b' : isUpcoming ? 'var(--neon-green)' : 'var(--silver)',
              border: isWin
                ? '1px solid var(--neon-green-glow)'
                : isLoss
                  ? '1px solid rgba(255,107,107,0.4)'
                  : isUpcoming
                    ? '1px solid var(--neon-green-glow)'
                    : '1px solid var(--border-subtle)',
            }}
          >
            {m.outcome}
          </div>

          <Link
            to={`/matcher/${m.slug}`}
            className="btn btn--neon btn--sm"
            style={{ padding: '8px 14px', fontSize: '12px' }}
          >
            <span>{isUpcoming ? 'MATCHCENTER & INFO' : 'FÖLJ RESULTAT'}</span>
            <ChevronRight size={14} />
          </Link>
        </div>
      </div>
    );
  };

  return (
    <div className="matches-page" style={{ paddingTop: 'calc(var(--header-height) + 24px)', paddingBottom: '80px' }}>
      <PageMeta
        title={`Vinterschema & Matcher | ${siteConfig.projectName} - Trollhättan`}
        description="Följ Futsal Boys genom vintersäsongen 2026/2027: fyra träningar, fem träningsmatcher och tre cuper (Färgelanda cup, Ytterby cup och Tössecupen)."
        canonicalPath="/matcher"
      />

      <div className="container">
        {/* Hero Header */}
        <div style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 48px' }}>
          <h1 className="section-title" style={{ fontSize: 'clamp(38px, 6vw, 64px)', marginBottom: '16px' }}>
            SCHEMA & <span className="text-neon">MATCHER</span>
          </h1>
          <p className="section-desc" style={{ margin: '0 auto', fontSize: '17px', lineHeight: 1.6 }}>
            Följ Futsal Boys genom vintersäsongen 2026/2027! Schemat innehåller fyra träningar, fem träningsmatcher och tre prestigefyllda cuper: Färgelanda cup, Ytterby cup och Tössecupen.
          </p>
        </div>

        {/* ==================================================================
            1. FEATURED UPCOMING CUP: FÄRGELANDA FUTSAL CUP 2026 (LÄNGST UPP)
           ================================================================== */}
        <section className="cup-featured-card" aria-label="Kommande cuper">
          {/* Top Carousel Navigation Bar: Pills & Next/Prev Controls */}
          <div className="cup-carousel-nav">
            <div className="cup-carousel-pills" role="tablist" aria-label="Välj cup att visa">
              {featuredCups.map((cup, idx) => (
                <button
                  key={cup.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === currentCupIndex}
                  className={`cup-carousel-pill ${idx === currentCupIndex ? 'is-active' : ''}`}
                  onClick={() => setCurrentCupIndex(idx)}
                >
                  <span className="cup-carousel-pill-num">{idx + 1}</span>
                  <span>{cup.shortName}</span>
                </button>
              ))}
            </div>

            <div className="cup-carousel-arrows">
              <button
                type="button"
                className="cup-carousel-btn"
                onClick={handlePrevCup}
                aria-label="Föregående cup"
                title="Föregående cup"
              >
                <ChevronLeft size={16} />
                <span>FÖREGÅENDE</span>
              </button>

              <span className="cup-carousel-counter">
                {currentCupIndex + 1} / {featuredCups.length}
              </span>

              <button
                type="button"
                className="cup-carousel-btn"
                onClick={handleNextCup}
                aria-label="Nästa cup"
                title="Nästa cup"
              >
                <span>NÄSTA</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Main Cup Details & Dynamic Live Countdown */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: '32px', alignItems: 'center' }}>
            {/* Cup Info */}
            <div style={{ minWidth: 0 }}>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(32px, 4.5vw, 54px)',
                  color: '#ffffff',
                  lineHeight: 1,
                  margin: '0 0 16px',
                  letterSpacing: '0.02em',
                }}
              >
                {currentCup.titlePrimary} <span className="text-neon">{currentCup.titleHighlight}</span>
              </h2>

              <p style={{ color: 'var(--silver)', fontSize: '15px', lineHeight: 1.6, marginBottom: '24px' }}>
                {currentCup.description}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#fff', fontSize: '15px' }}>
                  <Calendar size={18} className="text-neon" />
                  <strong>{currentCup.dateLabel}</strong>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#fff', fontSize: '15px' }}>
                  <MapPin size={18} className="text-neon" />
                  <span>{currentCup.venueLabel}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--silver-dim)', fontSize: '14px' }}>
                  <ShieldCheck size={18} className="text-neon" />
                  <span>{currentCup.organizerLabel}</span>
                </div>
              </div>

              {/* Dynamic Action Buttons */}
              <div className="cup-action-btns" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link to={currentCup.detailUrl} className="btn btn--neon">
                  <span>LÄS MER OM CUPEN</span>
                  <ChevronRight size={16} />
                </Link>

                {currentCup.blogUrl && (
                  <Link
                    to={currentCup.blogUrl}
                    className="btn btn--outline"
                    title={`Läs bloggartikel om ${currentCup.shortName}`}
                  >
                    <span>LÄS CUPBLOGGEN</span>
                    <ExternalLink size={15} />
                  </Link>
                )}

                {currentCup.proCupUrl && (
                  <a
                    href={currentCup.proCupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline"
                    title={`Öppna ${currentCup.titlePrimary} på ProCup`}
                  >
                    <span>SE PÅ PROCUP</span>
                    <ExternalLink size={15} />
                  </a>
                )}

                {currentCup.externalUrl && (
                  <a
                    href={currentCup.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline"
                    title={`Öppna ${currentCup.externalBtnLabel || 'extern info'}`}
                  >
                    <span>{currentCup.externalBtnLabel || 'INFO'}</span>
                    <ExternalLink size={15} />
                  </a>
                )}

                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline"
                >
                  <span>FÖLJ PÅ INSTAGRAM</span>
                </a>
              </div>
            </div>

            {/* Countdown Clock Display */}
            <div className="cup-countdown-card">
              {currentCup.image && (
                <div
                  style={{
                    marginBottom: '16px',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: '1px solid rgba(16, 255, 96, 0.25)',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
                    maxHeight: '160px',
                  }}
                >
                  <img
                    src={currentCup.image}
                    alt={currentCup.shortName}
                    style={{ width: '100%', height: '160px', objectFit: 'cover', display: 'block' }}
                  />
                </div>
              )}
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  color: 'var(--silver-dim)',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '16px',
                }}
              >
                {currentCup.countdownHeader}
              </span>

              <div className="cup-countdown-grid">
                <div className="cup-countdown-item">
                  <span className="cup-countdown-num">{timeLeft.days}</span>
                  <span className="cup-countdown-label">Dagar</span>
                </div>

                <div className="cup-countdown-item">
                  <span className="cup-countdown-num">{timeLeft.hours}</span>
                  <span className="cup-countdown-label">Timmar</span>
                </div>

                <div className="cup-countdown-item">
                  <span className="cup-countdown-num">{timeLeft.minutes}</span>
                  <span className="cup-countdown-label">Minuter</span>
                </div>

                <div className="cup-countdown-item">
                  <span className="cup-countdown-num">{timeLeft.seconds}</span>
                  <span className="cup-countdown-label">Sekunder</span>
                </div>
              </div>

              <span style={{ fontSize: '12px', color: 'var(--silver-dim)', lineHeight: 1.5, display: 'block' }}>
                {currentCup.countdownSubtext}
              </span>
            </div>
          </div>

          {/* ================================================================
              CUPTRUPP (FÄRGELANDA) ELLER TURNERINGSINFO (YTTERBY & TÖSSE)
             ================================================================ */}
          {currentCup.cupGroup && (() => {
            const group = currentCup.cupGroup;
            return (
              <div style={{ marginTop: '36px', borderTop: '1px solid var(--border-subtle)', paddingTop: '28px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '16px',
                    marginBottom: '20px',
                  }}
                >
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', color: '#fff', margin: 0 }}>
                      {group.division.toUpperCase()} •{' '}
                      <span className="text-neon">{group.groupName.toUpperCase()}</span>
                    </h3>
                    <span style={{ fontSize: '13px', color: 'var(--silver-dim)' }}>
                      Officiellt spelschema & grupp • {group.matches[0]?.date} i {group.matches[0]?.pitch}
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <Link to={currentCup.detailUrl} className="btn btn--neon btn--sm">
                      <span>HELA {group.groupName.toUpperCase()}-SCHEMAT ({group.matches.length} MATCHER)</span>
                      <ChevronRight size={14} />
                    </Link>
                    <a
                      href={group.proCupTeamUrl || group.proCupGroupUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--outline btn--sm"
                    >
                      <span>{group.proCupTeamUrl ? 'VÅR PROCUP-SIDA' : 'PROCUP TABELL'}</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>

                {/* Lag i gruppen */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                    marginBottom: '18px',
                  }}
                >
                  {group.teams.map((team) => (
                    <span
                      key={team.name}
                      style={{
                        fontSize: '12px',
                        fontWeight: team.isFutsalBoys ? 800 : 600,
                        padding: '6px 12px',
                        borderRadius: '8px',
                        background: team.isFutsalBoys ? 'rgba(16, 255, 96, 0.14)' : 'rgba(18, 22, 28, 0.85)',
                        color: team.isFutsalBoys ? 'var(--neon-green)' : 'var(--silver)',
                        border: team.isFutsalBoys
                          ? '1px solid rgba(16, 255, 96, 0.45)'
                          : '1px solid var(--border-subtle)',
                      }}
                    >
                      {team.isFutsalBoys ? 'Futsal Boys' : team.name}
                    </span>
                  ))}
                </div>

                {/* Futsal Boys gruppspelsmatcher */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))',
                    gap: '12px',
                  }}
                >
                  {group.matches
                    .filter((m) => m.involvesFutsalBoys)
                    .map((m) => {
                      const isHome = m.homeTeam === group.registeredTeamName;
                      const opponentName = isHome ? m.awayTeam : m.homeTeam;
                      return (
                        <div
                          key={m.matchNo}
                          style={{
                            background: 'rgba(18, 22, 28, 0.88)',
                            border: '1px solid rgba(16, 255, 96, 0.35)',
                            borderRadius: '12px',
                            padding: '14px 16px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '6px',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                            <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--neon-green)' }}>
                              {m.date} • KL {m.time}
                            </span>
                            <span style={{ fontSize: '11px', color: 'var(--silver-dim)', fontWeight: 700 }}>
                              Match #{m.matchNo} • {m.pitch}
                            </span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                            <div style={{ fontSize: '15px', fontWeight: 700, color: '#fff' }}>
                              {isHome ? 'Futsal Boys' : opponentName}{' '}
                              <span style={{ color: 'var(--silver-dim)' }}>–</span>{' '}
                              {isHome ? opponentName : 'Futsal Boys'}
                            </div>
                            {m.result && (
                              <strong style={{ color: 'var(--neon-green)', fontSize: '15px', whiteSpace: 'nowrap' }}>
                                {m.result}
                              </strong>
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            );
          })()}

          {currentCup.slug === 'fargelanda-cup' && (
              <div style={{ marginTop: '36px', borderTop: '1px solid var(--border-subtle)', paddingTop: '28px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', color: '#fff', margin: 0 }}>
                      UTTAGEN <span className="text-neon">CUPTRUPP</span> ({fargelandaCupSquad.length} SPELARE)
                    </h3>
                    <span style={{ fontSize: '13px', color: 'var(--silver-dim)' }}>
                      Officiellt uttagna spelare som representerar Futsal Boys i Färgelanda Futsal Cup.
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 800,
                        padding: '4px 10px',
                        borderRadius: '6px',
                        background: 'rgba(16,255,96,0.15)',
                        color: 'var(--neon-green)',
                        border: '1px solid var(--neon-green-glow)',
                      }}
                    >
                      ● {fargelandaCupSquad.length} UTTAGNA
                    </span>
                  </div>
                </div>

                {/* Grid of Cup Players (Just names as requested) */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                    gap: '12px',
                  }}
                >
                  {fargelandaCupSquad.map((player) => (
                    <div
                      key={player.id}
                      style={{
                        background: 'rgba(18, 22, 28, 0.85)',
                        border: '1px solid rgba(16, 255, 96, 0.3)',
                        borderRadius: '12px',
                        padding: '14px 16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '20px',
                            color: 'var(--neon-green)',
                            background: 'rgba(7, 9, 11, 0.9)',
                            width: '40px',
                            height: '40px',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '1px solid var(--border-subtle)',
                            lineHeight: 1,
                          }}
                        >
                          {player.number ? `#${player.number}` : player.initials || '⚽️'}
                        </div>

                        <div>
                          <strong style={{ color: '#fff', fontSize: '16px', display: 'block', lineHeight: 1.2 }}>
                            {player.name}
                          </strong>
                        </div>
                      </div>

                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 800,
                          letterSpacing: '0.08em',
                          padding: '3px 8px',
                          borderRadius: '4px',
                          background: 'rgba(16,255,96,0.15)',
                          color: 'var(--neon-green)',
                        }}
                      >
                        UTTAGEN
                      </span>
                    </div>
                  ))}
                </div>
              </div>
          )}

          {currentCup.slug === 'ytterby-cup' && (
            <div style={{ marginTop: '36px', borderTop: '1px solid var(--border-subtle)', paddingTop: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', color: '#fff', margin: 0 }}>
                    UTTAGEN <span className="text-neon">CUPTRUPP &amp; UPPSTÄLLNING</span> ({ytterbyCupRegistered.length} SPELARE)
                  </h3>
                  <span style={{ fontSize: '13px', color: 'var(--silver-dim)' }}>
                    Spikade kedjor och uttagna spelare till Ytterby Cup Futsal 2027 (söndag 3 januari).
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      padding: '4px 10px',
                      borderRadius: '6px',
                      background: 'rgba(16,255,96,0.15)',
                      color: 'var(--neon-green)',
                      border: '1px solid var(--neon-green-glow)',
                    }}
                  >
                    ● {ytterbyCupRegistered.length} UTTAGNA
                  </span>
                </div>
              </div>

              <YtterbyLineupBlock />

              {/* Grid of Cup Players */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                  gap: '12px',
                  marginBottom: '28px',
                }}
              >
                {ytterbyCupRegistered.map((player) => (
                  <div
                    key={player.id}
                    style={{
                      background: 'rgba(18, 22, 28, 0.85)',
                      border: '1px solid rgba(16, 255, 96, 0.3)',
                      borderRadius: '12px',
                      padding: '14px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '18px',
                          color: 'var(--neon-green)',
                          background: 'rgba(7, 9, 11, 0.9)',
                          width: '40px',
                          height: '40px',
                          borderRadius: '8px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '1px solid var(--border-subtle)',
                          lineHeight: 1,
                        }}
                      >
                        {player.number ? `#${player.number}` : '⚽️'}
                      </div>

                      <div>
                        <strong style={{ color: '#fff', fontSize: '16px', display: 'block', lineHeight: 1.2 }}>
                          {player.name}
                        </strong>
                        <span style={{ fontSize: '11.5px', color: 'var(--silver-dim)' }}>
                          {player.fullName}
                        </span>
                      </div>
                    </div>

                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: 800,
                        letterSpacing: '0.08em',
                        padding: '3px 8px',
                        borderRadius: '4px',
                        background: 'rgba(16,255,96,0.15)',
                        color: 'var(--neon-green)',
                      }}
                    >
                      UTTAGEN
                    </span>
                  </div>
                ))}
              </div>

              {/* Tournament info cards below the player list */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
                <div
                  style={{
                    background: 'rgba(18, 22, 28, 0.85)',
                    border: '1px solid rgba(16, 255, 96, 0.3)',
                    borderRadius: '14px',
                    padding: '18px 20px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <Trophy size={18} className="text-neon" />
                    <h4 style={{ color: '#fff', margin: 0, fontSize: '16px', fontWeight: 800 }}>Seniorklass (Futsal Boys)</h4>
                  </div>
                  <p style={{ color: 'var(--silver)', fontSize: '13.5px', lineHeight: 1.5, margin: 0 }}>
                    Söndagen den 3 januari 2027 i Kastellegårdshallen. Gruppspel följt av A- och B-slutspel med medaljer till topplagen.
                  </p>
                </div>

                <div
                  style={{
                    background: 'rgba(18, 22, 28, 0.85)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '14px',
                    padding: '18px 20px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <Calendar size={18} className="text-neon" />
                    <h4 style={{ color: '#fff', margin: 0, fontSize: '16px', fontWeight: 800 }}>Klasser & Anmälan</h4>
                  </div>
                  <p style={{ color: 'var(--silver)', fontSize: '13.5px', lineHeight: 1.5, margin: 0 }}>
                    Juniorer (födda 2008 el senare) spelar lördag 2 jan. Sista anmälningsdag är 9 december 2026 via ProCup.
                  </p>
                </div>

                <div
                  style={{
                    background: 'rgba(18, 22, 28, 0.85)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '14px',
                    padding: '18px 20px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <Users size={18} className="text-neon" />
                    <h4 style={{ color: '#fff', margin: 0, fontSize: '16px', fontWeight: 800 }}>Truppstatus</h4>
                  </div>
                  <p style={{ color: 'var(--silver)', fontSize: '13.5px', lineHeight: 1.5, margin: 0 }}>
                    Truppen och kedjeuppställningen med {ytterbyCupRegistered.length} spelare är spikad inför söndagen den 3 januari i Kastellegårdshallen!
                  </p>
                </div>
              </div>
            </div>
          )}

          {currentCup.slug === 'tossecupen' && (
            <div style={{ marginTop: '36px', borderTop: '1px solid var(--border-subtle)', paddingTop: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', color: '#fff', margin: 0 }}>
                    TURNERINGSINFO & <span className="text-neon">TÖSSE IF</span>
                  </h3>
                  <span style={{ fontSize: '13px', color: 'var(--silver-dim)' }}>
                    Traditionsenliga Tössecupen i Karlbergs idrottshall i Åmål – herrseniorer spelar söndag 31 januari.
                  </span>
                </div>

                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    padding: '4px 10px',
                    borderRadius: '6px',
                    background: 'rgba(255, 215, 0, 0.15)',
                    color: '#ffd700',
                    border: '1px solid rgba(255, 215, 0, 0.4)',
                  }}
                >
                  ★ HERRSENIORER SÖN 31 JAN
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
                <div
                  style={{
                    background: 'rgba(18, 22, 28, 0.85)',
                    border: '1px solid rgba(16, 255, 96, 0.3)',
                    borderRadius: '14px',
                    padding: '18px 20px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <Trophy size={18} className="text-neon" />
                    <h4 style={{ color: '#fff', margin: 0, fontSize: '16px', fontWeight: 800 }}>Herrseniorklass (Söndag)</h4>
                  </div>
                  <p style={{ color: 'var(--silver)', fontSize: '13.5px', lineHeight: 1.5, margin: 0 }}>
                    Spelas söndagen den 31 januari 2027 i Karlbergs idrottshall, uppdelat på lägre och högre divisioner/futsallag.
                  </p>
                </div>

                <div
                  style={{
                    background: 'rgba(18, 22, 28, 0.85)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '14px',
                    padding: '18px 20px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <ShieldCheck size={18} className="text-neon" />
                    <h4 style={{ color: '#fff', margin: 0, fontSize: '16px', fontWeight: 800 }}>SvFF Futsalregler</h4>
                  </div>
                  <p style={{ color: 'var(--silver)', fontSize: '13.5px', lineHeight: 1.5, margin: 0 }}>
                    Turneringen spelas helt enligt Svenska Fotbollförbundets futsalregler. Lördagen vigs åt juniorer och damer.
                  </p>
                </div>

                <div
                  style={{
                    background: 'rgba(18, 22, 28, 0.85)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '14px',
                    padding: '18px 20px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <Users size={18} className="text-neon" />
                    <h4 style={{ color: '#fff', margin: 0, fontSize: '16px', fontWeight: 800 }}>Trupp & Uttagning</h4>
                  </div>
                  <p style={{ color: 'var(--silver)', fontSize: '13.5px', lineHeight: 1.5, margin: 0 }}>
                    Truppen till Tössecupen tas ut och kungörs i mitten av januari efter att de inledande januari-aktiviteterna summerats.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Dots Indicator at Bottom */}
          <div className="cup-carousel-dots" aria-label="Indikator för cuper">
            {featuredCups.map((cup, idx) => (
              <button
                key={cup.id}
                type="button"
                className={`cup-carousel-dot ${idx === currentCupIndex ? 'is-active' : ''}`}
                onClick={() => setCurrentCupIndex(idx)}
                aria-label={`Visa ${cup.shortName}`}
                title={cup.shortName}
              />
            ))}
          </div>
        </section>

        {/* ==================================================================
            2. VINTERSCHEMA & SPELPROGRAM: NOV, DEC & JAN
           ================================================================== */}
        <section className="schedule-section">
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '12px' }}>
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: 'var(--neon-green)',
                    fontSize: '12px',
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    marginBottom: '6px',
                  }}
                >
                  <Calendar size={15} />
                  <span>FRÅN IDAG ({todayLabel.toUpperCase()}) & FRAMÅT • {allUpcomingSchedule.length} KOMMANDE</span>
                </div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(30px, 4.5vw, 44px)', color: '#fff', margin: 0 }}>
                  VINTERSÄSONGEN <span className="text-neon">2026 / 2027</span>
                </h2>
              </div>

              {/* Filter Tabs (shows counts for upcoming events from today forward) */}
              <div className="schedule-filter-tabs">
                <button
                  type="button"
                  onClick={() => {
                    setScheduleFilter('ALL');
                    setShowAllUpcomingSchedule(false);
                  }}
                  className={`schedule-tab ${scheduleFilter === 'ALL' ? 'is-active' : ''}`}
                >
                  Alla ({allUpcomingSchedule.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setScheduleFilter('TRÄNING');
                    setShowAllUpcomingSchedule(false);
                  }}
                  className={`schedule-tab ${scheduleFilter === 'TRÄNING' ? 'is-active' : ''}`}
                >
                  Träningar ({allUpcomingSchedule.filter((e) => e.type === 'TRÄNING').length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setScheduleFilter('MATCH');
                    setShowAllUpcomingSchedule(false);
                  }}
                  className={`schedule-tab ${scheduleFilter === 'MATCH' ? 'is-active' : ''}`}
                >
                  Träningsmatcher ({allUpcomingSchedule.filter((e) => e.type === 'MATCH').length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setScheduleFilter('CUP');
                    setShowAllUpcomingSchedule(false);
                  }}
                  className={`schedule-tab ${scheduleFilter === 'CUP' ? 'is-active' : ''}`}
                >
                  Cuper ({allUpcomingSchedule.filter((e) => e.type === 'CUP').length})
                </button>
              </div>
            </div>

            <p style={{ color: 'var(--silver-dim)', fontSize: '15px', margin: '0 0 16px', lineHeight: 1.6 }}>
              Schemat visar tydligt kommande aktiviteter från och med idag ({todayLabel}) och framåt. Öppna tidigare tider ovanför listan eller visa fler framåt nedanför.
            </p>

            {/* Quick Summary Pill Bar */}
            <div className="schedule-summary-bar">
              <div className="schedule-summary-item">
                <ShieldCheck size={17} className="text-neon" />
                <span><strong>Senaste match:</strong> 13 dec mot Herrestads IF (8–4)</span>
              </div>
              <div className="schedule-summary-item">
                <Trophy size={17} style={{ color: '#ffd700' }} />
                <span><strong>Kommande cuper:</strong> 19 dec (Färgelanda), 28 dec (MellandagsCupen), 3 jan (Ytterby), 31 jan (Tösse)</span>
              </div>
            </div>
          </div>

          {/* Upcoming Schedule Events (from today forward, 5 initially + View More) */}
          {/* TOP BAR: Open/Close Past Schedule History ABOVE today-forward list */}
          {filteredPastSchedule.length > 0 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px',
                marginBottom: showPastSchedule ? '16px' : '8px',
              }}
            >
              <button
                type="button"
                onClick={() => setShowPastSchedule((prev) => !prev)}
                className="btn btn--outline btn--sm"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}
              >
                <History size={15} />
                <span>
                  {showPastSchedule
                    ? `DÖLJ TIDIGARE TIDER (${filteredPastSchedule.length})`
                    : `VISA TIDIGARE TIDER (${filteredPastSchedule.length})`}
                </span>
                {showPastSchedule ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>

              {showPastSchedule && (
                <span style={{ fontSize: '12px', color: 'var(--silver-dim)' }}>
                  Visar {visiblePastSchedule.length} av {filteredPastSchedule.length} tidigare
                </span>
              )}
            </div>
          )}

          {/* Collapsible Past Schedule History (rendered ABOVE today) */}
          {showPastSchedule && filteredPastSchedule.length > 0 && (
            <div
              style={{
                marginBottom: '26px',
                paddingBottom: '22px',
                borderBottom: '1px dashed rgba(16, 255, 96, 0.35)',
              }}
            >
              {hasMorePastSchedule && (
                <div style={{ marginBottom: '14px' }}>
                  <button
                    type="button"
                    onClick={() => setShowAllPastSchedule((prev) => !prev)}
                    className="btn btn--outline btn--sm"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                  >
                    <span>
                      {showAllPastSchedule
                        ? 'DÖLJ ÄLDRE TIDER'
                        : `VISA ÄLDRE TIDER (+${filteredPastSchedule.length - INITIAL_UPCOMING_LIMIT})`}
                    </span>
                    {showAllPastSchedule ? <ChevronDown size={15} /> : <ChevronUp size={15} />}
                  </button>
                </div>
              )}

              <div className="schedule-grid" style={{ marginTop: 0 }}>
                {visiblePastSchedule.map((ev) => renderScheduleCard(ev, true))}
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginTop: '20px',
                  color: 'var(--neon-green)',
                  fontSize: '12px',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                <Calendar size={14} />
                <span>FRÅN IDAG ({todayLabel.toUpperCase()}) & FRAMÅT</span>
              </div>
            </div>
          )}

          {/* Upcoming Schedule Events (from today forward, 5 initially + View More below) */}
          {visibleUpcomingSchedule.length > 0 ? (
            <div className="schedule-grid">
              {visibleUpcomingSchedule.map((ev) => renderScheduleCard(ev, false))}
            </div>
          ) : (
            <div
              style={{
                padding: '32px 24px',
                textAlign: 'center',
                borderRadius: '14px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--silver-dim)',
                fontSize: '15px',
                marginTop: '20px',
              }}
            >
              Inga kommande aktiviteter i denna kategori från och med idag ({todayLabel}).
            </div>
          )}

          {/* BOTTOM BAR: View More Forward (>5 upcoming) */}
          {filteredUpcomingSchedule.length > 0 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px',
                marginTop: '20px',
                paddingTop: '16px',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div>
                {hasMoreUpcomingSchedule && (
                  <button
                    type="button"
                    onClick={() => setShowAllUpcomingSchedule((prev) => !prev)}
                    className="btn btn--neon btn--sm"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                  >
                    <span>
                      {showAllUpcomingSchedule
                        ? 'VISA FÄRRE'
                        : `VISA FLER FRAMÅT (+${filteredUpcomingSchedule.length - INITIAL_UPCOMING_LIMIT})`}
                    </span>
                    {showAllUpcomingSchedule ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </button>
                )}
              </div>

              <span style={{ fontSize: '13px', color: 'var(--silver-dim)' }}>
                Visar {visibleUpcomingSchedule.length} av {filteredUpcomingSchedule.length} kommande
              </span>
            </div>
          )}
        </section>

        {/* ==================================================================
            3. KOMMANDE TRÄNINGSMATCH: FUTSAL BOYS VS TIF (MED MATCHBANNERS)
           ================================================================== */}
        <div className="matchup-banner-card">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '30px',
              background: 'rgba(16, 255, 96, 0.15)',
              color: 'var(--neon-green)',
              border: '1px solid var(--neon-green-glow)',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.08em',
              marginBottom: '20px',
            }}
          >
            <Clock size={14} />
            <span>{upcomingMatch.status} • {upcomingMatch.competition}</span>
          </div>

          {/* Match / Cup Banners Showcase */}
          {(upcomingMatch.bannerImage || upcomingMatch.posterImage) && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: upcomingMatch.posterImage ? 'minmax(0, 2.1fr) minmax(200px, 0.9fr)' : '1fr',
                gap: '16px',
                marginBottom: '28px',
                alignItems: 'stretch',
              }}
            >
              {upcomingMatch.bannerImage && (
                <Link
                  to="/schema/fargelanda-cup"
                  style={{
                    display: 'block',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid rgba(16, 255, 96, 0.45)',
                    boxShadow: '0 14px 36px rgba(0, 0, 0, 0.65), 0 0 24px rgba(16, 255, 96, 0.16)',
                  }}
                >
                  <img
                    src={upcomingMatch.bannerImage}
                    alt={`${upcomingMatch.homeTeam} vs ${upcomingMatch.awayTeam}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      maxHeight: '360px',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                    loading="lazy"
                  />
                </Link>
              )}

              {upcomingMatch.posterImage && (
                <Link
                  to="/matcher/match-tif-polhem"
                  style={{
                    display: 'block',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid rgba(255, 215, 0, 0.45)',
                    boxShadow: '0 14px 36px rgba(0, 0, 0, 0.65)',
                  }}
                >
                  <img
                    src={upcomingMatch.posterImage}
                    alt={`${upcomingMatch.homeTeam} vs ${upcomingMatch.awayTeam} Matchaffisch`}
                    style={{
                      width: '100%',
                      height: '100%',
                      maxHeight: '360px',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                      display: 'block',
                    }}
                    loading="lazy"
                  />
                </Link>
              )}
            </div>
          )}

          <div className="matchup-banner-grid">
            {/* Teams Matchup */}
            <div className="matchup-banner-teams">
              <div style={{ textAlign: 'center', flex: 1, minWidth: 0 }}>
                {upcomingMatch.homeTeam.includes('FUTSAL BOYS') ? (
                  <img
                    src={siteConfig.logoUrl}
                    alt={upcomingMatch.homeTeam}
                    style={{ width: '70px', height: '70px', objectFit: 'contain', margin: '0 auto 10px', filter: 'drop-shadow(0 0 12px rgba(16,255,96,0.3))' }}
                  />
                ) : upcomingMatch.homeLogo ? (
                  <img
                    src={upcomingMatch.homeLogo}
                    alt={upcomingMatch.homeTeam}
                    style={{ width: '70px', height: '70px', objectFit: 'contain', margin: '0 auto 10px' }}
                  />
                ) : (
                  <div
                    style={{
                      width: '70px',
                      height: '70px',
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 10px',
                      fontFamily: 'var(--font-display)',
                      fontSize: '18px',
                      color: 'var(--silver)',
                      fontWeight: 700,
                    }}
                  >
                    {upcomingMatch.homeTeam.substring(0, 4)}
                  </div>
                )}
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px, 3.5vw, 26px)', color: '#fff', margin: 0 }}>
                  {upcomingMatch.homeTeam}
                </h3>
                <span style={{ fontSize: '11px', color: 'var(--neon-green)', fontWeight: 700, letterSpacing: '0.1em' }}>
                  HEMMALAG
                </span>
              </div>

              <div style={{ textAlign: 'center', padding: '0 8px' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '32px', color: 'var(--silver-dim)' }}>
                  VS
                </span>
              </div>

              <div style={{ textAlign: 'center', flex: 1, minWidth: 0 }}>
                {upcomingMatch.awayTeam.includes('FUTSAL BOYS') ? (
                  <img
                    src={siteConfig.logoUrl}
                    alt={upcomingMatch.awayTeam}
                    style={{ width: '70px', height: '70px', objectFit: 'contain', margin: '0 auto 10px', filter: 'drop-shadow(0 0 12px rgba(16,255,96,0.3))' }}
                  />
                ) : upcomingMatch.awayLogo ? (
                  <img
                    src={upcomingMatch.awayLogo}
                    alt={upcomingMatch.awayTeam}
                    style={{ width: '70px', height: '70px', objectFit: 'contain', margin: '0 auto 10px', filter: 'drop-shadow(0 0 10px rgba(255,215,0,0.25))' }}
                  />
                ) : (
                  <div
                    style={{
                      width: '70px',
                      height: '70px',
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 10px',
                      fontFamily: 'var(--font-display)',
                      fontSize: '18px',
                      color: 'var(--silver)',
                      fontWeight: 700,
                    }}
                  >
                    {upcomingMatch.awayTeam.substring(0, 4)}
                  </div>
                )}
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px, 3.5vw, 26px)', color: '#fff', margin: 0 }}>
                  {upcomingMatch.awayTeam}
                </h3>
                <span style={{ fontSize: '11px', color: 'var(--silver-dim)', fontWeight: 700, letterSpacing: '0.1em' }}>
                  BORTALAG
                </span>
              </div>
            </div>

            {/* Date, Time & Venue */}
            <div className="matchup-banner-meta">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Calendar size={20} className="text-neon" />
                <div>
                  <strong style={{ color: '#fff', display: 'block', fontSize: '15px' }}>{upcomingMatch.date}</strong>
                  <span style={{ color: 'var(--silver-dim)', fontSize: '13px' }}>Matchtid: {upcomingMatch.time}</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <MapPin size={20} className="text-neon" />
                <div>
                  <strong style={{ color: '#fff', display: 'block', fontSize: '15px' }}>{upcomingMatch.venue}</strong>
                  <span style={{ color: 'var(--silver-dim)', fontSize: '13px' }}>{fargelandaCupSquad.length} uttagna krigare redo för Färgelanda Futsal Cup!</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--silver-dim)', fontSize: '12.5px', marginTop: '2px' }}>
                <ShieldCheck size={16} className="text-neon" />
                <span>Kommande cuper: Färgelanda (19 dec), MellandagsCupen (28 dec), Ytterby (3 jan), Tösse (31 jan)</span>
              </div>

              <div className="match-action-btns" style={{ marginTop: '6px' }}>
                <Link
                  to="/schema/fargelanda-cup"
                  className="btn btn--neon btn--sm"
                >
                  <span>CUPINFO & TRUPPEN</span>
                  <ChevronRight size={16} />
                </Link>

                <Link
                  to="/matcher/match-herrestad"
                  className="btn btn--outline btn--sm"
                  style={{ borderColor: 'rgba(255,255,255,0.2)' }}
                >
                  <span>SENASTE RESULTAT (8–4 MOT HERRESTAD)</span>
                  <ChevronRight size={14} />
                </Link>

                <Link
                  to="/blogg/fargelanda-cup-halsning-stjarnor"
                  className="btn btn--outline btn--sm"
                >
                  <span>STJÄRNHÄLSNINGAR INFÖR CUPEN</span>
                  <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ==================================================================
            4. MATCHER: SENASTE 2 INNAN + KOMMANDE FRÅN IDAG & FRAMÅT
           ================================================================== */}
        <div style={{ marginBottom: '64px' }}>
          <div style={{ marginBottom: '24px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--neon-green)',
                fontSize: '12px',
                fontWeight: 800,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '6px',
              }}
            >
              <Calendar size={15} />
              <span>SENASTE {Math.min(INITIAL_MATCHES_WINDOW, pastMatchesList.length)} SPELADE & KOMMANDE FRAMÅT</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', color: '#fff', margin: 0 }}>
              KOMMANDE <span className="text-neon">MATCHER</span> & RESULTAT
            </h2>
            <p style={{ color: 'var(--silver-dim)', fontSize: '14px', marginTop: '6px' }}>
              Visar de senaste {INITIAL_MATCHES_WINDOW} spelade matcherna och kommande matcher från och med idag ({todayLabel}). Öppna äldre resultat högst upp eller visa fler framåt nedanför.
            </p>
          </div>

          {/* TOP BAR: Open/Close Older Past Matches ABOVE the 2 most recent past matches */}
          {hasMorePastMatches && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px',
                marginBottom: '16px',
              }}
            >
              <button
                type="button"
                onClick={() => setShowAllPastMatches((prev) => !prev)}
                className="btn btn--outline btn--sm"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}
              >
                <History size={15} />
                <span>
                  {showAllPastMatches
                    ? 'DÖLJ TIDIGARE MATCHER'
                    : `VISA TIDIGARE MATCHER (+${pastMatchesList.length - INITIAL_MATCHES_WINDOW})`}
                </span>
                {showAllPastMatches ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
              </button>

              <span style={{ fontSize: '12px', color: 'var(--silver-dim)' }}>
                Visar {visiblePastMatches.length} av {pastMatchesList.length} spelade
              </span>
            </div>
          )}

          {/* Always visible: Recent Past Matches (2 by default, all when expanded) */}
          {visiblePastMatches.length > 0 && (
            <div style={{ marginBottom: '22px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {visiblePastMatches.map((m) => renderMatchCard(m, true))}
              </div>
            </div>
          )}

          {/* Timeline Divider: Today & Forward */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 0 14px',
              borderTop: '1px dashed rgba(16, 255, 96, 0.35)',
              color: 'var(--neon-green)',
              fontSize: '12px',
              fontWeight: 800,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            <Calendar size={14} />
            <span>FRÅN IDAG ({todayLabel.toUpperCase()}) & FRAMÅT • {upcomingMatchesList.length} KOMMANDE</span>
          </div>

          {/* Upcoming Matches (today forward, 2 initially + View More below) */}
          {visibleUpcomingMatches.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {visibleUpcomingMatches.map((m) => renderMatchCard(m, false))}
            </div>
          ) : (
            <div
              style={{
                padding: '28px 24px',
                textAlign: 'center',
                borderRadius: '14px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--silver-dim)',
                fontSize: '14px',
              }}
            >
              Inga kommande matcher planerade från och med idag ({todayLabel}).
            </div>
          )}

          {/* BOTTOM BAR: View more forward matches (>2 upcoming) */}
          {upcomingMatchesList.length > 0 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px',
                marginTop: '20px',
                paddingTop: '16px',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div>
                {hasMoreUpcomingMatches && (
                  <button
                    type="button"
                    onClick={() => setShowAllUpcomingMatches((prev) => !prev)}
                    className="btn btn--neon btn--sm"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                  >
                    <span>
                      {showAllUpcomingMatches
                        ? 'VISA FÄRRE'
                        : `VISA FLER FRAMÅT (+${upcomingMatchesList.length - INITIAL_MATCHES_WINDOW})`}
                    </span>
                    {showAllUpcomingMatches ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </button>
                )}
              </div>

              <span style={{ fontSize: '13px', color: 'var(--silver-dim)' }}>
                Visar {visibleUpcomingMatches.length} av {upcomingMatchesList.length} kommande
              </span>
            </div>
          )}
        </div>

        {/* ==================================================================
            5. MATCH REPORTS & NEWS
           ================================================================== */}
        <div>
          <div style={{ marginBottom: '28px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', color: '#fff', margin: 0 }}>
              MATCHRAPPORTER & <span className="text-neon">NYHETER</span>
            </h2>
            <p style={{ color: 'var(--silver-dim)', fontSize: '14px' }}>
              Läs utförliga rapporter och analyser från lagets matcher och förberedelser.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            {clubNewsList.map((news) => (
              <Link
                key={news.id}
                to={`/blogg/${news.id}`}
                className="blog-card"
              >
                <div className="blog-card-img-wrap">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="blog-card-img"
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span className="blog-tag blog-tag--neon">{news.category}</span>
                  <span style={{ fontSize: '13px', color: 'var(--silver-dim)', fontWeight: 500 }}>{news.date}</span>
                </div>

                <h3 className="blog-card-title">
                  {news.title}
                </h3>

                <p style={{ color: 'var(--silver-dim)', fontSize: '14px', lineHeight: 1.65, marginBottom: '22px', flex: 1 }}>
                  {news.summary}
                </p>

                <div className="blog-card-cta">
                  <span>LÄS HELA ARTIKELN</span>
                  <ChevronRight size={15} className="blog-card-arrow" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};