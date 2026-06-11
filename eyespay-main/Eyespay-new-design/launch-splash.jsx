// Eyespay — Launch / splash animation: "L'œil s'éveille".
// A cinematic boot sequence built entirely on CSS keyframes so it stays
// 60fps smooth. Sequence (at 1×):
//   0.0s  void
//   0.3s  a single green spark blooms at center (the pupil core)
//   0.8s  three concentric iris rings assemble + aperture blades retract
//   1.7s  a specular glint sweeps across the eye
//   2.1s  "eyespay" wordmark rises with a shine wipe, eye docks above it
//   3.0s  tagline fades up + a thin loader fills
//   ∞     steady state: pupil breathes, iris drifts, aurora pulses
//
// Speed is driven by a single --spd multiplier on .splash (set from Tweaks).
// Replay re-keys the root so every animation restarts from 0.

function LaunchSplash({ tweaks = {}, runId = 0 }) {
  const {
    accent = '#a3e635',
    tagline = "L'argent qui circule, en un clin d'œil.",
    mood = 'aurora',        // aurora | deep | minimal
    speed = 1,              // 0.5 (slow) .. 2 (fast) — higher = faster
    grain = true,
    showLoader = true,
  } = tweaks;

  // higher "speed" should mean faster → invert into a duration multiplier
  const spd = 1 / Math.max(0.35, speed);

  const auroraBg = {
    aurora: `radial-gradient(125% 90% at 50% 38%, ${accent}26 0%, rgba(22,163,74,0.16) 30%, rgba(13,74,46,0.10) 52%, #040806 78%)`,
    deep:   `radial-gradient(120% 95% at 50% 42%, rgba(22,163,74,0.20) 0%, rgba(7,40,26,0.18) 40%, #02050399 70%, #020503 100%)`,
    minimal: 'radial-gradient(130% 100% at 50% 45%, #0a140f 0%, #050a08 60%, #040806 100%)',
  }[mood] || 'transparent';

  return (
    <div
      key={runId}
      className="splash"
      style={{ '--accent': accent, '--spd': spd }}
    >
      {/* Aurora bloom backdrop */}
      <div className="splash-aurora" style={{ background: auroraBg }} />
      <div className="splash-aurora-pulse" style={{
        background: `radial-gradient(circle at 50% 42%, ${accent}1f 0%, transparent 45%)`,
      }} />

      {/* Cinematic finishing layers */}
      <div className="splash-vignette" />
      {grain && <div className="splash-grain" />}

      {/* Centered lockup group — stable layout, only opacity/transform animate */}
      <div className="splash-group">
        {/* ── The eye ───────────────────────────────────── */}
        <div className="eye-wrap">
          {/* soft halo behind the eye */}
          <div className="eye-halo" style={{
            background: `radial-gradient(circle, ${accent}55 0%, ${accent}1a 35%, transparent 68%)`,
          }} />

          {/* orbiting sparks */}
          <div className="orbit orbit-a"><span className="spark" /></div>
          <div className="orbit orbit-b"><span className="spark" /></div>
          <div className="orbit orbit-c"><span className="spark" /></div>

          {/* concentric iris rings */}
          <div className="ring ring-1" />
          <div className="ring ring-2" />
          <div className="ring ring-3" />

          {/* iris disc (conic fibers) */}
          <div className="iris" style={{
            background: `conic-gradient(from 0deg,
              ${accent}00 0deg, ${accent}88 14deg, ${accent}11 30deg,
              ${accent}99 70deg, ${accent}11 92deg, ${accent}77 130deg,
              ${accent}11 156deg, ${accent}aa 200deg, ${accent}11 228deg,
              ${accent}88 270deg, ${accent}11 300deg, ${accent}99 336deg, ${accent}00 360deg)`,
          }} />
          <div className="iris-glow" style={{
            background: `radial-gradient(circle, ${accent}00 38%, ${accent}66 60%, transparent 78%)`,
          }} />

          {/* pupil + living core */}
          <div className="pupil">
            <div className="pupil-core" style={{
              background: `radial-gradient(circle at 42% 38%, #ffffff 0%, ${accent} 22%, #16a34a 55%, #06231a 100%)`,
            }} />
          </div>

          {/* specular glint */}
          <div className="glint" />

          {/* aperture blades that retract as the eye opens */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="blade" style={{ transform: `rotate(${i * 60}deg)` }}>
              <span style={{ background: `linear-gradient(180deg, #0a140f 0%, #050a08 100%)` }} />
            </div>
          ))}
        </div>

        {/* ── Wordmark ──────────────────────────────────── */}
        <div className="wordmark">
          <span className="wm-text">
            <span className="wm-eyes">eyes</span><span className="wm-pay" style={{ color: accent }}>pay</span>
          </span>
          <span className="wm-shine" />
        </div>

        {/* ── Tagline ───────────────────────────────────── */}
        <div className="tagline">{tagline}</div>

        {/* ── Loader ────────────────────────────────────── */}
        {showLoader && (
          <div className="loader">
            <div className="loader-fill" style={{
              background: `linear-gradient(90deg, #16a34a, ${accent})`,
              boxShadow: `0 0 10px ${accent}aa`,
            }} />
          </div>
        )}
      </div>
    </div>
  );
}

window.LaunchSplash = LaunchSplash;
