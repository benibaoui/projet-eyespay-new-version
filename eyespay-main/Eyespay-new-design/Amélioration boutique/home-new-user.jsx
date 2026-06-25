// Eyespay — Home V3 Plus (Nouvel utilisateur)
// Empty-state Home. No balance, no transactions, no insights — replaced by
// onboarding scaffolding that guides the user to their first meaningful action.
//
// Sections (top → bottom):
//   1. Hero (welcome, zero-state balance + first-deposit bonus tease)
//   2. Onboarding checklist (4 steps with progress)
//   3. "Premiers pas" — two big primary CTAs (Créer portefeuille / Rejoindre tontine)
//   4. "Comment ça marche" — 3 illustrated explainer cards (h-scroll)
//   5. Tontines à découvrir (discoverable, joinable)
//   6. Trust strip (sécurité, support)
//   7. Footer reassurance ("Pourquoi Eyespay")

// ── Illustrations (inline SVG, brand-tinted) ──────────────────
function IllusWallet({ accent }) {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="6" y="16" width="52" height="38" rx="9" fill={`${accent}26`} stroke={accent} strokeWidth="1.5" />
      <path d="M6 28 Q 32 16 58 28" stroke={accent} strokeWidth="1.5" fill="none" opacity="0.35" />
      <circle cx="46" cy="36" r="5" fill={accent} />
      <rect x="14" y="10" width="32" height="10" rx="4" fill="#fff" opacity="0.85" />
    </svg>
  );
}

