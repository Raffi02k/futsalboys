import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  MapPin,
  Flame,
  ArrowRight,
  ShoppingBag,
  ChevronDown,
  ChevronUp,
  History,
} from 'lucide-react';
import {
  upcomingMatch,
  clubNewsList,
  winterSchedule,
  partitionScheduleByDate,
  ScheduleEvent,
} from '../content/futsalData';
import { siteConfig } from '../content/siteContent';

const INITIAL_UPCOMING_LIMIT = 5;

export const MatchAndNewsSection: React.FC = () => {
  const [showAllUpcoming, setShowAllUpcoming] = useState(false);
  const [showPastEvents, setShowPastEvents] = useState(false);
  const [showAllPastEvents, setShowAllPastEvents] = useState(false);

  const { todayIso, todayLabel, upcoming, past } = useMemo(
    () => partitionScheduleByDate(winterSchedule),
    []
  );

  const visibleUpcoming = showAllUpcoming
    ? upcoming
    : upcoming.slice(0, INITIAL_UPCOMING_LIMIT);
  const hasMoreUpcoming = upcoming.length > INITIAL_UPCOMING_LIMIT;

  const visiblePast = showAllPastEvents
    ? past
    : past.slice(-INITIAL_UPCOMING_LIMIT);
  const hasMorePast = past.length > INITIAL_UPCOMING_LIMIT;

  const renderMiniScheduleCard = (item: ScheduleEvent, isPast: boolean) => {
    const [dayNum, monthStr] = item.date.split(' ');
    const isToday = item.isoDate === todayIso;

    return (
      <Link
        to={`/schema/${item.slug}`}
        key={item.id}
        className="winter-schedule-mini-card"
        style={{
          textDecoration: 'none',
          color: 'inherit',
          opacity: isPast ? 0.72 : 1,
          borderColor: isToday ? 'var(--neon-green)' : undefined,
        }}
      >
        <div className="mini-card__date">
          <span className="mini-card__day">{dayNum}</span>
          <span className="mini-card__month">{monthStr}</span>
        </div>

        <div className="mini-card__info">
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            <span
              className={`mini-card__badge ${
                item.type === 'TRÄNING'
                  ? 'mini-card__badge--traning'
                  : item.type === 'MATCH'
                  ? 'mini-card__badge--match'
                  : 'mini-card__badge--cup'
              }`}
            >
              {item.type === 'TRÄNING' ? 'TRÄNING' : item.type === 'MATCH' ? 'MATCH' : 'CUP • HELDAG'}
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
            {isPast && (
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  padding: '2px 6px',
                  borderRadius: '4px',
                  background: 'rgba(255, 255, 255, 0.08)',
                  color: 'var(--silver-dim)',
                  letterSpacing: '0.05em',
                }}
              >
                GENOMFÖRD
              </span>
            )}
          </div>
          <h4 className="mini-card__title" title={item.title}>
            {item.title}
          </h4>
          <div className="mini-card__meta">
            <span className="mini-card__meta-item">
              <Clock size={12} className="text-neon" />
              {item.time}
            </span>
            <span className="mini-card__meta-item">
              <MapPin size={12} className="text-neon" />
              {item.venue}
            </span>
          </div>
        </div>
      </Link>
    );
  };
  return (
    <section className="section section--darker" id="matcher">
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 48px' }}>
          <h2 className="section-title">
            NÄSTA MATCH & <span className="text-neon">KLUBBNYTT</span>
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Håll koll på säsongens spelschema, träningsmatcher och läs de senaste nyheterna och rapporterna.
          </p>
        </div>

        {/* 2-Column Grid: Upcoming Match vs Club News */}
        <div className="match-news-grid">
          {/* Card 1: UPCOMING MATCH */}
          <div className="sport-card">
            <div className="sport-card__header-tag">
              <Calendar size={16} />
              <span>NÄSTA MATCH</span>
            </div>

            <div className="match-card__content">
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '13px',
                  letterSpacing: '0.15em',
                  color: 'var(--neon-green)',
                  textTransform: 'uppercase',
                }}
              >
                {upcomingMatch.competition}
              </span>

              {/* Official Match / Event Banner Graphic */}
              {upcomingMatch.bannerImage && (
                <Link
                  to="/schema/fargelanda-cup"
                  style={{
                    display: 'block',
                    width: '100%',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    border: '1px solid rgba(16, 255, 96, 0.45)',
                    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.55), 0 0 20px rgba(16, 255, 96, 0.14)',
                    marginTop: '12px',
                    marginBottom: '6px',
                  }}
                >
                  <img
                    src={upcomingMatch.bannerImage}
                    alt={`${upcomingMatch.homeTeam} vs ${upcomingMatch.awayTeam}`}
                    style={{ width: '100%', maxHeight: '220px', display: 'block', objectFit: 'cover' }}
                    loading="lazy"
                  />
                </Link>
              )}

              {/* Match Fixture Teams */}
              <div className="match-fixture-box">
                <div className="match-team">
                  {upcomingMatch.homeTeam.includes('FUTSAL BOYS') ? (
                    <img
                      src={siteConfig.logoUrl}
                      alt={upcomingMatch.homeTeam}
                      className="match-team__logo"
                    />
                  ) : upcomingMatch.homeLogo ? (
                    <img
                      src={upcomingMatch.homeLogo}
                      alt={upcomingMatch.homeTeam}
                      className="match-team__logo"
                    />
                  ) : (
                    <div className="match-team__circle" style={{ fontSize: '11px', letterSpacing: '0.05em' }}>
                      {upcomingMatch.homeTeam.substring(0, 4)}
                    </div>
                  )}
                  <span className="match-team__name">{upcomingMatch.homeTeam}</span>
                </div>

                <div className="match-vs">VS</div>

                <div className="match-team">
                  {upcomingMatch.awayTeam.includes('FUTSAL BOYS') ? (
                    <img
                      src={siteConfig.logoUrl}
                      alt={upcomingMatch.awayTeam}
                      className="match-team__logo"
                    />
                  ) : upcomingMatch.awayLogo ? (
                    <img
                      src={upcomingMatch.awayLogo}
                      alt={upcomingMatch.awayTeam}
                      className="match-team__logo"
                    />
                  ) : (
                    <div className="match-team__circle" style={{ fontSize: '11px', letterSpacing: '0.05em' }}>
                      {upcomingMatch.awayTeam.substring(0, 4)}
                    </div>
                  )}
                  <span className="match-team__name">{upcomingMatch.awayTeam}</span>
                </div>
              </div>

              {/* Date, Time, Venue */}
              <div className="match-details-row">
                <div className="match-detail-pill">
                  <Calendar size={16} className="text-neon" />
                  <span>{upcomingMatch.date}</span>
                </div>
                <div className="match-detail-pill">
                  <Clock size={16} className="text-neon" />
                  <span>{upcomingMatch.time}</span>
                </div>
                <div className="match-detail-pill">
                  <MapPin size={16} className="text-neon" />
                  <span>{upcomingMatch.venue}</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', width: '100%', flexWrap: 'wrap', justifyContent: 'center', margin: '0 auto' }}>
                <Link
                  to="/matcher/match-herrestad"
                  className="btn btn--neon"
                  style={{ flex: '1 1 auto', justifyContent: 'center', whiteSpace: 'nowrap', padding: '12px 18px', fontSize: '13.5px' }}
                >
                  MATCHCENTER (HERRESTAD)
                </Link>
                <Link
                  to="/matcher/match-tif-polhem"
                  className="btn btn--outline"
                  style={{ flex: '1 1 auto', justifyContent: 'center', whiteSpace: 'nowrap', padding: '12px 18px', fontSize: '13.5px' }}
                >
                  SENASTE RESULTAT (3–7)
                </Link>
              </div>
            </div>
          </div>

          {/* Card 2: CLUB NEWS / BLOG ARTICLES */}
          <div className="sport-card news-card">
            <div className="sport-card__header-tag">
              <Flame size={16} />
              <span>SENASTE NYTT</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
              <div>
                {clubNewsList.slice(0, 3).map((news) => (
                  <Link
                    key={news.id}
                    to={`/blogg/${news.id}`}
                    className="news-item"
                    style={{ textDecoration: 'none', color: 'inherit', display: 'flex' }}
                    title={`Läs artikel: ${news.title}`}
                  >
                    <img src={news.image} alt={news.title} className="news-thumb" loading="lazy" />
                    <div style={{ flex: 1 }}>
                      <div className="news-category">{news.category}</div>
                      <h3 className="news-title">{news.title}</h3>
                      <div className="news-date">
                        {news.date} • {news.readTime}
                      </div>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          color: 'var(--neon-green)',
                          fontSize: '13px',
                          fontWeight: 700,
                          marginTop: '6px',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          fontFamily: 'var(--font-display)',
                        }}
                      >
                        <span>LÄS HELA ARTIKELN</span>
                        <ArrowRight size={13} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Club Shop / Merch Teaser */}
              <div
                style={{
                  padding: '20px 24px',
                  background: 'rgba(16, 255, 96, 0.05)',
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '8px',
                      background: 'var(--neon-green-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--neon-green)',
                    }}
                  >
                    <ShoppingBag size={20} />
                  </div>
                  <div>
                    <h4
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '18px',
                        color: '#ffffff',
                        margin: 0,
                      }}
                    >
                      OFFICIELLT MATCHSTÄLL
                    </h4>
                    <span style={{ fontSize: '12px', color: 'var(--silver-dim)' }}>
                      Matchtröjor & kläder i klubbfärgerna
                    </span>
                  </div>
                </div>

                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline btn--sm"
                >
                  <span>BESTÄLL VIA DM</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ==================================================================
            HOMEPAGE WINTER SCHEDULE OVERVIEW (FRÅN IDAG & FRAMÅT)
           ================================================================== */}
        <div className="winter-schedule-strip">
          <div className="winter-schedule-strip__header">
            <div>
              <span className="winter-schedule-strip__tag">
                <Calendar size={14} />
                FRÅN IDAG ({todayLabel.toUpperCase()}) & FRAMÅT • {upcoming.length} KOMMANDE
              </span>
              <h3 className="winter-schedule-strip__title">
                SPELPROGRAM <span className="text-neon">2026 / 2027</span>
              </h3>
              <p className="winter-schedule-strip__subtitle">
                Visar schemat från och med idag ({todayLabel}) och framåt. Öppna tidigare tider ovanför listan eller visa fler framåt nedanför.
              </p>
            </div>

            <Link to="/matcher" className="btn btn--neon btn--sm">
              <span>SE FULLSTÄNDIGT SCHEMA</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          {/* TOP BAR: Open/Close Past Events ABOVE today-forward schedule */}
          {past.length > 0 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px',
                marginBottom: '18px',
              }}
            >
              <button
                type="button"
                onClick={() => setShowPastEvents((prev) => !prev)}
                className="btn btn--outline btn--sm"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}
              >
                <History size={14} />
                <span>
                  {showPastEvents
                    ? `DÖLJ TIDIGARE TIDER (${past.length})`
                    : `VISA TIDIGARE TIDER (${past.length})`}
                </span>
                {showPastEvents ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>

              {showPastEvents && (
                <span style={{ fontSize: '12px', color: 'var(--silver-dim)' }}>
                  Visar {visiblePast.length} av {past.length} tidigare
                </span>
              )}
            </div>
          )}

          {/* Collapsible Past Events Drawer ABOVE today */}
          {showPastEvents && past.length > 0 && (
            <div
              style={{
                marginBottom: '22px',
                paddingBottom: '20px',
                borderBottom: '1px dashed rgba(16, 255, 96, 0.35)',
              }}
            >
              {hasMorePast && (
                <div style={{ marginBottom: '14px' }}>
                  <button
                    type="button"
                    onClick={() => setShowAllPastEvents((prev) => !prev)}
                    className="btn btn--outline btn--sm"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                  >
                    <span>
                      {showAllPastEvents
                        ? 'DÖLJ ÄLDRE TIDER'
                        : `VISA ÄLDRE TIDER (+${past.length - INITIAL_UPCOMING_LIMIT})`}
                    </span>
                    {showAllPastEvents ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
                  </button>
                </div>
              )}

              <div className="winter-schedule-strip__grid">
                {visiblePast.map((item) => renderMiniScheduleCard(item, true))}
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginTop: '18px',
                  color: 'var(--neon-green)',
                  fontSize: '11.5px',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                <Calendar size={13} />
                <span>FRÅN IDAG ({todayLabel.toUpperCase()}) & FRAMÅT</span>
              </div>
            </div>
          )}

          {visibleUpcoming.length > 0 ? (
            <div className="winter-schedule-strip__grid">
              {visibleUpcoming.map((item) => renderMiniScheduleCard(item, false))}
            </div>
          ) : (
            <div
              style={{
                padding: '24px',
                textAlign: 'center',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--silver-dim)',
                fontSize: '14px',
              }}
            >
              Inga kommande aktiviteter inlagda från och med idag ({todayLabel}).
            </div>
          )}

          {/* BOTTOM BAR: View more forward (>5 upcoming) */}
          {upcoming.length > 0 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px',
                marginTop: '18px',
                paddingTop: '16px',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div>
                {hasMoreUpcoming && (
                  <button
                    type="button"
                    onClick={() => setShowAllUpcoming((prev) => !prev)}
                    className="btn btn--neon btn--sm"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                  >
                    <span>
                      {showAllUpcoming
                        ? 'VISA FÄRRE'
                        : `VISA FLER FRAMÅT (+${upcoming.length - INITIAL_UPCOMING_LIMIT})`}
                    </span>
                    {showAllUpcoming ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </button>
                )}
              </div>

              <span style={{ fontSize: '12px', color: 'var(--silver-dim)' }}>
                Visar {visibleUpcoming.length} av {upcoming.length} kommande
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};