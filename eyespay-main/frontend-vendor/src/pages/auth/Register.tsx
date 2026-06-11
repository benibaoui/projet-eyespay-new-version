import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const lime = '#a3e635';
const gold = '#f5d04a';
const blue = '#60a5fa';
const ink = '#06231a';

/* ── Shared styles ───────────────────────────────────────── */
const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 10, fontWeight: 800,
  color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase',
  letterSpacing: 0.8, marginBottom: 8,
};
const baseInput: React.CSSProperties = {
  flex: 1, background: 'transparent', border: 'none', outline: 'none',
  color: '#fff', fontSize: 15, fontWeight: 600,
};
const inputRow: React.CSSProperties = {
  padding: '14px 16px', borderRadius: 16,
  background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
  display: 'flex', alignItems: 'center', gap: 10,
};

/* ── StepHeader ──────────────────────────────────────────── */
function StepHeader({ step, total = 5, kicker, title, sub, onBack }: {
  step: number; total?: number; kicker: string; title: string; sub?: string; onBack: () => void;
}) {
  return (
    <>
      <div style={{ padding: '6px 22px 0', paddingTop: 'calc(12px + env(safe-area-inset-top))', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button onClick={onBack} style={{ width: 40, height: 40, borderRadius: 13, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
        </button>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase' }}>
          Étape {step} / {total}
        </span>
      </div>

      <div style={{ padding: '18px 22px 0', display: 'flex', gap: 6 }}>
        {[...Array(total)].map((_, i) => {
          const done = i < step - 1, active = i === step - 1;
          return (
            <div key={i} style={{ flex: 1, height: 4, borderRadius: 999, background: active ? `linear-gradient(90deg, ${lime}, #86efac)` : (done ? `${lime}aa` : 'rgba(255,255,255,0.08)'), boxShadow: active ? `0 0 10px ${lime}88` : 'none' }} />
          );
        })}
      </div>

      <div style={{ padding: '26px 28px 0' }}>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 800, color: lime, letterSpacing: 1.5, textTransform: 'uppercase' }}>{kicker}</div>
        <h1 style={{ margin: '8px 0 6px', fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: -0.8, lineHeight: 1.1 }}>{title}</h1>
        {sub && <p style={{ margin: 0, fontSize: 12.5, fontWeight: 500, color: 'rgba(255,255,255,0.55)', lineHeight: 1.55 }}>{sub}</p>}
      </div>
    </>
  );
}

function BottomBar({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ padding: '16px 26px', paddingBottom: 'calc(20px + env(safe-area-inset-bottom))' }}>
      {children}
    </div>
  );
}

function PrimaryBtn({ onClick, children, disabled }: { onClick: () => void; children: React.ReactNode; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{ width: '100%', padding: '16px 0', borderRadius: 18, background: disabled ? 'rgba(163,230,53,0.3)' : `linear-gradient(135deg, ${lime}, #86efac)`, color: ink, fontWeight: 800, fontSize: 15, border: 'none', cursor: disabled ? 'not-allowed' : 'pointer', boxShadow: disabled ? 'none' : `0 10px 26px ${lime}55, inset 0 1px 0 rgba(255,255,255,0.5)`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'all 0.2s' }}>
      {children}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
    </button>
  );
}

function GhostBtn({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} style={{ width: '100%', padding: '14px 0', borderRadius: 18, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)', color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
      {children}
    </button>
  );
}

/* ── Password strength ───────────────────────────────────── */
function getPasswordStrength(pwd: string): { score: number; label: string; color: string } {
  let score = 0;
  if (pwd.length >= 8) score++;
  if (pwd.length >= 12) score++;
  if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  if (score <= 1) return { score: 1, label: 'Trop court', color: '#fb7185' };
  if (score === 2) return { score: 2, label: 'Faible', color: '#fb923c' };
  if (score === 3) return { score: 3, label: 'Moyen', color: gold };
  if (score === 4) return { score: 4, label: 'Robuste', color: lime };
  return { score: 5, label: 'Très robuste', color: lime };
}

