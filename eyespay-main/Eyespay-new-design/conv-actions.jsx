// Eyespay — Quick action pages (opened from + menu in conversation)
// Each is a full-screen sheet in the conversation context.
// Header pattern: back button + title + close, contact context pill below.

// ── Contact pill (always reminds who you're acting on) ──────
function ContextPill({ accent, contact }) {
  return (
    <div style={{
      margin: '0 16px 18px',
      padding: '8px 10px', borderRadius: 999,
      background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
      display: 'flex', alignItems: 'center', gap: 10,
    }}>
      <Avatar name={contact.n} size={30} ring={EYESPAY.bgDeep} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{contact.n}</span>
          <span style={{ color: accent }}>
            <Icon d="M9 12l2 2 4-4M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" size={11} />
          </span>
        </div>
        <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontFamily: 'JetBrains Mono, monospace' }}>{contact.phone}</div>
      </div>
      <div style={{
        padding: '3px 8px', borderRadius: 999,
        background: `${accent}22`, color: accent,
        fontSize: 9, fontWeight: 700,
      }}>● Eyespay</div>
    </div>
  );
}

// ── Generic page header with back + close ───────────────────
function PageHeader({ accent, title, subtitle, color = '#fff', onBack }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '54px 14px 12px',
    }}>
      <div
        onClick={onBack}
        style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', cursor: 'pointer',
        }}>{I.back}</div>
      <div style={{ textAlign: 'center', flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 800, color }}>{title}</div>
        {subtitle && <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{subtitle}</div>}
      </div>
      <div
        onClick={onBack}
        style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', cursor: 'pointer',
        }}>
        <Icon d="M6 6 18 18M18 6 6 18" size={14} />
      </div>
    </div>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  ENVOYER — Quick send sheet                                  ║
