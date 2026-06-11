// Eyespay — "Inviter un ami" (new-user referral screen).
// The reward (+1 000 XOF) is the star, flanked by two connected avatars
// (you + your friend) with a pulsing beam between them. Confetti drifts,
// the number counts up, share options are interactive. On-brand: aurora,
// lime, glass, grain, the eye as "I see you, you see me — we both win."

function InviteFriend({ tweaks = {}, runId = 0 }) {
  const {
    accent = '#4ade80',
    accentLime = '#a3e635',
    reward = 1000,
    code = 'NICK-EYP-7842',
    userName = 'Nick',
    mood = 'aurora',
    grain = true,
    showHowItWorks = true,
  } = tweaks;

  // ── count-up animation ──
  const [count, setCount] = React.useState(0);
  React.useEffect(() => {
    setCount(0);
    const dur = 1300;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(ease * reward));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    // delay start to sync with entrance
    const d = setTimeout(() => { raf = requestAnimationFrame(tick); }, 600);
    return () => { clearTimeout(d); cancelAnimationFrame(raf); };
  }, [reward, runId]);

  // ── copy state ──
  const [copied, setCopied] = React.useState(false);
  const copyCode = () => {
    setCopied(true);
    try { navigator.clipboard.writeText(code); } catch(e) {}
    setTimeout(() => setCopied(false), 2200);
  };

  // ── confetti particles (generated once per runId) ──
  const confetti = React.useMemo(() => {
    const colors = [accentLime, accent, '#facc15', '#86efac', '#fff'];
    return Array.from({ length: 14 }, (_, i) => ({
      left: `${6 + Math.random() * 88}%`,
      size: 3 + Math.random() * 5,
      color: colors[i % colors.length],
      delay: `${0.3 + Math.random() * 1.8}s`,
      dur: `${2.5 + Math.random() * 2}s`,
      rot: Math.random() * 360,
      shape: i % 3 === 0 ? '50%' : i % 3 === 1 ? '2px' : '0',
    }));
  }, [runId, accentLime, accent]);

  const auroraBg = {
    aurora: `radial-gradient(120% 80% at 50% 15%, ${accentLime}22 0%, ${accent}18 28%, rgba(13,74,46,0.10) 52%, #040806 80%)`,
    deep: `radial-gradient(120% 90% at 50% 20%, rgba(22,163,74,0.22) 0%, rgba(7,40,26,0.16) 42%, #02050399 72%, #020503 100%)`,
    minimal: 'radial-gradient(130% 100% at 50% 30%, #0a140f 0%, #050a08 60%, #040806 100%)',
  }[mood];

  const fmtReward = count.toLocaleString('fr-FR').replace(/\u202f/g, ' ');

  const shareButtons = [
    { label: 'WhatsApp', color: '#25d366',
      icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.553 4.12 1.521 5.855L.054 23.573a.5.5 0 00.612.612l5.718-1.467A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.82a9.8 9.8 0 01-5.228-1.508l-.375-.223-3.387.869.889-3.321-.245-.389A9.79 9.79 0 012.18 12 9.82 9.82 0 0112 2.18 9.82 9.82 0 0121.82 12 9.82 9.82 0 0112 21.82z" fillRule="evenodd"/></svg> },
    { label: 'SMS', color: '#60a5fa',
      icon: <Icon d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" size={20} stroke={1.8} /> },
    { label: 'Copier', color: accentLime,
      icon: <Icon d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 2h6v4H9z" size={20} stroke={1.8} /> },
    { label: 'Plus', color: 'rgba(255,255,255,0.7)',
      icon: <Icon d="M4 12v0a1 1 0 0 1 1 1v0a1 1 0 0 1-1 1v0a1 1 0 0 1-1-1v0a1 1 0 0 1 1-1zM12 12v0a1 1 0 0 1 1 1v0a1 1 0 0 1-1 1v0a1 1 0 0 1-1-1v0a1 1 0 0 1 1-1zM20 12v0a1 1 0 0 1 1 1v0a1 1 0 0 1-1 1v0a1 1 0 0 1-1-1v0a1 1 0 0 1 1-1z" size={20} stroke={2.4} /> },
  ];

  const steps = [
    { ic: <Icon d="m22 2-7 20-4-9-9-4 20-7z" size={16} stroke={1.8} />, l: 'Partagez', s: 'votre code' },
    { ic: <Icon d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM19 8v6M22 11h-6" size={16} stroke={1.8} />, l: "Ami s'inscrit", s: 'avec votre code' },
    { ic: <Icon d="M12 3v6M12 15v6M3 12h6M15 12h6M5.5 5.5l4 4M14.5 14.5l4 4M5.5 18.5l4-4M14.5 9.5l4-4" size={16} stroke={1.6} />, l: `${reward.toLocaleString('fr-FR')} XOF`, s: 'chacun' },
  ];

  return (
    <div className="inv" key={runId} style={{ '--accent': accent, '--lime': accentLime }}>
      <div className="inv-aurora" style={{ background: auroraBg }} />
      <div className="inv-vignette" />
      {grain && <div className="inv-grain" />}

      {/* confetti */}
      <div className="inv-confetti" aria-hidden="true">
        {confetti.map((c, i) => (
          <span key={i} className="inv-conf-p" style={{
            left: c.left, width: c.size, height: c.size, background: c.color,
            borderRadius: c.shape, animationDelay: c.delay, animationDuration: c.dur,
            transform: `rotate(${c.rot}deg)`,
          }} />
        ))}
      </div>

      {/* top bar */}
      <div className="inv-top">
        <button className="inv-back" aria-label="Retour">
          <Icon d="m15 6-6 6 6 6" size={18} stroke={2.2} />
        </button>
        <span className="inv-top-badge">Étape 4</span>
      </div>

      {/* ── HERO ── */}
      <div className="inv-hero">
        {/* reward halo */}
        <div className="inv-halo" style={{
          background: `radial-gradient(circle, ${accentLime}44 0%, ${accentLime}11 40%, transparent 68%)`,
        }} />

        {/* orbiting sparkles */}
        <div className="inv-spark inv-spark-a"><span style={{ background: accentLime }} /></div>
        <div className="inv-spark inv-spark-b"><span style={{ background: accent }} /></div>
        <div className="inv-spark inv-spark-c"><span style={{ background: '#fff' }} /></div>

        <div className="inv-reward">
          <span className="inv-plus">+</span>
          <span className="inv-num">{fmtReward}</span>
        </div>
        <div className="inv-cur">XOF</div>
        <div className="inv-pour">pour vous deux</div>
      </div>

      {/* ── Connected avatars ── */}
      <div className="inv-connect">
        <div className="inv-av-wrap">
          <Avatar name={userName || 'Nick Ohmy'} size={50} ring="#040806" />
          <span className="inv-av-label">Vous</span>
        </div>
        <div className="inv-beam">
          <div className="inv-beam-line" style={{ background: `linear-gradient(90deg, ${accentLime}88, ${accent}88)` }} />
          <div className="inv-beam-glow" style={{
            background: `linear-gradient(90deg, transparent, ${accentLime}, transparent)`,
          }} />
          <div className="inv-beam-badge" style={{ background: accent, color: '#052012' }}>
            <Icon d="M12 3v6M12 15v6M3 12h6M15 12h6M5.5 5.5l4 4M14.5 14.5l4 4M5.5 18.5l4-4M14.5 9.5l4-4" size={13} stroke={1.8} />
          </div>
        </div>
        <div className="inv-av-wrap">
          <div className="inv-av-empty" style={{ borderColor: `${accentLime}66` }}>
            <Icon d="M19 8v6M22 11h-6" size={20} stroke={2.2} />
          </div>
          <span className="inv-av-label">Votre ami</span>
        </div>
      </div>

      {/* ── Code card ── */}
      <div className="inv-code-card">
        <div className="inv-code-label">Votre code de parrainage</div>
        <div className="inv-code-row">
          <span className="inv-code-val">{code}</span>
          <button className={`inv-code-btn ${copied ? 'ok' : ''}`} onClick={copyCode} style={{ '--accent': accent }}>
            {copied
              ? <Icon d="M5 12l4 4 10-10" size={16} stroke={2.6} />
              : <Icon d="M8 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-2M16 4h2a2 2 0 0 1 2 2v2M10 14h2M10 10h4M10 18h1" size={16} stroke={1.8} />}
          </button>
        </div>
        {copied && <div className="inv-toast">Code copié ✓</div>}
      </div>

      {/* ── Share buttons ── */}
      <div className="inv-shares">
        {shareButtons.map((b, i) => (
          <button key={i} className="inv-share" onClick={b.label === 'Copier' ? copyCode : undefined}>
            <div className="inv-share-ic" style={{ background: `${b.color}1f`, color: b.color, borderColor: `${b.color}33` }}>
              {b.icon}
            </div>
            <span>{b.label}</span>
          </button>
        ))}
      </div>

      {/* ── How it works ── */}
      {showHowItWorks && (
        <div className="inv-how">
          <div className="inv-how-label">Comment ça marche</div>
          <div className="inv-how-steps">
            {steps.map((s, i) => (
              <React.Fragment key={i}>
                {i > 0 && <div className="inv-how-dot">→</div>}
                <div className="inv-how-step">
                  <div className="inv-how-ic" style={{ color: accentLime }}>{s.ic}</div>
                  <div className="inv-how-l">{s.l}</div>
                  <div className="inv-how-s">{s.s}</div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* ── CTA ── */}
      <div className="inv-foot">
        <button className="inv-cta">
          <span className="inv-cta-sheen" />
          <span style={{ position: 'relative', zIndex: 1 }}>Inviter un ami</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ position: 'relative', zIndex: 1 }}>
            <path d="m22 2-7 20-4-9-9-4 20-7z" />
          </svg>
        </button>
        <div className="inv-foot-note">
          Offre limitée · valable pour votre premier ami invité
        </div>
      </div>
    </div>
  );
}

window.InviteFriend = InviteFriend;
