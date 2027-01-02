import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Flame,
  Globe,
  Instagram,
  Mail,
  Maximize2,
  Receipt,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Video,
  X,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import {
  audienceAgeBars,
  audienceGeoLanguageBars,
  budgetTierOptions,
  formatBreakdownBars,
  mediaKitHeroMeta,
  mediaKitKpis,
  MediaKitPackage,
  mediaKitPackages,
  partnerValueItems,
  proofScreenshots,
  ProofScreenshot,
  StatBarItem,
  workPillars,
} from '../content/mediaKitData';
import { siteConfig } from '../content/siteContent';

export const MediaKitPage: React.FC = () => {
  const [selectedPackage, setSelectedPackage] = useState<MediaKitPackage>(mediaKitPackages[1]);
  const [budgetTier, setBudgetTier] = useState<string>(mediaKitPackages[1].defaultBudgetOption);
  const [company, setCompany] = useState('');
  const [orgNumber, setOrgNumber] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const lightboxImages = useMemo<ProofScreenshot[]>(
    () => [
      {
        id: 'hero-infographic',
        title: 'Futsal Boys: Media Kit Översikt',
        subtitle: '355 306 visningar (+175,3 %), 59 962 tittare (+218,3 %), 9,8 tn profilbesök',
        image: mediaKitHeroMeta.infographicImage,
        tag: 'MEDIA KIT SAMMANFATTNING',
      },
      ...proofScreenshots,
    ],
    []
  );

  const activeScreenshot =
    activeLightboxIndex !== null && activeLightboxIndex >= 0 && activeLightboxIndex < lightboxImages.length
      ? lightboxImages[activeLightboxIndex]
      : null;

  useEffect(() => {
    if (activeLightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setActiveLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + lightboxImages.length) % lightboxImages.length
        );
      } else if (e.key === 'ArrowRight') {
        setActiveLightboxIndex((prev) => (prev === null ? null : (prev + 1) % lightboxImages.length));
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeLightboxIndex, lightboxImages.length]);

  const handlePrevLightbox = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + lightboxImages.length) % lightboxImages.length
    );
  };

  const handleNextLightbox = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveLightboxIndex((prev) => (prev === null ? null : (prev + 1) % lightboxImages.length));
  };

  const formRef = useRef<HTMLDivElement | null>(null);
  const packagesRef = useRef<HTMLElement | null>(null);
  const statsRef = useRef<HTMLElement | null>(null);

  const handleSelectPackage = (pkg: MediaKitPackage) => {
    setSelectedPackage(pkg);
    setBudgetTier(pkg.defaultBudgetOption);
    setSubmitSuccess(false);
    setErrorMessage(null);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!company.trim() || !contactName.trim() || !phone.trim() || !email.trim()) {
      setErrorMessage('Vänligen fyll i företag/förening, kontaktperson, telefon och e-postadress.');
      return;
    }

    setSubmitting(true);

    const deliverablesText = selectedPackage.deliverables.join(' • ');
    const payload = {
      package_name: selectedPackage.name,
      package_period: selectedPackage.period,
      package_price: selectedPackage.priceLabel,
      budget_tier: budgetTier,
      company: company.trim(),
      org_number: orgNumber.trim() || 'Ej angivet (kompletteras vid fakturering)',
      contact_name: contactName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      deliverables: deliverablesText,
      message: message.trim() || 'Vill boka uppstart & faktura (+ moms) för valt Media Kit.',
    };

    try {
      let sent = false;
      try {
        const apiRes = await fetch('/api/mediakit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const apiData = await apiRes.json();
        if (apiRes.ok && apiData.success) {
          sent = true;
        }
      } catch (apiErr) {
        console.warn('Resend /api/mediakit svarade inte, provar Web3Forms fallback:', apiErr);
      }

      if (!sent) {
        const formData = new FormData();
        formData.append('access_key', '2af91ffb-65f5-4e9a-99cf-f1653c3a6ed0');
        formData.append(
          'subject',
          `Samarbetsforfragan (${selectedPackage.name}): ${company.trim()} - ${contactName.trim()}`
        );
        formData.append('from_name', 'Futsal Boys Media Kit');
        formData.append('replyto', email.trim());
        formData.append('Valt Kit', `${selectedPackage.name} (${selectedPackage.priceLabel})`);
        formData.append('Budgetniva', budgetTier);
        formData.append('Foretag eller Forening', company.trim());
        formData.append('Orgnummer', payload.org_number);
        formData.append('Kontaktperson', contactName.trim());
        formData.append('Telefon', phone.trim());
        formData.append('E-post', email.trim());
        formData.append('Fakturering', 'Faktura + moms hanteras av Futsal Boys');
        formData.append('Meddelande', payload.message);

        const fallbackRes = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData,
        });
        const fallbackData = await fallbackRes.json();
        if (!fallbackData.success) {
          setErrorMessage(
            fallbackData.message || 'Kunde inte skicka förfrågan. Prova igen eller mejla futsalboys2026@gmail.com.'
          );
          return;
        }
      }

      setSubmitSuccess(true);
    } catch {
      setErrorMessage(
        'Ett nätverksfel uppstod. Kontrollera uppkopplingen eller kontakta oss på futsalboys2026@gmail.com.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const dmPreText = encodeURIComponent(
    `Tjena Futsal Boys! Vi på ${company || '[Företag]'} är intresserade av ${selectedPackage.name} (${budgetTier}) och vill köra igång ett samarbete med faktura + moms.`
  );

  const renderStatBars = (items: StatBarItem[]) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {items.map((item) => (
        <div key={item.label}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', marginBottom: '6px' }}>
            <span style={{ color: '#e2e8f0', fontSize: '13.5px', fontWeight: 600 }}>{item.label}</span>
            <strong style={{ color: item.accent || 'var(--neon-green)', fontSize: '13px', whiteSpace: 'nowrap' }}>
              {item.valueText}
            </strong>
          </div>
          <div
            style={{
              width: '100%',
              height: '9px',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.08)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${Math.min(100, Math.max(4, item.percent))}%`,
                height: '100%',
                borderRadius: '999px',
                background: item.accent || 'var(--neon-green)',
                boxShadow: `0 0 12px ${(item.accent || '#10ff60')}66`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div
      className="mediakit-page"
      style={{
        paddingTop: 'calc(var(--header-height) + 28px)',
        paddingBottom: '100px',
        minHeight: '85vh',
      }}
    >
      <PageMeta
        title={`Media Kit & Samarbetsupplägg | ${siteConfig.projectName} - Trollhättan`}
        description="Futsal Boys Media Kit: 355 306 visningar (+175,3 %), 59 962 tittare och 51,9 % lokal publik i Trollhättan. Se verifierade siffror och boka samarbete med faktura & moms."
        canonicalPath="/mediakit"
      />

      <div className="container">
        {/* ================================================================
            1. HERO & ÖVERSIKT
           ================================================================ */}
        <section className="mediakit-hero-card">
          <div className="mediakit-hero-grid">
            <div style={{ minWidth: 0 }}>
              <div className="mediakit-eyebrow">
                <Sparkles size={14} />
                <span>MEDIA KIT &amp; SAMARBETSUPPLÄGG • VÄSTRA GÖTALAND</span>
              </div>

              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(38px, 5.5vw, 60px)',
                  color: '#ffffff',
                  lineHeight: 1.02,
                  margin: '0 0 16px',
                  letterSpacing: '0.02em',
                }}
              >
                LOKAL KRAFT MED <span className="text-neon">BEVISAD RÄCKVIDD</span>
              </h1>

              <p style={{ color: '#d0d8e0', fontSize: '15.5px', lineHeight: 1.65, margin: '0 0 18px' }}>
                Futsal Boys är byggt av <strong>{mediaKitHeroMeta.founders}</strong> i{' '}
                <strong>{mediaKitHeroMeta.region}</strong> med fokus på futsal, föreningsliv, träning, hälsa och lokal energi.
                Vi skapar underhållande och delbart innehåll som folk faktiskt stannar upp för: challenges, smaktester,
                turneringsbevakning, intervjuer, giveaways, gym- och viktminskningsserier samt riktade samarbeten.
              </p>

              <div className="mediakit-meta-chips">
                <span>
                  <Users size={13} className="text-neon" />
                  Marcelo &amp; Raffi
                </span>
                <span>
                  <Globe size={13} className="text-neon" />
                  {mediaKitHeroMeta.region}
                </span>
                <span>
                  <Instagram size={13} className="text-neon" />
                  @futsalboys.se &amp; TikTok
                </span>
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '24px' }}>
                <button
                  type="button"
                  className="btn btn--neon"
                  onClick={() => packagesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                >
                  <span>VÄLJ SAMARBETSKIT</span>
                  <ChevronRight size={16} />
                </button>
                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={() => statsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                >
                  <BarChart3 size={16} />
                  <span>SE VERIFIERAD STATISTIK</span>
                </button>
              </div>
            </div>

            {/* Hero Infographic Visual */}
            <div
              className="mediakit-hero-visual"
              onClick={() => setActiveLightboxIndex(0)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveLightboxIndex(0);
                }
              }}
              title="Klicka för att förstora översiktsbilden"
            >
              <img src={mediaKitHeroMeta.infographicImage} alt="Futsal Boys Media Kit Översikt" loading="eager" />
              <div className="mediakit-zoom-hint">
                <Maximize2 size={14} />
                <span>FÖRSTORING</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            2. SIFFRORNA SOM TALAR FÖR SIG SJÄLVA (KPI + DIAGRAMS + BEVIS)
           ================================================================ */}
        <section ref={statsRef} style={{ marginBottom: '64px' }}>
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 32px' }}>
            <div className="mediakit-section-kicker">
              <TrendingUp size={15} />
              <span>3. VERIFIERAD STATISTIK &amp; TILLVÄXT</span>
            </div>
            <h2 className="mediakit-section-title">
              SIFFRORNA SOM TALAR <span className="text-neon">FÖR SIG SJÄLVA</span>
            </h2>
            <p style={{ color: 'var(--silver-dim)', fontSize: '15px', lineHeight: 1.6, margin: 0 }}>
              355 306 visningar och 59 962 unika tittare senaste 30 dagarna med stark lokal kärna i Trollhättan (51,9 %) och Västra Götaland.
            </p>
          </div>

          {/* 4 KPI Cards */}
          <div className="mediakit-kpi-grid" style={{ marginBottom: '28px' }}>
            {mediaKitKpis.map((kpi) => (
              <div key={kpi.id} className="mediakit-kpi-card">
                <div className="mediakit-kpi-value">{kpi.value}</div>
                <div className="mediakit-kpi-label">{kpi.label}</div>
                <p className="mediakit-kpi-sub">{kpi.sublabel}</p>
                {kpi.highlight && <div className="mediakit-kpi-chip">{kpi.highlight}</div>}
              </div>
            ))}
          </div>

          {/* Visual Breakdown Panels */}
          <div className="mediakit-charts-grid" style={{ marginBottom: '36px' }}>
            <div className="schedule-info-box">
              <h3 className="schedule-info-box__title mediakit-card-title">
                <Video size={17} className="text-neon" />
                <span>FORMAT (30 DAGAR)</span>
              </h3>
              {renderStatBars(formatBreakdownBars)}
              <p style={{ margin: '16px 0 0', fontSize: '12.5px', color: 'var(--silver-dim)', lineHeight: 1.5 }}>
                Reels driver störst räckvidd (219 000 visningar) medan Händelser (89 000) och Inlägg (42 000) skapar daglig interaktion.
              </p>
            </div>

            <div className="schedule-info-box">
              <h3 className="schedule-info-box__title mediakit-card-title">
                <Users size={17} className="text-neon" />
                <span>ÅLDER &amp; MÅLGRUPP</span>
              </h3>
              {renderStatBars(audienceAgeBars)}
              <p style={{ margin: '16px 0 0', fontSize: '12.5px', color: 'var(--silver-dim)', lineHeight: 1.5 }}>
                80,2 % av publiken är 18–44 år, en aktiv och köpstark målgrupp inom sport, dryck, kosttillskott och event.
              </p>
            </div>

            <div className="schedule-info-box">
              <h3 className="schedule-info-box__title mediakit-card-title">
                <Clock size={17} className="text-neon" />
                <span>PLATS, SPRÅK &amp; ORTER</span>
              </h3>
              {renderStatBars(audienceGeoLanguageBars)}
              <div
                style={{
                  marginTop: '18px',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  background: 'rgba(16, 255, 96, 0.08)',
                  border: '1px solid rgba(16, 255, 96, 0.3)',
                  fontSize: '13px',
                  color: '#fff',
                  lineHeight: 1.45,
                }}
              >
                <strong style={{ color: 'var(--neon-green)' }}>Topporter i Väst:</strong> Trollhättan (51,9 %), Göteborg (8,0 %), Uddevalla (4,4 %), Vänersborg (4,2 %) &amp; Färgelanda (3,8 %).
              </div>
            </div>
          </div>

          {/* Clickable Proof Screenshots */}
          <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', color: '#fff', margin: 0 }}>
              DOKUMENTERAD STATISTIK FRÅN <span className="text-neon">INSTAGRAM INSIGHTS</span>
            </h3>
            <span style={{ fontSize: '12.5px', color: 'var(--silver-dim)' }}>
              Klicka på valfri bild för att förstora och granska siffrorna
            </span>
          </div>

          <div className="mediakit-proof-grid">
            {proofScreenshots.map((shot, idx) => (
              <button
                key={shot.id}
                type="button"
                className="mediakit-proof-card"
                onClick={() => setActiveLightboxIndex(idx + 1)}
              >
                <div className="mediakit-proof-img-wrap">
                  <img src={shot.image} alt={shot.title} loading="lazy" />
                  <span className="mediakit-proof-badge">{shot.tag}</span>
                  <span className="mediakit-proof-zoom">
                    <Maximize2 size={14} />
                  </span>
                </div>
                <div style={{ padding: '14px 16px', textAlign: 'left' }}>
                  <strong style={{ display: 'block', color: '#fff', fontSize: '14.5px', marginBottom: '4px' }}>
                    {shot.title}
                  </strong>
                  <span style={{ color: 'var(--silver-dim)', fontSize: '12.5px', lineHeight: 1.45, display: 'block' }}>
                    {shot.subtitle}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ================================================================
            3. HUR VI JOBBAR & HUR DET BIDRAR TILL ERT FÖRETAG
           ================================================================ */}
        <section style={{ marginBottom: '64px' }}>
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 32px' }}>
            <div className="mediakit-section-kicker">
              <Flame size={15} />
              <span>2 &amp; 4. METOD, LUCKA &amp; EFFEKT FÖR PARTNERS</span>
            </div>
            <h2 className="mediakit-section-title">
              HUR VI JOBBAR &amp; <span className="text-neon">BIDRAR TILL ER</span>
            </h2>
            <p style={{ color: 'var(--silver-dim)', fontSize: '15px', lineHeight: 1.6, margin: 0 }}>
              Vi levererar underhållning med lokal trovärdighet i Västra Götaland istället för traditionell reklam folk scrollar förbi.
            </p>
          </div>

          {/* 4 Work Pillars */}
          <div className="mediakit-pillars-grid" style={{ marginBottom: '24px' }}>
            {workPillars.map((pillar, idx) => (
              <div key={pillar.id} className="mediakit-pillar-card">
                <span className="mediakit-pillar-num">0{idx + 1}</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', color: '#fff', margin: '0 0 8px' }}>
                  {pillar.title}
                </h3>
                <p style={{ color: 'var(--silver)', fontSize: '13.5px', lineHeight: 1.6, margin: 0 }}>
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* What fits best & VG Gap */}
          <div className="mediakit-charts-grid">
            {partnerValueItems.map((item) => (
              <div key={item.category} className="schedule-info-box" style={{ padding: '22px' }}>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '0.1em',
                    color: 'var(--neon-green)',
                    display: 'block',
                    marginBottom: '6px',
                  }}
                >
                  {item.category}
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', color: '#fff', margin: '0 0 8px' }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--silver-dim)', fontSize: '13.5px', lineHeight: 1.6, margin: 0 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
            4. VÄLJ ERT MEDIA KIT & PRISSÄTTNINGSNIVÅER
           ================================================================ */}
        <section ref={packagesRef} id="valj-kit" style={{ marginBottom: '48px' }}>
          <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 32px' }}>
            <div className="mediakit-section-kicker">
              <FileText size={15} />
              <span>5. MEDIA KIT &amp; SAMARBETSNIVÅER</span>
            </div>
            <h2 className="mediakit-section-title">
              VÄLJ DET KIT SOM <span className="text-neon">PASSAR ER BÄST</span>
            </h2>
            <p style={{ color: 'var(--silver-dim)', fontSize: '15px', lineHeight: 1.6, margin: 0 }}>
              Klicka på det paket ni vill starta med nedan så förifylls ert val direkt i bokningsformuläret. Allt sker med tydliga leverabler och faktura (+ moms).
            </p>
          </div>

          <div className="mediakit-packages-grid">
            {mediaKitPackages.map((pkg) => {
              const isSelected = selectedPackage.id === pkg.id;
              return (
                <div
                  key={pkg.id}
                  className={`mediakit-package-card ${isSelected ? 'is-selected' : ''}`}
                  style={{
                    ['--pkg-accent' as any]: pkg.accentColor,
                    ['--pkg-glow' as any]: pkg.glowColor,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <span
                      style={{
                        fontSize: '10.5px',
                        fontWeight: 800,
                        letterSpacing: '0.1em',
                        padding: '4px 10px',
                        borderRadius: '999px',
                        background: `${pkg.accentColor}22`,
                        color: pkg.accentColor,
                        border: `1px solid ${pkg.accentColor}66`,
                      }}
                    >
                      {pkg.badge}
                    </span>
                    {isSelected && (
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 800,
                          color: 'var(--neon-green)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <CheckCircle2 size={14} />
                        VALT KIT
                      </span>
                    )}
                  </div>

                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', color: '#fff', margin: '0 0 4px' }}>
                    {pkg.name}
                  </h3>
                  <div style={{ fontSize: '12.5px', color: 'var(--silver-dim)', marginBottom: '12px' }}>
                    Period: <strong style={{ color: '#fff' }}>{pkg.period}</strong>
                  </div>

                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '22px',
                      color: pkg.accentColor,
                      marginBottom: '12px',
                      lineHeight: 1.2,
                    }}
                  >
                    {pkg.priceLabel}
                  </div>

                  <p style={{ color: 'var(--silver)', fontSize: '13.5px', lineHeight: 1.55, margin: '0 0 18px' }}>
                    {pkg.summary}
                  </p>

                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 22px', display: 'flex', flexDirection: 'column', gap: '9px', flex: 1 }}>
                    {pkg.deliverables.map((point, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '13px', color: '#e2e8f0', lineHeight: 1.45 }}>
                        <CheckCircle2 size={15} style={{ color: pkg.accentColor, flexShrink: 0, marginTop: '2px' }} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => handleSelectPackage(pkg)}
                    className={isSelected ? 'btn btn--neon' : 'btn btn--outline'}
                    style={{ width: '100%', justifyContent: 'center', whiteSpace: 'nowrap' }}
                  >
                    <span>{isSelected ? 'VALT: BOKA NEDAN' : 'VÄLJ DETTA KIT'}</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================================================================
            5. BOKNINGSFORMULÄR & FAKTURERING (+ MOMS)
           ================================================================ */}
        <section ref={formRef} id="samarbete-formular" className="mediakit-booking-wrap">
          <div className="mediakit-booking-grid">
            {/* Left Info & Invoice Transparency */}
            <div style={{ minWidth: 0 }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '11.5px',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  color: 'var(--neon-green)',
                  marginBottom: '10px',
                }}
              >
                <Receipt size={15} />
                <span>STEG 2 • SKICKA FÖRFRÅGAN &amp; HANTERA FAKTURERING</span>
              </span>

              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 38px)', color: '#fff', margin: '0 0 14px', lineHeight: 1.1 }}>
                REDO ATT <span className="text-neon">SAMARBETA?</span>
              </h2>

              <p style={{ color: 'var(--silver)', fontSize: '14.5px', lineHeight: 1.65, margin: '0 0 20px' }}>
                När ni fyller i och skickar detta formulär går er förfrågan direkt till{' '}
                <strong style={{ color: '#fff' }}>{siteConfig.email}</strong> som en komplett samarbetssammanställning,
                på samma smidiga sätt som vår webbshop.
              </p>

              {/* Selected Package Summary Card */}
              <div
                style={{
                  background: 'rgba(16, 255, 96, 0.08)',
                  border: '1px solid rgba(16, 255, 96, 0.35)',
                  borderRadius: '14px',
                  padding: '16px 18px',
                  marginBottom: '18px',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--neon-green)', letterSpacing: '0.08em', marginBottom: '4px' }}>
                  VALT MEDIA KIT JUST NU
                </div>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: '22px', color: '#fff', display: 'block' }}>
                  {selectedPackage.name} • {selectedPackage.period}
                </strong>
                <span style={{ fontSize: '13.5px', color: '#cbd5e1' }}>{selectedPackage.priceLabel}</span>
              </div>

              {/* VAT / Invoice Guarantee Box */}
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '14px',
                  padding: '16px 18px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontWeight: 800, fontSize: '14px', marginBottom: '6px' }}>
                  <ShieldCheck size={17} className="text-neon" />
                  <span>Faktura + Moms &amp; Avdragsgill Affärsrelation</span>
                </div>
                <p style={{ margin: 0, fontSize: '13px', color: 'var(--silver-dim)', lineHeight: 1.55 }}>
                  Ren produktleverans ersätter sällan ett kommersiellt upplägg fullt ut. När mailet når oss stämmer vi av
                  upplägget tillsammans och skickar en tydlig <strong style={{ color: '#fff' }}>faktura + moms</strong> med
                  specificerade motprestationer så vi kan starta samarbetet direkt.
                </p>
              </div>
            </div>

            {/* Right Interactive Form / Success State */}
            <div style={{ minWidth: 0 }}>
              {submitSuccess ? (
                <div
                  style={{
                    background: 'rgba(16, 255, 96, 0.08)',
                    border: '1px solid var(--neon-green)',
                    borderRadius: '16px',
                    padding: '28px 24px',
                    textAlign: 'center',
                  }}
                >
                  <CheckCircle2 size={46} className="text-neon" style={{ margin: '0 auto 12px', display: 'block' }} />
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', color: '#fff', margin: '0 0 10px' }}>
                    SAMARBETSFÖRFRÅGAN SKICKAD!
                  </h3>
                  <p style={{ color: '#e2e8f0', fontSize: '14.5px', lineHeight: 1.6, margin: '0 0 18px' }}>
                    Tack <strong>{contactName}</strong> ({company})! Vi har tagit emot ert val av{' '}
                    <strong style={{ color: 'var(--neon-green)' }}>{selectedPackage.name}</strong> i vår mejl och återkommer
                    inom kort för att spika kampanjplan och hantera fakturering (+ moms) så vi kan börja samarbeta tillsammans!
                  </p>
                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() => {
                        setSubmitSuccess(false);
                        setCompany('');
                        setOrgNumber('');
                        setContactName('');
                        setPhone('');
                        setEmail('');
                        setMessage('');
                      }}
                    >
                      SKICKA EN NY FÖRFRÅGAN
                    </button>
                    <a
                      href={`https://ig.me/m/futsalboys.se?text=${dmPreText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--neon btn--sm"
                    >
                      <Instagram size={15} />
                      <span>SKRIV PÅ INSTAGRAM DM</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mediakit-form">
                  <div className="mediakit-form-row">
                    <div className="mediakit-field">
                      <label htmlFor="mk-package">Valt Media Kit</label>
                      <div className="mediakit-select-wrap">
                        <select
                          id="mk-package"
                          value={selectedPackage.id}
                          onChange={(e) => {
                            const found = mediaKitPackages.find((p) => p.id === e.target.value);
                            if (found) {
                              setSelectedPackage(found);
                              setBudgetTier(found.defaultBudgetOption);
                            }
                          }}
                        >
                          {mediaKitPackages.map((pkg) => (
                            <option key={pkg.id} value={pkg.id}>
                              {pkg.name} ({pkg.period})
                            </option>
                          ))}
                        </select>
                        <ChevronDown size={16} className="mediakit-select-chevron" />
                      </div>
                    </div>

                    <div className="mediakit-field">
                      <label htmlFor="mk-budget">Pris- &amp; Ersättningsnivå (exkl. moms)</label>
                      <div className="mediakit-select-wrap">
                        <select
                          id="mk-budget"
                          value={budgetTier}
                          onChange={(e) => setBudgetTier(e.target.value)}
                        >
                          {budgetTierOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <ChevronDown size={16} className="mediakit-select-chevron" />
                      </div>
                    </div>
                  </div>

                  <div className="mediakit-form-row">
                    <div className="mediakit-field">
                      <label htmlFor="mk-company">Företag / Förening *</label>
                      <input
                        id="mk-company"
                        type="text"
                        placeholder="T.ex. Stillon Watches AB"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        required
                      />
                    </div>

                    <div className="mediakit-field">
                      <label htmlFor="mk-orgnr">Organisationsnummer (för faktura)</label>
                      <input
                        id="mk-orgnr"
                        type="text"
                        placeholder="XXXXXX-XXXX"
                        value={orgNumber}
                        onChange={(e) => setOrgNumber(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="mediakit-form-row">
                    <div className="mediakit-field">
                      <label htmlFor="mk-contact">Kontaktperson *</label>
                      <input
                        id="mk-contact"
                        type="text"
                        placeholder="För- och efternamn"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="mediakit-field">
                      <label htmlFor="mk-phone">Telefonnummer *</label>
                      <input
                        id="mk-phone"
                        type="tel"
                        placeholder="07X-XXX XX XX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="mediakit-field">
                    <label htmlFor="mk-email">E-postadress (dit vi svarar &amp; skickar momsfaktura) *</label>
                    <input
                      id="mk-email"
                      type="email"
                      placeholder="namn@foretag.se"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mediakit-field">
                    <label htmlFor="mk-message">Vad vill ni uppnå eller aktivera tillsammans?</label>
                    <textarea
                      id="mk-message"
                      rows={3}
                      placeholder="Berätta kort om er produkt, kampanjperiod, giveaway eller cupaktivering..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  {errorMessage && (
                    <div
                      style={{
                        padding: '10px 14px',
                        borderRadius: '10px',
                        background: 'rgba(239, 68, 68, 0.14)',
                        border: '1px solid rgba(239, 68, 68, 0.45)',
                        color: '#fca5a5',
                        fontSize: '13px',
                      }}
                    >
                      {errorMessage}
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', marginTop: '4px' }}>
                    <button
                      type="submit"
                      className="btn btn--neon"
                      disabled={submitting}
                      style={{ flex: '1 1 240px', justifyContent: 'center', whiteSpace: 'nowrap' }}
                    >
                      <Send size={16} />
                      <span>{submitting ? 'SKICKAR TILL FUTSAL BOYS...' : 'SKICKA SAMARBETSFÖRFRÅGAN'}</span>
                    </button>
                    <a
                      href={`mailto:${siteConfig.email}?subject=Media%20Kit%20Samarbete`}
                      className="btn btn--outline btn--sm"
                      style={{ justifyContent: 'center' }}
                    >
                      <Mail size={15} />
                      <span>MEJLA DIREKT</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Lightbox Modal for Stat Screenshots */}
      {activeScreenshot && activeLightboxIndex !== null && (
        <div
          className="mediakit-lightbox"
          onClick={() => setActiveLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeScreenshot.title}
        >
          <div className="mediakit-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <div className="mediakit-lightbox-counter">
              <span className="text-neon">{activeLightboxIndex + 1}</span> / {lightboxImages.length}
            </div>

            <button
              type="button"
              className="mediakit-lightbox-close"
              onClick={() => setActiveLightboxIndex(null)}
              aria-label="Stäng förhandsvisning"
            >
              <X size={20} />
            </button>

            <div className="mediakit-lightbox-media">
              <button
                type="button"
                className="mediakit-lightbox-nav mediakit-lightbox-nav--prev"
                onClick={handlePrevLightbox}
                aria-label="Föregående bild"
                title="Föregående bild"
              >
                <ChevronLeft size={26} />
              </button>

              <img src={activeScreenshot.image} alt={activeScreenshot.title} />

              <button
                type="button"
                className="mediakit-lightbox-nav mediakit-lightbox-nav--next"
                onClick={handleNextLightbox}
                aria-label="Nästa bild"
                title="Nästa bild"
              >
                <ChevronRight size={26} />
              </button>
            </div>

            <div style={{ padding: '14px 18px', background: '#0c1016', borderTop: '1px solid var(--border-subtle)' }}>
              <strong style={{ display: 'block', color: '#fff', fontSize: '16px', marginBottom: '2px' }}>
                {activeScreenshot.title}
              </strong>
              <span style={{ color: 'var(--silver-dim)', fontSize: '13px' }}>{activeScreenshot.subtitle}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
