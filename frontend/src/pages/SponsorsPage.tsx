import React from 'react';
import { ExternalLink, Sparkles, Mail, Instagram, ShieldCheck, Flame, Zap, Play, Video } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { sponsorsList, Sponsor } from '../content/sponsorsData';
import { siteConfig } from '../content/siteContent';

export const SponsorsPage: React.FC = () => {
  // Duplicate for smooth marquee loop
  const marqueeSponsors = [...sponsorsList, ...sponsorsList, ...sponsorsList, ...sponsorsList];

  // Flatten all active sponsor video campaigns cleanly
  const allSponsorVideos = sponsorsList.flatMap((sponsor) =>
    (sponsor.videoCampaigns || []).map((video) => ({ sponsor, video }))
  );

  const renderSponsorLogo = (sponsor: Sponsor) => {
    return (
      <div
        className="sponsor-logo-box"
        style={{
          width: '68px',
          height: '68px',
          borderRadius: '16px',
          background: sponsor.logoBg || '#070a0e',
          border: `2px solid ${sponsor.accentColor}`,
          boxShadow: `0 0 18px ${sponsor.glowColor}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          flexShrink: 0,
          padding: '6px',
        }}
      >
        <img
          src={sponsor.image}
          alt={sponsor.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: sponsor.logoFit || 'contain',
            borderRadius: '10px',
            display: 'block',
          }}
          loading="lazy"
        />
      </div>
    );
  };

  return (
    <div
      className="sponsors-page"
      style={{
        paddingTop: 'calc(var(--header-height) + 32px)',
        paddingBottom: '100px',
        minHeight: '85vh',
      }}
    >
      <PageMeta
        title={`Våra Sponsorer & Samarbetspartners | ${siteConfig.projectName} - Trollhättan`}
        description="Möt de officiella sponsorerna och partnerna som stöttar Futsal Boys: Abnormal, Wild Chips, Adamas, Stillon Watches, Guldtands Podcast och Gorestyles."
        canonicalPath="/sponsorer"
      />

      <div className="container">
        {/* H1 Hero Banner with Team Image and Text Over It */}
        <div className="sponsors-hero-banner">
          <img
            src="/images/players/Lagfoto.JPG"
            alt="Futsal Boys Lagfoto & Sponsorer"
            className="sponsors-hero-bg"
            loading="eager"
          />
          <div className="sponsors-hero-overlay" />

          <div className="sponsors-hero-content">
            <p className="sponsors-hero-sub">
              OFFICIELLA KLUBBPARTNERS • TROLLHÄTTAN
            </p>

            <h1 className="sponsors-hero-h1">
              VÅRA <span className="text-neon">SPONSORER</span> & SAMARBETEN
            </h1>

            <p className="sponsors-hero-desc">
              Framgång på futsalplanen bygger på hårt arbete, passion och starka samarbeten. Vi är otroligt stolta över att representera och backas upp av ledande svenska varumärken inom energi, nutrition och sportutrustning.
            </p>

            {/* Quick action strip (Always on one line) */}
            <div
              style={{
                marginTop: '20px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '7px 16px',
                borderRadius: '999px',
                background: 'rgba(0, 0, 0, 0.65)',
                border: '1px solid rgba(16, 255, 96, 0.4)',
                fontSize: 'clamp(10.5px, 2.8vw, 12.5px)',
                color: '#ffffff',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                whiteSpace: 'nowrap',
                maxWidth: 'calc(100% - 16px)',
              }}
            >
              <span style={{ color: 'var(--neon-green)', fontWeight: 800 }}>PARTNERSKAP</span>
              <span style={{ opacity: 0.4 }}>•</span>
              <a
                href={`mailto:${siteConfig.email}`}
                style={{
                  color: '#ffffff',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                }}
              >
                <Mail size={12} color="var(--neon-green)" style={{ flexShrink: 0 }} />
                <span>{siteConfig.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Infinite Rolling Ticker */}
      <div className="sponsors-ticker-wrap" style={{ margin: '30px 0 60px' }}>
        <div className="sponsors-ticker-track">
          {marqueeSponsors.map((sponsor, idx) => (
            <a
              key={`${sponsor.id}-${idx}`}
              href={sponsor.url}
              target="_blank"
              rel="noopener noreferrer"
              className="sponsor-ticker-card"
              title={`Besök ${sponsor.name} (${sponsor.displayUrl})`}
              aria-label={`Besök ${sponsor.name} på ${sponsor.displayUrl}`}
              style={{
                borderColor: 'rgba(255, 255, 255, 0.1)',
              }}
            >
              {renderSponsorLogo(sponsor)}

              <div className="sponsor-ticker-info">
                <div className="sponsor-ticker-name-row">
                  <span className="sponsor-ticker-name">{sponsor.name}</span>
                  <ExternalLink size={14} className="sponsor-ticker-ext-icon" />
                </div>

                <span className="sponsor-ticker-url">{sponsor.displayUrl}</span>
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className="container">
        {/* Main Sponsors Cards Grid */}
        <div className="sponsors-featured-grid" style={{ marginBottom: '60px' }}>
          {sponsorsList.map((sponsor) => (
            <div
              key={sponsor.id}
              className="sponsor-feature-card"
              style={{
                ['--sponsor-accent' as any]: sponsor.accentColor,
                ['--sponsor-glow' as any]: sponsor.glowColor,
              }}
            >
              {/* Header inside card */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  marginBottom: '20px',
                }}
              >
                <a
                  href={sponsor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: '14px', textDecoration: 'none', color: 'inherit', minWidth: 0, flex: 1 }}
                  title={`Gå till ${sponsor.displayUrl}`}
                >
                  {renderSponsorLogo(sponsor)}
                  <div style={{ minWidth: 0 }}>
                    <h2
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(22px, 2.4vw, 30px)',
                        color: '#ffffff',
                        margin: 0,
                        lineHeight: 1.05,
                        letterSpacing: '0.04em',
                      }}
                    >
                      {sponsor.name}
                    </h2>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 800,
                        letterSpacing: '0.12em',
                        color: sponsor.accentColor,
                        textTransform: 'uppercase',
                        display: 'block',
                        marginTop: '4px',
                      }}
                    >
                      {sponsor.category}
                    </span>
                  </div>
                </a>

                <a
                  href={sponsor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sponsor-visit-btn"
                  title={`Besök ${sponsor.displayUrl}`}
                  aria-label={`Besök ${sponsor.displayUrl}`}
                >
                  <ExternalLink size={18} />
                </a>
              </div>

              {/* Tagline / Subtitle */}
              <p
                style={{
                  color: '#ffffff',
                  fontSize: '15px',
                  fontWeight: 700,
                  margin: '0 0 10px',
                  lineHeight: 1.4,
                }}
              >
                {sponsor.tagline}
              </p>

              {/* Description */}
              <p
                style={{
                  color: 'var(--silver-dim)',
                  fontSize: '13.5px',
                  lineHeight: 1.6,
                  margin: '0 0 20px',
                  flex: 1,
                }}
              >
                {sponsor.description}
              </p>

              {/* If sponsor has active video campaigns, show quick teaser links */}
              {sponsor.videoCampaigns && sponsor.videoCampaigns.length > 0 && (
                <div
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: `1px solid ${sponsor.accentColor}55`,
                    borderRadius: '12px',
                    padding: '12px 14px',
                    marginBottom: '18px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: sponsor.accentColor,
                      fontSize: '11px',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                    }}
                  >
                    <Video size={13} />
                    <span>
                      {sponsor.videoCampaigns.length > 1
                        ? `${sponsor.videoCampaigns.length} Sponsorvideos aktiva`
                        : 'Sponsorvideo aktiv'}
                    </span>
                  </div>

                  {sponsor.videoCampaigns.map((video) => (
                    <div
                      key={video.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                        flexWrap: 'nowrap',
                        paddingTop: '8px',
                        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            width: '26px',
                            height: '26px',
                            borderRadius: '50%',
                            background: sponsor.accentColor,
                            color: '#000',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            boxShadow: `0 0 10px ${sponsor.glowColor}`,
                          }}
                        >
                          <Play size={12} fill="#000" style={{ marginLeft: '2px' }} />
                        </div>
                        <span
                          style={{
                            color: '#fff',
                            fontSize: '12.5px',
                            fontWeight: 700,
                            lineHeight: 1.25,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                          title={video.shortTitle}
                        >
                          {video.shortTitle}
                        </span>
                      </div>

                      <a
                        href={video.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          background: sponsor.accentColor,
                          color: '#000000',
                          borderRadius: '8px',
                          padding: '5px 11px',
                          fontSize: '11px',
                          fontWeight: 800,
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          letterSpacing: '0.04em',
                          flexShrink: 0,
                        }}
                      >
                        <span>SE REEL</span>
                        <Instagram size={12} />
                      </a>
                    </div>
                  ))}
                </div>
              )}

              {/* Card Footer with Website link button */}
              <div className="sponsor-card-footer">
                <a
                  href={sponsor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sponsor-card-footer-url"
                  style={{
                    color: sponsor.accentColor,
                    fontWeight: 700,
                    textDecoration: 'none',
                  }}
                >
                  {sponsor.displayUrl}
                </a>

                <a
                  href={sponsor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sponsor-cta-pill"
                  style={{ textDecoration: 'none' }}
                >
                  <span>BESÖK HEMSIDA</span>
                  <ExternalLink size={13} style={{ color: sponsor.accentColor }} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* ==================================================================
            DEDICATED SPONSOR VIDEO SHOWCASE & CONTENT CREATION SECTION
           ================================================================== */}
        <section
          style={{
            marginBottom: '70px',
            background: 'linear-gradient(145deg, rgba(14, 20, 28, 0.95) 0%, rgba(8, 12, 18, 0.98) 100%)',
            border: '1px solid rgba(16, 255, 96, 0.35)',
            borderRadius: '24px',
            padding: 'clamp(24px, 4vw, 44px)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6), 0 0 35px rgba(16, 255, 96, 0.12)',
            position: 'relative',
            overflow: 'hidden',
          }}
          aria-label="Sponsorvideos och innehållsproduktion för partners"
        >
          {/* Subtle top neon accent line */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '3px',
              background: 'linear-gradient(90deg, #00e5ff, #ff9900, var(--neon-green), transparent)',
            }}
          />

          {/* Section Intro Header */}
          <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 36px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--neon-green)',
                fontSize: '11.5px',
                fontWeight: 800,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '10px',
              }}
            >
              <Sparkles size={15} />
              <span>INNEHÅLLSPRODUKTION FÖR VÅRA PARTNERS</span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(30px, 4.5vw, 44px)',
                color: '#ffffff',
                margin: '0 0 14px',
                lineHeight: 1.12,
              }}
            >
              SÅ VISAR VI UPP <span className="text-neon">VÅRA SPONSORER</span>
            </h2>

            <p
              style={{
                color: '#d0d8e0',
                fontSize: '15.5px',
                lineHeight: 1.6,
                margin: '0 auto 22px',
              }}
            >
              Vi erbjuder inte bara en logotyp på tröjan, vi skapar engagerande, unikt och viralt videoinnehåll! Tillsammans med våra sponsorer och samarbetspartners producerar vi challenges, produkttester, giveaways och reels som når rakt in i målgruppen. Spana in våra senaste kampanjer för Abnormal Energy, Wild Chips, Adamas Wear samt Stillon Watches, Guldtands Podcast och Gorestyles nedan:
            </p>

            {/* Value propositions row */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '12px',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '999px',
                  padding: '6px 14px',
                  fontSize: '12.5px',
                  color: '#fff',
                }}
              >
                <ShieldCheck size={15} color="var(--neon-green)" />
                <span>Kreativa reels & challenges</span>
              </div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '999px',
                  padding: '6px 14px',
                  fontSize: '12.5px',
                  color: '#fff',
                }}
              >
                <Flame size={15} color="var(--neon-green)" />
                <span>Genuin produktplacering på planen</span>
              </div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '999px',
                  padding: '6px 14px',
                  fontSize: '12.5px',
                  color: '#fff',
                }}
              >
                <Zap size={15} color="var(--neon-green)" />
                <span>Direkt exponering till tusentals följare</span>
              </div>
            </div>
          </div>

          {/* All Sponsor Videos Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(265px, 100%), 1fr))',
              gap: '24px',
              alignItems: 'stretch',
            }}
          >
            {allSponsorVideos.map(({ sponsor, video }) => (
              <div
                key={video.id}
                style={{
                  background: 'rgba(6, 10, 15, 0.85)',
                  border: `1px solid ${sponsor.accentColor}44`,
                  borderRadius: '20px',
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: `0 12px 32px rgba(0, 0, 0, 0.5)`,
                }}
              >
                {/* 9:16 Video Preview Card */}
                <a
                  href={video.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '9 / 13',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: `2px solid ${sponsor.accentColor}88`,
                    boxShadow: `0 10px 28px rgba(0, 0, 0, 0.7), 0 0 18px ${sponsor.glowColor}`,
                    display: 'block',
                    textDecoration: 'none',
                    marginBottom: '18px',
                  }}
                  title={`Klicka för att se videon på Instagram: ${video.title}`}
                >
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                      display: 'block',
                    }}
                    loading="lazy"
                  />

                  {/* Dark gradient overlay */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.08) 45%, rgba(0,0,0,0.88) 100%)',
                    }}
                  />

                  {/* Top Badge: SPONSOR REEL */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      background: 'rgba(0, 0, 0, 0.78)',
                      border: `1px solid ${sponsor.accentColor}88`,
                      backdropFilter: 'blur(8px)',
                      padding: '4px 10px',
                      borderRadius: '999px',
                      color: sponsor.accentColor,
                      fontSize: '10.5px',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                    }}
                  >
                    <Video size={12} />
                    <span>{video.badge}</span>
                  </div>

                  {/* Top Right: Instagram icon badge */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      background: 'rgba(0, 0, 0, 0.78)',
                      border: '1px solid rgba(255, 255, 255, 0.22)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                    }}
                  >
                    <Instagram size={15} />
                  </div>

                  {/* Center Glowing Play Button */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '58px',
                      height: '58px',
                      borderRadius: '50%',
                      background: sponsor.accentColor,
                      color: '#000',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: `0 0 26px ${sponsor.glowColor}`,
                    }}
                  >
                    <Play size={24} fill="#000" style={{ marginLeft: '3px' }} />
                  </div>

                  {/* Bottom text overlay on video thumbnail */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '14px',
                      left: '14px',
                      right: '14px',
                    }}
                  >
                    <span
                      style={{
                        color: sponsor.accentColor,
                        fontSize: '10.5px',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        display: 'block',
                        marginBottom: '3px',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {sponsor.name} • {sponsor.instagramHandle}
                    </span>
                    <strong style={{ color: '#ffffff', fontSize: '15px', display: 'block', lineHeight: 1.25 }}>
                      {video.title}
                    </strong>
                  </div>
                </a>

                {/* Video details below thumbnail */}
                <p
                  style={{
                    color: '#ffffff',
                    fontSize: '14px',
                    fontWeight: 700,
                    margin: '0 0 8px',
                    lineHeight: 1.35,
                  }}
                >
                  {video.tagline}
                </p>

                <p
                  style={{
                    color: 'var(--silver-dim)',
                    fontSize: '13px',
                    lineHeight: 1.55,
                    margin: '0 0 18px',
                    flex: 1,
                  }}
                >
                  {video.description}
                </p>

                {/* Card Actions */}
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <a
                    href={video.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      flex: 1,
                      minWidth: '150px',
                      background: sponsor.accentColor,
                      color: '#000000',
                      borderRadius: '10px',
                      padding: '10px 14px',
                      fontSize: '12.5px',
                      fontWeight: 800,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '7px',
                      letterSpacing: '0.04em',
                    }}
                  >
                    <Play size={14} fill="#000" />
                    <span>SE VIDEO (INSTAGRAM)</span>
                  </a>

                  <a
                    href={sponsor.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline"
                    style={{
                      padding: '10px 14px',
                      fontSize: '12px',
                      fontWeight: 700,
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '5px',
                      borderColor: `${sponsor.accentColor}55`,
                    }}
                    title={`Besök ${sponsor.displayUrl}`}
                  >
                    <span>{sponsor.displayUrl}</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Detailed Collaboration Spotlight */}
        <div style={{ marginBottom: '60px' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '34px',
              color: '#ffffff',
              textAlign: 'center',
              marginBottom: '32px',
            }}
          >
            HUR VÅRA SPONSORER <span className="text-neon">STÄRKER LAGET</span>
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(265px, 100%), 1fr))',
              gap: '24px',
            }}
          >
            {/* Abnormal Spotlight */}
            <div
              style={{
                background: 'rgba(14, 20, 28, 0.85)',
                border: '1px solid rgba(0, 229, 255, 0.3)',
                borderRadius: '18px',
                padding: '24px',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.5)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', color: '#00e5ff' }}>
                <Zap size={22} />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', margin: 0, color: '#fff' }}>
                  ABNORMAL ENERGY
                </h3>
              </div>
              <p style={{ color: 'var(--silver-dim)', fontSize: '13.5px', lineHeight: 1.6, margin: 0 }}>
                Håller intensiteten och fokusen på topp under 40 minuters tufft futsalspel med hög koffeinhalt (55mg/100ml) och välsmakande vitaminboost.
              </p>
            </div>

            {/* Wild Chips Spotlight */}
            <div
              style={{
                background: 'rgba(14, 20, 28, 0.85)',
                border: '1px solid rgba(255, 153, 0, 0.3)',
                borderRadius: '18px',
                padding: '24px',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.5)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', color: '#ff9900' }}>
                <Flame size={22} />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', margin: 0, color: '#fff' }}>
                  WILD CHIPS NUTRITION
                </h3>
              </div>
              <p style={{ color: 'var(--silver-dim)', fontSize: '13.5px', lineHeight: 1.6, margin: 0 }}>
                Naturligt lättrökt svenskt viltkött från älg, hjort och ren. Packat med 42% rent protein för optimal muskelåterhämtning efter matcherna.
              </p>
            </div>

            {/* Adamas Spotlight */}
            <div
              style={{
                background: 'rgba(14, 20, 28, 0.85)',
                border: '1px solid rgba(16, 255, 96, 0.3)',
                borderRadius: '18px',
                padding: '24px',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.5)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', color: 'var(--neon-green)' }}>
                <ShieldCheck size={22} />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', margin: 0, color: '#fff' }}>
                  ADAMAS PERFORMANCE
                </h3>
              </div>
              <p style={{ color: 'var(--silver-dim)', fontSize: '13.5px', lineHeight: 1.6, margin: 0 }}>
                Ultralätta svenska benskydd på endast 25g. Stötdämpande hex-skydd och perfekt passform utan tejp ger spelarna maximal fart och rörelsefrihet.
              </p>
            </div>

            {/* Stillon / Guldtands / Gorestyles Spotlight */}
            <div
              style={{
                background: 'rgba(14, 20, 28, 0.85)',
                border: '1px solid rgba(255, 215, 0, 0.35)',
                borderRadius: '18px',
                padding: '24px',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.5)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', color: '#ffd700' }}>
                <Sparkles size={22} />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', margin: 0, color: '#fff' }}>
                  STILLON WATCHES & PARTNERS
                </h3>
              </div>
              <p style={{ color: 'var(--silver-dim)', fontSize: '13.5px', lineHeight: 1.6, margin: 0 }}>
                Svenska designklockor! Tillsammans med Guldtands Podcast och Gorestyles skapades Julmustjakten med en Stillon Black Ops Watch (4 995 kr) och träningsdag i potten.
              </p>
            </div>
          </div>
        </div>

        {/* Become a Partner Call-to-Action Box */}
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(16, 255, 96, 0.12) 0%, rgba(12, 17, 24, 0.95) 100%)',
            border: '1px solid rgba(16, 255, 96, 0.4)',
            borderRadius: '24px',
            padding: '48px 36px',
            textAlign: 'center',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(16, 255, 96, 0.15)',
            maxWidth: '860px',
            margin: '0 auto',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: 'var(--neon-green)',
              fontSize: '12px',
              fontWeight: 800,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '12px',
            }}
          >
            <Sparkles size={16} />
            <span>BLI EN PARTNER TILL FUTSAL BOYS</span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(30px, 4.5vw, 46px)',
              color: '#ffffff',
              margin: '0 0 14px',
              lineHeight: 1.15,
            }}
          >
            VILL DITT FÖRETAG <span className="text-neon">SYNAS MED OSS?</span>
          </h2>

          <p
            style={{
              color: '#d0d8e0',
              fontSize: '15px',
              lineHeight: 1.6,
              maxWidth: '640px',
              margin: '0 auto 28px',
            }}
          >
            Vi erbjuder skräddarsydda sponsorskap med stark exponering på våra matchställ, ledarkläder, cuper och sociala medier till tusentals engagerade följare. Kontakta oss för att diskutera ett samarbete!
          </p>

          <div
            style={{
              display: 'flex',
              gap: '14px',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <a
              href={`mailto:${siteConfig.email}?subject=Sponsorskap%20och%20samarbete%20med%20Futsal%20Boys`}
              className="btn btn--neon"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '14px 24px',
                fontSize: '14px',
                fontWeight: 800,
              }}
            >
              <Mail size={16} />
              <span>MEJLA KLUBBEN ({siteConfig.email})</span>
            </a>

            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '14px 24px',
                fontSize: '14px',
                fontWeight: 800,
              }}
            >
              <Instagram size={16} />
              <span>DM PÅ INSTAGRAM</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
