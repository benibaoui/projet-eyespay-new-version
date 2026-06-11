// Eyespay — KYC verification flow (after the intro screen).
// intro → selfie (liveness "clin d'œil") → pièce d'identité (recto/verso scan)
// → récapitulatif + consentement → envoi sécurisé aux équipes → confirmation
// with an incoming push notification. Brand vocabulary throughout: the eye as
// biometric scanner, lime scan beams, corner-bracket capture frames, glass.
//
// Depends on: shared.jsx (EYESPAY, Icon, I), kyc-verify.jsx (VerifyIdentity).

const KF_CSS = `
.kf-root { position:absolute; inset:0; overflow:hidden; }
.kf {
  position:absolute; inset:0; display:flex; flex-direction:column;
  background:
    radial-gradient(120% 80% at 50% 0%, rgba(22,163,74,0.14) 0%, rgba(7,40,26,0.10) 42%, #040806 76%),
    #040806;
  color:#f0f4ef;
}
.kf-grain {
  position:absolute; inset:-50%; pointer-events:none; opacity:0.04; mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
/* header */
.kf-head { position:relative; z-index:2; padding:60px 20px 6px; }
.kf-head-row { display:flex; align-items:center; gap:12px; }
.kf-back {
  width:38px; height:38px; border-radius:50%; flex-shrink:0; cursor:pointer;
  display:flex; align-items:center; justify-content:center; color:rgba(255,255,255,0.8);
  background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.10);
}
.kf-back:hover { background:rgba(255,255,255,0.09); }
.kf-prog { flex:1; display:flex; gap:6px; }
.kf-seg { flex:1; height:4px; border-radius:999px; background:rgba(255,255,255,0.10); overflow:hidden; }
.kf-seg-fill { height:100%; border-radius:999px; background:linear-gradient(90deg,#a3e635,#4ade80);
  width:0%; transition:width 0.5s cubic-bezier(0.16,1,0.3,1); box-shadow:0 0 8px rgba(163,230,53,0.5); }
.kf-steplabel { margin-top:14px; display:flex; align-items:baseline; gap:8px; }
.kf-steplabel b { font-size:10px; font-weight:900; letter-spacing:1.4px; text-transform:uppercase; color:var(--lime); }
.kf-steplabel span { font-size:11px; color:rgba(255,255,255,0.4); font-weight:600; }

/* body */
.kf-body { position:relative; z-index:1; flex:1; min-height:0; overflow-y:auto; padding:8px 20px 24px;
  display:flex; flex-direction:column; }
.kf-body::-webkit-scrollbar { display:none; }
.kf-body { scrollbar-width:none; }
.kf-screen { animation:kf-screenIn 0.5s cubic-bezier(0.16,1,0.3,1) both; flex:1; display:flex; flex-direction:column; }
@keyframes kf-screenIn { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:none; } }

.kf-h1 { margin:6px 0 0; font-size:25px; font-weight:800; letter-spacing:-0.6px; line-height:1.12; color:#f4fff4; text-wrap:balance; }
.kf-p { margin:9px 0 0; font-size:13px; line-height:1.5; color:rgba(255,255,255,0.55); text-wrap:pretty; }
.kf-p strong { color:rgba(255,255,255,0.85); font-weight:700; }

/* primary button */
.kf-cta {
  position:relative; overflow:hidden; width:100%; height:54px; border:0; border-radius:17px; cursor:pointer;
  display:flex; align-items:center; justify-content:center; gap:9px; margin-top:14px;
  font-family:inherit; font-size:15.5px; font-weight:800; letter-spacing:-0.2px; color:#052012;
  background:linear-gradient(135deg,var(--lime) 0%,var(--accent) 55%,#16a34a 100%);
  box-shadow:0 12px 28px rgba(74,222,128,0.30), inset 0 1px 0 rgba(255,255,255,0.4);
  transition:transform 0.12s, box-shadow 0.25s, opacity 0.2s, filter 0.2s;
}
.kf-cta:hover { box-shadow:0 16px 36px rgba(74,222,128,0.42), inset 0 1px 0 rgba(255,255,255,0.4); }
.kf-cta:active { transform:scale(0.978); }
.kf-cta[disabled] { opacity:0.4; cursor:not-allowed; filter:saturate(0.7); }
.kf-cta.busy { cursor:progress; filter:saturate(0.85) brightness(0.96); }
.kf-cta-ghost {
  width:100%; height:46px; border-radius:15px; margin-top:10px; cursor:pointer;
  background:transparent; border:0; color:rgba(255,255,255,0.5); font-family:inherit;
  font-size:13.5px; font-weight:700;
}
.kf-cta-ghost:hover { color:rgba(255,255,255,0.8); }
.kf-spin { width:17px; height:17px; border-radius:50%; border:2.3px solid rgba(5,32,18,0.3); border-top-color:#052012; animation:kf-spin 0.7s linear infinite; }
@keyframes kf-spin { to { transform:rotate(360deg); } }

/* ── selfie viewfinder ── */
.kf-finder {
  position:relative; margin-top:16px; border-radius:26px; overflow:hidden; flex:1; min-height:300px;
  background:linear-gradient(168deg,#0c1a14 0%,#060f0b 100%);
  border:1px solid rgba(255,255,255,0.08);
}
.kf-finder-scan {
  position:absolute; inset:0; pointer-events:none;
  background-image:repeating-linear-gradient(0deg, rgba(163,230,53,0.05) 0px, rgba(163,230,53,0.05) 1px, transparent 1px, transparent 5px);
}
.kf-subject {
  position:absolute; inset:0;
  background:
    radial-gradient(34% 24% at 50% 34%, rgba(206,234,214,0.26), transparent 70%),
    radial-gradient(72% 46% at 50% 104%, rgba(206,234,214,0.20), transparent 72%);
}
.kf-vig { position:absolute; inset:0; background:radial-gradient(120% 100% at 50% 40%, transparent 50%, rgba(0,0,0,0.5)); pointer-events:none; }
.kf-oval {
  position:absolute; left:50%; top:46%; transform:translate(-50%,-50%);
  width:184px; height:236px; border-radius:50%;
  border:2px solid rgba(163,230,53,0.55); box-shadow:0 0 0 9999px rgba(4,8,6,0.42), 0 0 22px rgba(163,230,53,0.25) inset;
  transition:border-color 0.4s, box-shadow 0.4s;
}
.kf.done-cap .kf-oval { border-color:var(--accent); box-shadow:0 0 0 9999px rgba(4,8,6,0.30), 0 0 26px rgba(74,222,128,0.5) inset; }
.kf-oval-tick { position:absolute; width:22px; height:22px; border:0 solid var(--lime); }
.kf-beam {
  position:absolute; left:8%; right:8%; height:2px; border-radius:2px; top:20%; opacity:0;
  background:linear-gradient(90deg,transparent,var(--lime),transparent); box-shadow:0 0 14px var(--lime);
}
.kf.proc-cap .kf-beam { animation:kf-beamSweep 1.5s ease-in-out 1; opacity:1; }
@keyframes kf-beamSweep { 0% { top:16%; } 50% { top:82%; } 100% { top:16%; } }
.kf-chip-top {
  position:absolute; top:14px; left:50%; transform:translateX(-50%); white-space:nowrap;
  padding:7px 14px; border-radius:999px; display:inline-flex; align-items:center; gap:7px;
  background:rgba(4,10,7,0.6); backdrop-filter:blur(10px); border:1px solid rgba(255,255,255,0.12);
  font-size:12px; font-weight:700; color:#eafde0;
}
.kf-blink { width:16px; height:16px; color:var(--lime); animation:kf-blink 1.4s ease-in-out infinite; transform-origin:center; }
@keyframes kf-blink { 0%,40%,100% { transform:scaleY(1); } 46%,54% { transform:scaleY(0.1); } }
.kf-capcheck {
  position:absolute; left:50%; top:46%; transform:translate(-50%,-50%) scale(0.3); opacity:0;
  width:62px; height:62px; border-radius:50%; background:var(--accent); color:#052012;
  display:flex; align-items:center; justify-content:center; box-shadow:0 10px 30px rgba(74,222,128,0.55);
}
.kf.done-cap .kf-capcheck { animation:kf-pop 0.5s cubic-bezier(0.34,1.56,0.64,1) both; }
@keyframes kf-pop { 0% { opacity:0; transform:translate(-50%,-50%) scale(0.3); } 60% { opacity:1; transform:translate(-50%,-50%) scale(1.12); } 100% { opacity:1; transform:translate(-50%,-50%) scale(1); } }

/* shutter button */
.kf-shutter {
  margin:16px auto 0; width:72px; height:72px; border-radius:50%; cursor:pointer; position:relative;
  background:transparent; border:3px solid rgba(255,255,255,0.85); padding:0;
  display:flex; align-items:center; justify-content:center;
  transition:transform 0.12s, opacity 0.2s;
}
.kf-shutter:active { transform:scale(0.93); }
.kf-shutter span { width:56px; height:56px; border-radius:50%; background:#fff; transition:background 0.2s, transform 0.2s; }
.kf-shutter.busy span { background:var(--lime); transform:scale(0.78); }
.kf-shutter[disabled] { opacity:0.45; cursor:progress; }

/* ── document capture ── */
.kf-types { display:flex; gap:8px; margin-top:14px; }
.kf-type {
  flex:1; padding:11px 6px; border-radius:14px; cursor:pointer; text-align:center;
  background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08);
  font-family:inherit; font-size:12px; font-weight:700; color:rgba(255,255,255,0.6); transition:all 0.18s;
}
.kf-type.on { background:rgba(163,230,53,0.14); border-color:rgba(163,230,53,0.45); color:#eafde0; }
.kf-docframe {
  position:relative; margin-top:16px; aspect-ratio:1.58/1; border-radius:20px; overflow:hidden;
  background:linear-gradient(135deg, oklch(0.30 0.04 150), oklch(0.16 0.04 150));
  border:1px solid rgba(255,255,255,0.10);
}
.kf-docframe.captured { border-color:rgba(74,222,128,0.5); }
.kf-doc-content { position:absolute; inset:0; padding:16px; display:flex; gap:12px; }
.kf-doc-photo { width:54px; height:66px; border-radius:7px; background:rgba(255,255,255,0.07);
  border:1px solid rgba(255,255,255,0.10); display:flex; align-items:center; justify-content:center; color:rgba(255,255,255,0.3); flex-shrink:0; }
.kf-doc-lines { flex:1; display:flex; flex-direction:column; gap:7px; justify-content:center; }
.kf-doc-rep { font-size:8px; font-weight:800; letter-spacing:1.2px; color:rgba(255,255,255,0.5); text-transform:uppercase; }
.kf-doc-bar { height:7px; border-radius:999px; background:rgba(255,255,255,0.12); }
.kf-doc-bracket { position:absolute; width:18px; height:18px; border:0 solid var(--lime); }
.kf-overlay-check { position:absolute; inset:0; background:rgba(6,35,26,0.55); display:flex; align-items:center; justify-content:center; }
.kf-thumbs { display:flex; gap:10px; margin-top:14px; }
.kf-thumb { flex:1; padding:10px; border-radius:13px; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08);
  display:flex; align-items:center; gap:9px; }
.kf-thumb-ic { width:30px; height:30px; border-radius:8px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.kf-thumb-l { font-size:11px; font-weight:800; color:#fff; }
.kf-thumb-s { font-size:9.5px; font-weight:600; }

/* ── review ── */
.kf-card { padding:14px; border-radius:18px; background:rgba(255,255,255,0.035); border:1px solid rgba(255,255,255,0.08);
  display:flex; align-items:center; gap:13px; margin-top:12px; }
.kf-card-ic { width:46px; height:46px; border-radius:13px; flex-shrink:0; display:flex; align-items:center; justify-content:center; }
.kf-card-l { font-size:14px; font-weight:800; color:#fff; }
.kf-card-s { font-size:11.5px; color:rgba(255,255,255,0.5); margin-top:2px; }
.kf-badge-ok { margin-left:auto; display:inline-flex; align-items:center; gap:5px; padding:4px 9px; border-radius:999px;
  background:rgba(74,222,128,0.14); color:var(--accent); font-size:10px; font-weight:800; }
.kf-consent { display:flex; align-items:flex-start; gap:11px; margin-top:16px; padding:13px; border-radius:15px;
  background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.07); cursor:pointer; }
.kf-check { width:22px; height:22px; border-radius:7px; flex-shrink:0; border:1.5px solid rgba(255,255,255,0.25);
  display:flex; align-items:center; justify-content:center; color:#052012; transition:all 0.18s; margin-top:1px; }
.kf-check.on { background:var(--accent); border-color:var(--accent); }
.kf-consent-t { font-size:11.5px; line-height:1.45; color:rgba(255,255,255,0.62); }

/* ── sending overlay ── */
.kf-sending { position:absolute; inset:0; z-index:30; background:rgba(4,8,6,0.92); backdrop-filter:blur(6px);
  display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; animation:kf-fade 0.3s ease both; }
@keyframes kf-fade { from { opacity:0; } to { opacity:1; } }
.kf-send-eye { width:90px; height:90px; border-radius:50%; position:relative; margin-bottom:18px;
  background:radial-gradient(circle at 42% 38%, #fff 0%, var(--lime) 24%, #16a34a 56%, #06231a 100%);
  box-shadow:0 0 30px var(--lime); animation:kf-pulse 1.3s ease-in-out infinite; }
.kf-send-ring { position:absolute; inset:-16px; border-radius:50%; border:2px solid var(--lime); border-top-color:transparent; animation:kf-spin 1s linear infinite; }
@keyframes kf-pulse { 0%,100% { transform:scale(1); } 50% { transform:scale(1.06); } }
.kf-send-t { font-size:17px; font-weight:800; color:#fff; }
.kf-send-s { font-size:12.5px; color:rgba(255,255,255,0.5); }
.kf-send-steps { margin-top:22px; display:flex; flex-direction:column; gap:9px; width:230px; }
.kf-send-step { display:flex; align-items:center; gap:10px; font-size:12px; font-weight:600; color:rgba(255,255,255,0.4); transition:color 0.3s; }
.kf-send-step.on { color:#fff; }
.kf-send-step .dot { width:16px; height:16px; border-radius:50%; flex-shrink:0; display:flex; align-items:center; justify-content:center;
  background:rgba(255,255,255,0.08); color:#052012; }
.kf-send-step.on .dot { background:var(--accent); }

/* ── done ── */
.kf-done-hero { display:flex; flex-direction:column; align-items:center; padding-top:14px; }
.kf-done-eye { position:relative; width:104px; height:104px; }
.kf-done-eye .halo { position:absolute; inset:-18px; border-radius:50%; background:radial-gradient(circle,var(--accent)55,transparent 68%); }
.kf-done-eye .disc { position:absolute; inset:0; border-radius:50%;
  background:radial-gradient(circle at 42% 38%, #fff 0%, var(--lime) 24%, #16a34a 56%, #06231a 100%);
  box-shadow:0 8px 30px rgba(74,222,128,0.45); animation:kf-pulse 3.4s ease-in-out infinite; }
.kf-done-eye .badge { position:absolute; right:-2px; bottom:-2px; width:36px; height:36px; border-radius:50%;
  background:var(--accent); color:#052012; display:flex; align-items:center; justify-content:center; border:4px solid #040806; }
.kf-tl { margin-top:18px; padding:16px; border-radius:18px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.07); }
.kf-tl-row { display:flex; align-items:flex-start; gap:12px; position:relative; }
.kf-tl-row + .kf-tl-row { margin-top:14px; }
.kf-tl-line { position:absolute; left:11px; top:24px; bottom:-14px; width:1.5px; background:rgba(255,255,255,0.10); }
.kf-tl-dot { width:23px; height:23px; border-radius:50%; flex-shrink:0; z-index:1; display:flex; align-items:center; justify-content:center;
  font-size:10px; font-weight:900; }
.kf-tl-l { font-size:12.5px; font-weight:800; }
.kf-tl-s { font-size:10.5px; font-weight:700; margin-top:1px; }
.kf-ref { margin-top:14px; text-align:center; font-family:'JetBrains Mono',monospace; font-size:11px; color:rgba(255,255,255,0.4); }

/* ── push notification banner ── */
.kf-notif {
  position:absolute; top:14px; left:10px; right:10px; z-index:60; cursor:pointer;
  padding:12px 14px; border-radius:22px; display:flex; align-items:center; gap:11px;
  background:rgba(28,32,30,0.72); backdrop-filter:blur(22px) saturate(160%);
  border:0.5px solid rgba(255,255,255,0.16);
  box-shadow:0 16px 44px rgba(0,0,0,0.5);
  transform:translateY(-160%); animation:kf-notifIn 0.7s cubic-bezier(0.16,1,0.3,1) forwards;
}
@keyframes kf-notifIn { to { transform:translateY(0); } }
.kf-notif-ic { width:38px; height:38px; border-radius:10px; flex-shrink:0; display:flex; align-items:center; justify-content:center;
  background:linear-gradient(150deg,#a3e635,#16a34a); color:#052012; box-shadow:0 4px 12px rgba(74,222,128,0.4); }
.kf-notif-app { font-size:10px; font-weight:800; color:rgba(255,255,255,0.55); text-transform:uppercase; letter-spacing:0.6px; display:flex; justify-content:space-between; }
.kf-notif-title { font-size:13px; font-weight:800; color:#fff; margin-top:1px; }
.kf-notif-body { font-size:11.5px; color:rgba(255,255,255,0.6); margin-top:1px; line-height:1.3; }

@media (prefers-reduced-motion: reduce) {
  .kf-screen, .kf-notif, .kf-sending { animation:none !important; transform:none !important; }
  .kf-notif { transform:translateY(0) !important; }
}
`;