/* ══════════════════════════════════════════════════════════
   ÉTAPE 1 — Compte personnel
══════════════════════════════════════════════════════════ */
function Step1({ onNext, onBack, data, setData }: {
  onNext: () => void; onBack: () => void;
  data: Step1Data; setData: (d: Step1Data) => void;
}) {
  const [showPwd, setShowPwd] = useState(false);
  const strength = getPasswordStrength(data.password);
  const canContinue = data.firstName.trim() && data.lastName.trim() && data.email.trim() && data.phone.trim() && data.password.length >= 8 && data.cgu;

  const lastRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const pwdRef = useRef<HTMLInputElement>(null);

  const fmtPhone = (raw: string) => {
    const d = raw.replace(/\D/g, '').slice(0, 9);
    // format: XX XXX XX XX (9 chiffres sénégalais)
    return d.replace(/^(\d{2})(\d{0,3})(\d{0,2})(\d{0,2})$/, (_, a, b, c, dd) =>
      [a, b, c, dd].filter(Boolean).join(' ')
    );
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#040806', display: 'flex', flexDirection: 'column', overflow: 'hidden', touchAction: 'none' }}>
      <div style={{ position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)', width: 320, height: 320, borderRadius: '50%', background: `radial-gradient(circle, ${lime}22 0%, transparent 70%)`, filter: 'blur(20px)', pointerEvents: 'none' }} />

      <StepHeader step={1} kicker="Inscription · Compte" title="Crée ton compte vendeur." sub="On commence par toi : nom, contact et mot de passe." onBack={onBack} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '16px 24px 0', overflow: 'hidden' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

          {/* Prénom + Nom en colonnes — taille standard */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div>
              <label style={labelStyle}>Prénom</label>
              <div style={inputRow}>
                <input
                  autoFocus
                  value={data.firstName}
                  onChange={e => setData({ ...data, firstName: e.target.value })}
                  onKeyDown={e => e.key === 'Enter' && lastRef.current?.focus()}
                  placeholder="Ibrahima"
                  style={{ ...baseInput, minWidth: 0, width: '100%' }}
                />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Nom</label>
              <div style={inputRow}>
                <input
                  ref={lastRef}
                  value={data.lastName}
                  onChange={e => setData({ ...data, lastName: e.target.value })}
                  onKeyDown={e => e.key === 'Enter' && emailRef.current?.focus()}
                  placeholder="Diallo"
                  style={{ ...baseInput, minWidth: 0, width: '100%' }}
                />
              </div>
            </div>
          </div>

          {/* Email */}
          <div>
            <label style={labelStyle}>Email professionnel</label>
            <div style={inputRow}>
              <span style={{ color: 'rgba(255,255,255,0.45)', flexShrink: 0 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
              </span>
              <input
                ref={emailRef}
                type="email"
                value={data.email}
                onChange={e => setData({ ...data, email: e.target.value })}
                onKeyDown={e => e.key === 'Enter' && phoneRef.current?.focus()}
                placeholder="ibrahima@boutique.sn"
                style={{ ...baseInput, minWidth: 0 }}
              />
            </div>
          </div>

          {/* Téléphone — Sénégal +221 */}
          <div>
            <label style={labelStyle}>Téléphone</label>
            <div style={inputRow}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '4px 10px 4px 4px', borderRadius: 10, background: 'rgba(255,255,255,0.05)', flexShrink: 0 }}>
                <span style={{ width: 20, height: 13, borderRadius: 2, overflow: 'hidden', display: 'inline-flex', flexShrink: 0 }}>
                  <span style={{ flex: 1, background: '#00853F' }} />
                  <span style={{ flex: 1, background: '#FDEF42', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="6" height="6" viewBox="0 0 10 10"><polygon points="5,0 6.1,3.5 9.8,3.5 6.9,5.6 8,9.1 5,7 2,9.1 3.1,5.6 0.2,3.5 3.9,3.5" fill="#00853F" /></svg>
                  </span>
                  <span style={{ flex: 1, background: '#E31B23' }} />
                </span>
                <span style={{ fontSize: 12, fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono, monospace' }}>+221</span>
              </div>
              <input
                ref={phoneRef}
                type="tel"
                value={data.phone}
                onChange={e => setData({ ...data, phone: fmtPhone(e.target.value) })}
                onKeyDown={e => e.key === 'Enter' && pwdRef.current?.focus()}
                placeholder="78 833 34 27"
                style={{ ...baseInput, fontSize: 16, fontFamily: 'JetBrains Mono, monospace', letterSpacing: 1.5, minWidth: 0 }}
              />
            </div>
          </div>

          {/* Mot de passe */}
          <div>
            <label style={labelStyle}>Mot de passe</label>
            <div style={inputRow}>
              <span style={{ color: 'rgba(255,255,255,0.5)', flexShrink: 0 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
              </span>
              <input
                ref={pwdRef}
                type={showPwd ? 'text' : 'password'}
                value={data.password}
                onChange={e => setData({ ...data, password: e.target.value })}
                onKeyDown={e => e.key === 'Enter' && canContinue && onNext()}
                placeholder="••••••••"
                style={{ ...baseInput, fontSize: 16, letterSpacing: showPwd ? 0 : (data.password ? 5 : 0), fontFamily: 'JetBrains Mono, monospace' }}
              />
              <button onClick={() => setShowPwd(!showPwd)} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', padding: 0, flexShrink: 0 }}>
                {showPwd
                  ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22" /></svg>
                  : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                }
              </button>
            </div>
            {data.password.length > 0 && (
              <div style={{ marginTop: 7, display: 'flex', alignItems: 'center', gap: 4 }}>
                {[0,1,2,3].map(i => (
                  <div key={i} style={{ flex: 1, height: 4, borderRadius: 999, background: i < strength.score ? strength.color : 'rgba(255,255,255,0.08)', transition: 'all 0.3s' }} />
                ))}
                <span style={{ fontSize: 10, color: strength.color, fontWeight: 800, whiteSpace: 'nowrap', marginLeft: 6 }}>{strength.label}</span>
              </div>
            )}
          </div>

          {/* CGU */}
          <div
            onClick={() => setData({ ...data, cgu: !data.cgu })}
            style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.03)', border: `1px solid ${data.cgu ? `${lime}44` : 'rgba(255,255,255,0.06)'}`, cursor: 'pointer', transition: 'border-color 0.2s' }}
          >
            <div style={{ width: 18, height: 18, borderRadius: 6, flexShrink: 0, background: data.cgu ? lime : 'rgba(255,255,255,0.08)', border: data.cgu ? 'none' : '1.5px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
              {data.cgu && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>}
            </div>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', fontWeight: 600, lineHeight: 1.4 }}>
              J'accepte les <span style={{ color: lime, fontWeight: 800 }}>conditions vendeur</span> et la <span style={{ color: lime, fontWeight: 800 }}>politique de confidentialité</span>.
            </span>
          </div>

        </div>

        <BottomBar><PrimaryBtn onClick={onNext} disabled={!canContinue}>Continuer</PrimaryBtn></BottomBar>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   ÉTAPE 2 — Infos boutique
══════════════════════════════════════════════════════════ */
function Step2({ onNext, onBack, data, setData }: {
  onNext: () => void; onBack: () => void;
  data: Step2Data; setData: (d: Step2Data) => void;
}) {
  const [showCategories, setShowCategories] = useState(false);
  const categories = ['Mode & Accessoires', 'Alimentation', 'Électronique', 'Beauté & Cosmétiques', 'Artisanat', 'Sport', 'Maison & Déco', 'Autre'];
  const descMax = 120;
  const slug = data.shopName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').slice(0, 30);
  const canContinue = data.shopName.trim() && data.category && data.address.trim();

  return (
    <div style={{ position: 'absolute', inset: 0, background: '#040806', display: 'flex', flexDirection: 'column' }}>
      <div style={{ position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)', width: 380, height: 380, borderRadius: '50%', background: `radial-gradient(circle, ${lime}26 0%, transparent 70%)`, filter: 'blur(20px)', pointerEvents: 'none' }} />
      <StepHeader step={2} kicker="Inscription · Boutique" title="Parle-nous de ta boutique." sub="Ces infos serviront à tes clients pour te trouver et te payer." onBack={onBack} />
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px 0' }}>

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Nom de la boutique</label>
          <div style={inputRow}>
            <span style={{ color: 'rgba(255,255,255,0.45)', flexShrink: 0 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8l1.6-4h14.8L21 8M3 8h18v3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V8zM5 11v9h14v-9" /></svg>
            </span>
            <input
              value={data.shopName}
              onChange={e => setData({ ...data, shopName: e.target.value })}
              placeholder="Maison Diallo"
              style={{ ...baseInput }}
            />
          </div>
        </div>

        {slug && (
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Lien boutique</label>
            <div style={{ padding: '14px 16px', borderRadius: 16, background: `${lime}10`, border: `1px solid ${lime}33`, display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'JetBrains Mono, monospace' }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.45)' }}>eyespay.me/</span>
              <span style={{ flex: 1, fontSize: 13, fontWeight: 800, color: '#fff' }}>{slug}</span>
              <span style={{ padding: '3px 8px', borderRadius: 999, background: `${lime}22`, color: lime, fontSize: 9, fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase' }}>Dispo</span>
            </div>
          </div>
        )}

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Catégorie principale</label>
          <div style={{ position: 'relative' }}>
            <div
              onClick={() => setShowCategories(!showCategories)}
              style={{ ...inputRow, cursor: 'pointer' }}
            >
              <span style={{ color: 'rgba(255,255,255,0.45)', flexShrink: 0 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8h14l-1 12H6zM8 8V6a4 4 0 0 1 8 0v2" /></svg>
              </span>
              <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: data.category ? '#fff' : 'rgba(255,255,255,0.35)' }}>
                {data.category || 'Sélectionner une catégorie'}
              </span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="2" strokeLinecap="round" style={{ transform: showCategories ? 'rotate(180deg)' : 'none', transition: '0.2s' }}><path d="m6 9 6 6 6-6" /></svg>
            </div>
            {showCategories && (
              <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 100, marginTop: 4, borderRadius: 14, background: '#0e1a12', border: '1px solid rgba(255,255,255,0.10)', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.6)' }}>
                {categories.map(cat => (
                  <div
                    key={cat}
                    onClick={() => { setData({ ...data, category: cat }); setShowCategories(false); }}
                    style={{ padding: '12px 16px', fontSize: 14, fontWeight: 600, color: data.category === cat ? lime : '#fff', background: data.category === cat ? `${lime}11` : 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                  >
                    {cat}
                    {data.category === cat && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="3" strokeLinecap="round"><path d="m5 13 5 5L20 7" /></svg>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Adresse</label>
          <div style={inputRow}>
            <span style={{ color: 'rgba(255,255,255,0.45)', flexShrink: 0 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-8 8-13a8 8 0 1 0-16 0c0 5 8 13 8 13zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" /></svg>
            </span>
            <input
              value={data.address}
              onChange={e => setData({ ...data, address: e.target.value })}
              placeholder="Cocody, Riviera 2 — Abidjan"
              style={{ ...baseInput, fontSize: 14 }}
            />
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Description courte</label>
          <textarea
            value={data.description}
            onChange={e => setData({ ...data, description: e.target.value.slice(0, descMax) })}
            placeholder="Décris ta boutique en quelques mots…"
            rows={4}
            style={{ width: '100%', boxSizing: 'border-box', padding: '14px 16px', borderRadius: 16, minHeight: 88, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', fontSize: 13, fontWeight: 600, color: '#fff', lineHeight: 1.5, resize: 'none', outline: 'none', fontFamily: 'Inter, sans-serif' }}
          />
          <div style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>Visible sur ta vitrine publique</span>
            <span style={{ fontSize: 10, color: data.description.length >= descMax * 0.9 ? gold : 'rgba(255,255,255,0.4)', fontWeight: 700, fontFamily: 'JetBrains Mono, monospace' }}>{data.description.length} / {descMax}</span>
          </div>
        </div>
      </div>
      <BottomBar><PrimaryBtn onClick={onNext} disabled={!canContinue}>Continuer</PrimaryBtn></BottomBar>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   ÉTAPE 3 — Visuels boutique
══════════════════════════════════════════════════════════ */
function Step3({ onNext, onBack, data, setData }: {
  onNext: () => void; onBack: () => void;
  data: Step3Data; setData: (d: Step3Data) => void;
}) {
  const coverRef = useRef<HTMLInputElement>(null);
  const logoRef = useRef<HTMLInputElement>(null);
  const accentColors = ['#a3e635', '#fb923c', '#60a5fa', '#f472b6', '#a78bfa', '#facc15'];

  const handleCover = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setData({ ...data, coverUrl: url, coverName: file.name });
  };

  const handleLogo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setData({ ...data, logoUrl: url });
  };

  return (
    <div style={{ position: 'absolute', inset: 0, background: '#040806', display: 'flex', flexDirection: 'column' }}>
      <StepHeader step={3} kicker="Inscription · Visuels" title="L'identité de ta boutique." sub="Ajoute une couverture et un logo. Tu pourras les modifier à tout moment." onBack={onBack} />
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px 0' }}>

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Photo de couverture · 1600×600</label>
          <div
            onClick={() => coverRef.current?.click()}
            style={{ height: 140, borderRadius: 18, position: 'relative', overflow: 'hidden', background: data.coverUrl ? 'transparent' : 'linear-gradient(135deg, #0e3a25, #1f5b3b, #04140d)', border: `1.5px dashed ${data.coverUrl ? lime : lime + '44'}`, cursor: 'pointer' }}
          >
            {data.coverUrl ? (
              <img src={data.coverUrl} alt="cover" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <>
                <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.05) 0 3px, transparent 3px 16px)' }} />
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                  <div style={{ width: 46, height: 46, borderRadius: 14, background: 'rgba(4,8,6,0.55)', border: `1px solid ${lime}55`, color: lime, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(10px)' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-5-5L5 21" /></svg>
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Ajouter une couverture</div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)' }}>JPG · PNG · max 5 Mo</div>
                </div>
              </>
            )}
            {data.coverUrl && (
              <div style={{ position: 'absolute', top: 8, right: 8, padding: '4px 10px', borderRadius: 999, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', fontSize: 10, fontWeight: 800, color: '#fff', border: '1px solid rgba(255,255,255,0.15)' }}>
                Modifier
              </div>
            )}
          </div>
          <input ref={coverRef} type="file" accept="image/*" onChange={handleCover} style={{ display: 'none' }} />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Logo / Photo de profil</label>
          <div style={{ padding: 14, borderRadius: 18, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ position: 'relative', width: 80, height: 80, flexShrink: 0 }}>
              {data.logoUrl ? (
                <img src={data.logoUrl} alt="logo" style={{ width: 80, height: 80, borderRadius: 22, objectFit: 'cover', boxShadow: `0 10px 24px ${data.accent}55` }} />
              ) : (
                <div style={{ width: '100%', height: '100%', borderRadius: 22, background: `linear-gradient(135deg, ${data.accent}, ${data.accent}99)`, color: ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 800, boxShadow: `0 10px 24px ${data.accent}55` }}>MD</div>
              )}
              <button
                onClick={() => logoRef.current?.click()}
                style={{ position: 'absolute', bottom: -4, right: -4, width: 30, height: 30, borderRadius: '50%', background: '#fff', color: ink, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid #040806', cursor: 'pointer' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14" /></svg>
              </button>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{data.logoUrl ? 'Logo importé' : 'Initiales générées'}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', fontWeight: 600, marginTop: 2, lineHeight: 1.4 }}>
                {data.logoUrl ? 'Appuie sur + pour changer.' : 'On a créé un logo à partir de tes initiales. Importe une image pour le remplacer.'}
              </div>
            </div>
          </div>
          <input ref={logoRef} type="file" accept="image/*" onChange={handleLogo} style={{ display: 'none' }} />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Couleur d'accent</label>
          <div style={{ display: 'flex', gap: 8 }}>
            {accentColors.map((c) => (
              <div
                key={c}
                onClick={() => setData({ ...data, accent: c })}
                style={{ position: 'relative', width: 42, height: 42, borderRadius: 14, background: c, boxShadow: data.accent === c ? `0 0 0 3px ${c}44, 0 6px 14px ${c}66` : 'none', border: data.accent === c ? '2px solid #040806' : '2px solid transparent', cursor: 'pointer', transition: 'box-shadow 0.2s' }}
              >
                {data.accent === c && (
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: ink }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
      <BottomBar>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ flex: 1 }}><GhostBtn onClick={onNext}>Plus tard</GhostBtn></div>
          <div style={{ flex: 2 }}><PrimaryBtn onClick={onNext}>Continuer</PrimaryBtn></div>
        </div>
      </BottomBar>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   ÉTAPE 4 — KYC pièce d'identité
══════════════════════════════════════════════════════════ */

const DOC_CONFIG = {
  CNI: {
    name: "Carte Nationale d'Identité",
    twoSides: true,
    rectoLabel: 'Face avant · Recto',
    rectoHint: 'Côté avec la photo et le nom',
    versoLabel: 'Face arrière · Verso',
    versoHint: 'Côté avec le code-barres',
    instruction: 'Place la carte à plat sur une surface sombre, sans reflets.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2"/>
        <circle cx="8" cy="12" r="2.5"/>
        <path d="M13 9h5M13 12h4M13 15h3"/>
      </svg>
    ),
    preview: () => (
      /* Aperçu CNI — photo + champs texte + MRZ */
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 8, left: 8, width: 22, height: 28, borderRadius: 3, background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.1)' }} />
        <div style={{ position: 'absolute', top: 10, left: 36, right: 8, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.4)' }} />
        <div style={{ position: 'absolute', top: 18, left: 36, right: 16, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.2)' }} />
        <div style={{ position: 'absolute', top: 25, left: 36, right: 20, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.2)' }} />
        <div style={{ position: 'absolute', bottom: 8, left: 8, right: 8, height: 2, borderRadius: 1, background: lime, opacity: 0.8 }} />
        <div style={{ position: 'absolute', bottom: 14, left: 8, right: 8, height: 2, borderRadius: 1, background: lime, opacity: 0.5 }} />
      </div>
    ),
  },
  PSP: {
    name: 'Passeport',
    twoSides: false,
    rectoLabel: 'Page photo · Page d\'identité',
    rectoHint: 'Ouvre à la page avec ta photo',
    versoLabel: '',
    versoHint: '',
    instruction: 'Ouvre le passeport à la page avec ta photo. Tiens-le bien à plat.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2"/>
        <circle cx="12" cy="10" r="3"/>
        <path d="M6 18h12M6 15h7"/>
      </svg>
    ),
    preview: () => (
      /* Aperçu passeport — format portrait, photo centrée + MRZ */
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 6, left: '50%', transform: 'translateX(-50%)', width: 20, height: 24, borderRadius: '50% 50% 3px 3px', background: 'rgba(255,255,255,0.22)', border: '1px solid rgba(255,255,255,0.12)' }} />
        <div style={{ position: 'absolute', top: 36, left: 8, right: 8, height: 2, borderRadius: 1, background: 'rgba(255,255,255,0.3)' }} />
        <div style={{ position: 'absolute', top: 42, left: 12, right: 12, height: 2, borderRadius: 1, background: 'rgba(255,255,255,0.2)' }} />
        <div style={{ position: 'absolute', bottom: 8, left: 6, right: 6, height: 2, borderRadius: 1, background: lime, opacity: 0.8 }} />
        <div style={{ position: 'absolute', bottom: 14, left: 6, right: 6, height: 2, borderRadius: 1, background: lime, opacity: 0.5 }} />
      </div>
    ),
  },
  PER: {
    name: 'Permis de conduire',
    twoSides: true,
    rectoLabel: 'Face avant · Recto',
    rectoHint: 'Côté avec la photo et catégories',
    versoLabel: 'Face arrière · Verso',
    versoHint: 'Côté avec les informations complémentaires',
    instruction: 'Place le permis à plat, sous bonne lumière, sans reflets.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="20" height="13" rx="2"/>
        <circle cx="7.5" cy="12.5" r="2"/>
        <path d="M12 10h6M12 13h5M12 16h3"/>
        <path d="M2 9h20"/>
      </svg>
    ),
    preview: () => (
      /* Aperçu permis — photo gauche + catégories à droite */
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 8, background: 'rgba(255,255,255,0.08)' }} />
        <div style={{ position: 'absolute', top: 12, left: 8, width: 16, height: 20, borderRadius: 3, background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.1)' }} />
        <div style={{ position: 'absolute', top: 13, left: 30, right: 8, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.4)' }} />
        <div style={{ position: 'absolute', top: 20, left: 30, right: 16, height: 2, borderRadius: 2, background: 'rgba(255,255,255,0.2)' }} />
        <div style={{ position: 'absolute', bottom: 7, left: 8, right: 8, height: 2, borderRadius: 1, background: lime, opacity: 0.8 }} />
        <div style={{ position: 'absolute', bottom: 13, left: 8, right: 8, height: 2, borderRadius: 1, background: lime, opacity: 0.5 }} />
      </div>
    ),
  },
} as const;

type DocKey = keyof typeof DOC_CONFIG;

/* ── Analyse qualité image réelle (canvas pixel analysis) ── */
interface ImageQuality {
  sharpness: number;   // 0-100 : variance Laplacien
  brightness: number;  // 0-100 : luminance moyenne
  contrast: number;    // 0-100 : écart-type luminance
  score: number;       // 0-100 : score global pondéré
  label: string;
  color: string;
  issues: string[];
}

function analyzeImage(objectUrl: string): Promise<ImageQuality> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const SIZE = 120;
      const canvas = document.createElement('canvas');
      canvas.width = SIZE;
      canvas.height = SIZE;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, 0, 0, SIZE, SIZE);
      const { data: px } = ctx.getImageData(0, 0, SIZE, SIZE);

      const N = SIZE * SIZE;
      // Luminance de chaque pixel (Y = 0.299R + 0.587G + 0.114B)
      const lum = new Float32Array(N);
      let sumL = 0;
      for (let i = 0; i < N; i++) {
        const r = px[i * 4], g = px[i * 4 + 1], b = px[i * 4 + 2];
        lum[i] = 0.299 * r + 0.587 * g + 0.114 * b;
        sumL += lum[i];
      }
      const meanL = sumL / N;

      // Contraste = écart-type de la luminance
      let varL = 0;
      for (let i = 0; i < N; i++) varL += (lum[i] - meanL) ** 2;
      const stdL = Math.sqrt(varL / N);

      // Netteté = variance du Laplacien (détection de bords)
      // Laplacien discret : L(x,y) = -4*px + haut + bas + gauche + droite
      let lapVar = 0;
      let lapCount = 0;
      const lapVals: number[] = [];
      for (let y = 1; y < SIZE - 1; y++) {
        for (let x = 1; x < SIZE - 1; x++) {
          const c = lum[y * SIZE + x];
          const t = lum[(y - 1) * SIZE + x];
          const b2 = lum[(y + 1) * SIZE + x];
          const l = lum[y * SIZE + (x - 1)];
          const r2 = lum[y * SIZE + (x + 1)];
          const lap = Math.abs(-4 * c + t + b2 + l + r2);
          lapVals.push(lap);
          lapCount++;
        }
      }
      const lapMean = lapVals.reduce((a, v) => a + v, 0) / lapCount;
      for (const v of lapVals) lapVar += (v - lapMean) ** 2;
      lapVar /= lapCount;

      // Normalisation en scores 0-100
      // Netteté : variance laplacienne typique d'une bonne photo de doc ≈ 200-800
      const sharpness = Math.min(100, Math.round((lapVar / 5) * 0.5));
      // Luminosité : idéale entre 80-180/255
      const bNorm = meanL / 255;
      const brightness = Math.round(
        bNorm < 0.1 ? bNorm * 200          // trop sombre
        : bNorm > 0.85 ? (1 - bNorm) * 200 // surexposé
        : 100 - Math.abs(bNorm - 0.5) * 60 // idéal autour de 0.5
      );
      // Contraste : stddev idéale 30-70
      const contrast = Math.min(100, Math.round((stdL / 80) * 100));

      // Score global pondéré
      const score = Math.min(100, Math.round(sharpness * 0.55 + brightness * 0.25 + contrast * 0.20));

      const issues: string[] = [];
      if (sharpness < 35) issues.push('image floue');
      if (meanL < 40) issues.push('trop sombre');
      if (meanL > 220) issues.push('surexposé');
      if (stdL < 15) issues.push('peu de contraste');

      const color = score >= 75 ? lime : score >= 50 ? gold : '#fb923c';
      const label =
        score >= 85 ? 'Excellente qualité' :
        score >= 70 ? 'Bonne qualité' :
        score >= 50 ? 'Qualité correcte' :
        score >= 30 ? 'Qualité faible' : 'À reprendre';

      resolve({ sharpness, brightness, contrast, score, label, color, issues });
    };
    img.onerror = () => resolve({ sharpness: 0, brightness: 0, contrast: 0, score: 0, label: 'Erreur lecture', color: '#fb7185', issues: ['lecture impossible'] });
    img.src = objectUrl;
  });
}

/* ── QualityBar — composant module-level pour pouvoir utiliser hooks ── */
function QualityBar({ q, isAnalyzing }: { q: ImageQuality | null; isAnalyzing: boolean }) {
  const [displayed, setDisplayed] = useState(0);
  useEffect(() => {
    if (!q) { setDisplayed(0); return; }
    setDisplayed(0);
    const t = setTimeout(() => setDisplayed(q.score), 60);
    return () => clearTimeout(t);
  }, [q]);

  if (isAnalyzing) return (
    <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ flex: 1, height: 3, borderRadius: 999, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
        <div style={{ width: '60%', height: '100%', background: `linear-gradient(90deg, transparent, ${lime}88, transparent)`, animation: 'shimmer 1.2s ease-in-out infinite', backgroundSize: '200% 100%' }} />
      </div>
      <span style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.45)', fontFamily: 'JetBrains Mono, monospace' }}>Analyse…</span>
    </div>
  );

  if (!q) return null;

  return (
    <div style={{ marginTop: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <div style={{ flex: 1, height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
          <div style={{ width: `${displayed}%`, height: '100%', background: `linear-gradient(90deg, ${q.color}, ${q.color}cc)`, borderRadius: 999, transition: 'width 0.65s cubic-bezier(0.4,0,0.2,1)', boxShadow: `0 0 8px ${q.color}66` }} />
        </div>
        <span style={{ fontSize: 9, fontWeight: 800, color: q.color, fontFamily: 'JetBrains Mono, monospace', whiteSpace: 'nowrap' }}>{q.score}%</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 10, fontWeight: 700, color: q.color }}>{q.label}</span>
        {q.issues.length > 0 && (
          <span style={{ fontSize: 9, color: '#fb923c', fontWeight: 700 }}>⚠ {q.issues.join(' · ')}</span>
        )}
      </div>
      {q.score < 50 && (
        <div style={{ marginTop: 6, padding: '7px 10px', borderRadius: 10, background: 'rgba(251,146,60,0.12)', border: '1px solid rgba(251,146,60,0.3)', fontSize: 10, color: '#fb923c', fontWeight: 700 }}>
          Reprends la photo : bonne lumière, sans reflets, document bien à plat.
        </div>
      )}
    </div>
  );
}

/* ── DocPreview — wireframe ou photo réelle selon le type de doc ── */
function DocPreview({ url, face, docType }: { url: string | null; face: 'recto' | 'verso'; docType: string }) {
  const isPassport = docType === 'PSP';
  const w = isPassport ? 56 : 88;
  const h = isPassport ? 72 : 56;
  return (
    <div style={{ width: w, height: h, borderRadius: 10, position: 'relative', overflow: 'hidden', flexShrink: 0, background: url ? 'transparent' : 'linear-gradient(135deg, #0e2a1e, #06241a)', border: `1px solid ${url ? `${lime}55` : 'rgba(255,255,255,0.10)'}` }}>
      {url ? (
        <img src={url} alt={face} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        <div style={{ position: 'absolute', inset: 0 }}>
          {docType === 'CNI' && face === 'recto' && <>
            <div style={{ position: 'absolute', top: 8, left: 8, width: 22, height: 28, borderRadius: 3, background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.1)' }} />
            <div style={{ position: 'absolute', top: 10, left: 36, right: 8, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.4)' }} />
            <div style={{ position: 'absolute', top: 18, left: 36, right: 16, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.2)' }} />
            <div style={{ position: 'absolute', top: 25, left: 36, right: 22, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.2)' }} />
            <div style={{ position: 'absolute', bottom: 8, left: 8, right: 8, height: 2, borderRadius: 1, background: lime, opacity: 0.8 }} />
            <div style={{ position: 'absolute', bottom: 14, left: 8, right: 8, height: 2, borderRadius: 1, background: lime, opacity: 0.5 }} />
          </>}
          {docType === 'CNI' && face === 'verso' && <>
            <div style={{ position: 'absolute', top: 10, left: 8, right: 8, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.2)' }} />
            <div style={{ position: 'absolute', top: 18, left: 8, right: 24, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.15)' }} />
            <div style={{ position: 'absolute', top: 25, left: 8, right: 18, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.12)' }} />
            <div style={{ position: 'absolute', bottom: 8, left: 8, right: 8, height: 7, borderRadius: 3, background: `${lime}22`, border: `1px dashed ${lime}55`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: '80%', height: 2, background: 'repeating-linear-gradient(90deg, rgba(163,230,53,0.8) 0 2px, transparent 2px 4px)' }} />
            </div>
          </>}
          {docType === 'PSP' && <>
            <div style={{ position: 'absolute', top: 6, left: '50%', transform: 'translateX(-50%)', width: 20, height: 25, borderRadius: '50% 50% 4px 4px', background: 'rgba(255,255,255,0.22)', border: '1px solid rgba(255,255,255,0.12)' }} />
            <div style={{ position: 'absolute', top: 38, left: 8, right: 8, height: 2, borderRadius: 1, background: 'rgba(255,255,255,0.3)' }} />
            <div style={{ position: 'absolute', top: 44, left: 12, right: 12, height: 2, borderRadius: 1, background: 'rgba(255,255,255,0.2)' }} />
            <div style={{ position: 'absolute', bottom: 8, left: 6, right: 6, height: 2, borderRadius: 1, background: lime, opacity: 0.8 }} />
            <div style={{ position: 'absolute', bottom: 14, left: 6, right: 6, height: 2, borderRadius: 1, background: lime, opacity: 0.5 }} />
          </>}
          {docType === 'PER' && face === 'recto' && <>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 7, background: 'rgba(255,255,255,0.06)' }} />
            <div style={{ position: 'absolute', top: 11, left: 8, width: 16, height: 20, borderRadius: 3, background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.1)' }} />
            <div style={{ position: 'absolute', top: 12, left: 30, right: 8, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.4)' }} />
            <div style={{ position: 'absolute', top: 19, left: 30, right: 16, height: 2, borderRadius: 2, background: 'rgba(255,255,255,0.2)' }} />
            <div style={{ position: 'absolute', bottom: 7, left: 8, right: 8, height: 2, borderRadius: 1, background: lime, opacity: 0.8 }} />
            <div style={{ position: 'absolute', bottom: 13, left: 8, right: 8, height: 2, borderRadius: 1, background: lime, opacity: 0.5 }} />
          </>}
          {docType === 'PER' && face === 'verso' && <>
            <div style={{ position: 'absolute', top: 8, left: 8, right: 8, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.2)' }} />
            <div style={{ position: 'absolute', top: 15, left: 8, right: 24, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.15)' }} />
            <div style={{ position: 'absolute', top: 22, left: 8, right: 18, height: 2, borderRadius: 2, background: 'rgba(255,255,255,0.12)' }} />
            <div style={{ position: 'absolute', top: 28, left: 8, right: 28, height: 2, borderRadius: 2, background: 'rgba(255,255,255,0.10)' }} />
            <div style={{ position: 'absolute', bottom: 7, left: 8, right: 8, height: 2, borderRadius: 1, background: lime, opacity: 0.6 }} />
          </>}
        </div>
      )}
    </div>
  );
}

function Step4({ onNext, onBack, data, setData }: {
  onNext: () => void; onBack: () => void;
  data: Step4Data; setData: (d: Step4Data) => void;
}) {
  const rectoRef = useRef<HTMLInputElement>(null);
  const versoRef = useRef<HTMLInputElement>(null);
  const [rectoQuality, setRectoQuality] = useState<ImageQuality | null>(null);
  const [versoQuality, setVersoQuality] = useState<ImageQuality | null>(null);
  const [analyzing, setAnalyzing] = useState<'recto' | 'verso' | null>(null);

  const docTypes: { l: DocKey; n: string }[] = [
    { l: 'CNI', n: "Carte d'identité" },
    { l: 'PSP', n: 'Passeport' },
    { l: 'PER', n: 'Permis' },
  ];

  const cfg = DOC_CONFIG[data.docType as DocKey];

  const handleRecto = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setData({ ...data, rectoUrl: url });
    setRectoQuality(null);
    setAnalyzing('recto');
    e.target.value = '';
    const q = await analyzeImage(url);
    setRectoQuality(q);
    setAnalyzing(null);
  }, [data, setData]);

  const handleVerso = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setData({ ...data, versoUrl: url });
    setVersoQuality(null);
    setAnalyzing('verso');
    e.target.value = '';
    const q = await analyzeImage(url);
    setVersoQuality(q);
    setAnalyzing(null);
  }, [data, setData]);

  const canContinue = !!data.rectoUrl;

  return (
    <div style={{ position: 'absolute', inset: 0, background: '#040806', display: 'flex', flexDirection: 'column' }}>
      <StepHeader step={4} kicker="Inscription · KYC" title="Vérification d'identité." sub="Obligatoire pour activer ta boutique et permettre les retraits." onBack={onBack} />

      <style>{`
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px 0' }}>

        {/* Sélecteur type de document */}
        <label style={labelStyle}>Type de document</label>
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          {docTypes.map((t) => {
            const active = data.docType === t.l;
            return (
              <div
                key={t.l}
                onClick={() => {
                  setData({ ...data, docType: t.l, rectoUrl: null, versoUrl: null });
                  setRectoQuality(null);
                  setVersoQuality(null);
                }}
                style={{ flex: 1, padding: '11px 8px', borderRadius: 16, background: active ? `${lime}18` : 'rgba(255,255,255,0.04)', border: active ? `1.5px solid ${lime}66` : '1px solid rgba(255,255,255,0.07)', textAlign: 'center', boxShadow: active ? `0 0 0 3px ${lime}12, 0 4px 16px ${lime}18` : 'none', cursor: 'pointer', transition: 'all 0.22s' }}
              >
                <div style={{ color: active ? lime : 'rgba(255,255,255,0.45)', display: 'flex', justifyContent: 'center', marginBottom: 5 }}>
                  {DOC_CONFIG[t.l].icon}
                </div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 800, color: active ? lime : 'rgba(255,255,255,0.55)', letterSpacing: 0.8 }}>{t.l}</div>
                <div style={{ fontSize: 8.5, color: active ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.4)', fontWeight: 700, marginTop: 2, lineHeight: 1.3 }}>{t.n}</div>
              </div>
            );
          })}
        </div>

        {/* Instruction contextuelle */}
        <div style={{ marginBottom: 14, padding: '10px 14px', borderRadius: 14, background: 'rgba(245,208,74,0.08)', border: '1px solid rgba(245,208,74,0.22)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ color: gold, flexShrink: 0 }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16v.01"/></svg>
          </span>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.8)', fontWeight: 600, lineHeight: 1.5 }}>{cfg.instruction}</span>
        </div>

        {/* Recto */}
        {([
          { face: 'recto' as const, url: data.rectoUrl, label: cfg.rectoLabel, hint: cfg.rectoHint, quality: rectoQuality,
            onOpen: () => rectoRef.current?.click(),
            onRetake: () => { setData({ ...data, rectoUrl: null }); setRectoQuality(null); setTimeout(() => rectoRef.current?.click(), 50); } },
        ]).map(row => (
          <div key={row.face} style={{ marginBottom: 10, padding: '12px 14px', borderRadius: 18, background: row.url ? `${lime}0d` : 'rgba(255,255,255,0.04)', border: row.url ? `1.5px solid ${lime}44` : '1.5px dashed rgba(255,255,255,0.10)', transition: 'all 0.25s' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <DocPreview url={row.url} face={row.face} docType={data.docType} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>{row.label}</div>
                <div style={{ fontSize: 10, fontWeight: 700, marginTop: 3, color: row.url ? lime : 'rgba(255,255,255,0.45)', lineHeight: 1.4 }}>
                  {row.url ? '✓ Photo capturée' : row.hint}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                {row.url ? (
                  <>
                    <div style={{ width: 30, height: 30, borderRadius: 10, background: row.quality && row.quality.score >= 50 ? lime : (analyzing === row.face ? 'rgba(255,255,255,0.15)' : '#fb923c'), color: ink, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {analyzing === row.face
                        ? <div style={{ width: 12, height: 12, borderRadius: '50%', border: `2px solid rgba(255,255,255,0.6)`, borderTopColor: 'transparent', animation: 'spin 0.7s linear infinite' }} />
                        : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
                      }
                    </div>
                    <button onClick={row.onRetake} style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.7)', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 8, cursor: 'pointer', padding: '4px 8px' }}>↺ Reprendre</button>
                  </>
                ) : (
                  <button onClick={row.onOpen} style={{ padding: '9px 13px', borderRadius: 12, background: `${lime}1a`, border: `1px solid ${lime}44`, color: lime, fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 5, cursor: 'pointer', flexShrink: 0 }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="13" r="3" /><path d="M2 8h4l2-3h8l2 3h4v12H2z" /></svg>
                    Photo
                  </button>
                )}
              </div>
            </div>
            <QualityBar q={row.quality} isAnalyzing={analyzing === row.face} />
          </div>
        ))}
        <input ref={rectoRef} type="file" accept="image/*" capture="environment" onChange={handleRecto} style={{ display: 'none' }} />

        {/* Verso — CNI et PER uniquement */}
        {cfg.twoSides && (
          <>
            {([
              { face: 'verso' as const, url: data.versoUrl, label: cfg.versoLabel, hint: cfg.versoHint, quality: versoQuality,
                onOpen: () => versoRef.current?.click(),
                onRetake: () => { setData({ ...data, versoUrl: null }); setVersoQuality(null); setTimeout(() => versoRef.current?.click(), 50); } },
            ]).map(row => (
              <div key={row.face} style={{ marginBottom: 10, padding: '12px 14px', borderRadius: 18, background: row.url ? `${lime}0d` : 'rgba(255,255,255,0.04)', border: row.url ? `1.5px solid ${lime}44` : '1.5px dashed rgba(255,255,255,0.10)', transition: 'all 0.25s' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <DocPreview url={row.url} face={row.face} docType={data.docType} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>{row.label}</div>
                    <div style={{ fontSize: 10, fontWeight: 700, marginTop: 3, color: row.url ? lime : 'rgba(255,255,255,0.45)', lineHeight: 1.4 }}>
                      {row.url ? '✓ Photo capturée' : row.hint}
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                    {row.url ? (
                      <>
                        <div style={{ width: 30, height: 30, borderRadius: 10, background: row.quality && row.quality.score >= 50 ? lime : (analyzing === row.face ? 'rgba(255,255,255,0.15)' : '#fb923c'), color: ink, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {analyzing === row.face
                            ? <div style={{ width: 12, height: 12, borderRadius: '50%', border: `2px solid rgba(255,255,255,0.6)`, borderTopColor: 'transparent', animation: 'spin 0.7s linear infinite' }} />
                            : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
                          }
                        </div>
                        <button onClick={row.onRetake} style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.7)', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 8, cursor: 'pointer', padding: '4px 8px' }}>↺ Reprendre</button>
                      </>
                    ) : (
                      <button onClick={row.onOpen} style={{ padding: '9px 13px', borderRadius: 12, background: `${lime}1a`, border: `1px solid ${lime}44`, color: lime, fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 5, cursor: 'pointer', flexShrink: 0 }}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="13" r="3" /><path d="M2 8h4l2-3h8l2 3h4v12H2z" /></svg>
                        Photo
                      </button>
                    )}
                  </div>
                </div>
                <QualityBar q={row.quality} isAnalyzing={analyzing === row.face} />
              </div>
            ))}
            <input ref={versoRef} type="file" accept="image/*" capture="environment" onChange={handleVerso} style={{ display: 'none' }} />
          </>
        )}

        {/* Passeport : 1 seule face */}
        {!cfg.twoSides && (
          <div style={{ marginBottom: 10, padding: '10px 14px', borderRadius: 14, background: `${lime}08`, border: `1px solid ${lime}22`, display: 'flex', alignItems: 'center', gap: 8 }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
            <span style={{ fontSize: 11, color: lime, fontWeight: 700 }}>Une seule photo suffit pour le passeport.</span>
          </div>
        )}

        {/* Statut global */}
        {data.rectoUrl && (
          <div style={{ marginBottom: 10, padding: '10px 14px', borderRadius: 14, background: `${lime}0d`, border: `1px solid ${lime}33`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 7, height: 7, borderRadius: 999, background: lime, boxShadow: `0 0 8px ${lime}` }} />
              <span style={{ fontSize: 11, fontWeight: 800, color: '#fff' }}>
                {cfg.twoSides
                  ? (data.versoUrl ? 'Document complet — prêt à envoyer' : 'Recto OK — ajoute le verso')
                  : 'Document prêt à envoyer'}
              </span>
            </div>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, fontWeight: 800, color: lime }}>
              {cfg.twoSides ? (data.versoUrl ? '2/2' : '1/2') : '1/1'}
            </span>
          </div>
        )}

        {/* Sécurité */}
        <div style={{ padding: '10px 12px', borderRadius: 14, marginBottom: 10, background: 'rgba(96,165,250,0.08)', border: '1px solid rgba(96,165,250,0.20)', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <div style={{ width: 24, height: 24, borderRadius: 8, flexShrink: 0, background: 'rgba(96,165,250,0.18)', color: blue, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', fontWeight: 600, lineHeight: 1.5 }}>
            Photos chiffrées AES-256 · Stockage sécurisé BCEAO · Suppression automatique après vérification.
          </div>
        </div>

      </div>
      <div style={{ padding: '20px 26px', paddingBottom: 'calc(48px + env(safe-area-inset-bottom))', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <PrimaryBtn onClick={onNext} disabled={!canContinue}>Continuer</PrimaryBtn>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   ÉTAPE 5 — Selfie vidéo (liveness) — face-api.js réel
══════════════════════════════════════════════════════════ */

const LIVENESS_STEPS = [
  { id: 'center', icon: '😐', label: 'Regarde droit devant',  sub: 'Visage centré, immobile',         holdMs: 1800 },
  { id: 'smile',  icon: '😊', label: 'Souris naturellement',  sub: 'Souris franchement 1 seconde',    holdMs: 1200 },
  { id: 'right',  icon: '➡️', label: 'Tourne vers la droite', sub: 'Lentement, sans bouger le corps', holdMs: 1000 },
  { id: 'left',   icon: '⬅️', label: 'Tourne vers la gauche', sub: 'Reviens doucement au centre',     holdMs: 1000 },
];

function Step5({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const rose = '#fb7185';
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);
  const holdStartRef = useRef<number | null>(null);

  type Phase = 'idle' | 'loading' | 'permission' | 'running' | 'done' | 'error';
  const [phase, setPhase] = useState<Phase>('idle');
  const [stepIdx, setStepIdx] = useState(0);
  const [stepProgress, setStepProgress] = useState(0); // 0-100 — temps de hold validé
  const [feedback, setFeedback] = useState('');       // message guidage temps réel
  const [errorMsg, setErrorMsg] = useState('');

  const totalSteps = LIVENESS_STEPS.length;

  const stopCamera = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
  }, []);

  useEffect(() => () => stopCamera(), [stopCamera]);

  /* ─── Chargement des modèles face-api.js ─── */
  const startCamera = async () => {
    setPhase('loading');
    try {
      // Import dynamique pour ne pas alourdir le bundle initial
      const faceapi = await import('face-api.js');
      const MODEL_URL = '/models';
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceLandmark68TinyNet.loadFromUri(MODEL_URL),
        faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
      ]);

      setPhase('permission');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 640 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setPhase('running');
      setStepIdx(0);
      setStepProgress(0);
      holdStartRef.current = null;
      runDetectionLoop(faceapi, 0);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      if (msg.includes('Permission') || msg.includes('NotAllowed') || msg.includes('denied')) {
        setErrorMsg("Accès caméra refusé — vérifie les permissions de l'app.");
      } else {
        setErrorMsg("Impossible de charger les modèles. Vérifie ta connexion.");
      }
      setPhase('error');
    }
  };

  /* ─── Boucle de détection frame par frame ─── */
  const runDetectionLoop = (faceapi: typeof import('face-api.js'), currentIdx: number) => {
    const video = videoRef.current;
    if (!video || video.readyState < 2) {
      rafRef.current = requestAnimationFrame(() => runDetectionLoop(faceapi, currentIdx));
      return;
    }

    const detect = async () => {
      const result = await faceapi
        .detectSingleFace(video, new faceapi.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.5 }))
        .withFaceLandmarks(true)
        .withFaceExpressions();

      if (!result) {
        holdStartRef.current = null;
        setFeedback('Positionne ton visage dans l\'ovale');
        setStepProgress(0);
        rafRef.current = requestAnimationFrame(detect);
        return;
      }

      /* ── Vérifier que le visage est centré dans l'ovale ── */
      const { x, width, y, height } = result.detection.box;
      const vw = video.videoWidth, vh = video.videoHeight;
      const cx = (x + width / 2) / vw, cy = (y + height / 2) / vh;
      const faceTooSmall = width / vw < 0.18;
      const faceOffCenter = Math.abs(cx - 0.5) > 0.22 || Math.abs(cy - 0.5) > 0.22;

      if (faceTooSmall) {
        holdStartRef.current = null;
        setStepProgress(0);
        setFeedback('Rapproche-toi de la caméra');
        rafRef.current = requestAnimationFrame(detect);
        return;
      }
      if (faceOffCenter) {
        holdStartRef.current = null;
        setStepProgress(0);
        setFeedback('Centre ton visage dans l\'ovale');
        rafRef.current = requestAnimationFrame(detect);
        return;
      }

      /* ── Évaluer le geste selon l'étape ── */
      const step = LIVENESS_STEPS[currentIdx];
      const expr = result.expressions;
      const lm = result.landmarks.positions;

      // Yaw estimé via distance oreille-nez (landmarks 0, 16 = coins visage, 30 = bout nez)
      const leftEdge = lm[0].x, rightEdge = lm[16].x, noseX = lm[30].x;
      const faceW = rightEdge - leftEdge;
      const yaw = faceW > 0 ? (noseX - leftEdge) / faceW - 0.5 : 0; // -0.5=gauche, +0.5=droite

      // Sourire : ratio bouche ouverte / distance inter-yeux
      const mouthTop = lm[62].y, mouthBot = lm[66].y;
      const eyeL = lm[36].x, eyeR = lm[45].x;
      const smileRatio = Math.abs(mouthBot - mouthTop) / Math.abs(eyeR - eyeL);
      const happyScore = expr.happy ?? 0;

      let gestureOk = false;
      let hint = '';

      if (step.id === 'center') {
        gestureOk = Math.abs(yaw) < 0.12;
        hint = gestureOk ? '' : 'Regarde droit vers la caméra';
      } else if (step.id === 'smile') {
        gestureOk = happyScore > 0.55 || smileRatio > 0.12;
        hint = gestureOk ? '' : 'Souris un peu plus franchement 😊';
      } else if (step.id === 'right') {
        // Miroir : caméra inversée, tourner "à droite" depuis l'utilisateur = yaw négatif
        gestureOk = yaw < -0.18;
        hint = gestureOk ? '' : 'Tourne la tête vers ta droite →';
      } else if (step.id === 'left') {
        gestureOk = yaw > 0.18;
        hint = gestureOk ? '' : 'Tourne la tête vers ta gauche ←';
      }

      if (gestureOk) {
        setFeedback('');
        if (!holdStartRef.current) holdStartRef.current = Date.now();
        const held = Date.now() - holdStartRef.current;
        const pct = Math.min(100, (held / step.holdMs) * 100);
        setStepProgress(pct);

        if (pct >= 100) {
          holdStartRef.current = null;
          const nextIdx = currentIdx + 1;
          if (nextIdx >= LIVENESS_STEPS.length) {
            setPhase('done');
            stopCamera();
            setTimeout(() => onNext(), 1200);
          } else {
            setStepIdx(nextIdx);
            setStepProgress(0);
            setTimeout(() => runDetectionLoop(faceapi, nextIdx), 300);
          }
          return;
        }
      } else {
        holdStartRef.current = null;
        setStepProgress(0);
        setFeedback(hint);
      }

      rafRef.current = requestAnimationFrame(detect);
    };

    rafRef.current = requestAnimationFrame(detect);
  };

  const currentStep = LIVENESS_STEPS[Math.min(stepIdx, totalSteps - 1)];
  const overallProgress = phase === 'done' ? 100 : ((stepIdx + stepProgress / 100) / totalSteps) * 100;
  const ringColor = phase === 'done' ? lime : phase === 'running' ? lime : 'rgba(255,255,255,0.15)';

  return (
    <div style={{ position: 'absolute', inset: 0, background: '#040806', display: 'flex', flexDirection: 'column' }}>
      <StepHeader step={5} kicker="Inscription · Liveness" title="Selfie vidéo." sub="Confirme que c'est bien toi en quelques gestes." onBack={onBack} />

      {/* canvas caché utilisé en interne par face-api */}
      <canvas ref={canvasRef} style={{ display: 'none' }} />

      <style>{`
        @keyframes pulse-ring { 0%,100%{opacity:0.4} 50%{opacity:1} }
        @keyframes fade-in    { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      <div style={{ flex: 1, padding: '16px 26px 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

        {/* ── Cercle caméra ── */}
        <div style={{ position: 'relative', width: 260, height: 260, flexShrink: 0 }}>

          {phase === 'running' && [1,2].map(i => (
            <div key={i} style={{ position: 'absolute', inset: -10*i, borderRadius: '50%', border: `1px solid ${lime}${i===1?'28':'14'}`, animation: `pulse-ring ${1.4+i*0.4}s ease-in-out infinite` }} />
          ))}

          {/* Arc progression globale */}
          <svg width="260" height="260" viewBox="0 0 260 260" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
            <circle cx="130" cy="130" r="126" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
            <circle cx="130" cy="130" r="126" fill="none" stroke={ringColor} strokeWidth="4"
              strokeDasharray={`${(2*Math.PI*126)*(overallProgress/100)} ${2*Math.PI*126}`}
              strokeLinecap="round"
              style={{ filter: phase==='running' ? `drop-shadow(0 0 8px ${lime})` : 'none', transition: 'stroke-dasharray 0.12s linear, stroke 0.3s' }}
            />
          </svg>

          {/* Fenêtre vidéo */}
          <div style={{ position: 'absolute', inset: 14, borderRadius: '50%', overflow: 'hidden', background: '#060e08', border: `2px solid ${phase==='done' ? lime : phase==='running' ? `${lime}88` : 'rgba(255,255,255,0.12)'}`, transition: 'border-color 0.3s' }}>

            <video ref={videoRef} autoPlay muted playsInline
              style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)',
                display: (phase==='running'||phase==='done') ? 'block' : 'none' }} />

            {/* Idle */}
            {(phase==='idle') && (
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ position: 'absolute', inset: 0, opacity: 0.12, background: 'radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px) 0 0/14px 14px' }} />
                <svg viewBox="0 0 200 200" width="75%" height="75%" style={{ opacity: 0.35 }}>
                  <ellipse cx="100" cy="100" rx="55" ry="68" fill="none" stroke={lime} strokeWidth="1.5" strokeDasharray="5 5" />
                </svg>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ position: 'absolute', opacity: 0.7 }}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
              </div>
            )}

            {/* Loading / permission */}
            {(phase==='loading'||phase==='permission') && (
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', border: `3px solid ${lime}44`, borderTopColor: lime, animation: 'spin 0.9s linear infinite' }} />
                <span style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.5)' }}>
                  {phase==='loading' ? 'Chargement IA…' : 'Accès caméra…'}
                </span>
              </div>
            )}

            {/* Badge REC */}
            {phase==='running' && (
              <div style={{ position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)', display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 999, background: 'rgba(251,113,133,0.18)', border: '1px solid rgba(251,113,133,0.4)', backdropFilter: 'blur(8px)', whiteSpace: 'nowrap' }}>
                <span style={{ width: 6, height: 6, borderRadius: 999, background: rose, boxShadow: `0 0 6px ${rose}`, display: 'inline-block', animation: 'pulse-ring 1s ease-in-out infinite' }} />
                <span style={{ fontSize: 9, fontWeight: 800, color: rose, letterSpacing: 0.6, textTransform: 'uppercase' }}>REC</span>
              </div>
            )}

            {/* Ovale guidage */}
            {phase==='running' && (
              <svg viewBox="0 0 232 232" width="100%" height="100%" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
                <ellipse cx="116" cy="116" rx="70" ry="86" fill="none"
                  stroke={feedback ? '#fb923c' : lime}
                  strokeOpacity={feedback ? 0.7 : 0.35} strokeWidth="1.5" strokeDasharray="6 4"
                  style={{ transition: 'stroke 0.2s' }}
                />
              </svg>
            )}

            {/* Feedback position en overlay */}
            {phase==='running' && feedback && (
              <div style={{ position: 'absolute', bottom: 14, left: '50%', transform: 'translateX(-50%)', padding: '5px 12px', borderRadius: 999, background: 'rgba(251,146,60,0.22)', border: '1px solid rgba(251,146,60,0.45)', backdropFilter: 'blur(8px)', whiteSpace: 'nowrap', animation: 'fade-in 0.2s ease' }}>
                <span style={{ fontSize: 9, fontWeight: 800, color: '#fb923c' }}>{feedback}</span>
              </div>
            )}

            {/* Succès */}
            {phase==='done' && (
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: `${lime}1a`, animation: 'fade-in 0.4s ease' }}>
                <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
                <span style={{ marginTop: 8, fontSize: 11, fontWeight: 800, color: lime }}>Identité confirmée</span>
              </div>
            )}

            {/* Erreur */}
            {phase==='error' && (
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 16, textAlign: 'center', gap: 8 }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fb923c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16v.01"/></svg>
                <span style={{ fontSize: 10, fontWeight: 700, color: '#fb923c', lineHeight: 1.5 }}>{errorMsg}</span>
              </div>
            )}
          </div>

          {/* Badge étape x/4 */}
          {phase==='running' && (
            <div style={{ position: 'absolute', bottom: -2, right: 6, padding: '4px 10px', borderRadius: 999, background: '#040806', border: `1.5px solid ${lime}55` }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 800, color: lime }}>{stepIdx+1}/{totalSteps}</span>
            </div>
          )}
        </div>

        {/* ── Instruction active + countdown circulaire ── */}
        <div style={{ marginTop: 20, width: '100%', padding: '13px 14px', borderRadius: 18, background: phase==='running' ? `${lime}0e` : 'rgba(255,255,255,0.04)', border: `1px solid ${phase==='running' ? `${lime}33` : 'rgba(255,255,255,0.07)'}`, display: 'flex', alignItems: 'center', gap: 12, transition: 'all 0.3s' }}>
          <div style={{ width: 42, height: 42, borderRadius: 13, flexShrink: 0, background: phase==='running' ? lime : 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, transition: 'all 0.3s' }}>
            {phase==='done' ? '✅' : phase==='error' ? '⚠️' : currentStep.icon}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>
              {phase==='idle'       ? 'Prêt à démarrer ?' :
               phase==='loading'    ? 'Chargement du modèle IA…' :
               phase==='permission' ? 'Accès à la caméra…' :
               phase==='done'       ? 'Vérification réussie !' :
               phase==='error'      ? 'Erreur' :
               currentStep.label}
            </div>
            <div style={{ fontSize: 10, color: phase==='running' && feedback ? '#fb923c' : 'rgba(255,255,255,0.5)', fontWeight: 600, marginTop: 2, transition: 'color 0.2s' }}>
              {phase==='idle'       ? '4 gestes · environ 8 secondes.' :
               phase==='loading'    ? 'Modèles légers (~600KB), une seule fois.' :
               phase==='permission' ? 'Autorise la caméra frontale.' :
               phase==='done'       ? 'Navigation vers la suite…' :
               phase==='error'      ? errorMsg :
               (feedback || currentStep.sub)}
            </div>
          </div>
          {/* Countdown circulaire de l'étape */}
          {phase==='running' && (
            <div style={{ width: 38, height: 38, flexShrink: 0, position: 'relative' }}>
              <svg width="38" height="38" viewBox="0 0 38 38" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="19" cy="19" r="16" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
                <circle cx="19" cy="19" r="16" fill="none" stroke={feedback ? '#fb923c' : lime} strokeWidth="3"
                  strokeDasharray={`${2*Math.PI*16*stepProgress/100} ${2*Math.PI*16}`}
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dasharray 0.05s linear, stroke 0.2s' }}
                />
              </svg>
              <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, fontWeight: 800, color: feedback ? '#fb923c' : lime, fontFamily: 'JetBrains Mono, monospace' }}>
                {Math.round(stepProgress)}%
              </span>
            </div>
          )}
        </div>

        {/* ── Chips étapes ── */}
        <div style={{ marginTop: 12, display: 'flex', gap: 6, width: '100%' }}>
          {LIVENESS_STEPS.map((s, i) => {
            const isDone = phase==='done' || i < stepIdx;
            const isActive = phase==='running' && i===stepIdx;
            return (
              <div key={s.id} style={{ flex: 1, padding: '6px 4px', borderRadius: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, background: isDone ? `${lime}18` : isActive ? `${lime}0a` : 'rgba(255,255,255,0.03)', border: `1px solid ${isDone ? `${lime}55` : isActive ? `${lime}30` : 'rgba(255,255,255,0.07)'}`, transition: 'all 0.25s' }}>
                <span style={{ fontSize: 15 }}>{isDone ? '✅' : s.icon}</span>
                <span style={{ fontSize: 8, fontWeight: 800, color: isDone ? lime : isActive ? '#fff' : 'rgba(255,255,255,0.3)', textAlign: 'center', lineHeight: 1.2 }}>{s.label.split(' ')[0]}</span>
              </div>
            );
          })}
        </div>
      </div>

      <BottomBar>
        {phase==='idle' && (
          <button onClick={startCamera} style={{ width: '100%', padding: '16px 0', borderRadius: 18, background: `linear-gradient(135deg, ${lime}, #86efac)`, color: ink, fontWeight: 800, fontSize: 15, border: 'none', cursor: 'pointer', boxShadow: `0 10px 26px ${lime}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
            Activer la caméra
          </button>
        )}
        {(phase==='loading'||phase==='permission') && (
          <div style={{ padding: '15px 0', borderRadius: 18, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.55)', fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <div style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.35)', borderTopColor: lime, animation: 'spin 0.8s linear infinite' }} />
            {phase==='loading' ? 'Initialisation IA…' : 'Démarrage caméra…'}
          </div>
        )}
        {phase==='running' && (
          <div style={{ padding: '15px 0', borderRadius: 18, background: 'rgba(251,113,133,0.07)', border: '1px solid rgba(251,113,133,0.22)', color: 'rgba(255,255,255,0.65)', fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: 999, background: rose, boxShadow: `0 0 8px ${rose}`, display: 'inline-block', animation: 'pulse-ring 1s ease-in-out infinite' }} />
            Suis les instructions à l'écran…
          </div>
        )}
        {phase==='done' && (
          <div style={{ padding: '15px 0', borderRadius: 18, background: `${lime}1a`, border: `1px solid ${lime}44`, color: lime, fontSize: 14, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
            Identité vérifiée — Navigation…
          </div>
        )}
        {phase==='error' && (
          <button onClick={startCamera} style={{ width: '100%', padding: '15px 0', borderRadius: 18, background: 'rgba(251,146,60,0.12)', border: '1px solid rgba(251,146,60,0.3)', color: '#fb923c', fontSize: 13, fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
            Réessayer
          </button>
        )}
      </BottomBar>
    </div>
  );
}

/* ── Interfaces data ─────────────────────────────────────── */
interface Step1Data {
  firstName: string; lastName: string;
  email: string; phone: string;
  password: string; cgu: boolean;
}
interface Step2Data {
  shopName: string; category: string;
  address: string; description: string;
}
interface Step3Data {
  coverUrl: string | null; coverName: string;
  logoUrl: string | null; accent: string;
}
interface Step4Data {
  docType: string;
  rectoUrl: string | null;
  versoUrl: string | null;
}

/* ══════════════════════════════════════════════════════════
   MAIN
══════════════════════════════════════════════════════════ */
export default function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const [step1, setStep1] = useState<Step1Data>({ firstName: '', lastName: '', email: '', phone: '', password: '', cgu: false });
  const [step2, setStep2] = useState<Step2Data>({ shopName: '', category: '', address: '', description: '' });
  const [step3, setStep3] = useState<Step3Data>({ coverUrl: null, coverName: '', logoUrl: null, accent: '#a3e635' });
  const [step4, setStep4] = useState<Step4Data>({ docType: 'CNI', rectoUrl: null, versoUrl: null });

  const next = () => { if (step < 5) setStep(step + 1); else navigate('/waiting'); };
  const back = () => { if (step > 1) setStep(step - 1); else navigate('/welcome'); };

  return (
    <div className="page" style={{ overflow: 'hidden', position: 'relative' }}>
      {step === 1 && <Step1 onNext={next} onBack={back} data={step1} setData={setStep1} />}
      {step === 2 && <Step2 onNext={next} onBack={back} data={step2} setData={setStep2} />}
      {step === 3 && <Step3 onNext={next} onBack={back} data={step3} setData={setStep3} />}
      {step === 4 && <Step4 onNext={next} onBack={back} data={step4} setData={setStep4} />}
      {step === 5 && <Step5 onNext={next} onBack={back} />}
    </div>
  );
}
