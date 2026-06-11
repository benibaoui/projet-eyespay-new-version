// Eyespay — First Deposit flow
// 6 screens that walk a brand-new user from "0 XOF" to a funded wallet.
// Step 1 Method  →  Step 2 Provider  →  Step 3 Amount  →
// Step 4 Confirm →  Step 5 Processing →  Step 6 Success
//
// Each screen renders inside the host's device frame; the host controls
// `step` state so a Tweak can jump directly to any screen.

// ── Shared chrome ───────────────────────────────────────────
function DepositTopBar({ step, total, title, onBack, onClose, accent }) {
  return (
    <div style={{
      position: 'relative', padding: '54px 16px 0',
      display: 'flex', alignItems: 'center', gap: 10,
    }}>
      <div onClick={onBack} style={{
        width: 38, height: 38, borderRadius: '50%',
        background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff', cursor: 'pointer', flexShrink: 0,
      }}>{I.back}</div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 10, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8,
        }}>
          Étape {step} sur {total}
        </div>
        <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', marginTop: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {title}
        </div>
      </div>

      <div onClick={onClose} style={{
        width: 38, height: 38, borderRadius: '50%',
        background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff', cursor: 'pointer', flexShrink: 0,
      }}>
        <Icon d="M6 6l12 12M18 6 6 18" size={16} stroke={2.2} />
      </div>
    </div>
  );
}

// Step progress dots
function StepDots({ step, total, accent }) {
  return (
    <div style={{
      padding: '14px 16px 0',
      display: 'flex', gap: 6, alignItems: 'center',
    }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{
          flex: 1, height: 4, borderRadius: 999,
          background: i < step
            ? accent
            : (i === step - 1 ? accent : 'rgba(255,255,255,0.08)'),
          opacity: i < step ? 1 : (i === step - 1 ? 1 : 0.6),
          boxShadow: i === step - 1 ? `0 0 8px ${accent}88` : 'none',
        }} />
      ))}
    </div>
  );
}

