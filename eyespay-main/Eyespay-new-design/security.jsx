// Eyespay — "Sécurité" (PIN & biometrics detail).
// The hero IS the brand eye: when Face ID is on, the eye breathes with lime
// glow and a soft scan beam drifts. When off, the eye dims to a sleeping
// state. PIN row, devices, security score, danger zone.

const SEC_CSS = `
.sec {
  position:absolute; inset:0; overflow-y:auto; overflow-x:hidden;
  background:#040806; color:#f0f4ef;
  --accent:#4ade80; --lime:#a3e635;
  scrollbar-width:none;
}
.sec::-webkit-scrollbar { display:none; }
.sec-aurora {
  position:absolute; top:0; left:0; right:0; height:420px; z-index:0; pointer-events:none;
  transition:background 0.6s;
}
.sec.on .sec-aurora {
  background:radial-gradient(120% 100% at 50% 0%, rgba(163,230,53,0.18) 0%, rgba(74,222,128,0.10) 28%, rgba(13,74,46,0.06) 52%, transparent 80%);
}
.sec.off .sec-aurora {
  background:radial-gradient(120% 100% at 50% 0%, rgba(120,140,130,0.10) 0%, rgba(60,80,70,0.05) 30%, transparent 70%);
}
.sec-grain {
  position:absolute; inset:-50%; z-index:0; pointer-events:none; opacity:0.04; mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
.sec > *:not(.sec-aurora):not(.sec-grain) { position:relative; z-index:1; }

/* ── Top bar ── */
.sec-top {
  display:flex; align-items:center; justify-content:space-between;
  padding:62px 18px 4px;
}
.sec-back {
  width:38px; height:38px; border-radius:50%; cursor:pointer;
  display:flex; align-items:center; justify-content:center; color:rgba(255,255,255,0.85);
  background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.10);
}
.sec-back:hover { background:rgba(255,255,255,0.10); }
.sec-title { font-size:16px; font-weight:800; color:#fff; letter-spacing:-0.2px; }
.sec-help {
  width:38px; height:38px; border-radius:50%; cursor:pointer;
  display:flex; align-items:center; justify-content:center; color:rgba(255,255,255,0.7);
  background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.10);
}

/* ── Face ID hero ── */
.sec-hero {
  display:flex; flex-direction:column; align-items:center;
  padding:24px 0 8px;
}
.sec-eye {
  position:relative; width:148px; height:148px;
}
.sec-eye > * { position:absolute; inset:0; margin:auto; }
.sec-eye-halo {
  width:200px; height:200px; border-radius:50%;
  background:radial-gradient(circle, var(--lime)55 0%, var(--lime)11 38%, transparent 70%);
  filter:blur(8px); opacity:0; transition:opacity 0.5s;
}
.sec.on .sec-eye-halo { opacity:0.6; animation:sec-haloPulse 4s ease-in-out infinite; }
.sec-eye-ring1 { width:80px; height:80px; border-radius:50%; border:1.5px solid rgba(163,230,53,0.55); transition:border-color 0.5s, opacity 0.4s; }
.sec-eye-ring2 { width:114px; height:114px; border-radius:50%; border:1px solid rgba(255,255,255,0.14); }
.sec-eye-ring3 { width:148px; height:148px; border-radius:50%; border:1px solid rgba(255,255,255,0.07); }
.sec.off .sec-eye-ring1 { border-color:rgba(120,140,130,0.4); }
.sec-eye-iris {
  width:100px; height:100px; border-radius:50%;
  filter:blur(0.5px) saturate(140%); opacity:0; transition:opacity 0.5s;
  -webkit-mask:radial-gradient(circle, transparent 17%, #000 19%, #000 88%, transparent 100%);
          mask:radial-gradient(circle, transparent 17%, #000 19%, #000 88%, transparent 100%);
}
.sec.on .sec-eye-iris { opacity:0.9; animation:sec-irisSpin 22s linear infinite; }
.sec.off .sec-eye-iris { opacity:0.15; }
.sec-eye-pupil {
  width:44px; height:44px; border-radius:50%; background:#02100a;
  box-shadow:inset 0 0 0 2px rgba(0,0,0,0.6), inset 0 4px 10px rgba(0,0,0,0.8);
  transition:transform 0.5s;
}
.sec.off .sec-eye-pupil { transform:scaleY(0.18); }
.sec-eye-core {
  width:26px; height:26px; border-radius:50%;
  transition:opacity 0.4s;
}
.sec.on .sec-eye-core { animation:sec-coreBreath 3.4s ease-in-out infinite; }
.sec.off .sec-eye-core { opacity:0; }

/* face capture brackets framing the eye */
.sec-brackets { width:160px; height:160px; transition:opacity 0.4s; }
.sec.off .sec-brackets { opacity:0.3; }
.sec-br {
  position:absolute; width:22px; height:22px; border:0 solid;
  transition:border-color 0.5s;
}
.sec.on .sec-br { border-color:var(--lime); }
.sec.off .sec-br { border-color:rgba(120,140,130,0.5); }
.sec-br.tl { top:0; left:0; border-top-width:2.5px; border-left-width:2.5px; border-top-left-radius:7px; }
.sec-br.tr { top:0; right:0; border-top-width:2.5px; border-right-width:2.5px; border-top-right-radius:7px; }
.sec-br.bl { bottom:0; left:0; border-bottom-width:2.5px; border-left-width:2.5px; border-bottom-left-radius:7px; }
.sec-br.br { bottom:0; right:0; border-bottom-width:2.5px; border-right-width:2.5px; border-bottom-right-radius:7px; }

/* gentle scan beam when on */
.sec-eye-beam {
  width:130px; height:2px; border-radius:2px; opacity:0;
  background:linear-gradient(90deg, transparent, var(--lime), transparent);
  box-shadow:0 0 12px var(--lime);
}
.sec.on .sec-eye-beam { animation:sec-beam 5s ease-in-out infinite; }

/* status pill */
.sec-status {
  display:inline-flex; align-items:center; gap:7px; margin-top:22px;
  padding:7px 14px; border-radius:999px;
  font-size:12px; font-weight:800; letter-spacing:0.1px;
  transition:all 0.4s;
}
.sec.on .sec-status {
  background:rgba(74,222,128,0.14); border:1px solid rgba(74,222,128,0.30); color:var(--accent);
}
.sec.off .sec-status {
  background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.10); color:rgba(255,255,255,0.55);
}
.sec-status .dot { width:7px; height:7px; border-radius:50%; }
.sec.on .sec-status .dot { background:var(--accent); box-shadow:0 0 8px var(--accent); }
.sec.off .sec-status .dot { background:rgba(255,255,255,0.4); }

.sec-h1 { margin:14px 22px 0; font-size:24px; font-weight:800; letter-spacing:-0.4px; color:#fff; text-align:center; }
.sec-sub { margin:8px 22px 0; font-size:12.5px; font-weight:500; color:rgba(255,255,255,0.50); text-align:center; line-height:1.5; max-width:300px; text-wrap:pretty; }

/* score chip */
.sec-score {
  display:flex; align-items:center; gap:11px; margin:18px 18px 0;
  padding:13px 16px; border-radius:18px;
  background:linear-gradient(135deg, rgba(163,230,53,0.10), rgba(22,163,74,0.04));
  border:1px solid rgba(163,230,53,0.20);
}
.sec-score-ic {
  width:38px; height:38px; border-radius:50%; flex-shrink:0;
  background:rgba(163,230,53,0.18); color:var(--lime);
  display:flex; align-items:center; justify-content:center;
  border:1px solid rgba(163,230,53,0.28);
}
.sec-score-l { font-size:10.5px; font-weight:800; color:rgba(255,255,255,0.42); text-transform:uppercase; letter-spacing:0.8px; }
.sec-score-v { font-size:14.5px; font-weight:800; color:#fff; margin-top:1px; letter-spacing:-0.2px; }
.sec-score-bar { flex:1; height:6px; border-radius:999px; background:rgba(255,255,255,0.08); overflow:hidden; }
.sec-score-fill { height:100%; border-radius:999px; background:linear-gradient(90deg, var(--lime), var(--accent)); box-shadow:0 0 8px var(--lime); }

/* ── Section ── */
.sec-section { padding:22px 18px 0; }
.sec-section-l {
  font-size:10.5px; font-weight:800; letter-spacing:1.2px; text-transform:uppercase;
  color:rgba(255,255,255,0.40); padding-left:14px; margin-bottom:8px;
}
.sec-card {
  border-radius:20px; overflow:hidden;
  background:rgba(255,255,255,0.035);
  border:1px solid rgba(255,255,255,0.07);
}
.sec-row {
  display:flex; align-items:center; gap:13px; padding:14px;
  cursor:pointer; position:relative; transition:background 0.15s;
}
.sec-row.nopointer { cursor:default; }
.sec-row:hover:not(.nopointer) { background:rgba(255,255,255,0.025); }
.sec-row + .sec-row::before {
  content:''; position:absolute; left:55px; right:0; top:0; height:1px;
  background:rgba(255,255,255,0.05);
}
.sec-row-ic {
  width:34px; height:34px; border-radius:10px; flex-shrink:0;
  display:flex; align-items:center; justify-content:center;
}
.sec-row-ic.green { background:rgba(163,230,53,0.10); color:var(--lime); border:1px solid rgba(163,230,53,0.15); }
.sec-row-ic.muted { background:rgba(255,255,255,0.05); color:rgba(255,255,255,0.55); border:1px solid rgba(255,255,255,0.08); }
.sec-row-ic.danger { background:rgba(251,113,133,0.10); color:#fb7185; border:1px solid rgba(251,113,133,0.20); }
.sec-row-body { flex:1; min-width:0; }
.sec-row-l { font-size:14px; font-weight:700; color:#fff; letter-spacing:-0.15px; }
.sec-row-s { font-size:11px; font-weight:600; color:rgba(255,255,255,0.45); margin-top:1px; }
.sec-row-s.accent { color:var(--accent); }
.sec-row-trail { color:rgba(255,255,255,0.30); display:flex; align-items:center; gap:8px; flex-shrink:0; }

/* toggle */
.sec-tog {
  position:relative; width:46px; height:28px; border-radius:999px; cursor:pointer; flex-shrink:0;
  background:rgba(255,255,255,0.10); transition:background 0.25s;
}
.sec-tog.on { background:var(--accent); }
.sec-tog::after {
  content:''; position:absolute; top:2px; left:2px; width:24px; height:24px; border-radius:50%;
  background:#fff; transition:transform 0.25s cubic-bezier(0.34,1.56,0.64,1);
  box-shadow:0 2px 6px rgba(0,0,0,0.3);
}
.sec-tog.on::after { transform:translateX(18px); }

/* device chip */
.sec-devchip {
  display:inline-flex; align-items:center; gap:4px;
  padding:3px 8px; border-radius:999px;
  background:rgba(74,222,128,0.14); color:var(--accent);
  font-size:9.5px; font-weight:800; letter-spacing:0.2px;
}

/* ── Animations ── */
@keyframes sec-spin { to { transform:rotate(360deg); } }
@keyframes sec-irisSpin { to { transform:rotate(360deg); } }
@keyframes sec-haloPulse { 0%, 100% { opacity:0.5; } 50% { opacity:0.78; } }
@keyframes sec-coreBreath {
  0%, 100% { transform:scale(1); box-shadow:0 0 14px var(--lime), 0 0 28px var(--lime); }
  50% { transform:scale(1.08); box-shadow:0 0 22px var(--lime), 0 0 48px var(--lime); }
}
@keyframes sec-beam {
  0%, 100% { top:30%; opacity:0; }
  20% { opacity:0.6; }
  50% { top:70%; opacity:0.6; }
  80% { opacity:0.6; }
}
@keyframes sec-rise { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
@keyframes sec-fadeIn { from { opacity:0; } to { opacity:1; } }
@media (prefers-reduced-motion: no-preference) {
  .sec-top     { animation:sec-fadeIn 0.5s ease 0.1s both; }
  .sec-hero    { animation:sec-rise 0.7s cubic-bezier(0.16,1,0.3,1) 0.2s both; }
  .sec-h1      { animation:sec-rise 0.6s cubic-bezier(0.16,1,0.3,1) 0.5s both; }
  .sec-sub     { animation:sec-rise 0.6s cubic-bezier(0.16,1,0.3,1) 0.6s both; }
  .sec-score   { animation:sec-rise 0.6s cubic-bezier(0.16,1,0.3,1) 0.75s both; }
  .sec-section { animation:sec-rise 0.55s cubic-bezier(0.16,1,0.3,1) both; }
  .sec-section:nth-of-type(2) { animation-delay:0.9s; }
  .sec-section:nth-of-type(3) { animation-delay:1.0s; }
  .sec-section:nth-of-type(4) { animation-delay:1.1s; }
}
`;

