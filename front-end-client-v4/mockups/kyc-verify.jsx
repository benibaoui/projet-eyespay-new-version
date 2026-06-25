// Eyespay — "Vérifier mon identité" (new-user KYC intro).
// The brand eye becomes a biometric scanner: a face-capture reticle locks
// around a breathing iris, a beam sweeps, a radar arc rotates. Identity
// verification IS the wink — "en un clin d'œil".
//
// State machine: idle → scanning → locked. Pressing the CTA plays a ~2.6s
// liveness scan that culminates in a green lock + check, then settles.
// All motion is CSS-keyframe driven (defined in the host <style>) and gated
// on prefers-reduced-motion via the host.

function VerifyIdentity({ tweaks = {}, runId = 0, onStart = null }) {
  const {
    accent = '#4ade80',
    accentLime = '#a3e635',
    title = 'Vérifions votre\nidentité',
    cta = 'Commencer',
    minutes = 2,
    mood = 'aurora',
    grain = true,
    showTrust = true,
  } = tweaks;

  const [phase, setPhase] = React.useState('idle'); // idle | scanning | locked
  const timers = React.useRef([]);

  // reset whenever the host re-keys (tweak change / replay)
  React.useEffect(() => {
    setPhase('idle');
    timers.current.forEach(clearTimeout);
    timers.current = [];
    return () => timers.current.forEach(clearTimeout);
  }, [runId]);

  const runScan = () => {
    if (phase === 'scanning') return;
    timers.current.forEach(clearTimeout);
    setPhase('scanning');
    if (onStart) {
      // advance into the real flow after the lock lands
      timers.current = [
        setTimeout(() => setPhase('locked'), 1500),
        setTimeout(() => onStart(), 2300),
      ];
    } else {
      // standalone demo: lock then settle back to idle
      timers.current = [
        setTimeout(() => setPhase('locked'), 2400),
        setTimeout(() => setPhase('idle'), 5200),
      ];
    }
  };

  const auroraBg = {
    aurora: `radial-gradient(125% 85% at 50% 30%, ${accent}24 0%, rgba(22,163,74,0.15) 30%, rgba(13,74,46,0.10) 52%, #040806 78%)`,
    deep: `radial-gradient(120% 95% at 50% 36%, rgba(22,163,74,0.18) 0%, rgba(7,40,26,0.16) 40%, #02050399 70%, #020503 100%)`,
    minimal: 'radial-gradient(130% 100% at 50% 40%, #0a140f 0%, #050a08 60%, #040806 100%)',
  }[mood] || 'transparent';

  const titleLines = title.split('\n');

  // ── Step rows ──────────────────────────────────────────────
  const steps = [
    {
      n: '1',
      label: 'Un selfie rapide',
      sub: 'On confirme que c’est bien vous, en direct',
      time: '20 s',
      icon: <Icon d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L19 6h0a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" size={19} stroke={1.7} />,
    },
    {
      n: '2',
      label: 'Votre pièce d’identité',
      sub: 'CNI, passeport ou permis de conduire',
      time: '1 min',
      icon: <Icon d="M3 6h18v12H3zM7 10a1.6 1.6 0 1 0 0 3.2A1.6 1.6 0 0 0 7 10zM12 10h6M12 14h4" size={19} stroke={1.7} />,
    },
  ];

  const heroScanning = phase === 'scanning';
  const heroLocked = phase === 'locked';
  const lockColor = heroLocked ? accent : accentLime;

  return (
    <div className={`kyc ${phase}`} style={{ '--accent': accent, '--lime': accentLime, '--lock': lockColor }}>
      {/* backdrop */}
      <div className="kyc-aurora" style={{ background: auroraBg }} />
      <div className="kyc-aurora-pulse" style={{
        background: `radial-gradient(circle at 50% 30%, ${accent}1f 0%, transparent 46%)`,
      }} />
      <div className="kyc-vignette" />
      {grain && <div className="kyc-grain" />}

      {/* top bar: skip */}
      <div className="kyc-top">
        <div className="kyc-step-pill">
          <span className="kyc-dot" /> Sécurité du compte
        </div>
        <button className="kyc-skip" onClick={(e) => e.preventDefault()}>Plus tard</button>
      </div>

      {/* ── HERO: scanning eye ──────────────────────────────── */}
      <div className="kyc-hero">
        <div className="eye-stage">
          <div className="eye-halo" style={{
            background: `radial-gradient(circle, ${lockColor}55 0%, ${lockColor}1a 36%, transparent 70%)`,
          }} />

          {/* rotating radar arc */}
          <div className="radar">
            <span className="radar-arc" style={{
              background: `conic-gradient(from 0deg, transparent 0deg, ${accentLime}00 250deg, ${accentLime}cc 350deg, ${accentLime} 360deg)`,
            }} />
          </div>

          {/* orbiting sparks */}
          <div className="orbit orbit-a"><span className="spark" /></div>
          <div className="orbit orbit-b"><span className="spark" /></div>

          {/* concentric rings */}
          <div className="ring ring-1" />
          <div className="ring ring-2" />

          {/* iris + pupil */}
          <div className="iris" style={{
            background: `conic-gradient(from 0deg,
              ${accentLime}00 0deg, ${accentLime}88 14deg, ${accentLime}11 30deg,
              ${accentLime}99 70deg, ${accentLime}11 92deg, ${accentLime}77 130deg,
              ${accentLime}11 156deg, ${accentLime}aa 200deg, ${accentLime}11 228deg,
              ${accentLime}88 270deg, ${accentLime}11 300deg, ${accentLime}99 336deg, ${accentLime}00 360deg)`,
          }} />
          <div className="iris-glow" style={{
            background: `radial-gradient(circle, ${accentLime}00 38%, ${accentLime}66 60%, transparent 78%)`,
          }} />
          <div className="pupil">
            <div className="pupil-core" style={{
              background: `radial-gradient(circle at 42% 38%, #ffffff 0%, ${accentLime} 22%, #16a34a 55%, #06231a 100%)`,
            }} />
          </div>
          <div className="glint" />

          {/* face-capture reticle (square brackets) */}
          <div className="reticle">
            {['tl', 'tr', 'bl', 'br'].map((c) => (
              <span key={c} className={`bracket b-${c}`} style={{ borderColor: lockColor }} />
            ))}
          </div>

          {/* sweeping scan beam */}
          <div className="beam" style={{
            background: `linear-gradient(90deg, transparent, ${accentLime}, transparent)`,
            boxShadow: `0 0 16px ${accentLime}`,
          }} />

          {/* success check — only when locked */}
          <div className="lock-check" style={{ background: accent }}>
            <Icon d="M5 12l4 4 10-10" size={26} stroke={3} />
          </div>
        </div>

        {/* live status under the eye */}
        <div className="kyc-status">
          {phase === 'idle' && (
            <><span className="st-dot idle" /> Prêt à vous reconnaître</>
          )}
          {phase === 'scanning' && (
            <><span className="st-dot scan" /> Analyse en cours…</>
          )}
          {phase === 'locked' && (
            <><span className="st-dot done" /> Identité prête à vérifier</>
          )}
        </div>
      </div>

      {/* ── Title ────────────────────────────────────────────── */}
      <div className="kyc-titleblock">
        <h1 className="kyc-title">
          {titleLines.map((l, i) => (
            <span key={i} style={{ display: 'block' }}>{l}</span>
          ))}
        </h1>
        <p className="kyc-sub">
          Deux étapes, <strong>{minutes} minutes</strong>. Vous débloquez les
          paiements, l’épargne et les tontines.
        </p>
      </div>

      {/* ── Steps ────────────────────────────────────────────── */}
      <div className="kyc-steps">
        {steps.map((s, i) => (
          <div key={i} className="kyc-step" style={{ animationDelay: `${1.0 + i * 0.12}s` }}>
            <div className="kyc-step-ic">{s.icon}</div>
            <div className="kyc-step-body">
              <div className="kyc-step-row">
                <span className="kyc-step-label">{s.label}</span>
                <span className="kyc-step-time">{s.time}</span>
              </div>
              <div className="kyc-step-sub">{s.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ── CTA + trust ──────────────────────────────────────── */}
      <div className="kyc-foot">
        {showTrust && (
          <div className="kyc-trust">
            <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6zM9.2 12l2 2 3.8-4" size={14} stroke={1.9} />
            Chiffré de bout en bout · Conforme BCEAO · Données privées
          </div>
        )}
        <button className={`kyc-cta ${phase}`} onClick={runScan}>
          <span className="kyc-cta-sheen" />
          <span className="kyc-cta-label">
            {phase === 'scanning' ? 'Analyse…' : phase === 'locked' ? 'Vérification lancée' : cta}
          </span>
          {phase === 'idle' && (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          )}
          {phase === 'scanning' && <span className="kyc-cta-spin" />}
          {phase === 'locked' && (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12l4 4 10-10" />
            </svg>
          )}
        </button>
        <div className="kyc-foot-note">
          Environ {minutes} min · vous pouvez reprendre à tout moment
        </div>
      </div>
    </div>
  );
}

window.VerifyIdentity = VerifyIdentity;