function IllusUsers({ accent }) {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <circle cx="22" cy="24" r="9" fill={`${accent}33`} stroke={accent} strokeWidth="1.5" />
      <circle cx="42" cy="24" r="9" fill={`${accent}1a`} stroke={accent} strokeWidth="1.5" />
      <circle cx="32" cy="38" r="11" fill={accent} />
      <path d="M14 56c2-8 8-12 18-12s16 4 18 12" stroke={accent} strokeWidth="1.5" fill="none" />
      <path d="M28 38l3 3 5-5" stroke="#06231a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IllusGift({ accent }) {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <rect x="8" y="24" width="48" height="32" rx="5" fill={`${accent}40`} stroke={accent} strokeWidth="1.5" />
      <rect x="28" y="24" width="8" height="32" fill={accent} />
      <path d="M8 32h48" stroke={accent} strokeWidth="1.5" opacity="0.5" />
      <path d="M32 24c-6-10-18-4-12 4 4 5 12 0 12 0zM32 24c6-10 18-4 12 4-4 5-12 0-12 0z"
        fill={`${accent}30`} stroke={accent} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

// ── 1. Hero ──────────────────────────────────────────────────
function HeroNewUser({ accent }) {
  return (
    <div style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 340,
        background: `linear-gradient(180deg, ${EYESPAY.greenMid} 0%, #0d4a2e 100%)`,
        overflow: 'hidden',
      }}>
        <HeroTopo accent={accent} style="topo" />
        <svg width="390" height="50" viewBox="0 0 390 50" style={{ position: 'absolute', bottom: -1, left: 0 }}>
          <path d="M0 50 Q 195 0 390 50 L 390 50 L 0 50 Z" fill={EYESPAY.bgDeep} />
        </svg>
      </div>

      {/* Top bar */}
      <div style={{
        position: 'relative', display: 'flex', justifyContent: 'space-between',
        padding: '56px 22px 0',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '5px 12px 5px 5px', borderRadius: 999,
          background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.15)',
        }}>
          <Avatar name="Nick Ohmy" size={26} ring="transparent" />
          <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>Nick</span>
          <span style={{ color: 'rgba(255,255,255,0.6)' }}>{I.chevD}</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
          }}>{I.search}</div>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', color: '#fff',
          }}>
            {I.bell}
            <span style={{
              position: 'absolute', top: 8, right: 9, width: 6, height: 6, borderRadius: '50%',
              background: EYESPAY.yellow, boxShadow: '0 0 6px rgba(250,204,21,0.8)',
            }} />
          </div>
        </div>
      </div>

      {/* Greeting */}
      <div style={{ position: 'relative', padding: '26px 22px 0', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '4px 10px', borderRadius: 999,
            background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.15)',
            fontSize: 10, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase',
            color: '#fff',
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: EYESPAY.greenLime, boxShadow: `0 0 6px ${EYESPAY.greenLime}`,
            }} />
            Compte vérifié
          </div>
          <div style={{
            fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.55)',
          }}>
            27 mai · 09:41
          </div>
        </div>
        <div style={{
          marginTop: 12, fontSize: 32, fontWeight: 800, letterSpacing: -1, lineHeight: 1.05,
        }}>
          Akwaba, Nick <span style={{ display: 'inline-block', transform: 'translateY(-2px)' }}>👋</span>
        </div>
        <div style={{ marginTop: 4, fontSize: 13, color: 'rgba(255,255,255,0.72)', maxWidth: 280, lineHeight: 1.4 }}>
          Ton portefeuille est prêt à être activé.
        </div>
      </div>

      {/* Wallet preview card — hero number is the bonus, not the empty 0 */}
      <div style={{ position: 'relative', padding: '18px 16px 0' }}>
        <div style={{
          padding: 18, borderRadius: 24,
          background: 'linear-gradient(155deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 100%)',
          border: '1px solid rgba(255,255,255,0.14)',
          backdropFilter: 'blur(20px) saturate(140%)',
          boxShadow: '0 24px 50px rgba(0,0,0,0.40), inset 0 1px 0 rgba(255,255,255,0.18)',
          position: 'relative', overflow: 'hidden',
        }}>
          {/* Decorative bonus glow */}
          <div style={{
            position: 'absolute', top: -40, right: -40, width: 180, height: 180,
            borderRadius: '50%', background: `radial-gradient(circle, ${accent}55 0%, transparent 70%)`,
            filter: 'blur(8px)', pointerEvents: 'none',
          }} />

          {/* Top row — brand mark + status */}
          <div style={{
            position: 'relative',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 26, height: 26, borderRadius: 8,
                background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
                color: '#06231a',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{I.sparkle}</div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#fff', letterSpacing: -0.2 }}>
                  Mon portefeuille
                </div>
                <div style={{
                  fontSize: 9, color: 'rgba(255,255,255,0.55)', fontWeight: 600,
                  fontFamily: 'JetBrains Mono, monospace', marginTop: 1,
                }}>
                  EYP · •••• 0058
                </div>
              </div>
            </div>
            <div style={{
              padding: '4px 9px', borderRadius: 999,
              background: 'rgba(250,204,21,0.16)', border: '1px solid rgba(250,204,21,0.35)',
              fontSize: 9, fontWeight: 800, color: EYESPAY.yellowSoft, whiteSpace: 'nowrap',
              letterSpacing: 0.4, textTransform: 'uppercase',
            }}>
              À activer
            </div>
          </div>

          {/* Solde — discreet */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span style={{
              fontSize: 11, color: 'rgba(255,255,255,0.55)', fontWeight: 700,
              textTransform: 'uppercase', letterSpacing: 0.6,
            }}>
              Solde
            </span>
            <span style={{ fontSize: 16, fontWeight: 800, color: 'rgba(255,255,255,0.55)', letterSpacing: -0.3 }}>
              0 XOF
            </span>
          </div>

          {/* Bonus — hero number */}
          <div style={{
            position: 'relative',
            marginTop: 12, padding: '14px 14px',
            borderRadius: 16,
            background: `linear-gradient(135deg, ${accent}1f 0%, ${accent}05 100%)`,
            border: `1px solid ${accent}55`,
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{
              width: 42, height: 42, borderRadius: 13,
              background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
              color: '#06231a',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              fontSize: 22, lineHeight: 1,
            }}>🎁</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontSize: 10, fontWeight: 800, color: accent,
                textTransform: 'uppercase', letterSpacing: 0.8,
              }}>
                Bonus de bienvenue
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 1, whiteSpace: 'nowrap' }}>
                <span style={{ fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: -0.8, lineHeight: 1 }}>
                  + 5 000
                </span>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.55)' }}>
                  XOF
                </span>
              </div>
            </div>
            <div style={{
              padding: '8px 12px', borderRadius: 999,
              background: '#fff', color: '#06231a',
              fontSize: 11, fontWeight: 800, whiteSpace: 'nowrap',
              boxShadow: `0 8px 18px ${accent}55`,
              display: 'flex', alignItems: 'center', gap: 4,
            }}>
              Activer {I.chev}
            </div>
          </div>

          <div style={{
            marginTop: 10, fontSize: 10, color: 'rgba(255,255,255,0.50)',
            display: 'flex', alignItems: 'center', gap: 6,
          }}>
            <Icon d="M12 8v4l3 2M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" size={11} />
            Crédité automatiquement à ton 1er dépôt de 2 000+ XOF
          </div>
        </div>
      </div>

      <div style={{ height: 26 }} />
    </div>
  );
}