// ╚══════════════════════════════════════════════════════════════╝
function ActionSend({ accent, contact, onBack }) {
  const [amount, setAmount] = React.useState('5000');
  const [note, setNote] = React.useState('');
  const QUICK = [1000, 5000, 10000, 25000];
  const num = parseInt(amount) || 0;
  const FEE = Math.ceil(num * 0.01);
  const total = num + FEE;
  const balance = 2540800;
  const after = balance - total;

  return (
    <div style={{
      width: '100%', height: '100%', overflow: 'auto',
      background: 'linear-gradient(180deg, #0a1a13 0%, #050a08 100%)',
    }}>
      <PageHeader accent={accent} title="Envoyer de l'argent" subtitle="Direct · sans rétention" onBack={onBack} />
      <ContextPill accent={accent} contact={contact} />

      {/* Balance hint */}
      <div style={{
        margin: '0 16px 18px', padding: '10px 14px', borderRadius: 14,
        background: `${accent}10`, border: `1px solid ${accent}33`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
          Solde disponible
        </div>
        <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>2 540 800 XOF</div>
      </div>

      {/* Big amount */}
      <div style={{ textAlign: 'center', padding: '6px 16px 16px' }}>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
          Montant
        </div>
        <div style={{ marginTop: 8, display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 6, whiteSpace: 'nowrap' }}>
          <span style={{
            fontSize: 50, fontWeight: 800, letterSpacing: -2, lineHeight: 1, color: '#fff', whiteSpace: 'nowrap',
          }}>{num.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')}</span>
          <span style={{ fontSize: 16, color: EYESPAY.textSoft, fontWeight: 600 }}>XOF</span>
        </div>
        <div style={{ marginTop: 6, fontSize: 11, color: after >= 0 ? accent : EYESPAY.rose, fontWeight: 600, whiteSpace: 'nowrap' }}>
          Solde après envoi : {Math.max(0, after).toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')} XOF
        </div>
      </div>

      {/* Quick chips */}
      <div style={{ display: 'flex', gap: 6, padding: '0 16px 14px' }}>
        {QUICK.map(q => (
          <div key={q}
            onClick={() => setAmount(String(q))}
            style={{
              flex: 1, padding: '8px 0', borderRadius: 999,
              background: num === q ? `${accent}22` : 'rgba(255,255,255,0.04)',
              border: num === q ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.08)',
              color: num === q ? '#fff' : EYESPAY.textSoft,
              fontSize: 11, fontWeight: 700, textAlign: 'center',
              cursor: 'pointer',
            }}>
            {q.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')}
          </div>
        ))}
      </div>

      {/* Note */}
      <div style={{
        margin: '0 16px 14px',
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 14px', borderRadius: 14,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
      }}>
        <span style={{ color: EYESPAY.textMuted }}>
          <Icon d="M4 6h16M4 12h16M4 18h10" size={14} />
        </span>
        <input
          value={note}
          onChange={e => setNote(e.target.value)}
          placeholder="Note (optionnel)…"
          style={{
            flex: 1, background: 'transparent', border: 0, outline: 'none',
            color: '#fff', fontSize: 13, fontFamily: 'Inter',
          }}
        />
        <div style={{ display: 'flex', gap: 4 }}>
          {['🎉', '🙏', '💕'].map(e => (
            <span key={e}
              onClick={() => setNote(n => n + ' ' + e)}
              style={{ fontSize: 14, cursor: 'pointer' }}>{e}</span>
          ))}
        </div>
      </div>

      {/* Numeric keypad */}
      <div style={{
        margin: '0 16px 14px',
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6,
      }}>
        {['1','2','3','4','5','6','7','8','9','000','0','⌫'].map(k => (
          <div key={k}
            onClick={() => {
              if (k === '⌫') setAmount(a => a.slice(0, -1) || '0');
              else setAmount(a => (a === '0' ? k : a + k));
            }}
            style={{
              height: 44, borderRadius: 14,
              background: k === '⌫' ? 'rgba(251,113,133,0.10)' : 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, fontWeight: 700,
              color: k === '⌫' ? EYESPAY.rose : '#fff',
              cursor: 'pointer',
            }}>{k}</div>
        ))}
      </div>

      {/* Fee row */}
      <div style={{
        margin: '0 16px 14px', padding: '10px 14px', borderRadius: 14,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        fontSize: 12,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: EYESPAY.textSoft }}>
          <span>Frais Eyespay (1%)</span>
          <span style={{ color: '#fff', fontWeight: 700 }}>{FEE.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')} XOF</span>
        </div>
        <div style={{
          marginTop: 8, paddingTop: 8, borderTop: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
        }}>
          <span style={{ color: '#fff', fontWeight: 700 }}>Total</span>
          <span style={{ color: accent, fontSize: 16, fontWeight: 800 }}>
            {total.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')} XOF
          </span>
        </div>
      </div>

      {/* Slide-to-send */}
      <div style={{
        margin: '0 16px 24px',
        position: 'relative', height: 52, borderRadius: 999,
        background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
        boxShadow: `0 10px 24px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.3)`,
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#06231a', fontSize: 12, fontWeight: 800, letterSpacing: 0.4,
        }}>
          GLISSE POUR ENVOYER
        </div>
        <div style={{
          position: 'absolute', top: 4, left: 4, width: 44, height: 44, borderRadius: '50%',
          background: '#fff', color: '#0a1410',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(0,0,0,0.20)',
        }}>{I.arrowUR}</div>
      </div>
    </div>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  DEMANDER — Request money sheet                              ║
// ╚══════════════════════════════════════════════════════════════╝
function ActionRequest({ accent, contact, onBack }) {
  const [amount, setAmount] = React.useState('5000');
  const [reason, setReason] = React.useState('');
  const QUICK = [1000, 2500, 5000, 10000];
  const num = parseInt(amount) || 0;
  const REASONS = ['🍽️ Déjeuner', '🛒 Courses', '🏠 Loyer', '🚗 Transport', '🎁 Cadeau', '💊 Pharmacie'];

  return (
    <div style={{
      width: '100%', height: '100%', overflow: 'auto',
      background: 'linear-gradient(180deg, #1a1408 0%, #050a08 100%)',
    }}>
      <PageHeader accent={EYESPAY.yellow} title="Demander de l'argent" subtitle={`À ${contact.n.split(' ')[0]}`} onBack={onBack} />
      <ContextPill accent={accent} contact={contact} />

      {/* Big amount in yellow */}
      <div style={{ textAlign: 'center', padding: '16px 16px 14px' }}>
        <div style={{
          width: 48, height: 48, borderRadius: 14, margin: '0 auto 10px',
          background: `linear-gradient(135deg, ${EYESPAY.yellow}, #f59e0b)`,
          color: '#3a2308',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 8px 20px rgba(250,204,21,0.40)',
        }}>
          <Icon d="M3 7h18v10H3zM3 11h18M8 15h4" size={22} />
        </div>
        <div style={{ fontSize: 10, color: EYESPAY.yellowSoft, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
          Montant demandé
        </div>
        <div style={{ marginTop: 8, display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 6, whiteSpace: 'nowrap' }}>
          <span style={{
            fontSize: 48, fontWeight: 800, letterSpacing: -2, lineHeight: 1, color: '#fff', whiteSpace: 'nowrap',
          }}>{num.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')}</span>
          <span style={{ fontSize: 16, color: EYESPAY.textSoft, fontWeight: 600 }}>XOF</span>
        </div>
      </div>

      {/* Quick chips */}
      <div style={{ display: 'flex', gap: 6, padding: '0 16px 16px' }}>
        {QUICK.map(q => (
          <div key={q}
            onClick={() => setAmount(String(q))}
            style={{
              flex: 1, padding: '8px 0', borderRadius: 999,
              background: num === q ? 'rgba(250,204,21,0.22)' : 'rgba(255,255,255,0.04)',
              border: num === q ? '1px solid rgba(250,204,21,0.66)' : '1px solid rgba(255,255,255,0.08)',
              color: num === q ? EYESPAY.yellow : EYESPAY.textSoft,
              fontSize: 11, fontWeight: 700, textAlign: 'center',
              cursor: 'pointer',
            }}>
            {q.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')}
          </div>
        ))}
      </div>

      {/* Reason field */}
      <div style={{ padding: '0 16px 12px' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
          Motif de la demande
        </div>
        <div style={{
          padding: '10px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: `1px solid rgba(250,204,21,0.30)`,
        }}>
          <textarea
            value={reason}
            onChange={e => setReason(e.target.value)}
            placeholder="Pourquoi tu demandes cet argent ?"
            rows={2}
            style={{
              width: '100%', background: 'transparent', border: 0, outline: 'none',
              color: '#fff', fontSize: 13, fontFamily: 'Inter', resize: 'none',
            }}
          />
        </div>
      </div>

      {/* Reason quick chips */}
      <div style={{ padding: '0 16px 16px' }}>
        <div className="h-scroll" style={{
          display: 'flex', gap: 6, overflowX: 'auto',
          marginLeft: -16, marginRight: -16, paddingLeft: 16, paddingRight: 16,
        }}>
          {REASONS.map(r => (
            <div key={r}
              onClick={() => setReason(r)}
              style={{
                flexShrink: 0, padding: '6px 12px', borderRadius: 999,
                background: reason === r ? 'rgba(250,204,21,0.18)' : 'rgba(255,255,255,0.04)',
                border: reason === r ? '1px solid rgba(250,204,21,0.40)' : '1px solid rgba(255,255,255,0.08)',
                color: reason === r ? EYESPAY.yellow : EYESPAY.textSoft,
                fontSize: 11, fontWeight: 700, cursor: 'pointer',
              }}>{r}</div>
          ))}
        </div>
      </div>

      {/* Due date selector */}
      <div style={{
        margin: '0 16px 14px', padding: '12px 14px', borderRadius: 14,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: 10,
          background: 'rgba(250,204,21,0.15)', color: EYESPAY.yellow,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{I.calendar}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12, color: EYESPAY.textMuted, fontWeight: 600 }}>Échéance</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginTop: 1 }}>Sous 3 jours · 20 mai 2026</div>
        </div>
        <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
      </div>

      {/* Preview banner */}
      <div style={{
        margin: '0 16px 14px', padding: 14, borderRadius: 18,
        background: 'linear-gradient(135deg, rgba(250,204,21,0.10), rgba(250,204,21,0.02))',
        border: '1px solid rgba(250,204,21,0.35)',
      }}>
        <div style={{ fontSize: 10, color: EYESPAY.yellowSoft, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 6 }}>
          Aperçu pour {contact.n.split(' ')[0]}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Avatar name="Nick Ohmy" size={28} ring={EYESPAY.bgDeep} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>Nick te demande</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: EYESPAY.yellow, marginTop: 1 }}>
              {num.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')} XOF
            </div>
            {reason && <div style={{ fontSize: 11, color: EYESPAY.textSoft, marginTop: 2, fontStyle: 'italic' }}>"{reason}"</div>}
          </div>
        </div>
      </div>

      {/* Send button */}
      <div style={{
        margin: '0 16px 24px',
        padding: '14px 0', borderRadius: 999,
        background: `linear-gradient(135deg, ${EYESPAY.yellow}, #f59e0b)`,
        boxShadow: '0 10px 24px rgba(250,204,21,0.45), inset 0 1px 0 rgba(255,255,255,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        color: '#3a2308', fontSize: 13, fontWeight: 800, letterSpacing: 0.3,
      }}>
        Envoyer la demande · {num.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')} XOF
      </div>
    </div>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  TONTINE — Invite to tontine                                 ║
// ╚══════════════════════════════════════════════════════════════╝
function ActionTontine({ accent, contact, onBack }) {
  const [selected, setSelected] = React.useState(0);
  const tontines = [
    { name: 'Famille Kouamé', cotis: 25000, size: 8, cycle: '4/8', members: ['Adjoua','Moussa','Awa'], full: false, hue: 280 },
    { name: 'Bureau Plateau', cotis: 50000, size: 6, cycle: '2/6', members: ['Yao','Fatou','Bilal'], full: false, hue: 220 },
    { name: 'Quartier Cocody', cotis: 10000, size: 12, cycle: '8/12', members: ['Adjoua','Moussa','Awa','Bilal'], full: true, hue: 145 },
  ];

  return (
    <div style={{
      width: '100%', height: '100%', overflow: 'auto',
      background: 'linear-gradient(180deg, #14102a 0%, #050a08 100%)',
    }}>
      <PageHeader accent={accent} title="Inviter à une tontine" subtitle={contact.n} onBack={onBack} />

      {/* Hero card explaining tontine */}
      <div style={{
        margin: '0 16px 18px', padding: 16, borderRadius: 22,
        background: 'linear-gradient(135deg, rgba(167,139,250,0.16), rgba(167,139,250,0.04))',
        border: '1px solid rgba(167,139,250,0.35)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -30, right: -30, width: 120, height: 120, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(167,139,250,0.40) 0%, transparent 70%)',
        }} />
        <div style={{ position: 'relative' }}>
          <div style={{
            width: 44, height: 44, borderRadius: 14, marginBottom: 10,
            background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
            color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 6px 16px rgba(139,92,246,0.45)',
          }}>{I.users}</div>
          <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>
            Invite {contact.n.split(' ')[0]} à rejoindre une tontine
          </div>
          <div style={{ fontSize: 11, color: EYESPAY.textSoft, marginTop: 3 }}>
            Vous épargnez ensemble, chacun reçoit son tour.
          </div>
        </div>
      </div>

      {/* Section header */}
      <div style={{
        padding: '0 16px 10px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <span style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
          Tes tontines actives
        </span>
        <span style={{
          padding: '4px 10px', borderRadius: 999,
          background: '#a78bfa', color: '#1f1147',
          fontSize: 10, fontWeight: 800, whiteSpace: 'nowrap',
        }}>+ Nouvelle</span>
      </div>

      {/* Tontine cards */}
      <div style={{ padding: '0 16px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {tontines.map((tn, i) => (
          <div key={i}
            onClick={() => !tn.full && setSelected(i)}
            style={{
              padding: 14, borderRadius: 18,
              background: selected === i
                ? 'linear-gradient(135deg, rgba(167,139,250,0.18), rgba(167,139,250,0.04))'
                : 'rgba(255,255,255,0.04)',
              border: selected === i
                ? '1px solid rgba(167,139,250,0.55)'
                : '1px solid rgba(255,255,255,0.07)',
              opacity: tn.full ? 0.5 : 1,
              cursor: tn.full ? 'not-allowed' : 'pointer',
              position: 'relative',
            }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{tn.name}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: EYESPAY.textMuted, marginTop: 2, whiteSpace: 'nowrap' }}>
                  <span>{tn.cotis.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')} XOF / mois</span>
                  <span style={{ width: 3, height: 3, borderRadius: '50%', background: EYESPAY.textDim }} />
                  <span>Cycle {tn.cycle}</span>
                </div>
              </div>
              {tn.full ? (
                <span style={{
                  padding: '3px 9px', borderRadius: 999,
                  background: 'rgba(251,113,133,0.18)', color: EYESPAY.rose,
                  fontSize: 9, fontWeight: 800,
                }}>Complet</span>
              ) : selected === i ? (
                <div style={{
                  width: 22, height: 22, borderRadius: '50%',
                  background: '#a78bfa', color: '#1f1147',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon d="m5 12 5 5 9-12" size={11} stroke={3} />
                </div>
              ) : (
                <div style={{
                  width: 22, height: 22, borderRadius: '50%',
                  border: '1.5px solid rgba(255,255,255,0.20)',
                }} />
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {tn.members.map((m, j) => (
                <div key={m} style={{ marginLeft: j ? -8 : 0 }}>
                  <Avatar name={m} size={22} ring={EYESPAY.bgDeep} />
                </div>
              ))}
              <span style={{ fontSize: 10, color: EYESPAY.textSoft, marginLeft: 6, whiteSpace: 'nowrap' }}>
                +{tn.size - tn.members.length} autres · {tn.size} places
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Personal message */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
          Message à {contact.n.split(' ')[0]} (optionnel)
        </div>
        <div style={{
          padding: '10px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(167,139,250,0.30)',
        }}>
          <input
            placeholder="Tu veux rejoindre la tontine famille ?"
            defaultValue=""
            style={{
              width: '100%', background: 'transparent', border: 0, outline: 'none',
              color: '#fff', fontSize: 13, fontFamily: 'Inter',
            }}
          />
        </div>
      </div>

      {/* Send invite */}
      <div style={{
        margin: '0 16px 24px',
        padding: '14px 0', borderRadius: 999,
        background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
        boxShadow: '0 10px 24px rgba(139,92,246,0.45), inset 0 1px 0 rgba(255,255,255,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        color: '#fff', fontSize: 13, fontWeight: 800, letterSpacing: 0.3, whiteSpace: 'nowrap',
      }}>
        Envoyer l'invitation
      </div>
    </div>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  QR — Share your QR code                                     ║
// ╚══════════════════════════════════════════════════════════════╝
function ActionQR({ accent, contact, onBack }) {
  // Tiny QR-like grid (deterministic random)
  const N = 21;
  const cells = [];
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      // Position markers (top-left, top-right, bottom-left)
      const isMarker =
        (r < 7 && c < 7) ||
        (r < 7 && c >= N - 7) ||
        (r >= N - 7 && c < 7);
      if (isMarker) continue;
      // Pseudo-random based on rc
      const on = ((r * 7 + c * 13 + r * c) % 5) < 2;
      if (on) cells.push([r, c]);
    }
  }

  function Marker({ r, c }) {
    return (
      <g transform={`translate(${c * 12}, ${r * 12})`}>
        <rect width="84" height="84" rx="14" fill="#0a1410" />
        <rect x="6" y="6" width="72" height="72" rx="10" fill="#fff" />
        <rect x="14" y="14" width="56" height="56" rx="6" fill="#0a1410" />
        <rect x="22" y="22" width="40" height="40" rx="4" fill="#fff" />
      </g>
    );
  }

  return (
    <div style={{
      width: '100%', height: '100%', overflow: 'auto',
      background: 'linear-gradient(180deg, #0a1a13 0%, #050a08 100%)',
    }}>
      <PageHeader accent={accent} title="Mon QR code" subtitle="Pour recevoir un paiement" onBack={onBack} />

      {/* QR card */}
      <div style={{
        margin: '0 16px 14px',
        padding: 20, borderRadius: 28,
        background: '#fff',
        boxShadow: '0 24px 60px rgba(74,222,128,0.10), 0 8px 30px rgba(0,0,0,0.40)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Top brand row */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginBottom: 14,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 30, height: 30, borderRadius: 9,
              background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#06231a',
            }}>{I.sparkle}</div>
            <span style={{ fontSize: 16, fontWeight: 800, color: '#0a1410', letterSpacing: -0.4 }}>Eyespay</span>
          </div>
          <span style={{
            padding: '4px 10px', borderRadius: 999,
            background: '#0a1410', color: '#fff',
            fontSize: 10, fontWeight: 800, whiteSpace: 'nowrap',
          }}>● PERSONNEL</span>
        </div>

        {/* QR */}
        <div style={{
          background: '#fff', borderRadius: 16,
          display: 'flex', justifyContent: 'center', position: 'relative',
        }}>
          <svg width="260" height="260" viewBox="0 0 252 252">
            {cells.map(([r, c], i) => (
              <rect key={i}
                x={c * 12}
                y={r * 12}
                width="10" height="10" rx="2"
                fill="#0a1410"
              />
            ))}
            <Marker r={0} c={0} />
            <Marker r={0} c={N - 7} />
            <Marker r={N - 7} c={0} />
            {/* Center logo */}
            <g transform="translate(96, 96)">
              <rect width="60" height="60" rx="14" fill="#fff" />
              <rect x="4" y="4" width="52" height="52" rx="12" fill={accent} />
              <text x="30" y="40" textAnchor="middle" fontSize="28" fontWeight="900"
                fill="#06231a" fontFamily="Inter, system-ui">E</text>
            </g>
          </svg>
        </div>

        {/* Identity */}
        <div style={{ marginTop: 14, textAlign: 'center' }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#0a1410', letterSpacing: -0.4 }}>Nick Ohmy</div>
          <div style={{ fontSize: 11, color: 'rgba(0,0,0,0.50)', fontFamily: 'JetBrains Mono, monospace', marginTop: 2 }}>
            EYP · 7842 1199 0058
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ padding: '0 16px 14px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {[
          { l: 'Reçu via QR', v: '480k', sub: 'Ce mois', c: accent },
          { l: 'Personnes', v: '24', sub: 'Ont scanné', c: EYESPAY.yellow },
        ].map((s, i) => (
          <div key={i} style={{
            padding: 12, borderRadius: 14,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
          }}>
            <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>{s.l}</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 2 }}>
              <span style={{ fontSize: 18, fontWeight: 800, color: s.c, letterSpacing: -0.4 }}>{s.v}</span>
              <span style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 600 }}>{s.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Mode toggle: receive / pay-to-merchant */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{
          display: 'flex', padding: 4, borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        }}>
          <div style={{
            flex: 1, padding: '9px 0', borderRadius: 10,
            background: accent, color: '#06231a',
            fontSize: 11, fontWeight: 800, textAlign: 'center',
            boxShadow: `0 4px 10px ${accent}44`,
          }}>Mon QR (recevoir)</div>
          <div style={{
            flex: 1, padding: '9px 0', borderRadius: 10,
            color: EYESPAY.textSoft,
            fontSize: 11, fontWeight: 700, textAlign: 'center',
          }}>Scanner (payer)</div>
        </div>
      </div>

      {/* Action row */}
      <div style={{ padding: '0 16px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        {[
          { l: 'Partager', ic: <Icon d="M4 12v8h16v-8M12 4v12M8 8l4-4 4 4" size={18} />, c: accent, primary: true },
          { l: 'Enregistrer', ic: <Icon d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" size={18} />, c: '#fff' },
          { l: 'Copier l\'ID', ic: <Icon d="M8 4h11a2 2 0 0 1 2 2v11M4 8v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z" size={16} />, c: '#fff' },
        ].map((a, i) => (
          <div key={i} style={{
            padding: '14px 6px 10px', borderRadius: 16,
            background: a.primary ? `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})` : 'rgba(255,255,255,0.05)',
            border: a.primary ? 'none' : '1px solid rgba(255,255,255,0.08)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
            boxShadow: a.primary ? `0 6px 16px ${accent}55` : 'none',
            color: a.primary ? '#06231a' : '#fff',
            cursor: 'pointer',
          }}>
            {a.ic}
            <span style={{ fontSize: 11, fontWeight: 800 }}>{a.l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  POSITION — Share location                                   ║
// ╚══════════════════════════════════════════════════════════════╝
function ActionLocation({ accent, contact, onBack }) {
  const places = [
    { name: 'Coumba Café', addr: 'Plateau, Abidjan', km: '0.8 km', icon: '☕' },
    { name: 'Mon domicile', addr: 'Cocody, Riviera 3', km: '2.4 km', icon: '🏠' },
    { name: 'Bureau Plateau', addr: 'Boulevard de la République', km: '0.6 km', icon: '💼' },
    { name: 'Marché Akwaba', addr: 'Cocody, Abidjan', km: '0.4 km', icon: '🛒' },
  ];
  return (
    <div style={{
      width: '100%', height: '100%', overflow: 'auto',
      background: 'linear-gradient(180deg, #0a1a13 0%, #050a08 100%)',
    }}>
      <PageHeader accent={accent} title="Partager une position" subtitle={contact.n} onBack={onBack} />

      {/* Map preview */}
      <div style={{
        margin: '0 16px 14px',
        height: 280, borderRadius: 22, overflow: 'hidden',
        background: 'linear-gradient(135deg, #1a2e22 0%, #050a08 100%)',
        position: 'relative', border: '1px solid rgba(255,255,255,0.07)',
      }}>
        {/* Grid */}
        <svg width="100%" height="100%" viewBox="0 0 360 280" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <pattern id="mapGridLg" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M28 0H0V28" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="360" height="280" fill="url(#mapGridLg)" />
          {/* Roads */}
          <path d="M0 160 Q 80 110 180 145 T 360 130" stroke="rgba(255,255,255,0.18)" strokeWidth="6" fill="none" />
          <path d="M0 158 Q 80 108 180 143 T 360 128" stroke="rgba(74,222,128,0.30)" strokeWidth="1.5" fill="none" strokeDasharray="6 4" />
          <path d="M140 0 Q 170 120 160 280" stroke="rgba(255,255,255,0.12)" strokeWidth="4" fill="none" />
          <path d="M0 230 L 360 220" stroke="rgba(255,255,255,0.10)" strokeWidth="3" fill="none" />
          {/* Building blocks */}
          {[[40, 50, 60, 40], [220, 30, 60, 40], [40, 200, 80, 60], [280, 180, 50, 50], [200, 220, 100, 50]].map((b, i) => (
            <rect key={i} x={b[0]} y={b[1]} width={b[2]} height={b[3]} rx="4"
              fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.10)" strokeWidth="0.5" />
          ))}
        </svg>

        {/* My position (blue pulse) */}
        <div style={{
          position: 'absolute', left: 80, top: 200,
          display: 'flex', flexDirection: 'column', alignItems: 'center',
        }}>
          <div style={{
            width: 16, height: 16, borderRadius: '50%',
            background: EYESPAY.blue, border: '3px solid #fff',
            boxShadow: `0 0 0 4px ${EYESPAY.blue}33, 0 0 12px ${EYESPAY.blue}88`,
          }} />
          <span style={{
            marginTop: 6, padding: '2px 8px', borderRadius: 999,
            background: 'rgba(0,0,0,0.65)', color: '#fff',
            fontSize: 9, fontWeight: 700,
          }}>Vous</span>
        </div>

        {/* Selected place pin */}
        <div style={{
          position: 'absolute', left: '50%', top: '38%', transform: 'translate(-50%, -100%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
        }}>
          <div style={{
            padding: '5px 12px', borderRadius: 999,
            background: '#fff', color: '#0a1410',
            fontSize: 11, fontWeight: 800, whiteSpace: 'nowrap',
            boxShadow: '0 6px 16px rgba(0,0,0,0.30)',
            marginBottom: 6,
            display: 'flex', alignItems: 'center', gap: 5,
          }}>
            <span>☕</span> Coumba Café
          </div>
          <div style={{
            width: 18, height: 18, borderRadius: '50%',
            background: accent, border: '3px solid #fff',
            boxShadow: `0 0 0 5px ${accent}44, 0 6px 16px rgba(0,0,0,0.40)`,
          }} />
        </div>

        {/* Recenter button */}
        <div style={{
          position: 'absolute', bottom: 12, right: 12,
          width: 38, height: 38, borderRadius: 12,
          background: 'rgba(15,26,20,0.92)', border: '1px solid rgba(255,255,255,0.10)',
          backdropFilter: 'blur(12px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
        }}>
          <Icon d="M12 2v3M12 19v3M2 12h3M19 12h3M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" size={16} />
        </div>
      </div>

      {/* Mode toggle */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{
          display: 'flex', padding: 4, borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        }}>
          <div style={{
            flex: 1, padding: '9px 0', borderRadius: 10,
            background: accent, color: '#06231a',
            fontSize: 11, fontWeight: 800, textAlign: 'center',
            boxShadow: `0 4px 10px ${accent}44`,
          }}>Position actuelle</div>
          <div style={{
            flex: 1, padding: '9px 0', borderRadius: 10,
            color: EYESPAY.textSoft,
            fontSize: 11, fontWeight: 700, textAlign: 'center',
          }}>Lieu spécifique</div>
          <div style={{
            flex: 1, padding: '9px 0', borderRadius: 10,
            color: EYESPAY.textSoft,
            fontSize: 11, fontWeight: 700, textAlign: 'center',
          }}>En direct (1h)</div>
        </div>
      </div>

      {/* Saved places */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
          Lieux enregistrés
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {places.map((p, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 12px', borderRadius: 14,
              background: i === 0 ? `${accent}10` : 'rgba(255,255,255,0.04)',
              border: i === 0 ? `1px solid ${accent}40` : '1px solid rgba(255,255,255,0.06)',
              cursor: 'pointer',
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                background: 'rgba(255,255,255,0.06)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16, flexShrink: 0,
              }}>{p.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{p.name}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{p.addr}</div>
              </div>
              <span style={{ fontSize: 10, color: accent, fontWeight: 700, flexShrink: 0, whiteSpace: 'nowrap' }}>{p.km}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Share button */}
      <div style={{
        margin: '0 16px 24px',
        padding: '14px 0', borderRadius: 999,
        background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
        boxShadow: `0 10px 24px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.3)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        color: '#06231a', fontSize: 13, fontWeight: 800, letterSpacing: 0.3, whiteSpace: 'nowrap',
      }}>
        <Icon d="M12 2a8 8 0 0 1 8 8c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 8-8zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" size={16} />
        Partager Coumba Café
      </div>
    </div>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  PHOTO / GALLERY composer — placeholder picker               ║
// ╚══════════════════════════════════════════════════════════════╝
function ActionGallery({ accent, contact, onBack }) {
  const [selected, setSelected] = React.useState([0, 2]);
  const photos = Array.from({ length: 9 }, (_, i) => ({
    hue: (i * 47 + 80) % 360,
    label: ['Aujourd\'hui', 'Hier', 'Hier', '14 mai', '14 mai', '12 mai', '10 mai', '8 mai', '5 mai'][i],
  }));

  function toggle(i) {
    setSelected(s => s.includes(i) ? s.filter(x => x !== i) : [...s, i]);
  }

  return (
    <div style={{
      width: '100%', height: '100%', overflow: 'auto',
      background: 'linear-gradient(180deg, #0a1a13 0%, #050a08 100%)',
    }}>
      <PageHeader accent={accent} title="Galerie" subtitle={`${selected.length} sélection${selected.length > 1 ? 's' : ''}`} onBack={onBack} />

      {/* Camera + recent strip */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{
            width: 96, height: 96, borderRadius: 16,
            background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
            color: '#06231a',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            gap: 4, flexShrink: 0,
            boxShadow: `0 6px 16px ${accent}44`,
          }}>
            <Icon d="M3 8h4l2-3h6l2 3h4v11H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" size={26} stroke={1.6} />
            <span style={{ fontSize: 11, fontWeight: 800 }}>Caméra</span>
          </div>
          <div className="h-scroll" style={{
            flex: 1, display: 'flex', gap: 6, overflowX: 'auto',
          }}>
            {photos.slice(0, 4).map((p, i) => (
              <div key={i} style={{
                width: 96, height: 96, borderRadius: 16, flexShrink: 0,
                background: `linear-gradient(135deg, oklch(0.55 0.18 ${p.hue}), oklch(0.30 0.20 ${p.hue + 50}))`,
                position: 'relative', overflow: 'hidden',
              }}>
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0 4px, transparent 4px 12px)',
                }} />
                <div style={{ position: 'absolute', top: 6, right: 6 }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%',
                    background: selected.includes(i) ? accent : 'rgba(0,0,0,0.40)',
                    border: '2px solid #fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#06231a',
                  }}>
                    {selected.includes(i) ? <Icon d="m5 12 5 5 9-12" size={10} stroke={3} /> : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Albums chips */}
      <div className="h-scroll" style={{
        padding: '0 16px 14px', display: 'flex', gap: 6, overflowX: 'auto',
        marginLeft: 0, marginRight: 0,
      }}>
        {['Récents', 'Favoris', 'Captures', 'Voyages', 'Partagés'].map((a, i) => (
          <div key={a} style={{
            flexShrink: 0, padding: '6px 12px', borderRadius: 999,
            background: i === 0 ? `${accent}22` : 'rgba(255,255,255,0.04)',
            border: i === 0 ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.08)',
            color: i === 0 ? '#fff' : EYESPAY.textSoft,
            fontSize: 11, fontWeight: 700, cursor: 'pointer',
          }}>{a}</div>
        ))}
      </div>

      {/* Grid */}
      <div style={{
        padding: '0 16px 14px',
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4,
      }}>
        {photos.map((p, i) => (
          <div key={i}
            onClick={() => toggle(i)}
            style={{
              aspectRatio: '1', borderRadius: 12,
              background: `linear-gradient(135deg, oklch(0.55 0.18 ${p.hue}), oklch(0.30 0.20 ${p.hue + 50}))`,
              position: 'relative', overflow: 'hidden',
              cursor: 'pointer',
              outline: selected.includes(i) ? `2.5px solid ${accent}` : 'none',
              outlineOffset: -2.5,
            }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0 4px, transparent 4px 14px)',
            }} />
            <div style={{ position: 'absolute', top: 6, right: 6 }}>
              <div style={{
                width: 22, height: 22, borderRadius: '50%',
                background: selected.includes(i) ? accent : 'rgba(0,0,0,0.40)',
                border: '2px solid #fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#06231a',
                fontSize: 10, fontWeight: 800,
              }}>
                {selected.includes(i)
                  ? selected.indexOf(i) + 1
                  : null}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Send tray */}
      <div style={{
        margin: '8px 16px 24px',
        padding: '8px 14px 8px 8px', borderRadius: 999,
        background: selected.length > 0
          ? `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`
          : 'rgba(255,255,255,0.06)',
        border: selected.length === 0 ? '1px solid rgba(255,255,255,0.08)' : 'none',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8,
        boxShadow: selected.length > 0 ? `0 10px 24px ${accent}55` : 'none',
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: selected.length > 0 ? '#fff' : 'rgba(255,255,255,0.08)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: selected.length > 0 ? '#06231a' : '#fff',
          fontSize: 12, fontWeight: 800,
        }}>{selected.length}</div>
        <span style={{
          flex: 1, color: selected.length > 0 ? '#06231a' : EYESPAY.textSoft,
          fontSize: 13, fontWeight: 800, letterSpacing: 0.2,
        }}>
          {selected.length > 0 ? `Envoyer à ${contact.n.split(' ')[0]}` : 'Sélectionne au moins 1 photo'}
        </span>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: selected.length > 0 ? 'rgba(6,35,26,0.20)' : 'transparent',
          color: selected.length > 0 ? '#06231a' : EYESPAY.textMuted,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{I.send}</div>
      </div>
    </div>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  CADEAU — eGift card composer                                ║
// ╚══════════════════════════════════════════════════════════════╝
function ActionGift({ accent, contact, onBack }) {
  const [tplIdx, setTplIdx] = React.useState(0);
  const [amount, setAmount] = React.useState('10000');
  const [delivery, setDelivery] = React.useState('now');
  const [message, setMessage] = React.useState('Joyeux anniversaire ma sœur ! Profite bien 🎉');

  const templates = [
    { name: 'Anniversaire', emoji: '🎂', from: '#f43f5e', to: '#fb7185' },
    { name: 'Mariage',      emoji: '💍', from: '#a78bfa', to: '#c4b5fd' },
    { name: 'Naissance',    emoji: '👶', from: '#60a5fa', to: '#7dd3fc' },
    { name: 'Bravo',        emoji: '🎉', from: '#facc15', to: '#fde68a' },
    { name: 'Merci',        emoji: '🙏', from: '#4ade80', to: '#a3e635' },
    { name: 'Tabaski',      emoji: '🌙', from: '#f59e0b', to: '#fbbf24' },
  ];
  const tpl = templates[tplIdx];
  const QUICK = [2000, 5000, 10000, 25000, 50000];
  const num = parseInt(amount) || 0;

  return (
    <div style={{
      width: '100%', height: '100%', overflow: 'auto',
      background: 'linear-gradient(180deg, #1a0e14 0%, #050a08 100%)',
    }}>
      <PageHeader accent={accent} title="Envoyer un cadeau" subtitle="eGift Eyespay" onBack={onBack} />
      <ContextPill accent={accent} contact={contact} />

      {/* Gift card preview */}
      <div style={{ padding: '0 16px 18px' }}>
        <div style={{
          position: 'relative', borderRadius: 24, padding: '22px 20px',
          background: `linear-gradient(135deg, ${tpl.from} 0%, ${tpl.to} 100%)`,
          color: '#0a1410',
          boxShadow: `0 20px 50px ${tpl.from}55, inset 0 1px 0 rgba(255,255,255,0.40)`,
          overflow: 'hidden', minHeight: 200,
        }}>
          {/* Decorative confetti dots */}
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.25, pointerEvents: 'none',
            backgroundImage: 'radial-gradient(circle at 12% 18%, #fff 1.5px, transparent 2px), radial-gradient(circle at 78% 28%, #fff 1px, transparent 1.5px), radial-gradient(circle at 30% 70%, #fff 2px, transparent 2.5px), radial-gradient(circle at 88% 78%, #fff 1.5px, transparent 2px), radial-gradient(circle at 50% 45%, #fff 1px, transparent 1.5px)',
            backgroundSize: '100% 100%',
          }} />
          <div style={{
            position: 'absolute', top: -40, right: -40, width: 140, height: 140, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.50) 0%, transparent 70%)',
          }} />

          {/* Top row : ribbon + brand */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <span style={{
              padding: '3px 9px', borderRadius: 999,
              background: 'rgba(10,20,16,0.18)', color: '#0a1410',
              fontSize: 10, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase',
            }}>● eGift Eyespay</span>
            <div style={{ fontSize: 36, lineHeight: 1, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.20))' }}>
              {tpl.emoji}
            </div>
          </div>

          {/* Big amount */}
          <div style={{ position: 'relative', marginTop: 28 }}>
            <div style={{ fontSize: 10, opacity: 0.75, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
              Montant
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 2, whiteSpace: 'nowrap' }}>
              <span style={{
                fontSize: 38, fontWeight: 800, letterSpacing: -1.4, lineHeight: 1, whiteSpace: 'nowrap',
              }}>{num.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')}</span>
              <span style={{ fontSize: 13, opacity: 0.65, fontWeight: 700 }}>XOF</span>
            </div>
          </div>

          {/* From → To strip */}
          <div style={{
            position: 'relative', marginTop: 18, padding: '10px 12px', borderRadius: 14,
            background: 'rgba(10,20,16,0.12)',
            display: 'flex', alignItems: 'center', gap: 8,
            fontSize: 11, fontWeight: 700,
          }}>
            <span style={{ opacity: 0.6 }}>De</span>
            <span>Nick</span>
            <span style={{ opacity: 0.4 }}>→</span>
            <span style={{ opacity: 0.6 }}>À</span>
            <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {contact.n.split(' ')[0]}
            </span>
            <span style={{
              padding: '2px 7px', borderRadius: 999, background: 'rgba(10,20,16,0.20)',
              fontSize: 9, fontWeight: 800, whiteSpace: 'nowrap',
            }}>{tpl.name}</span>
          </div>
        </div>
      </div>

      {/* Template chips */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
          Choisis un modèle
        </div>
        <div className="h-scroll" style={{
          display: 'flex', gap: 8, overflowX: 'auto',
          marginLeft: -16, marginRight: -16, paddingLeft: 16, paddingRight: 16,
        }}>
          {templates.map((tt, i) => (
            <div key={tt.name}
              onClick={() => setTplIdx(i)}
              style={{
                flexShrink: 0, width: 84, padding: 8, borderRadius: 16,
                background: i === tplIdx
                  ? `linear-gradient(135deg, ${tt.from}, ${tt.to})`
                  : 'rgba(255,255,255,0.04)',
                border: i === tplIdx ? '2px solid #fff' : '1px solid rgba(255,255,255,0.08)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                cursor: 'pointer',
                boxShadow: i === tplIdx ? `0 6px 14px ${tt.from}55` : 'none',
              }}>
              <div style={{ fontSize: 28, lineHeight: 1 }}>{tt.emoji}</div>
              <span style={{
                fontSize: 10, fontWeight: 700,
                color: i === tplIdx ? '#0a1410' : EYESPAY.textSoft,
                whiteSpace: 'nowrap',
              }}>{tt.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Amount quick chips */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
          Montant du cadeau
        </div>
        <div className="h-scroll" style={{
          display: 'flex', gap: 6, overflowX: 'auto',
          marginLeft: -16, marginRight: -16, paddingLeft: 16, paddingRight: 16,
        }}>
          {QUICK.map(q => (
            <div key={q}
              onClick={() => setAmount(String(q))}
              style={{
                flexShrink: 0, padding: '8px 14px', borderRadius: 999,
                background: num === q ? `linear-gradient(135deg, ${tpl.from}, ${tpl.to})` : 'rgba(255,255,255,0.04)',
                border: num === q ? '1px solid transparent' : '1px solid rgba(255,255,255,0.08)',
                color: num === q ? '#0a1410' : EYESPAY.textSoft,
                fontSize: 12, fontWeight: 800, whiteSpace: 'nowrap',
                cursor: 'pointer',
              }}>
              {q.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')}
            </div>
          ))}
        </div>
      </div>

      {/* Personal message */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
          Message personnel
        </div>
        <div style={{
          padding: '10px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: `1px solid ${tpl.from}55`,
          boxShadow: `0 0 16px ${tpl.from}1a`,
        }}>
          <textarea
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder="Écris un mot pour accompagner ton cadeau…"
            rows={3}
            maxLength={160}
            style={{
              width: '100%', background: 'transparent', border: 0, outline: 'none',
              color: '#fff', fontSize: 13, fontFamily: 'Inter', resize: 'none', lineHeight: 1.4,
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', fontSize: 9, color: EYESPAY.textDim, marginTop: 2 }}>
            {message.length} / 160
          </div>
        </div>
      </div>

      {/* Delivery + animation row */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
          Livraison
        </div>
        <div style={{
          display: 'flex', padding: 4, borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        }}>
          {[
            { id: 'now', l: 'Maintenant', sub: 'Instantané' },
            { id: 'schedule', l: 'Plus tard', sub: 'Programmé' },
            { id: 'reveal', l: 'Surprise', sub: 'Anim. réveler' },
          ].map(d => (
            <div key={d.id}
              onClick={() => setDelivery(d.id)}
              style={{
                flex: 1, padding: '8px 0', borderRadius: 10,
                background: delivery === d.id ? `linear-gradient(135deg, ${tpl.from}, ${tpl.to})` : 'transparent',
                textAlign: 'center', cursor: 'pointer',
                color: delivery === d.id ? '#0a1410' : EYESPAY.textSoft,
                boxShadow: delivery === d.id ? `0 4px 10px ${tpl.from}44` : 'none',
              }}>
              <div style={{ fontSize: 11, fontWeight: 800, whiteSpace: 'nowrap' }}>{d.l}</div>
              <div style={{ fontSize: 9, opacity: 0.65, fontWeight: 600, marginTop: 1, whiteSpace: 'nowrap' }}>{d.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Schedule row when delivery=schedule */}
      {delivery === 'schedule' && (
        <div style={{
          margin: '0 16px 14px', padding: '12px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: `${tpl.from}22`, color: tpl.from,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{I.calendar}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, color: EYESPAY.textMuted, fontWeight: 600 }}>Date d'envoi</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginTop: 1 }}>Lun. 25 mai 2026 · 08:00</div>
          </div>
          <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
        </div>
      )}

      {/* Surprise hint when delivery=reveal */}
      {delivery === 'reveal' && (
        <div style={{
          margin: '0 16px 14px', padding: '10px 12px', borderRadius: 14,
          background: `${tpl.from}10`, border: `1px solid ${tpl.from}33`,
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 30, height: 30, borderRadius: 10,
            background: `${tpl.from}26`, color: tpl.from,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16,
          }}>✨</div>
          <div style={{ flex: 1, fontSize: 11, color: EYESPAY.textSoft, lineHeight: 1.4 }}>
            {contact.n.split(' ')[0]} verra une animation d'ouverture avant de découvrir le montant et ton message.
          </div>
        </div>
      )}

      {/* Recipient summary card */}
      <div style={{
        margin: '0 16px 14px', padding: '12px 14px', borderRadius: 14,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <Avatar name={contact.n} size={32} ring={EYESPAY.bgDeep} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>Aperçu côté {contact.n.split(' ')[0]}</div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>
            Recevra une carte {tpl.name.toLowerCase()} {tpl.emoji} de {num.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')} XOF
          </div>
        </div>
        <div style={{
          padding: '3px 8px', borderRadius: 999,
          background: `${tpl.from}22`, color: tpl.from,
          fontSize: 9, fontWeight: 800, whiteSpace: 'nowrap',
        }}>{tpl.emoji} {tpl.name}</div>
      </div>

      {/* Send CTA */}
      <div style={{
        margin: '0 16px 24px',
        padding: '14px 0', borderRadius: 999,
        background: `linear-gradient(135deg, ${tpl.from}, ${tpl.to})`,
        boxShadow: `0 10px 24px ${tpl.from}55, inset 0 1px 0 rgba(255,255,255,0.40)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        color: '#0a1410', fontSize: 13, fontWeight: 800, letterSpacing: 0.3, whiteSpace: 'nowrap',
      }}>
        <span style={{ fontSize: 16 }}>{tpl.emoji}</span>
        Envoyer le cadeau · {num.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')} XOF
      </div>
    </div>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  CADEAUX — Catalogue (types & featured)                      ║
// ║  Hub screen before ActionGift composer — pick what KIND of   ║
// ║  gift to send: argent, bon d'achat, recharge, charité, etc.  ║
// ╚══════════════════════════════════════════════════════════════╝
function ActionGiftCatalog({ accent, contact, onBack, onPickType }) {
  const [cat, setCat] = React.useState('Tous');
  const cats = ['Tous', 'Argent', 'Boutiques', 'Expériences', 'Solidaire'];

  const types = [
    {
      id: 'egift', cat: 'Argent', name: 'eGift Eyespay',
      desc: 'Envoie un montant en carte cadeau personnalisée',
      hue: 330, emoji: '🎁', tag: 'POPULAIRE',
      stat: 'Instantané · Tous montants',
    },
    {
      id: 'voucher', cat: 'Boutiques', name: 'Bon d\'achat marchand',
      desc: 'Crédit utilisable chez un commerçant partenaire',
      hue: 145, emoji: '🛍️', tag: '-10% bonus',
      stat: '32 boutiques · Cocody',
    },
    {
      id: 'recharge', cat: 'Argent', name: 'Recharge mobile',
      desc: 'Crédit téléphone Orange · MTN · Moov',
      hue: 30, emoji: '📱', tag: null,
      stat: 'Dès 500 XOF',
    },
    {
      id: 'tontine', cat: 'Argent', name: 'Cagnotte tontine',
      desc: 'Inscris {name} dans une de tes tontines',
      hue: 270, emoji: '👥', tag: null,
      stat: '3 tontines actives',
    },
    {
      id: 'meal', cat: 'Expériences', name: 'Bon restaurant',
      desc: 'Coumba Café · Bara Foods · Le Marché',
      hue: 15, emoji: '🍽️', tag: null,
      stat: '8 restaurants partenaires',
    },
    {
      id: 'event', cat: 'Expériences', name: 'Pass événement',
      desc: 'Cinéma, concert, parc — ticket Eyespay',
      hue: 220, emoji: '🎟️', tag: 'NOUVEAU',
      stat: '5 événements à venir',
    },
    {
      id: 'charity', cat: 'Solidaire', name: 'Don au nom de…',
      desc: 'Faire un don à une asso au nom de {name}',
      hue: 200, emoji: '❤️', tag: null,
      stat: '12 associations vérifiées',
    },
    {
      id: 'school', cat: 'Solidaire', name: 'Frais de scolarité',
      desc: 'Payer une partie de la scolarité d\'un enfant',
      hue: 180, emoji: '🎓', tag: null,
      stat: 'Justificatif requis',
    },
  ];

  const featured = types.find(t => t.id === 'egift');
  const filtered = types.filter(t => cat === 'Tous' || t.cat === cat);
  const firstName = contact.n.split(' ')[0];

  return (
    <div style={{
      width: '100%', height: '100%', overflow: 'auto',
      background: 'linear-gradient(180deg, #14102a 0%, #050a08 100%)',
    }}>
      <PageHeader accent={accent} title="Envoyer un cadeau" subtitle={`Pour ${firstName}`} onBack={onBack} />
      <ContextPill accent={accent} contact={contact} />

      {/* Featured banner */}
      <div
        onClick={() => onPickType && onPickType('egift')}
        style={{
          margin: '0 16px 22px', borderRadius: 24, overflow: 'hidden',
          background: `linear-gradient(135deg, #f43f5e 0%, #c026d3 60%, #7c3aed 100%)`,
          color: '#fff',
          boxShadow: '0 20px 50px rgba(244,63,94,0.40), inset 0 1px 0 rgba(255,255,255,0.30)',
          position: 'relative', cursor: 'pointer',
        }}>
        {/* Confetti pattern */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.30, pointerEvents: 'none',
          backgroundImage: 'radial-gradient(circle at 15% 25%, #fff 1.5px, transparent 2px), radial-gradient(circle at 80% 30%, #fff 1px, transparent 1.5px), radial-gradient(circle at 30% 75%, #fff 2px, transparent 2.5px), radial-gradient(circle at 85% 80%, #fff 1.5px, transparent 2px), radial-gradient(circle at 55% 50%, #fff 1px, transparent 1.5px), radial-gradient(circle at 50% 18%, #fff 1px, transparent 1.5px)',
        }} />
        <div style={{
          position: 'absolute', top: -50, right: -50, width: 160, height: 160, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.50) 0%, transparent 70%)',
        }} />

        <div style={{ position: 'relative', padding: '18px 18px 16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{
                padding: '3px 9px', borderRadius: 999,
                background: 'rgba(0,0,0,0.22)', color: '#fff',
                fontSize: 10, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase',
              }}>● {featured.tag}</span>
              <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: -0.5, marginTop: 10 }}>
                {featured.name}
              </div>
              <div style={{ fontSize: 11, opacity: 0.85, marginTop: 3, maxWidth: 220 }}>
                Carte personnalisée · 6 thèmes · animation surprise
              </div>
            </div>
            <div style={{ fontSize: 42, lineHeight: 1, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.25))' }}>
              🎁
            </div>
          </div>

          <div style={{
            marginTop: 16, padding: '8px 12px', borderRadius: 999,
            background: 'rgba(0,0,0,0.22)',
            display: 'inline-flex', alignItems: 'center', gap: 6,
            fontSize: 11, fontWeight: 800,
          }}>
            <span>Commencer</span>
            <Icon d="m9 6 6 6-6 6" size={12} stroke={2.5} />
          </div>
        </div>
      </div>

      {/* Category chips */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
          Types de cadeaux
        </div>
        <div className="h-scroll" style={{
          display: 'flex', gap: 6, overflowX: 'auto',
          marginLeft: -16, marginRight: -16, paddingLeft: 16, paddingRight: 16,
        }}>
          {cats.map(c => (
            <div key={c}
              onClick={() => setCat(c)}
              style={{
                flexShrink: 0, padding: '6px 12px', borderRadius: 999,
                background: cat === c ? `${accent}22` : 'rgba(255,255,255,0.04)',
                border: cat === c ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.08)',
                color: cat === c ? '#fff' : EYESPAY.textSoft,
                fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap',
                cursor: 'pointer',
              }}>{c}</div>
          ))}
        </div>
      </div>

      {/* Grid of gift types */}
      <div style={{
        padding: '0 16px 14px',
        display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10,
      }}>
        {filtered.map(g => (
          <div key={g.id}
            onClick={() => onPickType && onPickType(g.id)}
            style={{
              padding: 14, borderRadius: 18,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
              position: 'relative', overflow: 'hidden', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', gap: 6, minHeight: 156,
            }}>
            {/* Colored aura */}
            <div style={{
              position: 'absolute', top: -30, right: -30, width: 100, height: 100, borderRadius: '50%',
              background: `radial-gradient(circle, oklch(0.65 0.20 ${g.hue} / 0.35) 0%, transparent 70%)`,
            }} />
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{
                width: 38, height: 38, borderRadius: 12,
                background: `linear-gradient(135deg, oklch(0.65 0.20 ${g.hue}), oklch(0.42 0.18 ${g.hue + 30}))`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20, lineHeight: 1,
                boxShadow: `0 6px 14px oklch(0.50 0.18 ${g.hue} / 0.40)`,
              }}>{g.emoji}</div>
              {g.tag && (
                <span style={{
                  padding: '2px 7px', borderRadius: 999,
                  background: g.tag === 'POPULAIRE' ? `${accent}22` : 'rgba(250,204,21,0.18)',
                  color: g.tag === 'POPULAIRE' ? accent : EYESPAY.yellow,
                  fontSize: 8, fontWeight: 800, whiteSpace: 'nowrap',
                }}>{g.tag}</span>
              )}
            </div>
            <div style={{ position: 'relative', flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fff', marginTop: 4 }}>
                {g.name}
              </div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, lineHeight: 1.4, marginTop: 4 }}>
                {g.desc.replace('{name}', firstName)}
              </div>
            </div>
            <div style={{
              position: 'relative', display: 'flex', alignItems: 'center', gap: 4,
              paddingTop: 6, borderTop: '1px solid rgba(255,255,255,0.06)',
            }}>
              <span style={{
                width: 5, height: 5, borderRadius: '50%',
                background: `oklch(0.70 0.20 ${g.hue})`, flexShrink: 0,
              }} />
              <span style={{ fontSize: 9, color: EYESPAY.textSoft, fontWeight: 600, flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {g.stat}
              </span>
              <span style={{ color: EYESPAY.textDim }}>
                <Icon d="m9 6 6 6-6 6" size={10} />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Last sent insight */}
      <div style={{
        margin: '0 16px 14px', padding: '12px 14px', borderRadius: 14,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: 10,
          background: `${accent}1f`, color: accent,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 14,
        }}>↺</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>
            Renvoyer le dernier cadeau ?
          </div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            🎂 Anniversaire · 10 000 XOF · 15 mars 2026
          </div>
        </div>
        <span style={{
          padding: '5px 11px', borderRadius: 999,
          background: accent, color: '#06231a',
          fontSize: 10, fontWeight: 800, whiteSpace: 'nowrap',
        }}>Refaire</span>
      </div>

      {/* Help */}
      <div style={{
        margin: '6px 16px 24px', padding: '10px 12px', borderRadius: 14,
        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <span style={{ color: EYESPAY.textMuted, flexShrink: 0 }}>
          <Icon d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 8v4M12 16h.01" size={16} />
        </span>
        <div style={{ flex: 1, fontSize: 11, color: EYESPAY.textSoft, lineHeight: 1.4 }}>
          Tous les cadeaux Eyespay sont <strong style={{ color: '#fff' }}>traçables</strong> et peuvent être annulés tant qu'ils ne sont pas ouverts.
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  ActionSend, ActionRequest, ActionTontine, ActionQR, ActionLocation, ActionGallery, ActionGift, ActionGiftCatalog,
});