function Security({ tweaks = {}, runId = 0 }) {
  const accent = tweaks.accent || '#4ade80';
  const lime = tweaks.accentLime || '#a3e635';
  const initialFace = tweaks.faceId !== false;

  const [faceOn, setFaceOn] = React.useState(initialFace);
  const [touchOn, setTouchOn] = React.useState(false);
  const [notifyOn, setNotifyOn] = React.useState(true);

  React.useEffect(() => { setFaceOn(initialFace); }, [initialFace, runId]);

  const ic = {
    face: <Icon d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3M9 10h.01M15 10h.01M9 16s1 1 3 1 3-1 3-1" size={18} stroke={1.7} />,
    finger: <Icon d="M12 11v4a3 3 0 0 0 6 0v-3a8 8 0 1 0-16 0v3M9 11v4a3 3 0 0 0 6 0M6 11v4" size={18} stroke={1.7} />,
    pin: <Icon d="M4 7h16v12H4zM8 7V5a4 4 0 0 1 8 0v2M8 13h.01M12 13h.01M16 13h.01" size={18} stroke={1.7} />,
    bell: <Icon d="M6 8a6 6 0 0 1 12 0v5l1.5 3h-15L6 13zM10 19a2 2 0 0 0 4 0" size={18} stroke={1.7} />,
    phone: <Icon d="M7 4h10v16H7zM10 18h4" size={18} stroke={1.7} />,
    laptop: <Icon d="M3 5h18v11H3zM1 19h22M9 19l1-3h4l1 3" size={18} stroke={1.7} />,
    danger: <Icon d="M10.3 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01" size={18} stroke={1.8} />,
    chev: <Icon d="m9 6 6 6-6 6" size={14} stroke={2} />,
    shield: <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6zM9 12l2 2 4-4" size={20} stroke={1.8} />,
    help: <Icon d="M9.1 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" size={18} stroke={1.8} />,
  };

  return (
    <div className={`sec ${faceOn ? 'on' : 'off'}`} style={{ '--accent': accent, '--lime': lime }}>
      <style>{SEC_CSS}</style>
      <div className="sec-aurora" />
      <div className="sec-grain" />

      {/* Top bar */}
      <div className="sec-top">
        <button className="sec-back" aria-label="Retour">
          <Icon d="m15 6-6 6 6 6" size={18} stroke={2.2} />
        </button>
        <div className="sec-title">Sécurité</div>
        <button className="sec-help" aria-label="Aide">{ic.help}</button>
      </div>

      {/* Face ID eye hero */}
      <div className="sec-hero">
        <div className="sec-eye" onClick={() => setFaceOn(v => !v)} style={{ cursor: 'pointer' }}>
          <div className="sec-eye-halo" />
          <div className="sec-brackets">
            <span className="sec-br tl" /><span className="sec-br tr" />
            <span className="sec-br bl" /><span className="sec-br br" />
          </div>
          <div className="sec-eye-ring3" />
          <div className="sec-eye-ring2" />
          <div className="sec-eye-ring1" />
          <div className="sec-eye-iris" style={{
            background: `conic-gradient(from 0deg,
              ${lime}00 0deg, ${lime}88 14deg, ${lime}11 30deg,
              ${lime}99 70deg, ${lime}11 92deg, ${lime}77 130deg,
              ${lime}11 156deg, ${lime}aa 200deg, ${lime}11 228deg,
              ${lime}88 270deg, ${lime}11 300deg, ${lime}99 336deg, ${lime}00 360deg)`,
          }} />
          <div className="sec-eye-pupil" />
          <div className="sec-eye-core" style={{
            background: `radial-gradient(circle at 42% 38%, #fff 0%, ${lime} 22%, #16a34a 55%, #06231a 100%)`,
          }} />
          <div className="sec-eye-beam" />
        </div>

        <div className="sec-status">
          <span className="dot" />
          Face ID {faceOn ? 'activé' : 'désactivé'}
        </div>
      </div>

      <h1 className="sec-h1">PIN & biométrie</h1>
      <p className="sec-sub">
        Votre œil et votre code à 6 chiffres protègent chaque paiement, chaque virement, chaque nouvelle connexion.
      </p>

      {/* Security score */}
      <div className="sec-score">
        <div className="sec-score-ic">{ic.shield}</div>
        <div style={{ minWidth: 0, flex: 'none' }}>
          <div className="sec-score-l">Score</div>
          <div className="sec-score-v">94 / 100</div>
        </div>
        <div className="sec-score-bar">
          <div className="sec-score-fill" style={{ width: '94%' }} />
        </div>
      </div>

      {/* Biometrics */}
      <div className="sec-section">
        <div className="sec-section-l">Biométrie</div>
        <div className="sec-card">
          <div className="sec-row nopointer" onClick={() => setFaceOn(v => !v)}>
            <div className="sec-row-ic green">{ic.face}</div>
            <div className="sec-row-body">
              <div className="sec-row-l">Face ID</div>
              <div className={`sec-row-s ${faceOn ? 'accent' : ''}`}>
                {faceOn ? 'Activé · paiements + connexion' : 'Désactivé'}
              </div>
            </div>
            <div className={`sec-tog ${faceOn ? 'on' : ''}`} style={{ '--accent': accent }} />
          </div>
          <div className="sec-row nopointer" onClick={() => setTouchOn(v => !v)}>
            <div className="sec-row-ic muted">{ic.finger}</div>
            <div className="sec-row-body">
              <div className="sec-row-l">Touch ID</div>
              <div className="sec-row-s">{touchOn ? 'Activé' : 'Non disponible sur cet appareil'}</div>
            </div>
            <div className={`sec-tog ${touchOn ? 'on' : ''}`} style={{ '--accent': accent, opacity: 0.55 }} />
          </div>
        </div>
      </div>

      {/* PIN */}
      <div className="sec-section">
        <div className="sec-section-l">Code PIN</div>
        <div className="sec-card">
          <div className="sec-row">
            <div className="sec-row-ic green">{ic.pin}</div>
            <div className="sec-row-body">
              <div className="sec-row-l">Changer mon PIN</div>
              <div className="sec-row-s">Modifié il y a 2 mois · 6 chiffres</div>
            </div>
            <div className="sec-row-trail">{ic.chev}</div>
          </div>
          <div className="sec-row nopointer" onClick={() => setNotifyOn(v => !v)}>
            <div className="sec-row-ic muted">{ic.bell}</div>
            <div className="sec-row-body">
              <div className="sec-row-l">Notif. à chaque connexion</div>
              <div className="sec-row-s">Alerte instantanée si nouveau Face ID</div>
            </div>
            <div className={`sec-tog ${notifyOn ? 'on' : ''}`} style={{ '--accent': accent }} />
          </div>
        </div>
      </div>

      {/* Devices */}
      <div className="sec-section">
        <div className="sec-section-l">Appareils connectés</div>
        <div className="sec-card">
          <div className="sec-row">
            <div className="sec-row-ic green">{ic.phone}</div>
            <div className="sec-row-body">
              <div className="sec-row-l">iPhone 15 · Abidjan</div>
              <div className="sec-row-s accent">Cet appareil · dernière session à l'instant</div>
            </div>
            <div className="sec-row-trail">
              <span className="sec-devchip">Actif</span>{ic.chev}
            </div>
          </div>
          <div className="sec-row">
            <div className="sec-row-ic muted">{ic.laptop}</div>
            <div className="sec-row-body">
              <div className="sec-row-l">MacBook · Web</div>
              <div className="sec-row-s">Cocody · il y a 3 jours</div>
            </div>
            <div className="sec-row-trail">{ic.chev}</div>
          </div>
        </div>
      </div>

      {/* Danger */}
      <div className="sec-section">
        <div className="sec-section-l">Zone sensible</div>
        <div className="sec-card">
          <div className="sec-row">
            <div className="sec-row-ic danger">{ic.danger}</div>
            <div className="sec-row-body">
              <div className="sec-row-l" style={{ color: '#fb7185' }}>Verrouiller à distance</div>
              <div className="sec-row-s">Bloque tous les appareils en un tap</div>
            </div>
            <div className="sec-row-trail">{ic.chev}</div>
          </div>
        </div>
      </div>

      <div style={{ height: 30 }} />
    </div>
  );
}

window.Security = Security;