// ─── Selfie / liveness step ──────────────────────────────────
function SelfieStep({ accent, lime, onDone }) {
  const [cap, setCap] = React.useState('aim'); // aim | proc | done
  const timers = React.useRef([]);
  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const shoot = () => {
    if (cap !== 'aim') return;
    setCap('proc');
    timers.current.push(setTimeout(() => setCap('done'), 1700));
    timers.current.push(setTimeout(() => onDone(), 2700));
  };

  const msg = { aim: 'Cadrez votre visage, puis clignez', proc: 'Analyse de la vivacité…', done: 'Visage confirmé' }[cap];

  return (
    <div className={`kf-screen ${cap === 'proc' ? 'proc-cap' : ''} ${cap === 'done' ? 'done-cap' : ''}`}>
      <h1 className="kf-h1">Un selfie en direct</h1>
      <p className="kf-p">On vérifie que c’est bien <strong>vous</strong>, en chair et en os. Un simple clin d’œil suffit.</p>

      <div className={`kf-finder kf ${cap === 'proc' ? 'proc-cap' : ''} ${cap === 'done' ? 'done-cap' : ''}`} style={{ '--lime': lime, '--accent': accent, background: 'linear-gradient(168deg,#0c1a14,#060f0b)' }}>
        <div className="kf-subject" />
        <div className="kf-finder-scan" />
        <div className="kf-vig" />
        <div className="kf-oval">
          {[
            { top: -2, left: -2, borderTopWidth: 3, borderLeftWidth: 3, borderTopLeftRadius: 12 },
            { top: -2, right: -2, borderTopWidth: 3, borderRightWidth: 3, borderTopRightRadius: 12 },
            { bottom: -2, left: -2, borderBottomWidth: 3, borderLeftWidth: 3, borderBottomLeftRadius: 12 },
            { bottom: -2, right: -2, borderBottomWidth: 3, borderRightWidth: 3, borderBottomRightRadius: 12 },
          ].map((s, i) => <div key={i} className="kf-oval-tick" style={s} />)}
        </div>
        <div className="kf-beam" />
        <div className="kf-chip-top">
          {cap === 'aim' && <svg className="kf-blink" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>}
          {msg}
        </div>
        <div className="kf-capcheck"><Icon d="M5 12l4 4 10-10" size={30} stroke={3} /></div>
      </div>

      <button className={`kf-shutter ${cap === 'proc' ? 'busy' : ''}`} onClick={shoot} disabled={cap !== 'aim'} aria-label="Prendre le selfie">
        <span />
      </button>
      <p className="kf-p" style={{ textAlign: 'center', fontSize: 11, marginTop: 10, color: 'rgba(255,255,255,0.35)' }}>
        Aucune photo n’est partagée publiquement
      </p>
    </div>
  );
}

