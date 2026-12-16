import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Calendar,
  Clock,
  MapPin,
  Flame,
  ShieldCheck,
  Trophy,
  ArrowLeft,
  ExternalLink,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Users,
  Navigation,
  Info,
  AlertTriangle,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { winterSchedule, ScheduleEvent, standardTrainingStructure } from '../content/futsalData';
import { fargelandaCupSquad, ytterbyCupRegistered } from './MatchesPage';
import { siteConfig } from '../content/siteContent';

export const ScheduleDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [matchFilter, setMatchFilter] = useState<'all' | 'futsalboys'>('all');

  // Find event by slug or id
  const currentIndex = winterSchedule.findIndex(
    (ev) => ev.slug === id || ev.id === id
  );

  const event: ScheduleEvent | undefined = winterSchedule[currentIndex];

  if (!event) {
    return (
      <div className="container" style={{ paddingTop: 'calc(var(--header-height) + 60px)', paddingBottom: '100px', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '36px', color: '#fff', marginBottom: '16px' }}>
          AKTIVITETEN HITTADES INTE
        </h1>
        <p style={{ color: 'var(--silver-dim)', marginBottom: '32px' }}>
          Den efterfrågade aktiviteten finns inte i schemat.
        </p>
        <Link to="/matcher" className="btn btn--neon">
          <ArrowLeft size={16} />
          <span>TILLBAKA TILL SPELSCHEMAT</span>
        </Link>
      </div>
    );
  }

  const prevEvent = currentIndex > 0 ? winterSchedule[currentIndex - 1] : null;
  const nextEvent = currentIndex < winterSchedule.length - 1 ? winterSchedule[currentIndex + 1] : null;

  return (
    <div className="schedule-detail-page" style={{ paddingTop: 'calc(var(--header-height) + 24px)', paddingBottom: '90px' }}>
      <PageMeta
        title={`${event.title} (${event.fullDate}) | ${siteConfig.projectName}`}
        description={`${event.title} med Futsal Boys den ${event.fullDate} kl ${event.time} i ${event.venue}. ${event.description}`}
        canonicalPath={`/schema/${event.slug}`}
      />

      <div className="container">
        {/* Back Link Breadcrumb */}
        <div style={{ marginBottom: '28px' }}>
          <button
            type="button"
            onClick={() => navigate('/matcher')}
            className="schedule-back-btn"
          >
            <ArrowLeft size={16} />
            <span>TILLBAKA TILL SPELSCHEMAT</span>
          </button>
        </div>

        {/* Hero Header Card */}
        <div className={`schedule-detail-hero schedule-detail-hero--${event.type.toLowerCase()}`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
            <span
              className={`schedule-badge ${event.type === 'TRÄNING'
                ? 'schedule-badge--traning'
                : event.type === 'MATCH'
                  ? 'schedule-badge--match'
                  : 'schedule-badge--cup'
                }`}
            >
              {event.type === 'TRÄNING' && <Flame size={13} />}
              {event.type === 'MATCH' && <ShieldCheck size={13} />}
              {event.type === 'CUP' && <Trophy size={13} />}
              <span>{event.type === 'MATCH' ? 'OFFICIELL TRÄNINGSMATCH' : event.type === 'CUP' ? 'CUP • HELDAG' : 'TRÄNINGSPASS'}</span>
            </span>

            <span style={{ fontSize: '13px', color: 'var(--silver-dim)', fontWeight: 600 }}>
              {event.dayOfWeek.toUpperCase()} • {event.date}
            </span>
          </div>

          <h1 className="schedule-detail-hero__title">
            {event.title}
          </h1>

          <p className="schedule-detail-hero__desc">
            {event.description}
          </p>

          {/* Important Notice / Alert (t.ex. tagg till Syltehallen) */}
          {event.importantNotice && (
            <div
              style={{
                background: 'linear-gradient(135deg, rgba(255, 180, 0, 0.18) 0%, rgba(0, 0, 0, 0.7) 100%)',
                border: '1.5px solid #ffb400',
                borderRadius: '14px',
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '14px',
                margin: '20px 0 24px',
                boxShadow: '0 8px 24px rgba(255, 180, 0, 0.2)',
              }}
            >
              <AlertTriangle size={24} style={{ color: '#ffb400', flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong style={{ color: '#ffb400', fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
                  VIKTIG INFORMATION TILL TRUPPEN
                </strong>
                <p style={{ margin: 0, color: '#ffffff', fontSize: '15px', lineHeight: 1.5, fontWeight: 600 }}>
                  {event.importantNotice}
                </p>
              </div>
            </div>
          )}

          {/* Event Poster / Match Banners */}
          {(event.image || event.posterImage) && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns:
                  event.image && event.posterImage
                    ? 'repeat(auto-fit, minmax(260px, 1fr))'
                    : '1fr',
                gap: '16px',
                margin: '24px 0 20px',
                alignItems: 'stretch',
              }}
            >
              {event.image && (
                <div
                  style={{
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid var(--border-neon)',
                    boxShadow: '0 12px 32px rgba(0,0,0,0.6)',
                    maxHeight: '400px',
                    background: '#090d12',
                  }}
                >
                  <img
                    src={event.image}
                    alt={event.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      maxHeight: event.image.endsWith('.png') ? '220px' : '400px',
                      objectFit: event.image.endsWith('.png') ? 'contain' : 'cover',
                      padding: event.image.endsWith('.png') ? '20px' : undefined,
                      display: 'block',
                    }}
                  />
                </div>
              )}

              {event.posterImage && (
                <div
                  style={{
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid rgba(255, 215, 0, 0.45)',
                    boxShadow: '0 12px 32px rgba(0,0,0,0.6)',
                    maxHeight: '400px',
                    background: '#090d12',
                  }}
                >
                  <img
                    src={event.posterImage}
                    alt={`${event.title} Affisch`}
                    style={{ width: '100%', height: '100%', maxHeight: '400px', objectFit: 'contain', display: 'block' }}
                  />
                </div>
              )}
            </div>
          )}

          {/* Quick Meta Pills */}
          <div className="schedule-meta-grid">
            <div className="schedule-meta-pill">
              <Calendar size={18} className="text-neon" />
              <div>
                <span className="schedule-meta-label">DATUM</span>
                <strong className="schedule-meta-value">{event.fullDate} ({event.dayOfWeek})</strong>
              </div>
            </div>

            <div className="schedule-meta-pill">
              <Clock size={18} className="text-neon" />
              <div>
                <span className="schedule-meta-label">TID</span>
                <strong className="schedule-meta-value">{event.time}</strong>
              </div>
            </div>

            <div className="schedule-meta-pill">
              <MapPin size={18} className="text-neon" />
              <div>
                <span className="schedule-meta-label">PLATS & ARENA</span>
                <strong className="schedule-meta-value">{event.venue}, {event.city}</strong>
              </div>
            </div>

            <div className="schedule-meta-pill">
              <Info size={18} className="text-neon" />
              <div>
                <span className="schedule-meta-label">SAMLING</span>
                <strong className="schedule-meta-value">{event.gatheringTime}</strong>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="match-action-btns" style={{ marginTop: '28px' }}>
            {event.type === 'MATCH' && (
              <Link
                to={`/matcher/${event.slug}`}
                className="btn btn--neon"
              >
                <span>FÖLJ RESULTAT & MATCHRAPPORT</span>
                <ChevronRight size={16} />
              </Link>
            )}

            <a
              href={event.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={event.type === 'MATCH' ? 'btn btn--outline' : 'btn btn--neon'}
            >
              <Navigation size={16} />
              <span>HITTA HIT (GOOGLE MAPS)</span>
            </a>

            {event.blogUrl && (
              <Link
                to={event.blogUrl}
                className="btn btn--outline"
                title="Läs om cupen i klubbens blogg"
              >
                <span>LÄS OM CUPEN I BLOGGEN</span>
                <ExternalLink size={16} />
              </Link>
            )}

            {event.proCupUrl && (
              <a
                href={event.proCupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                <span>SE PÅ PROCUP</span>
                <ExternalLink size={16} />
              </a>
            )}

            {event.externalUrl && (
              <a
                href={event.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                <span>OFFICIELL CUPSIDA</span>
                <ExternalLink size={16} />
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

        {/* Main Content Layout (2-Column) */}
        <div className="schedule-detail-grid">
          {/* Left Column: Details, Focus Areas, Timeline */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {/* About / Description Card */}
            <div className="schedule-info-box">
              <h2 className="schedule-info-box__title">
                OM <span className="text-neon">AKTIVITETEN</span>
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', color: 'var(--silver)', fontSize: '15px', lineHeight: 1.7 }}>
                {event.longDescription.map((p, idx) => (
                  <p key={idx} style={{ margin: 0 }}>
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* Cup Group Standings & Full Match Schedule */}
            {event.cupGroup && (() => {
              const { cupGroup } = event;
              const displayedMatches =
                matchFilter === 'futsalboys'
                  ? cupGroup.matches.filter((m) => m.involvesFutsalBoys)
                  : cupGroup.matches;

              const formatTeamLabel = (teamName: string, compact = false) =>
                teamName === cupGroup.registeredTeamName ? (
                  compact ? (
                    <span
                      title={teamName}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <strong style={{ color: 'var(--neon-green)' }}>Futsal Boys</strong>
                      {cupGroup.shortAlias && (
                        <span
                          style={{
                            fontSize: '10px',
                            fontWeight: 700,
                            color: 'rgba(16, 255, 96, 0.78)',
                          }}
                        >
                          ({cupGroup.shortAlias})
                        </span>
                      )}
                    </span>
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                      <strong style={{ color: 'var(--neon-green)' }}>{teamName}</strong>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 800,
                          letterSpacing: '0.06em',
                          padding: '2px 7px',
                          borderRadius: '4px',
                          background: 'rgba(16, 255, 96, 0.16)',
                          color: 'var(--neon-green)',
                          border: '1px solid rgba(16, 255, 96, 0.45)',
                        }}
                      >
                        FUTSAL BOYS
                      </span>
                    </span>
                  )
                ) : (
                  <span style={{ color: '#fff', whiteSpace: compact ? 'nowrap' : undefined }}>{teamName}</span>
                );

              return (
                <div className="schedule-info-box">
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
                    <div>
                      <h2 className="schedule-info-box__title" style={{ margin: 0 }}>
                        {cupGroup.division.toUpperCase()} •{' '}
                        <span className="text-neon">{cupGroup.groupName.toUpperCase()}</span>
                      </h2>
                      <span style={{ fontSize: '13px', color: 'var(--silver-dim)' }}>
                        Tabell och spelschema från ProCup • Futsal Boys spelar som{' '}
                        <strong style={{ color: '#fff' }}>{cupGroup.registeredTeamName}</strong>
                      </span>
                    </div>

                    <a
                      href={cupGroup.proCupGroupUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--neon btn--sm"
                    >
                      <span>LIVE PÅ PROCUP</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>

                  {/* Standings Table */}
                  <div
                    style={{
                      overflowX: 'auto',
                      borderRadius: '12px',
                      border: '1px solid var(--border-subtle)',
                      background: 'rgba(7, 9, 11, 0.72)',
                      marginBottom: '26px',
                    }}
                  >
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px', minWidth: '460px' }}>
                      <thead>
                        <tr
                          style={{
                            borderBottom: '1px solid var(--border-subtle)',
                            color: 'var(--silver-dim)',
                            fontSize: '11px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.08em',
                            textAlign: 'left',
                          }}
                        >
                          <th style={{ padding: '12px 14px' }}>Lag</th>
                          <th style={{ padding: '12px 8px', textAlign: 'center' }}>S</th>
                          <th style={{ padding: '12px 8px', textAlign: 'center' }}>V</th>
                          <th style={{ padding: '12px 8px', textAlign: 'center' }}>O</th>
                          <th style={{ padding: '12px 8px', textAlign: 'center' }}>F</th>
                          <th style={{ padding: '12px 8px', textAlign: 'center' }}>Mål</th>
                          <th style={{ padding: '12px 8px', textAlign: 'center' }}>+/-</th>
                          <th style={{ padding: '12px 14px', textAlign: 'center' }}>P</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cupGroup.teams.map((team, idx) => (
                          <tr
                            key={team.name}
                            style={{
                              borderBottom:
                                idx === cupGroup.teams.length - 1 ? 'none' : '1px solid rgba(255,255,255,0.06)',
                              background: team.isFutsalBoys ? 'rgba(16, 255, 96, 0.08)' : 'transparent',
                            }}
                          >
                            <td style={{ padding: '12px 14px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                <span style={{ color: 'var(--silver-dim)', fontSize: '12px', minWidth: '14px' }}>
                                  {idx + 1}.
                                </span>
                                {formatTeamLabel(team.name)}
                              </div>
                            </td>
                            <td style={{ padding: '12px 8px', textAlign: 'center', color: 'var(--silver)' }}>{team.played}</td>
                            <td style={{ padding: '12px 8px', textAlign: 'center', color: 'var(--silver)' }}>{team.won}</td>
                            <td style={{ padding: '12px 8px', textAlign: 'center', color: 'var(--silver)' }}>{team.drawn}</td>
                            <td style={{ padding: '12px 8px', textAlign: 'center', color: 'var(--silver)' }}>{team.lost}</td>
                            <td style={{ padding: '12px 8px', textAlign: 'center', color: 'var(--silver)', whiteSpace: 'nowrap' }}>
                              {team.goalsFor} - {team.goalsAgainst}
                            </td>
                            <td style={{ padding: '12px 8px', textAlign: 'center', color: 'var(--silver)' }}>{team.diff}</td>
                            <td
                              style={{
                                padding: '12px 14px',
                                textAlign: 'center',
                                fontWeight: 800,
                                color: team.isFutsalBoys ? 'var(--neon-green)' : '#fff',
                              }}
                            >
                              {team.points}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Matches Header + Filter */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '12px',
                      marginBottom: '14px',
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '20px',
                        color: '#fff',
                        margin: 0,
                        letterSpacing: '0.04em',
                      }}
                    >
                      SPELSCHEMA <span className="text-neon">{cupGroup.groupName.toUpperCase()}</span>
                    </h3>

                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        onClick={() => setMatchFilter('all')}
                        className={matchFilter === 'all' ? 'btn btn--neon btn--sm' : 'btn btn--outline btn--sm'}
                      >
                        Alla matcher ({cupGroup.matches.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setMatchFilter('futsalboys')}
                        className={matchFilter === 'futsalboys' ? 'btn btn--neon btn--sm' : 'btn btn--outline btn--sm'}
                      >
                        Endast Futsal Boys ({cupGroup.matches.filter((m) => m.involvesFutsalBoys).length})
                      </button>
                    </div>
                  </div>

                  {/* Match List */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {displayedMatches.map((match) => (
                      <div
                        key={match.matchNo}
                        className={`cup-match-row${match.involvesFutsalBoys ? ' cup-match-row--highlight' : ''}`}
                      >
                        <div className="cup-match-row__main">
                          <span
                            style={{
                              fontFamily: 'var(--font-display)',
                              fontSize: '13.5px',
                              color: match.involvesFutsalBoys ? 'var(--neon-green)' : 'var(--silver-dim)',
                              minWidth: '30px',
                              flexShrink: 0,
                            }}
                          >
                            #{match.matchNo}
                          </span>
                          <span
                            style={{
                              fontSize: '12px',
                              fontWeight: 800,
                              color: '#fff',
                              background: 'rgba(255,255,255,0.07)',
                              padding: '3px 7px',
                              borderRadius: '6px',
                              whiteSpace: 'nowrap',
                              flexShrink: 0,
                            }}
                          >
                            {match.date} • {match.time}
                          </span>
                          <div
                            style={{
                              fontSize: '13px',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '5px',
                              minWidth: 0,
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {formatTeamLabel(match.homeTeam, true)}
                            <span style={{ color: 'var(--silver-dim)', flexShrink: 0 }}>–</span>
                            {formatTeamLabel(match.awayTeam, true)}
                          </div>
                        </div>

                        <div className="cup-match-row__meta">
                          <span style={{ fontSize: '11.5px', color: 'var(--silver-dim)' }}>{match.pitch}</span>
                          {match.result ? (
                            <strong style={{ color: 'var(--neon-green)', fontSize: '13.5px' }}>{match.result}</strong>
                          ) : (
                            <span style={{ fontSize: '10.5px', color: 'var(--silver-dim)', fontWeight: 700 }}>
                              KOMMANDE
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {cupGroup.proCupTeamUrl && (
                    <div style={{ marginTop: '16px', display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                      <a
                        href={cupGroup.proCupTeamUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--outline btn--sm"
                      >
                        <span>{cupGroup.registeredTeamName.toUpperCase()} PÅ PROCUP</span>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Standard Träningsupplägg (6 moment) */}
            {event.type === 'TRÄNING' && (
              <div className="schedule-info-box">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
                  <div>
                    <h2 className="schedule-info-box__title" style={{ margin: 0 }}>
                      STANDARD <span className="text-neon">TRÄNINGSUPPLÄGG</span>
                    </h2>
                    <span style={{ fontSize: '13px', color: 'var(--silver-dim)' }}>
                      Futsal Boys officiella struktur för dagens träningspass.
                    </span>
                  </div>

                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      padding: '4px 10px',
                      borderRadius: '6px',
                      background: 'rgba(16,255,96,0.15)',
                      color: 'var(--neon-green)',
                      border: '1px solid var(--neon-green-glow)',
                      textTransform: 'uppercase',
                    }}
                  >
                    6 FOKUSMOMENT
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {(event.trainingPhases || standardTrainingStructure).map((phase) => (
                    <div
                      key={phase.step}
                      style={{
                        background: 'rgba(18, 22, 28, 0.85)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: '12px',
                        padding: '16px 18px',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '14px',
                      }}
                    >
                      <div
                        style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '10px',
                          background: 'rgba(16, 255, 96, 0.1)',
                          border: '1px solid rgba(16, 255, 96, 0.3)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '20px',
                          flexShrink: 0,
                        }}
                      >
                        {phase.icon}
                      </div>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px', marginBottom: '4px' }}>
                          <h3 style={{ margin: 0, fontSize: '16px', color: '#fff', fontWeight: 700 }}>
                            {phase.step}. {phase.title}
                          </h3>
                          <span style={{ fontSize: '11px', color: 'var(--neon-green)', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                            {phase.subtitle}
                          </span>
                        </div>
                        <p style={{ margin: 0, fontSize: '14px', color: 'var(--silver)', lineHeight: 1.5 }}>
                          {phase.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Team Tagga Till Quote */}
                <div
                  style={{
                    marginTop: '20px',
                    padding: '16px 20px',
                    background: 'linear-gradient(135deg, rgba(16, 255, 96, 0.12) 0%, rgba(0, 0, 0, 0.5) 100%)',
                    borderRadius: '12px',
                    border: '1px dashed rgba(16, 255, 96, 0.4)',
                    textAlign: 'center',
                  }}
                >
                  <p style={{ margin: 0, fontSize: '15px', color: '#fff', fontWeight: 600 }}>
                    🔥 <em>"Nu ser vi till att hålla fokus, ge allt och ha riktigt roligt! Nu taggar vi till, FUTSAL BOYS!"</em>
                  </p>
                </div>
              </div>
            )}

            {/* Focus Areas */}
            {event.focusAreas && event.focusAreas.length > 0 && (
              <div className="schedule-info-box">
                <h2 className="schedule-info-box__title">
                  FOKUSOMRÅDEN & <span className="text-neon">TAKTIK</span>
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
                  {event.focusAreas.map((focus, idx) => (
                    <div key={idx} className="schedule-focus-item">
                      <CheckCircle2 size={18} className="text-neon" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span style={{ fontSize: '14.5px', color: '#ffffff', lineHeight: 1.4 }}>
                        {focus}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Schedule Timeline */}
            {event.scheduleTimeline && event.scheduleTimeline.length > 0 && (
              <div className="schedule-info-box">
                <h2 className="schedule-info-box__title">
                  TIDSPLAN & <span className="text-neon">SCHEMA</span>
                </h2>
                <div className="schedule-timeline-list">
                  {event.scheduleTimeline.map((item, idx) => (
                    <div key={idx} className="schedule-timeline-item">
                      <div className="schedule-timeline-time">
                        <Clock size={13} className="text-neon" />
                        <span>{item.time}</span>
                      </div>
                      <div className="schedule-timeline-text">
                        {item.text}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* For Färgelanda Cup: Display Uttagen Cuptrupp */}
            {event.slug === 'fargelanda-cup' && (
              <div className="schedule-info-box">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
                  <div>
                    <h2 className="schedule-info-box__title" style={{ margin: 0 }}>
                      UTTAGEN <span className="text-neon">CUPTRUPP</span> ({fargelandaCupSquad.length} SPELARE)
                    </h2>
                    <span style={{ fontSize: '13px', color: 'var(--silver-dim)' }}>
                      Spelare som representerar Futsal Boys under Färgelanda Futsal Cup.
                    </span>
                  </div>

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

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                    gap: '12px',
                  }}
                >
                  {fargelandaCupSquad.map((player) => (
                    <div
                      key={player.id}
                      style={{
                        background: 'rgba(7, 9, 11, 0.7)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: '10px',
                        padding: '12px 14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '18px',
                            color: 'var(--neon-green)',
                            background: 'rgba(255, 255, 255, 0.05)',
                            width: '34px',
                            height: '34px',
                            borderRadius: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '1px solid var(--border-subtle)',
                            lineHeight: 1,
                          }}
                        >
                          {player.number ? `#${player.number}` : player.initials || '⚽️'}
                        </div>
                        <strong style={{ color: '#fff', fontSize: '15px' }}>
                          {player.name}
                        </strong>
                      </div>
                      <span
                        style={{
                          fontSize: '9.5px',
                          fontWeight: 800,
                          padding: '2px 6px',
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

            {/* For Ytterby Cup: Display Anmälda Spelare */}
            {event.slug === 'ytterby-cup' && (
              <div className="schedule-info-box">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
                  <div>
                    <h2 className="schedule-info-box__title" style={{ margin: 0 }}>
                      ANMÄLDA SPELARE HITTILLS ({ytterbyCupRegistered.length} SPELARE)
                    </h2>
                    <span style={{ fontSize: '13px', color: 'var(--silver-dim)' }}>
                      Spelare som hittills anmält sig (”Jag kan”) till Ytterby Cup Futsal 2027.
                    </span>
                  </div>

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
                    ● {ytterbyCupRegistered.length} ANMÄLDA
                  </span>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                    gap: '12px',
                  }}
                >
                  {ytterbyCupRegistered.map((player) => (
                    <div
                      key={player.id}
                      style={{
                        background: 'rgba(7, 9, 11, 0.7)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: '10px',
                        padding: '12px 14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '18px',
                            color: 'var(--neon-green)',
                            background: 'rgba(16, 255, 96, 0.08)',
                            width: '36px',
                            height: '36px',
                            borderRadius: '6px',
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
                          <strong style={{ color: '#fff', fontSize: '15px', display: 'block', lineHeight: 1.2 }}>
                            {player.name}
                          </strong>
                          <span style={{ fontSize: '11.5px', color: 'var(--silver-dim)' }}>
                            {player.fullName}
                          </span>
                        </div>
                      </div>

                      <span
                        style={{
                          fontSize: '9.5px',
                          fontWeight: 800,
                          padding: '2px 6px',
                          borderRadius: '4px',
                          background: 'rgba(16,255,96,0.15)',
                          color: 'var(--neon-green)',
                        }}
                      >
                        ANMÄLD
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* For Other Cups: Display Class & Tournament Info */}
            {event.classes && event.slug !== 'fargelanda-cup' && (
              <div className="schedule-info-box">
                <h2 className="schedule-info-box__title">
                  KLASSER & <span className="text-neon">TURNERINGSINFO</span>
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', color: 'var(--silver)', fontSize: '14.5px' }}>
                  <div>
                    <strong style={{ color: '#fff', display: 'block', marginBottom: '4px' }}>Spelklasser:</strong>
                    <span>{event.classes}</span>
                  </div>
                  {event.organizer && (
                    <div>
                      <strong style={{ color: '#fff', display: 'block', marginBottom: '4px' }}>Arrangör:</strong>
                      <span>{event.organizer}</span>
                    </div>
                  )}
                  {event.blogUrl && (
                    <Link
                      to={event.blogUrl}
                      className="btn btn--outline"
                      title="Läs om cupen i klubbens blogg"
                    >
                      <span>LÄS OM CUPEN I BLOGGEN</span>
                      <ExternalLink size={16} />
                    </Link>
                  )}

                  {event.proCupUrl && (
                    <div style={{ marginTop: '8px' }}>
                      <a href={event.proCupUrl} target="_blank" rel="noopener noreferrer" className="btn btn--neon btn--sm">
                        <span>LOTTNING & SPELSCHEMA PÅ PROCUP</span>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Column (Sidebar): Venue, Equipment, Leaders, Spectators */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Arena & Address Card */}
            <div className="schedule-sidebar-card">
              <h3 className="schedule-sidebar-title">
                <MapPin size={18} className="text-neon" />
                <span>PLATS & ADRESS</span>
              </h3>
              <div style={{ marginBottom: '16px' }}>
                <strong style={{ color: '#fff', display: 'block', fontSize: '16px', marginBottom: '4px' }}>
                  {event.venue}
                </strong>
                <span style={{ color: 'var(--silver-dim)', fontSize: '13.5px', display: 'block', lineHeight: 1.5 }}>
                  {event.address}
                </span>
              </div>

              <a
                href={event.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline btn--sm"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <Navigation size={14} />
                <span>ÖPPNA I GOOGLE MAPS</span>
              </a>
            </div>

            {/* Equipment Checklist */}
            {event.equipment && event.equipment.length > 0 && (
              <div className="schedule-sidebar-card">
                <h3 className="schedule-sidebar-title">
                  <ShieldCheck size={18} className="text-neon" />
                  <span>UTRUSTNING & FÖRBEREDELSER</span>
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {event.equipment.map((item, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '13.5px', color: 'var(--silver)' }}>
                      <span style={{ color: 'var(--neon-green)', fontWeight: 800 }}>•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Leaders on Site */}
            <div className="schedule-sidebar-card">
              <h3 className="schedule-sidebar-title">
                <Users size={18} className="text-neon" />
                <span>LEDARE PÅ PLATS</span>
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {event.leaders.map((leader, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#fff' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--neon-green)' }} />
                    <strong>{leader}</strong>
                  </div>
                ))}
              </div>
            </div>

            {/* Spectator / Audience Info */}
            {event.spectatorInfo && (
              <div className="schedule-sidebar-card">
                <h3 className="schedule-sidebar-title">
                  <Flame size={18} className="text-neon" />
                  <span>PUBLIKINFORMATION</span>
                </h3>
                <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--silver-dim)', lineHeight: 1.6 }}>
                  {event.spectatorInfo}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Next / Previous Event Navigation */}
        <div className="schedule-nav-wrap">
          {prevEvent ? (
            <Link to={`/schema/${prevEvent.slug}`} className="schedule-nav-link schedule-nav-link--prev">
              <ChevronLeft size={20} className="text-neon" />
              <div>
                <span className="schedule-nav-label">FÖREGÅENDE AKTIVITET</span>
                <strong className="schedule-nav-title">{prevEvent.title} ({prevEvent.date})</strong>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextEvent ? (
            <Link to={`/schema/${nextEvent.slug}`} className="schedule-nav-link schedule-nav-link--next">
              <div style={{ textAlign: 'right' }}>
                <span className="schedule-nav-label">NÄSTA AKTIVITET</span>
                <strong className="schedule-nav-title">{nextEvent.title} ({nextEvent.date})</strong>
              </div>
              <ChevronRight size={20} className="text-neon" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
};