// ── 2. Onboarding checklist ──────────────────────────────────
function OnboardChecklist({ accent }) {
  const steps = [
    { done: true,  label: 'Compte créé',        sub: 'Bienvenue dans Eyespay',          ic: I.user },
    { done: false, label: 'Vérifier mon identité', sub: 'Photo + pièce d\'identité · 2 min', ic: I.scan, primary: true },
    { done: false, label: 'Activer mon portefeuille', sub: 'Effectuer mon 1er dépôt',     ic: I.plus },
    { done: false, label: 'Inviter 1 ami',      sub: '+ 1 000 XOF pour vous deux',       ic: I.users },
  ];
  const completed = steps.filter(s => s.done).length;
  const pct = completed / steps.length;

  return (
    <div style={{ padding: '8px 16px 0' }}>
      <div style={{
        padding: 16, borderRadius: 22,
        background: 'linear-gradient(160deg, rgba(74,222,128,0.10), rgba(255,255,255,0.03))',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 18px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.06)',
      }}>
        {/* Header */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12,
        }}>
          <div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
              Mise en route
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginTop: 2 }}>
              Activer mon compte
            </div>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <svg width="34" height="34" viewBox="0 0 34 34">
              <circle cx="17" cy="17" r="14" fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="3" />
              <circle cx="17" cy="17" r="14" fill="none" stroke={accent} strokeWidth="3"
                strokeDasharray={`${2 * Math.PI * 14 * pct} ${2 * Math.PI * 14}`}
                strokeLinecap="round" transform="rotate(-90 17 17)" />
            </svg>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', whiteSpace: 'nowrap' }}>{completed}/{steps.length}</div>
              <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700 }}>étapes</div>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {steps.map((s, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '11px 12px', borderRadius: 14,
              background: s.primary
                ? `linear-gradient(135deg, ${accent}1f, ${accent}08)`
                : 'rgba(255,255,255,0.03)',
              border: s.primary
                ? `1px solid ${accent}55`
                : '1px solid rgba(255,255,255,0.06)',
              position: 'relative',
            }}>
              {/* Status dot */}
              <div style={{
                width: 26, height: 26, borderRadius: '50%',
                background: s.done ? accent : 'rgba(255,255,255,0.05)',
                border: s.done ? 'none' : '1.5px dashed rgba(255,255,255,0.30)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#06231a', flexShrink: 0,
              }}>
                {s.done ? (
                  <Icon d="M5 12l4 4 10-10" size={14} stroke={3} />
                ) : (
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', fontWeight: 800 }}>{i + 1}</span>
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: 13, fontWeight: 700,
                  color: s.done ? 'rgba(255,255,255,0.45)' : '#fff',
                  textDecoration: s.done ? 'line-through' : 'none',
                }}>
                  {s.label}
                </div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{s.sub}</div>
              </div>
              {!s.done && (
                <div style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: s.primary ? accent : 'rgba(255,255,255,0.08)',
                  color: s.primary ? '#06231a' : '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: s.primary ? `0 6px 16px ${accent}55` : 'none',
                }}>{I.chev}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── 3. Primary CTAs ───────────────────────────────────────────
function FirstStepCTAs({ accent }) {
  return (
    <div style={{ marginTop: 16, padding: '0 16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
      {/* Create wallet — primary */}
      <div style={{
        padding: 14, borderRadius: 20,
        background: `linear-gradient(150deg, ${accent}, ${EYESPAY.greenMid})`,
        color: '#06231a',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        minHeight: 168, position: 'relative', overflow: 'hidden',
        boxShadow: `0 18px 40px ${accent}40, inset 0 1px 0 rgba(255,255,255,0.30)`,
      }}>
        <div style={{
          position: 'absolute', top: -20, right: -20, width: 100, height: 100,
          borderRadius: '50%', background: 'rgba(255,255,255,0.18)',
        }} />
        <IllusWallet accent="#06231a" />
        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.6, opacity: 0.65 }}>
            Étape 1
          </div>
          <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: -0.3, marginTop: 2, lineHeight: 1.2 }}>
            Activer mon portefeuille
          </div>
          <div style={{
            marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '5px 10px', borderRadius: 999,
            background: '#06231a', color: accent,
            fontSize: 11, fontWeight: 800,
          }}>
            Commencer {I.chev}
          </div>
        </div>
      </div>

      {/* Join tontine — secondary */}
      <div style={{
        padding: 14, borderRadius: 20,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        minHeight: 168, position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -30, right: -30, width: 110, height: 110,
          borderRadius: '50%', background: `radial-gradient(circle, ${EYESPAY.yellow}33 0%, transparent 70%)`,
        }} />
        <IllusUsers accent={EYESPAY.yellow} />
        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.6, color: EYESPAY.yellowSoft }}>
            Alternative
          </div>
          <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: -0.3, marginTop: 2, lineHeight: 1.2, color: '#fff' }}>
            Rejoindre une tontine
          </div>
          <div style={{
            marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '5px 10px', borderRadius: 999,
            background: 'rgba(255,255,255,0.10)', color: '#fff',
            fontSize: 11, fontWeight: 800,
          }}>
            Découvrir {I.chev}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 4. "Comment ça marche" — h-scroll explainer ──────────────