// ─── Document capture step ───────────────────────────────────
function DocStep({ accent, lime, docType, setDocType, onDone }) {
  const types = ['CNI', 'Passeport', 'Permis'];
  const sidesFor = (t) => t === 'Passeport' ? ['Page identité'] : ['Recto', 'Verso'];
  const sides = sidesFor(docType);
  const [idx, setIdx] = React.useState(0);
  const [cap, setCap] = React.useState('aim'); // aim | proc | captured
  const timers = React.useRef([]);
  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // reset capture progress when the document type changes
  React.useEffect(() => { setIdx(0); setCap('aim'); }, [docType]);

  const side = sides[idx];
  const scan = () => {
    if (cap !== 'aim') return;
    setCap('proc');
    timers.current.push(setTimeout(() => {
      setCap('captured');
      timers.current.push(setTimeout(() => {
        if (idx + 1 < sides.length) { setIdx(idx + 1); setCap('aim'); }
        else onDone({ type: docType, sides });
      }, 900));
    }, 1500));
  };

  return (
    <div className={`kf-screen kf ${cap === 'proc' ? 'proc-cap' : ''}`} style={{ '--lime': lime, '--accent': accent, background: 'none' }}>
      <h1 className="kf-h1">Votre pièce d’identité</h1>
      <p className="kf-p">Choisissez le document, puis placez-le bien à plat dans le cadre.</p>

      <div className="kf-types">
        {types.map(t => (
          <button key={t} className={`kf-type ${t === docType ? 'on' : ''}`} onClick={() => setDocType(t)} disabled={cap !== 'aim' || idx > 0}>{t}</button>
        ))}
      </div>

      <div className={`kf-docframe ${cap === 'captured' ? 'captured' : ''}`}>
        <div className="kf-finder-scan" />
        <div className="kf-doc-content">
          <div className="kf-doc-photo"><Icon d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" size={22} stroke={1.2} /></div>
          <div className="kf-doc-lines">
            <div className="kf-doc-rep">République de Côte d’Ivoire</div>
            <div className="kf-doc-bar" style={{ width: '82%' }} />
            <div className="kf-doc-bar" style={{ width: '58%' }} />
            <div style={{ display: 'flex', gap: 5 }}>
              <div className="kf-doc-bar" style={{ flex: 1 }} />
              <div className="kf-doc-bar" style={{ flex: 1 }} />
            </div>
          </div>
        </div>
        {cap === 'proc' && <div className="kf-beam" style={{ opacity: 1, animation: 'kf-beamSweep 1.5s ease-in-out' }} />}
        {[
          { top: 10, left: 10, borderTopWidth: 2.5, borderLeftWidth: 2.5, borderTopLeftRadius: 7 },
          { top: 10, right: 10, borderTopWidth: 2.5, borderRightWidth: 2.5, borderTopRightRadius: 7 },
          { bottom: 10, left: 10, borderBottomWidth: 2.5, borderLeftWidth: 2.5, borderBottomLeftRadius: 7 },
          { bottom: 10, right: 10, borderBottomWidth: 2.5, borderRightWidth: 2.5, borderBottomRightRadius: 7 },
        ].map((s, i) => <div key={i} className="kf-doc-bracket" style={s} />)}
        {cap === 'captured' && (
          <div className="kf-overlay-check">
            <div className="kf-capcheck" style={{ position: 'static', transform: 'none', opacity: 1, animation: 'kf-pop 0.4s cubic-bezier(0.34,1.56,0.64,1)' }}>
              <Icon d="M5 12l4 4 10-10" size={28} stroke={3} />
            </div>
          </div>
        )}
      </div>

      <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        {sides.map((s, i) => (
          <div key={s} style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 11px', borderRadius: 999,
            fontSize: 11, fontWeight: 800,
            background: i < idx || (i === idx && cap === 'captured') ? 'rgba(74,222,128,0.14)' : i === idx ? 'rgba(163,230,53,0.12)' : 'rgba(255,255,255,0.05)',
            color: i < idx || (i === idx && cap === 'captured') ? accent : i === idx ? lime : 'rgba(255,255,255,0.4)',
            border: `1px solid ${i === idx ? 'rgba(163,230,53,0.4)' : 'transparent'}`,
          }}>
            {(i < idx || (i === idx && cap === 'captured')) && <Icon d="M5 12l4 4 10-10" size={11} stroke={3} />}
            {s}
          </div>
        ))}
      </div>

      <button className={`kf-cta ${cap === 'proc' ? 'busy' : ''}`} onClick={scan} disabled={cap !== 'aim'} style={{ marginTop: 'auto' }}>
        {cap === 'proc' ? <><span className="kf-spin" /> Lecture…</> :
          <><Icon d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M4 17v2a1 1 0 0 0 1 1h2M17 20h2a1 1 0 0 0 1-1v-2M3 12h18" size={19} stroke={2} /> Scanner le {side.toLowerCase()}</>}
      </button>
    </div>
  );
}

