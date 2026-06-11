// Eyespay — "Informations" (account info detail).
// Premium settings detail: avatar hero with photo edit, grouped sections,
// verified badges, inline name editing with an animated save bar that
// slides up when changes exist. Dark aurora, glass, lime accents.

const AI_CSS = `
.ai {
  position:absolute; inset:0; overflow-y:auto; overflow-x:hidden;
  background:#040806; color:#f0f4ef;
  --accent:#4ade80; --lime:#a3e635;
  scrollbar-width:none;
}
.ai::-webkit-scrollbar { display:none; }
.ai-aurora {
  position:absolute; top:0; left:0; right:0; height:380px; z-index:0; pointer-events:none;
  background:radial-gradient(120% 100% at 50% 0%, rgba(163,230,53,0.16) 0%, rgba(74,222,128,0.10) 26%, rgba(13,74,46,0.08) 50%, transparent 78%);
}
.ai-grain {
  position:absolute; inset:-50%; z-index:0; pointer-events:none; opacity:0.04; mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
.ai > *:not(.ai-aurora):not(.ai-grain):not(.ai-savebar) { position:relative; z-index:1; }

/* ── Top bar ── */
.ai-top {
  display:flex; align-items:center; justify-content:space-between;
  padding:62px 18px 4px;
}
.ai-back {
  width:38px; height:38px; border-radius:50%; cursor:pointer;
  display:flex; align-items:center; justify-content:center; color:rgba(255,255,255,0.85);
  background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.10);
  transition:background 0.18s;
}
.ai-back:hover { background:rgba(255,255,255,0.10); }
.ai-title { font-size:16px; font-weight:800; color:#fff; letter-spacing:-0.2px; }
.ai-save {
  font-family:inherit; font-size:13px; font-weight:800; color:rgba(255,255,255,0.3);
  background:transparent; border:0; cursor:default; padding:8px 4px; transition:color 0.2s;
}
.ai-save.on { color:var(--accent); cursor:pointer; }
.ai-save.on:hover { color:var(--lime); }

/* ── Hero avatar ── */
.ai-hero {
  display:flex; flex-direction:column; align-items:center;
  padding:18px 22px 4px;
}
.ai-avatar-wrap {
  position:relative; width:110px; height:110px;
}
.ai-avatar-ring {
  position:absolute; inset:-7px; border-radius:50%;
  background:conic-gradient(from 0deg, var(--lime), var(--accent), var(--lime));
  filter:blur(0.5px); opacity:0.5;
  animation:ai-spin 14s linear infinite;
}
.ai-avatar-mask {
  position:absolute; inset:0; border-radius:50%; overflow:hidden;
  background:#040806; padding:3px;
}
.ai-avatar-inner {
  width:100%; height:100%; border-radius:50%;
  background:linear-gradient(135deg, oklch(0.72 0.18 145), oklch(0.45 0.20 175));
  display:flex; align-items:center; justify-content:center;
  font-family:Inter, sans-serif; font-weight:800; font-size:38px; color:#fff;
  letter-spacing:-1px; box-shadow:inset 0 -8px 20px rgba(0,0,0,0.25);
}
.ai-cam-btn {
  position:absolute; right:-2px; bottom:-2px; width:34px; height:34px; border-radius:50%; cursor:pointer;
  background:#fff; color:#052012; border:3px solid #040806;
  display:flex; align-items:center; justify-content:center;
  box-shadow:0 6px 14px rgba(0,0,0,0.5);
  transition:transform 0.12s;
}
.ai-cam-btn:active { transform:scale(0.9); }
.ai-id-block { margin-top:14px; text-align:center; }
.ai-id-name { font-size:22px; font-weight:800; color:#fff; letter-spacing:-0.4px; }
.ai-id-handle { margin-top:3px; font-size:12px; font-weight:600; color:rgba(255,255,255,0.5); font-family:'JetBrains Mono', monospace; }
.ai-id-pill {
  display:inline-flex; align-items:center; gap:5px; margin-top:10px;
  padding:4px 10px; border-radius:999px;
  background:rgba(74,222,128,0.14); border:1px solid rgba(74,222,128,0.28);
  font-size:10.5px; font-weight:800; color:var(--accent); letter-spacing:0.2px;
}

/* ── Sections ── */
.ai-section { padding:22px 18px 0; }
.ai-section-l {
  font-size:10.5px; font-weight:800; letter-spacing:1.2px; text-transform:uppercase;
  color:rgba(255,255,255,0.40); padding-left:14px; margin-bottom:8px;
}
.ai-card {
  border-radius:20px; overflow:hidden;
  background:rgba(255,255,255,0.035);
  border:1px solid rgba(255,255,255,0.07);
}
.ai-row {
  display:flex; align-items:center; gap:13px; padding:13px 14px; cursor:pointer; position:relative;
  transition:background 0.15s;
}
.ai-row:hover { background:rgba(255,255,255,0.025); }
.ai-row + .ai-row::before {
  content:''; position:absolute; left:55px; right:0; top:0; height:1px;
  background:rgba(255,255,255,0.05);
}
.ai-row-ic {
  width:32px; height:32px; border-radius:10px; flex-shrink:0;
  display:flex; align-items:center; justify-content:center;
  background:rgba(163,230,53,0.10); color:var(--lime);
  border:1px solid rgba(163,230,53,0.15);
}
.ai-row-body { flex:1; min-width:0; }
.ai-row-l { font-size:10px; font-weight:700; letter-spacing:0.5px; color:rgba(255,255,255,0.45); text-transform:uppercase; }
.ai-row-v {
  font-size:14px; font-weight:600; color:#fff; margin-top:1px; letter-spacing:-0.15px;
  white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
}
.ai-row-input {
  font-family:inherit; font-size:14px; font-weight:600; color:#fff;
  background:transparent; border:0; padding:0; margin-top:1px;
  width:100%; outline:none; letter-spacing:-0.15px;
}
.ai-row-trail { display:flex; align-items:center; gap:8px; flex-shrink:0; color:rgba(255,255,255,0.30); }
.ai-vbadge {
  display:inline-flex; align-items:center; gap:3px;
  padding:2px 7px; border-radius:999px;
  background:rgba(74,222,128,0.14); color:var(--accent);
  font-size:9.5px; font-weight:800; letter-spacing:0.2px;
}

/* ── Save bar (sticky bottom) ── */
.ai-savebar {
  position:absolute; left:14px; right:14px; bottom:26px; z-index:10;
  padding:8px 8px 8px 18px; border-radius:18px;
  background:rgba(20,30,24,0.85); backdrop-filter:blur(22px) saturate(160%);
  border:1px solid rgba(255,255,255,0.10);
  box-shadow:0 18px 40px rgba(0,0,0,0.45);
  display:flex; align-items:center; gap:12px;
  transform:translateY(140%); transition:transform 0.5s cubic-bezier(0.16,1,0.3,1);
}
.ai-savebar.on { transform:translateY(0); }
.ai-savebar-msg { flex:1; font-size:12.5px; font-weight:700; color:rgba(255,255,255,0.85); }
.ai-savebar-msg small { display:block; font-size:10.5px; font-weight:600; color:rgba(255,255,255,0.45); margin-top:1px; }
.ai-savebar-btn {
  font-family:inherit; font-size:13px; font-weight:800; cursor:pointer;
  padding:11px 18px; border-radius:13px; border:0; color:#052012;
  background:linear-gradient(135deg, var(--lime), var(--accent));
  box-shadow:0 4px 14px rgba(74,222,128,0.35);
  transition:transform 0.12s;
}
.ai-savebar-btn:active { transform:scale(0.96); }

/* ── Animations ── */
@keyframes ai-spin { to { transform:rotate(360deg); } }
@keyframes ai-rise { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
@keyframes ai-fadeIn { from { opacity:0; } to { opacity:1; } }
@media (prefers-reduced-motion: no-preference) {
  .ai-top     { animation:ai-fadeIn 0.5s ease 0.1s both; }
  .ai-hero    { animation:ai-rise 0.6s cubic-bezier(0.16,1,0.3,1) 0.2s both; }
  .ai-section { animation:ai-rise 0.55s cubic-bezier(0.16,1,0.3,1) both; }
  .ai-section:nth-of-type(2) { animation-delay:0.45s; }
  .ai-section:nth-of-type(3) { animation-delay:0.55s; }
  .ai-section:nth-of-type(4) { animation-delay:0.65s; }
}
`;