function HowItWorks({ accent }) {
  const steps = [
    {
      n: '01', title: 'Recharge ton portefeuille',
      sub: 'Mobile money, carte ou agent partenaire — en moins d\'une minute.',
      ic: <Icon d="M12 5v14M5 12h14" size={20} />,
      tint: accent,
    },
    {
      n: '02', title: 'Envoie & paie',
      sub: 'Aux proches, aux boutiques. Avec QR, NFC ou numéro Eyespay.',
      ic: <Icon d="m22 2-7 20-4-9-9-4 20-7z" size={20} />,
      tint: EYESPAY.blue,
    },
    {
      n: '03', title: 'Épargne en tontine',
      sub: 'Rejoins ou crée un cercle. L\'argent t\'attend, pas l\'inverse.',
      ic: <Icon d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a6 6 0 0 1 12 0M16 4a4 4 0 0 1 0 8M22 21a6 6 0 0 0-4-5.66" size={20} />,
      tint: EYESPAY.yellow,
    },
  ];
  return (
    <div style={{ marginTop: 24 }}>
      <div style={{
        padding: '0 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12,
      }}>
        <div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Découvrir
          </div>
          <div style={{ fontSize: 16, fontWeight: 800, marginTop: 2, color: '#fff' }}>Comment ça marche</div>
        </div>
        <span style={{ fontSize: 12, color: accent, fontWeight: 700 }}>Tout voir →</span>
      </div>
      <div className="h-scroll" style={{
        display: 'flex', gap: 10, overflowX: 'auto', padding: '0 16px 4px',
        scrollSnapType: 'x mandatory',
      }}>
        {steps.map((s, i) => (
          <div key={i} style={{
            flexShrink: 0, width: 220,
            padding: 16, borderRadius: 20,
            background: `linear-gradient(170deg, ${s.tint}1a, rgba(255,255,255,0.02))`,
            border: `1px solid ${s.tint}33`,
            scrollSnapAlign: 'start',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', top: -20, right: -20, width: 80, height: 80,
              borderRadius: '50%', background: `radial-gradient(circle, ${s.tint}44 0%, transparent 70%)`,
            }} />
            <div style={{ position: 'relative' }}>
              <div style={{
                fontSize: 28, fontWeight: 800, color: s.tint, letterSpacing: -1.5, lineHeight: 1,
                fontFamily: 'JetBrains Mono, monospace',
                opacity: 0.7,
              }}>{s.n}</div>
              <div style={{
                marginTop: 12,
                width: 36, height: 36, borderRadius: 11,
                background: `${s.tint}26`, color: s.tint,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{s.ic}</div>
              <div style={{
                marginTop: 12, fontSize: 14, fontWeight: 800, color: '#fff', letterSpacing: -0.2, lineHeight: 1.25,
              }}>{s.title}</div>
              <div style={{ marginTop: 6, fontSize: 11, color: EYESPAY.textSoft, lineHeight: 1.45, textWrap: 'pretty' }}>
                {s.sub}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 5. Tontines à découvrir ──────────────────────────────────
function DiscoverTontines({ accent }) {
  const tontines = [
    { name: 'Bureau Treichville', members: 8, slots: 2, amt: '25 000', period: '/ mois', hue: 145, vibe: 'Professionnel' },
    { name: 'Quartier Cocody',   members: 12, slots: 5, amt: '10 000', period: '/ sem.', hue: 30,  vibe: 'Voisins' },
    { name: 'Étudiants UFHB',    members: 6,  slots: 4, amt: '5 000',  period: '/ sem.', hue: 220, vibe: 'Campus' },
  ];
  return (
    <div style={{ marginTop: 24, padding: '0 22px' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12,
      }}>
        <div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Communauté
          </div>
          <div style={{ fontSize: 16, fontWeight: 800, marginTop: 2, color: '#fff' }}>Tontines ouvertes près de toi</div>
        </div>
        <span style={{ fontSize: 12, color: accent, fontWeight: 700 }}>Carte →</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {tontines.map((t, i) => (
          <div key={i} style={{
            padding: 12, borderRadius: 16,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: 13,
              background: `linear-gradient(135deg, oklch(0.65 0.18 ${t.hue}), oklch(0.35 0.20 ${t.hue + 40}))`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', flexShrink: 0,
            }}>{I.users}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 13, fontWeight: 800, color: '#fff', whiteSpace: 'nowrap' }}>{t.name}</span>
                <span style={{
                  fontSize: 9, fontWeight: 700, padding: '2px 7px', borderRadius: 999,
                  background: 'rgba(255,255,255,0.06)', color: EYESPAY.textSoft,
                }}>{t.vibe}</span>
              </div>
              <div style={{ marginTop: 3, fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600 }}>
                {t.members} membres · <span style={{ color: accent }}>{t.slots} places libres</span>
              </div>
              <div style={{ marginTop: 2, fontSize: 11, color: '#fff', fontWeight: 700 }}>
                {t.amt} XOF <span style={{ color: EYESPAY.textMuted, fontWeight: 500 }}>{t.period}</span>
              </div>
            </div>
            <div style={{
              padding: '6px 12px', borderRadius: 999,
              background: `${accent}22`, color: accent,
              fontSize: 11, fontWeight: 800, whiteSpace: 'nowrap',
              border: `1px solid ${accent}44`,
            }}>
              Rejoindre
            </div>
          </div>
        ))}

        {/* Create one */}
        <div style={{
          padding: 14, borderRadius: 16,
          background: 'rgba(255,255,255,0.03)',
          border: `1.5px dashed ${accent}55`,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 38, height: 38, borderRadius: 12,
            background: `${accent}26`, color: accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>{I.plus}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Créer ma propre tontine</div>
            <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 1 }}>
              Invite ta famille, fixe les règles, Eyespay s'occupe du reste.
            </div>
          </div>
          <span style={{ color: accent }}>{I.chev}</span>
        </div>
      </div>
    </div>
  );
}

// ── 6. Trust strip ───────────────────────────────────────────
function TrustStrip({ accent }) {
  const items = [
    { ic: <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={18} />, t: '256-bit', s: 'Chiffré bout-à-bout' },
    { ic: <Icon d="M3 11 12 4l9 7v9h-6v-6h-6v6H3z" size={18} />, t: 'Agréé BCEAO', s: 'Conforme UEMOA' },
    { ic: <Icon d="M21 15a4 4 0 0 1-4 4H7l-4 4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" size={18} />, t: '24/7', s: 'Support WhatsApp' },
  ];
  return (
    <div style={{ marginTop: 24, padding: '0 16px' }}>
      <div style={{
        padding: 14, borderRadius: 18,
        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8,
      }}>
        {items.map((x, i) => (
          <div key={i} style={{ textAlign: 'center', position: 'relative' }}>
            {i > 0 && (
              <div style={{
                position: 'absolute', left: 0, top: 8, bottom: 8, width: 1,
                background: 'rgba(255,255,255,0.06)',
              }} />
            )}
            <div style={{
              margin: '0 auto', width: 36, height: 36, borderRadius: 12,
              background: `${accent}1a`, color: accent,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{x.ic}</div>
            <div style={{ marginTop: 6, fontSize: 12, fontWeight: 800, color: '#fff', whiteSpace: 'nowrap' }}>{x.t}</div>
            <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 1 }}>{x.s}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 7. Why Eyespay (footer reassurance) ─────────────────────
function WhyEyespay({ accent }) {
  return (
    <div style={{ marginTop: 20, padding: '0 16px 110px' }}>
      <div style={{
        padding: 16, borderRadius: 20,
        background: 'linear-gradient(160deg, rgba(74,222,128,0.10), rgba(250,204,21,0.04))',
        border: `1px solid ${accent}26`,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -20, right: -10 }}>
          <IllusGift accent={accent} />
        </div>
        <div style={{ fontSize: 10, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>
          Bonus de bienvenue
        </div>
        <div style={{
          marginTop: 6, fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: -0.4, lineHeight: 1.2, maxWidth: 220,
        }}>
          5 000 XOF offerts<br />à ton 1er dépôt
        </div>
        <div style={{ marginTop: 8, fontSize: 11, color: EYESPAY.textSoft, lineHeight: 1.45, maxWidth: 240 }}>
          Crédité automatiquement dès qu'un montant de 2 000 XOF ou plus est ajouté.
        </div>
        <div style={{
          marginTop: 12, display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '8px 14px', borderRadius: 999,
          background: '#fff', color: '#06231a',
          fontSize: 12, fontWeight: 800,
          boxShadow: `0 10px 24px ${accent}55`,
        }}>
          Réclamer maintenant {I.arrowUR}
        </div>
      </div>

      {/* Refer-a-friend mini */}
      <div style={{
        marginTop: 10, padding: '12px 14px', borderRadius: 16,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: 12,
          background: `${EYESPAY.yellow}1f`, color: EYESPAY.yellow,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>{I.zap}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Parraine un proche</div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>
            1 000 XOF pour toi · 1 000 XOF pour ton ami
          </div>
        </div>
        <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
      </div>
    </div>
  );
}

// ── Main composition ─────────────────────────────────────────
function HomeV3PlusNewUser({ tweaks }) {
  const {
    accent = EYESPAY.greenBright,
    showHowItWorks = true,
    showDiscoverTontines = true,
    showTrustStrip = true,
    showBonus = true,
  } = tweaks;

  return (
    <div style={{
      width: 390, minHeight: 1500,
      background: EYESPAY.bgDeep, fontFamily: 'Inter, system-ui, sans-serif',
      color: EYESPAY.text, position: 'relative',
    }}>
      <HeroNewUser accent={accent} />
      <OnboardChecklist accent={accent} />
      <FirstStepCTAs accent={accent} />
      {showHowItWorks && <HowItWorks accent={accent} />}
      {showDiscoverTontines && <DiscoverTontines accent={accent} />}
      {showTrustStrip && <TrustStrip accent={accent} />}
      {showBonus && <WhyEyespay accent={accent} />}
    </div>
  );
}

Object.assign(window, { HomeV3PlusNewUser });