// ─── Review + consent step ───────────────────────────────────
function ReviewStep({ accent, lime, docType, docSides, onSend }) {
  const [consent, setConsent] = React.useState(false);
  return (
    <div className="kf-screen">
      <h1 className="kf-h1">Tout est prêt</h1>
      <p className="kf-p">Vérifiez vos éléments. Une fois envoyés, nos équipes les contrôlent.</p>

      <div className="kf-card" style={{ '--accent': accent }}>
        <div className="kf-card-ic" style={{ background: 'rgba(163,230,53,0.14)', color: lime, border: '1px solid rgba(163,230,53,0.2)' }}>
          <Icon d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L19 6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" size={22} stroke={1.7} />
        </div>
        <div style={{ flex: 1 }}>
          <div className="kf-card-l">Selfie de vivacité</div>
          <div className="kf-card-s">Capturé en direct · clin d’œil validé</div>
        </div>
        <div className="kf-badge-ok" style={{ '--accent': accent }}><Icon d="M5 12l4 4 10-10" size={11} stroke={3} /> OK</div>
      </div>

      <div className="kf-card" style={{ '--accent': accent }}>
        <div className="kf-card-ic" style={{ background: 'rgba(163,230,53,0.14)', color: lime, border: '1px solid rgba(163,230,53,0.2)' }}>
          <Icon d="M3 6h18v12H3zM7 10a1.6 1.6 0 1 0 0 3.2A1.6 1.6 0 0 0 7 10zM12 10h6M12 14h4" size={22} stroke={1.7} />
        </div>
        <div style={{ flex: 1 }}>
          <div className="kf-card-l">{docType}</div>
          <div className="kf-card-s">{docSides.join(' + ')} · {docSides.length} page{docSides.length > 1 ? 's' : ''} nette{docSides.length > 1 ? 's' : ''}</div>
        </div>
        <div className="kf-badge-ok" style={{ '--accent': accent }}><Icon d="M5 12l4 4 10-10" size={11} stroke={3} /> OK</div>
      </div>

      <div className="kf-consent" onClick={() => setConsent(c => !c)}>
        <div className={`kf-check ${consent ? 'on' : ''}`} style={{ '--accent': accent }}>
          {consent && <Icon d="M5 12l4 4 10-10" size={13} stroke={3} />}
        </div>
        <div className="kf-consent-t">
          J’autorise <strong style={{ color: '#fff' }}>Eyespay</strong> à contrôler ces informations auprès des autorités compétentes, conformément à la réglementation BCEAO.
        </div>
      </div>

      <button className="kf-cta" disabled={!consent} onClick={onSend} style={{ marginTop: 'auto', '--lime': lime, '--accent': accent }}>
        Envoyer ma demande
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4 20-7z" /></svg>
      </button>
    </div>
  );
}