// Primary CTA pill
function PrimaryCTA({ label, accent, onClick, disabled, sub }) {
  return (
    <div onClick={disabled ? null : onClick} style={{
      position: 'absolute', left: 16, right: 16, bottom: 28,
      padding: '14px 18px', borderRadius: 18,
      background: disabled ? 'rgba(255,255,255,0.06)' : `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
      color: disabled ? 'rgba(255,255,255,0.35)' : '#06231a',
      fontWeight: 800, fontSize: 15, letterSpacing: -0.2,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      boxShadow: disabled ? 'none' : `0 18px 40px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.30)`,
      cursor: disabled ? 'default' : 'pointer',
    }}>
      <div>
        <div>{label}</div>
        {sub && <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.65, marginTop: 1 }}>{sub}</div>}
      </div>
      <div style={{
        width: 32, height: 32, borderRadius: '50%',
        background: 'rgba(6,35,26,0.18)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>{I.chev}</div>
    </div>
  );
}

// Topo backdrop wrapping every step (subtler than home hero)
function StepBackdrop({ accent }) {
  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, height: 200,
      overflow: 'hidden', pointerEvents: 'none',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(180deg, rgba(22,163,74,0.30) 0%, transparent 100%)`,
      }} />
      <svg width="390" height="200" viewBox="0 0 390 200" style={{ position: 'absolute', top: 0, left: 0, opacity: 0.18 }}>
        {[...Array(5)].map((_, i) => {
          const y = 30 + i * 38;
          const pts = [...Array(8)].map((_, j) => [j * 60, y + Math.sin((i + j) * 0.7) * 14]);
          return <path key={i} d={smoothPath(pts)} fill="none" stroke="#fff" strokeWidth="1" />;
        })}
      </svg>
      <div style={{
        position: 'absolute', top: -60, right: -40, width: 200, height: 200,
        borderRadius: '50%', background: `radial-gradient(circle, ${accent}55 0%, transparent 70%)`,
        filter: 'blur(8px)',
      }} />
    </div>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  STEP 1 — METHOD                                             ║
// ╚══════════════════════════════════════════════════════════════╝
function StepMethod({ accent, value, onChange, onNext, onBack }) {
  const methods = [
    {
      id: 'mm', label: 'Mobile Money', sub: 'Orange · MTN · Moov · Wave',
      ic: <Icon d="M7 4h10v16H7zM10 18h4M9 4v0" size={20} />,
      tint: accent, badge: 'Recommandé',
    },
    {
      id: 'card', label: 'Carte bancaire', sub: 'Visa · Mastercard · Verve',
      ic: <Icon d="M3 7h18v10H3zM3 11h18M7 15h3" size={20} />,
      tint: EYESPAY.blue,
    },
    {
      id: 'agent', label: 'Agent Eyespay', sub: 'Dépôt en cash · 2 800 points',
      ic: <Icon d="M3 11 12 4l9 7v9h-6v-6h-6v6H3z" size={20} />,
      tint: EYESPAY.yellow,
    },
    {
      id: 'bank', label: 'Virement bancaire', sub: 'SGBCI · BOA · UBA · NSIA',
      ic: <Icon d="M3 9 12 4l9 5M5 11v7M9 11v7M15 11v7M19 11v7M3 21h18" size={20} />,
      tint: EYESPAY.rose,
    },
  ];
  return (
    <>
      <StepBackdrop accent={accent} />
      <DepositTopBar step={1} total={6} title="Choisis ton mode de dépôt" onBack={onBack} accent={accent} onClose={onBack} />
      <StepDots step={1} total={6} accent={accent} />

      <div style={{ padding: '20px 16px 0', position: 'relative' }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.6, lineHeight: 1.15 }}>
          Comment veux-tu<br />ajouter de l'argent ?
        </div>
        <div style={{ marginTop: 6, fontSize: 12, color: EYESPAY.textSoft, maxWidth: 280 }}>
          Tu peux changer de méthode à tout moment. Le 1er dépôt débloque ton bonus de bienvenue.
        </div>

        <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {methods.map(m => {
            const active = value === m.id;
            return (
              <div key={m.id}
                onClick={() => onChange(m.id)}
                style={{
                  padding: '14px 14px', borderRadius: 18,
                  background: active
                    ? `linear-gradient(135deg, ${m.tint}26, ${m.tint}08)`
                    : 'rgba(255,255,255,0.04)',
                  border: active ? `1.5px solid ${m.tint}88` : '1px solid rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', gap: 12,
                  cursor: 'pointer',
                  boxShadow: active ? `0 10px 28px ${m.tint}33` : 'none',
                }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 13,
                  background: `${m.tint}1f`, color: m.tint,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>{m.ic}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 14, fontWeight: 800, color: '#fff', whiteSpace: 'nowrap' }}>{m.label}</span>
                    {m.badge && (
                      <span style={{
                        fontSize: 9, fontWeight: 800, padding: '2px 6px', borderRadius: 999,
                        background: m.tint, color: '#06231a', whiteSpace: 'nowrap',
                      }}>{m.badge}</span>
                    )}
                  </div>
                  <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 2 }}>{m.sub}</div>
                </div>
                <div style={{
                  width: 22, height: 22, borderRadius: '50%',
                  background: active ? m.tint : 'transparent',
                  border: active ? `2px solid ${m.tint}` : '1.5px solid rgba(255,255,255,0.20)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  {active && <Icon d="M5 12l4 4 10-10" size={11} stroke={3} style={{ color: '#06231a' }} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <PrimaryCTA label="Continuer" accent={accent} onClick={onNext} disabled={!value} />
    </>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  STEP 2 — PROVIDER (Mobile Money) + phone number             ║
// ╚══════════════════════════════════════════════════════════════╝
function StepProvider({ accent, value, onChange, phone, onPhone, onNext, onBack }) {
  const providers = [
    { id: 'orange', label: 'Orange Money', hue: 28,  abbr: 'OM' },
    { id: 'mtn',    label: 'MTN MoMo',     hue: 50,  abbr: 'MTN' },
    { id: 'moov',   label: 'Moov Money',   hue: 220, abbr: 'MV' },
    { id: 'wave',   label: 'Wave',         hue: 200, abbr: 'WV' },
  ];
  return (
    <>
      <StepBackdrop accent={accent} />
      <DepositTopBar step={2} total={6} title="Choisis ton opérateur" onBack={onBack} accent={accent} onClose={onBack} />
      <StepDots step={2} total={6} accent={accent} />

      <div style={{ padding: '20px 16px 0', position: 'relative' }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.6, lineHeight: 1.15 }}>
          Quel compte<br />Mobile Money ?
        </div>
        <div style={{ marginTop: 6, fontSize: 12, color: EYESPAY.textSoft }}>
          On envoie un code USSD pour valider — gratuit, en moins de 30 secondes.
        </div>

        {/* Provider grid */}
        <div style={{
          marginTop: 18,
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8,
        }}>
          {providers.map(p => {
            const active = value === p.id;
            return (
              <div key={p.id}
                onClick={() => onChange(p.id)}
                style={{
                  padding: '14px 12px', borderRadius: 16,
                  background: active
                    ? `linear-gradient(135deg, oklch(0.55 0.20 ${p.hue}) 0%, oklch(0.30 0.18 ${p.hue + 30}) 100%)`
                    : 'rgba(255,255,255,0.04)',
                  border: active ? '1.5px solid rgba(255,255,255,0.25)' : '1px solid rgba(255,255,255,0.07)',
                  display: 'flex', alignItems: 'center', gap: 10,
                  cursor: 'pointer',
                  boxShadow: active ? `0 12px 24px oklch(0.55 0.20 ${p.hue} / 0.45)` : 'none',
                  position: 'relative',
                }}>
                <div style={{
                  width: 34, height: 34, borderRadius: 10,
                  background: active ? 'rgba(0,0,0,0.30)' : `oklch(0.55 0.20 ${p.hue} / 0.20)`,
                  color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 800, fontSize: 11, flexShrink: 0, letterSpacing: -0.2,
                }}>{p.abbr}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#fff', whiteSpace: 'nowrap' }}>{p.label}</div>
                </div>
                {active && (
                  <div style={{
                    position: 'absolute', top: 8, right: 8,
                    width: 18, height: 18, borderRadius: '50%',
                    background: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon d="M5 12l4 4 10-10" size={10} stroke={3} style={{ color: '#06231a' }} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Phone number field */}
        <div style={{ marginTop: 18 }}>
          <div style={{
            fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6,
          }}>
            Numéro Mobile Money
          </div>
          <div style={{
            padding: '12px 14px', borderRadius: 14,
            background: 'rgba(255,255,255,0.04)', border: `1px solid ${accent}33`,
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <div style={{
              padding: '4px 8px', borderRadius: 8,
              background: 'rgba(255,255,255,0.08)',
              fontSize: 13, fontWeight: 800, color: '#fff', display: 'flex', alignItems: 'center', gap: 4,
            }}>
              🇨🇮 +225
            </div>
            <input
              value={phone}
              onChange={e => onPhone(e.target.value)}
              placeholder="07 12 34 56 78"
              style={{
                flex: 1, border: 'none', outline: 'none', background: 'transparent',
                fontSize: 16, fontWeight: 700, color: '#fff', letterSpacing: 0.3,
                fontFamily: 'JetBrains Mono, monospace',
                minWidth: 0,
              }}
            />
          </div>
          <div style={{ marginTop: 8, fontSize: 10, color: EYESPAY.textMuted }}>
            ✓ Ton numéro Eyespay (07 80 21 99) est déjà vérifié
          </div>
        </div>
      </div>

      <PrimaryCTA label="Continuer" accent={accent} onClick={onNext} disabled={!value || !phone || phone.length < 8} />
    </>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  STEP 3 — AMOUNT                                             ║
// ╚══════════════════════════════════════════════════════════════╝
function StepAmount({ accent, value, onChange, onNext, onBack }) {
  const num = parseInt(value) || 0;
  const bonusUnlocked = num >= 2000;
  const chips = [2000, 5000, 10000, 25000, 50000, 100000];

  const append = (d) => {
    if (value === '0') onChange(d);
    else if (value.length < 8) onChange(value + d);
  };
  const back = () => {
    if (value.length <= 1) onChange('0');
    else onChange(value.slice(0, -1));
  };

  return (
    <>
      <StepBackdrop accent={accent} />
      <DepositTopBar step={3} total={6} title="Choisis ton montant" onBack={onBack} accent={accent} onClose={onBack} />
      <StepDots step={3} total={6} accent={accent} />

      <div style={{ padding: '14px 16px 0', position: 'relative', textAlign: 'center' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
          Combien veux-tu déposer ?
        </div>

        {/* Big amount */}
        <div style={{
          marginTop: 14, display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 8,
        }}>
          <span style={{
            fontSize: 54, fontWeight: 800, color: '#fff', letterSpacing: -2.2, lineHeight: 1, whiteSpace: 'nowrap',
          }}>
            {num.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')}
          </span>
          <span style={{ fontSize: 18, color: EYESPAY.textSoft, fontWeight: 700 }}>XOF</span>
        </div>

        {/* Bonus pill */}
        <div style={{
          marginTop: 14,
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '6px 12px', borderRadius: 999,
          background: bonusUnlocked ? `${accent}26` : 'rgba(255,255,255,0.05)',
          border: bonusUnlocked ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.08)',
          fontSize: 11, fontWeight: 800, color: bonusUnlocked ? accent : EYESPAY.textMuted,
          whiteSpace: 'nowrap',
          transition: 'all 0.2s',
        }}>
          {bonusUnlocked
            ? <>🎁 Bonus 5 000 XOF débloqué</>
            : <>🎁 + 2 000 XOF pour débloquer le bonus</>}
        </div>

        {/* Quick chips */}
        <div className="h-scroll" style={{
          marginTop: 16, display: 'flex', gap: 6, overflowX: 'auto', justifyContent: 'flex-start',
          paddingLeft: 4, paddingRight: 4,
        }}>
          {chips.map(c => {
            const active = num === c;
            return (
              <div key={c}
                onClick={() => onChange(String(c))}
                style={{
                  flexShrink: 0, padding: '7px 14px', borderRadius: 999,
                  background: active ? `${accent}22` : 'rgba(255,255,255,0.05)',
                  border: active ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.08)',
                  color: active ? '#fff' : EYESPAY.textSoft,
                  fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap', cursor: 'pointer',
                }}>
                {c >= 1000 ? `${c / 1000}k` : c}
              </div>
            );
          })}
        </div>
      </div>

      {/* Keypad */}
      <div style={{
        position: 'absolute', bottom: 110, left: 16, right: 16,
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6,
      }}>
        {['1','2','3','4','5','6','7','8','9','000','0','⌫'].map(k => (
          <div key={k}
            onClick={() => { if (k === '⌫') back(); else append(k); }}
            style={{
              padding: '14px 0', borderRadius: 14,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
              textAlign: 'center', fontSize: 20, fontWeight: 700, color: '#fff',
              cursor: 'pointer', userSelect: 'none',
            }}>{k}</div>
        ))}
      </div>

      <PrimaryCTA
        label={num > 0 ? `Déposer ${num.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')} XOF` : 'Saisis un montant'}
        sub={bonusUnlocked ? '+ 5 000 XOF de bonus' : null}
        accent={accent} onClick={onNext} disabled={num < 100}
      />
    </>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  STEP 4 — CONFIRM                                            ║
// ╚══════════════════════════════════════════════════════════════╝
function StepConfirm({ accent, method, provider, amount, phone, onNext, onBack }) {
  const num = parseInt(amount) || 0;
  const bonus = num >= 2000 ? 5000 : 0;
  const fees = 0;
  const total = num + bonus;
  const providerLabel = ({
    orange: 'Orange Money', mtn: 'MTN MoMo', moov: 'Moov Money', wave: 'Wave',
  })[provider] || 'Mobile Money';

  return (
    <>
      <StepBackdrop accent={accent} />
      <DepositTopBar step={4} total={6} title="Confirmer le dépôt" onBack={onBack} accent={accent} onClose={onBack} />
      <StepDots step={4} total={6} accent={accent} />

      <div style={{ padding: '18px 16px 0' }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.6 }}>
          Vérifie avant d'envoyer
        </div>
        <div style={{ marginTop: 4, fontSize: 12, color: EYESPAY.textSoft }}>
          Un code USSD te sera envoyé pour valider.
        </div>

        {/* Receipt card */}
        <div style={{
          marginTop: 16, padding: 16, borderRadius: 22,
          background: 'linear-gradient(160deg, rgba(74,222,128,0.06), rgba(255,255,255,0.03))',
          border: '1px solid rgba(255,255,255,0.08)',
          position: 'relative',
        }}>
          {/* Notches */}
          <div style={{ position: 'absolute', top: 92, left: -8, width: 16, height: 16, borderRadius: '50%', background: EYESPAY.bgDeep }} />
          <div style={{ position: 'absolute', top: 92, right: -8, width: 16, height: 16, borderRadius: '50%', background: EYESPAY.bgDeep }} />

          {/* From */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 42, height: 42, borderRadius: 13,
              background: `${accent}26`, color: accent,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 12,
            }}>
              {provider === 'orange' ? 'OM' : provider === 'mtn' ? 'MTN' : provider === 'moov' ? 'MV' : 'WV'}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
                Depuis
              </div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{providerLabel}</div>
              <div style={{ fontSize: 10, color: EYESPAY.textSoft, fontFamily: 'JetBrains Mono, monospace' }}>+225 {phone}</div>
            </div>
          </div>

          {/* Arrow */}
          <div style={{ display: 'flex', justifyContent: 'center', margin: '12px 0' }}>
            <div style={{
              width: 28, height: 28, borderRadius: '50%',
              background: accent, color: '#06231a',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon d="M12 5v14M5 12l7 7 7-7" size={14} stroke={2.4} />
            </div>
          </div>

          {/* To */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 42, height: 42, borderRadius: 13,
              background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
              color: '#06231a',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{I.sparkle}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
                Vers
              </div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Mon portefeuille Eyespay</div>
              <div style={{ fontSize: 10, color: EYESPAY.textSoft, fontFamily: 'JetBrains Mono, monospace' }}>EYP · 7842 1199 0058</div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ margin: '14px -16px', borderTop: '1px dashed rgba(255,255,255,0.10)' }} />

          {/* Breakdown */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: 12, color: EYESPAY.textSoft, fontWeight: 600 }}>Dépôt</span>
              <span style={{ fontSize: 13, fontWeight: 800, color: '#fff', whiteSpace: 'nowrap' }}>
                {num.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')} XOF
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: 12, color: EYESPAY.textSoft, fontWeight: 600 }}>Frais</span>
              <span style={{ fontSize: 13, fontWeight: 800, color: accent, whiteSpace: 'nowrap' }}>Gratuit</span>
            </div>
            {bonus > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: 12, color: accent, fontWeight: 700 }}>🎁 Bonus de bienvenue</span>
                <span style={{ fontSize: 13, fontWeight: 800, color: accent, whiteSpace: 'nowrap' }}>
                  + 5 000 XOF
                </span>
              </div>
            )}
            <div style={{
              marginTop: 4, padding: '10px 0 0',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
            }}>
              <span style={{ fontSize: 12, fontWeight: 800, color: '#fff', textTransform: 'uppercase', letterSpacing: 0.5 }}>Tu recevras</span>
              <span style={{ fontSize: 18, fontWeight: 800, color: '#fff', whiteSpace: 'nowrap', letterSpacing: -0.4 }}>
                {total.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')} XOF
              </span>
            </div>
          </div>
        </div>

        {/* Reassurance */}
        <div style={{
          marginTop: 14, padding: '10px 12px', borderRadius: 14,
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: 9,
            background: `${accent}1f`, color: accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={14} />
          </div>
          <div style={{ fontSize: 10, color: EYESPAY.textSoft, lineHeight: 1.4 }}>
            Si tu n'autorises pas le code, aucun débit. Tu peux annuler à tout moment.
          </div>
        </div>
      </div>

      <PrimaryCTA label="Confirmer & envoyer" accent={accent} onClick={onNext} />
    </>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  STEP 5 — PROCESSING                                         ║
// ╚══════════════════════════════════════════════════════════════╝
function StepProcessing({ accent, onAuto }) {
  React.useEffect(() => {
    const t = setTimeout(onAuto, 2200);
    return () => clearTimeout(t);
  }, [onAuto]);

  return (
    <>
      <StepBackdrop accent={accent} />
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: 24, textAlign: 'center',
      }}>
        {/* Pulsing ring */}
        <div style={{ position: 'relative', width: 140, height: 140 }}>
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '50%',
            background: `radial-gradient(circle, ${accent}26 0%, transparent 70%)`,
            animation: 'dep-pulse 1.8s ease-out infinite',
          }} />
          <svg width="140" height="140" viewBox="0 0 140 140" style={{ position: 'relative' }}>
            <circle cx="70" cy="70" r="56" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
            <circle cx="70" cy="70" r="56" fill="none" stroke={accent} strokeWidth="4"
              strokeDasharray="60 280" strokeLinecap="round"
              transform="rotate(-90 70 70)"
              style={{ animation: 'dep-spin 1.4s linear infinite', transformOrigin: '70px 70px' }}
            />
          </svg>
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 18,
              background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
              color: '#06231a',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{I.sparkle}</div>
          </div>
        </div>

        <div style={{ marginTop: 28, fontSize: 20, fontWeight: 800, color: '#fff', letterSpacing: -0.4 }}>
          Validation en cours…
        </div>
        <div style={{ marginTop: 6, fontSize: 12, color: EYESPAY.textSoft, maxWidth: 260, lineHeight: 1.45 }}>
          Saisis le code USSD que ton opérateur vient d'envoyer pour autoriser le débit.
        </div>

        {/* Mini stepper */}
        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 8, width: 240 }}>
          {[
            { l: 'Connexion à ton opérateur', done: true },
            { l: 'Vérification du code USSD', done: true },
            { l: 'Crédit du portefeuille', done: false },
          ].map((s, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '8px 12px', borderRadius: 12,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div style={{
                width: 18, height: 18, borderRadius: '50%',
                background: s.done ? accent : 'transparent',
                border: s.done ? 'none' : `1.5px solid ${accent}66`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#06231a',
              }}>
                {s.done
                  ? <Icon d="M5 12l4 4 10-10" size={10} stroke={3} />
                  : <div style={{ width: 6, height: 6, borderRadius: '50%', background: accent, animation: 'dep-blink 1s infinite' }} />
                }
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: s.done ? '#fff' : EYESPAY.textSoft, textAlign: 'left', flex: 1 }}>
                {s.l}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes dep-spin {
          0% { transform: rotate(-90deg); }
          100% { transform: rotate(270deg); }
        }
        @keyframes dep-pulse {
          0%, 100% { transform: scale(0.85); opacity: 0.7; }
          50% { transform: scale(1.05); opacity: 0.3; }
        }
        @keyframes dep-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  STEP 6 — SUCCESS                                            ║
// ╚══════════════════════════════════════════════════════════════╝
function StepSuccess({ accent, amount, onDone }) {
  const num = parseInt(amount) || 0;
  const bonus = num >= 2000 ? 5000 : 0;
  const total = num + bonus;

  // confetti — tiny squares at the top
  const confetti = React.useMemo(() => (
    Array.from({ length: 22 }).map((_, i) => ({
      x: 5 + (i * 17) % 90,
      delay: (i % 7) * 0.12,
      hue: [accent, EYESPAY.yellow, EYESPAY.greenLime, EYESPAY.blue, '#fff'][i % 5],
      rot: (i * 47) % 360,
      size: 6 + (i % 3) * 2,
    }))
  ), [accent]);

  return (
    <>
      {/* Backdrop is celebratory */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(80% 60% at 50% 30%, ${accent}33 0%, transparent 70%), ${EYESPAY.bgDeep}`,
      }} />

      {/* Confetti */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {confetti.map((c, i) => (
          <div key={i} style={{
            position: 'absolute', top: -20, left: `${c.x}%`,
            width: c.size, height: c.size,
            background: c.hue, borderRadius: 1,
            transform: `rotate(${c.rot}deg)`,
            animation: `dep-confetti 2.4s ${c.delay}s ease-out forwards`,
            opacity: 0,
          }} />
        ))}
      </div>

      <div style={{
        position: 'absolute', inset: 0,
        padding: '74px 22px 28px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
      }}>
        {/* Check badge */}
        <div style={{
          width: 88, height: 88, borderRadius: '50%',
          background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#06231a',
          boxShadow: `0 16px 40px ${accent}88, inset 0 1px 0 rgba(255,255,255,0.30)`,
          animation: 'dep-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}>
          <Icon d="M5 12l5 5L20 7" size={42} stroke={3.5} />
        </div>

        <div style={{ marginTop: 22, fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: -0.6, lineHeight: 1.1 }}>
          Bravo Nick 🎉
        </div>
        <div style={{ marginTop: 4, fontSize: 13, color: EYESPAY.textSoft, maxWidth: 280, lineHeight: 1.45 }}>
          Ton 1er dépôt est arrivé. Ton bonus de bienvenue a été ajouté automatiquement.
        </div>

        {/* Amount card */}
        <div style={{
          marginTop: 22, width: '100%', padding: 18, borderRadius: 22,
          background: 'linear-gradient(160deg, rgba(74,222,128,0.10), rgba(255,255,255,0.03))',
          border: `1px solid ${accent}33`,
          boxShadow: `0 18px 40px ${accent}22`,
        }}>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Nouveau solde
          </div>
          <div style={{
            marginTop: 4, display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 8,
          }}>
            <span style={{ fontSize: 46, fontWeight: 800, color: '#fff', letterSpacing: -1.6, whiteSpace: 'nowrap' }}>
              {total.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')}
            </span>
            <span style={{ fontSize: 16, color: EYESPAY.textSoft, fontWeight: 700 }}>XOF</span>
          </div>

          <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
            <div style={{
              flex: 1, padding: '8px 10px', borderRadius: 12,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>Dépôt</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fff', marginTop: 1, whiteSpace: 'nowrap' }}>
                {num.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')}
              </div>
            </div>
            {bonus > 0 && (
              <div style={{
                flex: 1, padding: '8px 10px', borderRadius: 12,
                background: `${accent}22`, border: `1px solid ${accent}66`,
              }}>
                <div style={{ fontSize: 9, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5 }}>🎁 Bonus</div>
                <div style={{ fontSize: 13, fontWeight: 800, color: accent, marginTop: 1, whiteSpace: 'nowrap' }}>
                  + 5 000
                </div>
              </div>
            )}
          </div>
        </div>

        {/* What's next? */}
        <div style={{ marginTop: 18, width: '100%' }}>
          <div style={{
            fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, textAlign: 'left', marginBottom: 8,
          }}>
            Prochaine étape suggérée
          </div>
          <div style={{
            padding: '12px 14px', borderRadius: 16,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', alignItems: 'center', gap: 10, textAlign: 'left',
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 11,
              background: `${EYESPAY.yellow}1f`, color: EYESPAY.yellow,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>{I.send}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Envoie ton 1er paiement</div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>Aux proches ou aux boutiques</div>
            </div>
            <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
          </div>
        </div>
      </div>

      <PrimaryCTA label="Aller à mon portefeuille" accent={accent} onClick={onDone} />

      <style>{`
        @keyframes dep-pop {
          0% { transform: scale(0.4); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes dep-confetti {
          0%   { transform: translate(0, 0) rotate(0deg); opacity: 0; }
          10%  { opacity: 1; }
          100% { transform: translate(var(--x, 20px), 700px) rotate(720deg); opacity: 0; }
        }
      `}</style>
    </>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  ROUTER                                                      ║
// ╚══════════════════════════════════════════════════════════════╝
function DepositFlow({ accent, step, setStep, state, setState }) {
  const set = (k) => (v) => setState(s => ({ ...s, [k]: v }));
  const next = () => setStep(s => Math.min(6, s + 1));
  const back = () => setStep(s => Math.max(1, s - 1));

  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
      background: EYESPAY.bgDeep, color: EYESPAY.text,
      fontFamily: 'Inter, system-ui, sans-serif',
    }}>
      {step === 1 && (
        <StepMethod accent={accent} value={state.method} onChange={set('method')} onNext={next} onBack={back} />
      )}
      {step === 2 && (
        <StepProvider accent={accent}
          value={state.provider} onChange={set('provider')}
          phone={state.phone} onPhone={set('phone')}
          onNext={next} onBack={back}
        />
      )}
      {step === 3 && (
        <StepAmount accent={accent} value={state.amount} onChange={set('amount')} onNext={next} onBack={back} />
      )}
      {step === 4 && (
        <StepConfirm accent={accent}
          method={state.method} provider={state.provider} amount={state.amount} phone={state.phone}
          onNext={next} onBack={back}
        />
      )}
      {step === 5 && (
        <StepProcessing accent={accent} onAuto={next} />
      )}
      {step === 6 && (
        <StepSuccess accent={accent} amount={state.amount} onDone={() => setStep(1)} />
      )}
    </div>
  );
}

Object.assign(window, { DepositFlow });