function AccountInfo({ tweaks = {}, runId = 0 }) {
  const accent = tweaks.accent || '#4ade80';
  const lime = tweaks.accentLime || '#a3e635';
  const fullName = tweaks.fullName || 'Nick Ohmy';
  const handle = tweaks.handle || '@nickohmy';
  const phone = tweaks.phone || '+225 07 45 89 12 30';
  const email = tweaks.email || 'nick@eyespay.com';
  const verified = tweaks.verified !== false;

  const [name, setName] = React.useState(fullName);
  const [editingName, setEditingName] = React.useState(false);
  const inputRef = React.useRef(null);

  React.useEffect(() => { setName(fullName); setEditingName(false); }, [fullName, runId]);
  React.useEffect(() => { if (editingName) inputRef.current?.focus(); }, [editingName]);

  const dirty = name.trim() !== fullName.trim() && name.trim().length > 0;
  const initials = name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();

  // ── Icons ──
  const ic = {
    user: <Icon d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" size={16} stroke={1.8} />,
    at: <Icon d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" size={16} stroke={1.8} />,
    cake: <Icon d="M3 21V11l9-7 9 7v10zM7 21V11M12 4v17M17 21V11" size={16} stroke={1.8} />,
    phone: <Icon d="M7 4h10v16H7zM10 18h4" size={16} stroke={1.8} />,
    mail: <Icon d="M3 6h18v12H3zm0 0 9 7 9-7" size={16} stroke={1.8} />,
    pin: <Icon d="M12 22s7-7 7-13a7 7 0 0 0-14 0c0 6 7 13 7 13zM12 11a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" size={16} stroke={1.8} />,
    globe: <Icon d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2c3 4 3 16 0 20M12 2c-3 4-3 16 0 20" size={16} stroke={1.6} />,
    coin: <Icon d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9 14a3 3 0 0 0 3 1c1.7 0 3-.8 3-2.2s-1.2-1.8-3-2.4-3-1-3-2.2S10.3 6 12 6c1.5 0 2.5.6 3 1.5M12 4v2M12 16v2" size={16} stroke={1.8} />,
    chev: <Icon d="m9 6 6 6-6 6" size={14} stroke={2} />,
    cam: <Icon d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L19 6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" size={16} stroke={1.8} />,
  };

  const VBadge = () => (
    <span className="ai-vbadge" style={{ '--accent': accent }}>
      <Icon d="M5 12l4 4 10-10" size={9} stroke={3} /> Vérifié
    </span>
  );

  return (
    <div className="ai" style={{ '--accent': accent, '--lime': lime }}>
      <style>{AI_CSS}</style>
      <div className="ai-aurora" />
      <div className="ai-grain" />

      {/* Top bar */}
      <div className="ai-top">
        <button className="ai-back" aria-label="Retour">
          <Icon d="m15 6-6 6 6 6" size={18} stroke={2.2} />
        </button>
        <div className="ai-title">Informations</div>
        <button className={`ai-save ${dirty ? 'on' : ''}`} disabled={!dirty}>OK</button>
      </div>

      {/* Avatar hero */}
      <div className="ai-hero">
        <div className="ai-avatar-wrap">
          <div className="ai-avatar-ring" />
          <div className="ai-avatar-mask">
            <div className="ai-avatar-inner">{initials || 'NO'}</div>
          </div>
          <button className="ai-cam-btn" aria-label="Changer la photo">{ic.cam}</button>
        </div>
        <div className="ai-id-block">
          <div className="ai-id-name">{name}</div>
          <div className="ai-id-handle">{handle} · EYP 7842 1199</div>
          {verified && (
            <div className="ai-id-pill">
              <Icon d="M9 12l2 2 4-4M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" size={10} stroke={2.4} />
              Identité vérifiée · Score 94
            </div>
          )}
        </div>
      </div>

      {/* Identité */}
      <div className="ai-section">
        <div className="ai-section-l">Identité</div>
        <div className="ai-card">
          <div className="ai-row" onClick={() => setEditingName(true)}>
            <div className="ai-row-ic">{ic.user}</div>
            <div className="ai-row-body">
              <div className="ai-row-l">Nom complet</div>
              {editingName ? (
                <input ref={inputRef} className="ai-row-input" value={name}
                  onChange={e => setName(e.target.value)} onBlur={() => setEditingName(false)}
                  onKeyDown={e => e.key === 'Enter' && setEditingName(false)} />
              ) : <div className="ai-row-v">{name}</div>}
            </div>
            <div className="ai-row-trail">{!editingName && ic.chev}</div>
          </div>
          <div className="ai-row">
            <div className="ai-row-ic">{ic.at}</div>
            <div className="ai-row-body">
              <div className="ai-row-l">Nom d'utilisateur</div>
              <div className="ai-row-v">{handle}</div>
            </div>
            <div className="ai-row-trail">{ic.chev}</div>
          </div>
          <div className="ai-row">
            <div className="ai-row-ic">{ic.cake}</div>
            <div className="ai-row-body">
              <div className="ai-row-l">Date de naissance</div>
              <div className="ai-row-v">12 mars 1994</div>
            </div>
            <div className="ai-row-trail">{ic.chev}</div>
          </div>
        </div>
      </div>

      {/* Contacts */}
      <div className="ai-section">
        <div className="ai-section-l">Contacts</div>
        <div className="ai-card">
          <div className="ai-row">
            <div className="ai-row-ic">{ic.phone}</div>
            <div className="ai-row-body">
              <div className="ai-row-l">Téléphone</div>
              <div className="ai-row-v">{phone}</div>
            </div>
            <div className="ai-row-trail"><VBadge />{ic.chev}</div>
          </div>
          <div className="ai-row">
            <div className="ai-row-ic">{ic.mail}</div>
            <div className="ai-row-body">
              <div className="ai-row-l">Email</div>
              <div className="ai-row-v">{email}</div>
            </div>
            <div className="ai-row-trail"><VBadge />{ic.chev}</div>
          </div>
          <div className="ai-row">
            <div className="ai-row-ic">{ic.pin}</div>
            <div className="ai-row-body">
              <div className="ai-row-l">Adresse</div>
              <div className="ai-row-v">Cocody, Abidjan · Côte d'Ivoire</div>
            </div>
            <div className="ai-row-trail">{ic.chev}</div>
          </div>
        </div>
      </div>

      {/* Préférences */}
      <div className="ai-section">
        <div className="ai-section-l">Préférences</div>
        <div className="ai-card">
          <div className="ai-row">
            <div className="ai-row-ic">{ic.globe}</div>
            <div className="ai-row-body">
              <div className="ai-row-l">Langue</div>
              <div className="ai-row-v">Français</div>
            </div>
            <div className="ai-row-trail">{ic.chev}</div>
          </div>
          <div className="ai-row">
            <div className="ai-row-ic">{ic.coin}</div>
            <div className="ai-row-body">
              <div className="ai-row-l">Devise</div>
              <div className="ai-row-v">XOF · Franc CFA</div>
            </div>
            <div className="ai-row-trail">{ic.chev}</div>
          </div>
        </div>
      </div>

      <div style={{ height: 110 }} />

      {/* Sticky save bar */}
      <div className={`ai-savebar ${dirty ? 'on' : ''}`}>
        <div className="ai-savebar-msg">
          Modifications non enregistrées
          <small>Touchez OK pour enregistrer</small>
        </div>
        <button className="ai-savebar-btn" onClick={() => setName(fullName)}>Annuler</button>
      </div>
    </div>
  );
}

window.AccountInfo = AccountInfo;