// ─── Sending overlay ─────────────────────────────────────────
function SendingOverlay({ accent, lime }) {
  const [n, setN] = React.useState(0);
  const labels = ['Chiffrement des éléments', 'Transmission sécurisée', 'Réception par nos équipes'];
  React.useEffect(() => {
    const ts = [setTimeout(() => setN(1), 700), setTimeout(() => setN(2), 1450), setTimeout(() => setN(3), 2050)];
    return () => ts.forEach(clearTimeout);
  }, []);
  return (
    <div className="kf-sending" style={{ '--lime': lime, '--accent': accent }}>
      <div className="kf-send-eye"><div className="kf-send-ring" /></div>
      <div className="kf-send-t">Envoi en cours…</div>
      <div className="kf-send-s">Vos documents sont chiffrés de bout en bout</div>
      <div className="kf-send-steps">
        {labels.map((l, i) => (
          <div key={i} className={`kf-send-step ${i < n ? 'on' : ''}`}>
            <span className="dot">{i < n ? <Icon d="M5 12l4 4 10-10" size={10} stroke={3.2} /> : i + 1}</span>
            {l}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Confirmation step ───────────────────────────────────────
function DoneStep({ accent, lime, onHome }) {
  const tl = [
    { l: 'Demande envoyée', s: 'À l’instant', tone: 'done' },
    { l: 'En revue par nos équipes', s: 'Sous 24 h en général', tone: 'active' },
    { l: 'Compte vérifié + notification', s: 'On vous prévient', tone: 'pending' },
  ];
  const tc = { done: accent, active: '#facc15', pending: 'rgba(255,255,255,0.4)' };
  return (
    <div className="kf-screen" style={{ alignItems: 'center', textAlign: 'center' }}>
      <div className="kf-done-hero" style={{ '--accent': accent, '--lime': lime }}>
        <div className="kf-done-eye">
          <div className="halo" />
          <div className="disc" />
          <div className="badge"><Icon d="M5 12l4 4 10-10" size={18} stroke={3} /></div>
        </div>
      </div>
      <h1 className="kf-h1" style={{ marginTop: 22, fontSize: 27 }}>Demande envoyée 🎉</h1>
      <p className="kf-p" style={{ maxWidth: 300 }}>
        Nos équipes vérifient votre identité. Vous recevrez une <strong>notification</strong> dès la validation — généralement sous 24 h.
      </p>

      <div className="kf-tl" style={{ width: '100%', textAlign: 'left' }}>
        {tl.map((s, i) => (
          <div className="kf-tl-row" key={i}>
            {i < tl.length - 1 && <div className="kf-tl-line" />}
            <div className="kf-tl-dot" style={{
              background: s.tone === 'done' ? tc.done : s.tone === 'active' ? 'rgba(250,204,21,0.16)' : 'rgba(255,255,255,0.05)',
              color: s.tone === 'done' ? '#052012' : tc[s.tone],
              border: s.tone === 'active' ? `1.5px solid ${tc.active}` : 'none',
              boxShadow: s.tone === 'active' ? `0 0 12px ${tc.active}66` : 'none',
            }}>
              {s.tone === 'done' ? <Icon d="M5 12l4 4 10-10" size={11} stroke={3} />
                : s.tone === 'active' ? <span style={{ width: 7, height: 7, borderRadius: '50%', background: tc.active, animation: 'kf-blink 1.3s ease-in-out infinite' }} />
                  : i + 1}
            </div>
            <div>
              <div className="kf-tl-l" style={{ color: s.tone === 'pending' ? 'rgba(255,255,255,0.5)' : '#fff' }}>{s.l}</div>
              <div className="kf-tl-s" style={{ color: tc[s.tone] }}>{s.s}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="kf-ref">Réf. KYC-7842-1199 · {new Date().toLocaleDateString('fr-FR')}</div>

      <button className="kf-cta" onClick={onHome} style={{ '--lime': lime, '--accent': accent }}>Retour à l’accueil</button>
      <button className="kf-cta-ghost" onClick={onHome}>Voir l’état de ma demande</button>
    </div>
  );
}

// ─── Push notification banner ────────────────────────────────
function NotifBanner({ onClick }) {
  return (
    <div className="kf-notif" onClick={onClick}>
      <div className="kf-notif-ic">
        <Icon d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" size={20} stroke={2} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="kf-notif-app"><span>EYESPAY</span><span style={{ fontWeight: 700 }}>maintenant</span></div>
        <div className="kf-notif-title">Demande de vérification reçue ✓</div>
        <div className="kf-notif-body">Merci ! On vous prévient dès que votre identité est validée.</div>
      </div>
    </div>
  );
}

// ─── Flow controller ─────────────────────────────────────────
function KYCFlow({ tweaks = {}, runId = 0 }) {
  const accent = tweaks.accent || '#4ade80';
  const lime = tweaks.accentLime || '#a3e635';
  const [step, setStep] = React.useState('intro'); // intro|selfie|doc|review|sending|done
  const [docType, setDocType] = React.useState('CNI');
  const [docSides, setDocSides] = React.useState(['Recto', 'Verso']);
  const [notif, setNotif] = React.useState(false);

  // reset on host replay / tweak change
  React.useEffect(() => { setStep('intro'); setNotif(false); }, [runId]);

  // fire the push notification a beat after landing on the confirmation
  React.useEffect(() => {
    if (step !== 'done') return;
    const t = setTimeout(() => setNotif(true), 2400);
    return () => clearTimeout(t);
  }, [step]);

  const stepIndex = { selfie: 0, doc: 1, review: 2, sending: 2, done: 2 }[step] ?? -1;
  const stepName = { selfie: ['Étape 1 / 3', 'Selfie de vivacité'], doc: ['Étape 2 / 3', 'Pièce d’identité'], review: ['Étape 3 / 3', 'Vérification & envoi'] }[step];
  const back = () => {
    if (step === 'selfie') setStep('intro');
    else if (step === 'doc') setStep('selfie');
    else if (step === 'review') setStep('doc');
  };

  return (
    <div className="kf-root" style={{ '--accent': accent, '--lime': lime }}>
      <style>{KF_CSS}</style>

      {step === 'intro' && (
        <VerifyIdentity tweaks={tweaks} runId={runId} onStart={() => setStep('selfie')} />
      )}

      {step !== 'intro' && (
        <div className="kf" style={{ '--accent': accent, '--lime': lime }}>
          <div className="kf-grain" />
          {stepName && (
            <div className="kf-head">
              <div className="kf-head-row">
                <button className="kf-back" onClick={back} aria-label="Retour">
                  <Icon d="m15 6-6 6 6 6" size={18} stroke={2.2} />
                </button>
                <div className="kf-prog">
                  {[0, 1, 2].map(i => (
                    <div className="kf-seg" key={i}>
                      <div className="kf-seg-fill" style={{ width: i < stepIndex ? '100%' : i === stepIndex ? '50%' : '0%' }} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="kf-steplabel"><b>{stepName[0]}</b><span>{stepName[1]}</span></div>
            </div>
          )}

          <div className="kf-body" key={step}>
            {step === 'selfie' && <SelfieStep accent={accent} lime={lime} onDone={() => setStep('doc')} />}
            {step === 'doc' && (
              <DocStep accent={accent} lime={lime} docType={docType} setDocType={setDocType}
                onDone={({ type, sides }) => { setDocType(type); setDocSides(sides); setStep('review'); }} />
            )}
            {step === 'review' && (
              <ReviewStep accent={accent} lime={lime} docType={docType} docSides={docSides} onSend={() => setStep('sending')} />
            )}
            {step === 'done' && <DoneStep accent={accent} lime={lime} onHome={() => setStep('intro')} />}
          </div>

          {step === 'sending' && (
            <SendingTimer accent={accent} lime={lime} onDone={() => setStep('done')} />
          )}
          {notif && <NotifBanner onClick={() => setNotif(false)} />}
        </div>
      )}
    </div>
  );
}

// small wrapper so the overlay can own its own completion timer
function SendingTimer({ accent, lime, onDone }) {
  React.useEffect(() => { const t = setTimeout(onDone, 2700); return () => clearTimeout(t); }, []);
  return <SendingOverlay accent={accent} lime={lime} />;
}

window.KYCFlow = KYCFlow;
