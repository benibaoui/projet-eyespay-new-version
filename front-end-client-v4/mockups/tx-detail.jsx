// Eyespay — Transaction Detail (V3+)
// Detail page for a single transaction with a 1-hour cancellation window.
// 3 states: 'cancellable' (timer ticking), 'cancelled', 'expired' (>1h, settled).

// ─── Countdown ring helpers ──────────────────────────────────
// 1h cancellation window in seconds
const TX_WINDOW_SEC = 3600;

function fmtCountdown(sec) {
  sec = Math.max(0, Math.round(sec));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function useTicker(active) {
  // Returns a millisecond timestamp that updates ~10x per second when active.
  const [, force] = React.useReducer(x => x + 1, 0);
  React.useEffect(() => {
    if (!active) return;
    const id = setInterval(force, 1000);
    return () => clearInterval(id);
  }, [active]);
  return Date.now();
}

// ─── Hero header with topo background ────────────────────────
function TxDetailHero({ accent, state, secLeft, recipient, amount, txType }) {
  const isCancelled = state === 'cancelled';
  const isExpired = state === 'expired';
  const isCancellable = state === 'cancellable';
  const progress = isCancellable ? 1 - secLeft / TX_WINDOW_SEC : 1;
  const RING = 96;
  const STROKE = 4;
  const radius = RING / 2 - STROKE;
  const circ = 2 * Math.PI * radius;

  const heroBg = isCancelled
    ? `linear-gradient(180deg, #4a1d24 0%, #2a0e12 100%)`
    : isExpired
      ? `linear-gradient(180deg, ${EYESPAY.greenMid} 0%, #0d4a2e 100%)`
      : `linear-gradient(180deg, #a8650e 0%, #4a2c0a 100%)`; // amber for cancellable

  const statusPill = isCancelled
    ? { bg: 'rgba(251,113,133,0.20)', fg: EYESPAY.rose, label: 'Annulé', dot: EYESPAY.rose }
    : isExpired
      ? { bg: 'rgba(74,222,128,0.18)', fg: EYESPAY.greenBright, label: 'Reçu', dot: EYESPAY.greenBright }
      : { bg: 'rgba(250,204,21,0.22)', fg: EYESPAY.yellow, label: 'En attente · annulable', dot: EYESPAY.yellow };

  return (
    <div style={{ position: 'relative' }}>
      {/* Background */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 360,
        background: heroBg, overflow: 'hidden',
      }}>
        <HeroTopo accent={isCancelled ? EYESPAY.rose : isExpired ? accent : EYESPAY.yellow} style="topo" />
        <svg width="402" height="40" viewBox="0 0 402 40" style={{ position: 'absolute', bottom: -1, left: 0 }}>
          <path d="M0 40 Q 201 0 402 40 L 402 40 L 0 40 Z" fill={EYESPAY.bgDeep} />
        </svg>
      </div>

      {/* Top bar */}
      <div style={{
        position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '56px 22px 0', color: '#fff',
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: '50%',
          background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{I.back}</div>
        <span style={{ fontSize: 15, fontWeight: 700 }}>Détail</span>
        <div style={{
          width: 38, height: 38, borderRadius: '50%',
          background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{I.more}</div>
      </div>

      {/* Status pill */}
      <div style={{
        position: 'relative', marginTop: 22, display: 'flex', justifyContent: 'center',
      }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 7,
          padding: '6px 12px', borderRadius: 999,
          background: statusPill.bg, color: statusPill.fg,
          border: `1px solid ${statusPill.fg}33`,
          fontSize: 11, fontWeight: 700, letterSpacing: 0.4,
          textTransform: 'uppercase',
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: '50%', background: statusPill.dot,
            boxShadow: isCancellable ? `0 0 8px ${statusPill.dot}` : 'none',
          }} />
          {statusPill.label}
        </div>
      </div>

      {/* Avatar with countdown ring */}
      <div style={{
        position: 'relative', marginTop: 14, display: 'flex', justifyContent: 'center',
      }}>
        <div style={{ position: 'relative', width: RING, height: RING }}>
          {/* Countdown ring (cancellable) */}
          {isCancellable && (
            <svg width={RING} height={RING} style={{
              position: 'absolute', inset: 0, transform: 'rotate(-90deg)',
            }}>
              <circle cx={RING / 2} cy={RING / 2} r={radius}
                stroke="rgba(255,255,255,0.12)" strokeWidth={STROKE} fill="none" />
              <circle cx={RING / 2} cy={RING / 2} r={radius}
                stroke={EYESPAY.yellow} strokeWidth={STROKE} fill="none"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={circ * progress}
                style={{ transition: 'stroke-dashoffset 0.9s linear' }}
              />
            </svg>
          )}
          {/* Static ring for other states */}
          {!isCancellable && (
            <div style={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              border: `${STROKE}px solid ${isCancelled ? EYESPAY.rose + '55' : accent + '66'}`,
            }} />
          )}
          {/* Avatar */}
          <div style={{
            position: 'absolute', inset: STROKE + 4,
            borderRadius: '50%', overflow: 'hidden',
          }}>
            <Avatar name={recipient} size={RING - (STROKE + 4) * 2} ring="transparent" />
          </div>
          {/* Corner badge — direction */}
          <div style={{
            position: 'absolute', bottom: -2, right: -2,
            width: 30, height: 30, borderRadius: '50%',
            background: isCancelled ? EYESPAY.rose : isExpired ? EYESPAY.greenBright : EYESPAY.yellow,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: isCancelled ? '#fff' : '#1a1006',
            border: `3px solid ${isCancelled ? '#2a0e12' : isExpired ? '#0d4a2e' : '#4a2c0a'}`,
            boxShadow: '0 4px 10px rgba(0,0,0,0.40)',
          }}>
            {isCancelled
              ? <Icon d="M6 6 18 18M18 6 6 18" size={14} stroke={2.6} />
              : <Icon d="m7 17 10-10M9 7h8v8" size={14} stroke={2.6} />}
          </div>
        </div>
      </div>

      {/* Recipient name */}
      <div style={{
        position: 'relative', marginTop: 14, textAlign: 'center', color: '#fff',
      }}>
        <div style={{ fontSize: 11, opacity: 0.65, fontWeight: 600, letterSpacing: 0.6, textTransform: 'uppercase' }}>
          {txType === 'service' ? 'Paiement à' : 'Envoi à'}
        </div>
        <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: -0.3, marginTop: 3 }}>
          {recipient}
        </div>
        <div style={{ fontSize: 11, opacity: 0.55, marginTop: 2, fontFamily: 'JetBrains Mono, monospace' }}>
          +225 07 12 ••• 84
        </div>
      </div>

      {/* Amount */}
      <div style={{
        position: 'relative', marginTop: 16, textAlign: 'center', color: '#fff',
      }}>
        <div style={{
          fontSize: 44, fontWeight: 800, letterSpacing: -1.8, lineHeight: 1,
          textDecoration: isCancelled ? 'line-through' : 'none',
          textDecorationColor: 'rgba(255,255,255,0.45)',
          textDecorationThickness: 3,
        }}>
          −30 000<span style={{ fontSize: 20, opacity: 0.7, fontWeight: 700 }}> XOF</span>
        </div>
        <div style={{
          marginTop: 6, fontSize: 12, color: 'rgba(255,255,255,0.70)', fontWeight: 600,
        }}>
          {isCancelled
            ? '+30 000 XOF remboursés sur ton solde'
            : `Frais 150 XOF · Total ${'30 150'} XOF`}
        </div>
      </div>

      {/* spacer before content */}
      <div style={{ height: 30 }} />
    </div>
  );
}

// ─── Cancel CTA with progress ring ───────────────────────────
function CancelCTA({ state, secLeft, onClick }) {
  if (state === 'cancelled') {
    return (
      <div style={{
        margin: '0 22px 14px', padding: '14px 16px', borderRadius: 18,
        background: 'rgba(251,113,133,0.08)', border: '1px solid rgba(251,113,133,0.22)',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: 12,
          background: 'rgba(251,113,133,0.18)', color: EYESPAY.rose,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon d="M6 6 18 18M18 6 6 18" size={18} stroke={2.4} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>Transaction annulée</div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 1 }}>
            Annulée le 27 mai · 14:53 — Le destinataire n'a rien reçu.
          </div>
        </div>
      </div>
    );
  }
  if (state === 'expired') {
    return (
      <div style={{
        margin: '0 22px 14px', padding: '14px 16px', borderRadius: 18,
        background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.20)',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: 12,
          background: 'rgba(74,222,128,0.16)', color: EYESPAY.greenBright,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon d="M5 12 10 17 19 7" size={18} stroke={2.8} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>Reçu et confirmé</div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 1 }}>
            La fenêtre d'annulation d'1h est dépassée.
          </div>
        </div>
      </div>
    );
  }

  // Cancellable
  const progress = 1 - secLeft / TX_WINDOW_SEC;
  const RING = 56;
  const STROKE = 3;
  const radius = RING / 2 - STROKE;
  const circ = 2 * Math.PI * radius;

  return (
    <div style={{
      margin: '0 22px 14px',
      padding: '14px 14px 14px 14px', borderRadius: 22,
      background: 'linear-gradient(135deg, rgba(250,204,21,0.10), rgba(250,204,21,0.04))',
      border: '1px solid rgba(250,204,21,0.30)',
      display: 'flex', alignItems: 'center', gap: 14,
      position: 'relative', overflow: 'hidden',
    }}>
      {/* subtle pulse */}
      <div style={{
        position: 'absolute', top: -40, right: -40, width: 140, height: 140, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(250,204,21,0.18) 0%, transparent 70%)',
      }} />
      {/* Countdown clock */}
      <div style={{ position: 'relative', width: RING, height: RING, flexShrink: 0 }}>
        <svg width={RING} height={RING} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={RING / 2} cy={RING / 2} r={radius}
            stroke="rgba(255,255,255,0.10)" strokeWidth={STROKE} fill="none" />
          <circle cx={RING / 2} cy={RING / 2} r={radius}
            stroke={EYESPAY.yellow} strokeWidth={STROKE} fill="none"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ * progress}
            style={{ transition: 'stroke-dashoffset 0.9s linear' }}
          />
        </svg>
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 12, fontWeight: 800, color: EYESPAY.yellow, fontFamily: 'JetBrains Mono, monospace',
          letterSpacing: -0.4,
        }}>
          {fmtCountdown(secLeft)}
        </div>
      </div>

      <div style={{ flex: 1, position: 'relative' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>Tu peux encore annuler</div>
        <div style={{ fontSize: 11, color: EYESPAY.textSoft, marginTop: 2, lineHeight: 1.35 }}>
          Annulation gratuite jusqu'à <strong style={{ color: '#fff' }}>15:42</strong>.
          Après, les fonds sont définitivement crédités.
        </div>
      </div>

      <div onClick={onClick} style={{
        padding: '10px 16px', borderRadius: 14,
        background: `linear-gradient(135deg, ${EYESPAY.yellow}, #f59e0b)`,
        color: '#3a2308', fontSize: 12, fontWeight: 800,
        boxShadow: '0 6px 16px rgba(250,204,21,0.35)',
        cursor: 'pointer', position: 'relative',
        display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0,
      }}>
        <Icon d="M6 6 18 18M18 6 6 18" size={14} stroke={2.6} />
        Annuler
      </div>
    </div>
  );
}

// ─── Timeline ────────────────────────────────────────────────
function TxTimeline({ state }) {
  const isCancelled = state === 'cancelled';
  const isExpired = state === 'expired';
  const steps = isCancelled
    ? [
      { t: 'Envoi initié', d: '27 mai · 14:42', done: true, tone: 'green' },
      { t: 'Annulation demandée', d: '27 mai · 14:53', done: true, tone: 'rose' },
      { t: 'Remboursement crédité', d: '27 mai · 14:53', done: true, tone: 'rose' },
    ]
    : isExpired
      ? [
        { t: 'Envoi initié', d: '27 mai · 14:42', done: true, tone: 'green' },
        { t: 'Fenêtre d\'annulation', d: 'Expirée à 15:42', done: true, tone: 'muted' },
        { t: 'Crédité au destinataire', d: '27 mai · 15:42', done: true, tone: 'green' },
      ]
      : [
        { t: 'Envoi initié', d: '27 mai · 14:42', done: true, tone: 'green' },
        { t: 'Fenêtre d\'annulation', d: 'Active jusqu\'à 15:42', done: false, tone: 'yellow' },
        { t: 'Crédit définitif', d: 'Prévu à 15:42', done: false, tone: 'muted' },
      ];

  const toneColor = (t) => t === 'green' ? EYESPAY.greenBright
    : t === 'rose' ? EYESPAY.rose
      : t === 'yellow' ? EYESPAY.yellow
        : EYESPAY.textMuted;

  return (
    <div style={{
      margin: '0 22px 14px', padding: 18, borderRadius: 22,
      background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
    }}>
      <div style={{
        fontSize: 11, fontWeight: 700, color: EYESPAY.textSoft,
        textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 14,
      }}>
        Suivi
      </div>

      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{
          position: 'absolute', left: 11, top: 12, bottom: 12, width: 1.5,
          background: 'rgba(255,255,255,0.08)',
        }} />
        {steps.map((s, i) => {
          const c = toneColor(s.tone);
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, position: 'relative' }}>
              <div style={{
                width: 22, height: 22, borderRadius: '50%',
                background: s.done ? c : 'rgba(255,255,255,0.04)',
                color: s.done ? (s.tone === 'yellow' ? '#3a2308' : s.tone === 'rose' ? '#fff' : '#06231a') : c,
                border: !s.done ? `1.5px solid ${c}66` : 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 10, fontWeight: 800, flexShrink: 0,
                position: 'relative', zIndex: 1,
                boxShadow: !s.done && s.tone === 'yellow' ? `0 0 10px ${c}55` : 'none',
              }}>
                {s.done
                  ? (s.tone === 'rose'
                    ? <Icon d="M6 6 18 18M18 6 6 18" size={10} stroke={3} />
                    : <Icon d="M5 12 10 17 19 7" size={11} stroke={3} />)
                  : <span style={{
                    width: 6, height: 6, borderRadius: '50%', background: c,
                    animation: s.tone === 'yellow' ? 'eyespayPulse 1.6s ease-out infinite' : 'none',
                  }} />}
              </div>
              <div style={{ flex: 1, paddingTop: 1 }}>
                <div style={{
                  fontSize: 13, fontWeight: 700,
                  color: s.done || s.tone === 'yellow' ? '#fff' : EYESPAY.textMuted,
                }}>{s.t}</div>
                <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 1 }}>{s.d}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Receipt ticket ─────────────────────────────────────────
function TxReceipt({ accent, state, note = 'Loyer de mai' }) {
  const isCancelled = state === 'cancelled';
  return (
    <div style={{
      margin: '0 22px 14px',
      padding: 18, borderRadius: 22,
      background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
      position: 'relative',
    }}>
      {/* Ticket notches */}
      <div style={{
        position: 'absolute', top: '50%', left: -10, width: 20, height: 20, borderRadius: '50%',
        background: EYESPAY.bgDeep, transform: 'translateY(-50%)',
        border: '1px solid rgba(255,255,255,0.06)',
      }} />
      <div style={{
        position: 'absolute', top: '50%', right: -10, width: 20, height: 20, borderRadius: '50%',
        background: EYESPAY.bgDeep, transform: 'translateY(-50%)',
        border: '1px solid rgba(255,255,255,0.06)',
      }} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12, color: EYESPAY.textSoft }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Référence</span>
          <span style={{ color: '#fff', fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>EYP-9B4F23A</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Date</span>
          <span style={{ color: '#fff', fontWeight: 600 }}>27 mai 2026 · 14:42</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Méthode</span>
          <span style={{ color: '#fff', fontWeight: 600 }}>Solde Eyespay</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Note</span>
          <span style={{ color: '#fff', fontWeight: 600 }}>{note}</span>
        </div>
      </div>

      <div style={{ margin: '14px -10px', borderTop: '1px dashed rgba(255,255,255,0.10)' }} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12, color: EYESPAY.textSoft }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Montant</span><span style={{ color: '#fff', fontWeight: 600 }}>30 000 XOF</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Frais Eyespay</span><span style={{ color: '#fff', fontWeight: 600 }}>150 XOF</span>
        </div>
        {isCancelled && (
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Remboursement</span>
            <span style={{ color: EYESPAY.greenBright, fontWeight: 700 }}>+30 150 XOF</span>
          </div>
        )}
        <div style={{
          paddingTop: 8, borderTop: '1px solid rgba(255,255,255,0.08)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
        }}>
          <span style={{ color: '#fff', fontWeight: 700 }}>
            {isCancelled ? 'Net débité' : 'Total débité'}
          </span>
          <span style={{
            color: isCancelled ? EYESPAY.textMuted : accent,
            fontSize: 17, fontWeight: 800,
            textDecoration: isCancelled ? 'line-through' : 'none',
          }}>
            {isCancelled ? '0 XOF' : '30 150 XOF'}
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Action row ─────────────────────────────────────────────
function TxActions({ accent, state }) {
  const isCancelled = state === 'cancelled';
  return (
    <div style={{ margin: '0 22px 14px' }}>
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8,
        marginBottom: 10,
      }}>
        {[
          { icon: <Icon d="M12 5v14M5 12h14" size={18} />, label: 'Renvoyer', disabled: false },
          { icon: <Icon d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" size={18} />, label: 'Reçu PDF', disabled: false },
          { icon: <Icon d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13" size={18} />, label: 'Partager', disabled: false },
        ].map((a, i) => (
          <div key={i} style={{
            padding: '14px 8px 12px', borderRadius: 16,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
            color: '#fff', opacity: a.disabled ? 0.4 : 1, cursor: 'pointer',
          }}>
            <div style={{
              width: 32, height: 32, borderRadius: 10,
              background: 'rgba(255,255,255,0.06)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff',
            }}>{a.icon}</div>
            <div style={{ fontSize: 11, fontWeight: 600 }}>{a.label}</div>
          </div>
        ))}
      </div>

      {!isCancelled && (
        <div style={{
          padding: '13px 14px', borderRadius: 16,
          background: 'rgba(251,113,133,0.06)', border: '1px solid rgba(251,113,133,0.18)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: 'rgba(251,113,133,0.15)', color: EYESPAY.rose,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon d="M12 9v4M12 17h.01M10.3 3.86 1.82 18a2 2 0 0 0 1.7 3h16.96a2 2 0 0 0 1.7-3L13.7 3.86a2 2 0 0 0-3.4 0z" size={16} stroke={2} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: EYESPAY.rose }}>Signaler un problème</div>
            <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 1 }}>
              Fraude, montant incorrect, mauvais destinataire…
            </div>
          </div>
          {I.chev}
        </div>
      )}
    </div>
  );
}

// ─── Beneficiary mini-card ──────────────────────────────────
function BeneficiaryCard({ accent, recipient }) {
  return (
    <div style={{
      margin: '0 22px 14px', padding: 14, borderRadius: 20,
      background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
      display: 'flex', alignItems: 'center', gap: 12,
    }}>
      <Avatar name={recipient} size={42} ring={EYESPAY.bgDeep} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{recipient}</div>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 1 }}>
          12 envois · Dernier : aujourd'hui
        </div>
      </div>
      <div style={{
        padding: '7px 12px', borderRadius: 999,
        background: `${accent}1A`, color: accent,
        border: `1px solid ${accent}44`,
        fontSize: 11, fontWeight: 700,
      }}>
        Voir profil
      </div>
    </div>
  );
}

// ─── Main composition ───────────────────────────────────────
function TxDetail({ tweaks }) {
  const {
    accent = EYESPAY.greenBright,
    state = 'cancellable',
    progress = 0.25, // 0..1, fraction of 1h elapsed (for the scrubber)
    txType = 'proche',
  } = tweaks;

  // Live ticker only for cancellable
  useTicker(state === 'cancellable');
  const secLeft = Math.max(0, Math.round(TX_WINDOW_SEC * (1 - progress)));

  return (
    <div style={{
      width: '100%', minHeight: '100%',
      background: EYESPAY.bgDeep, color: '#fff',
      fontFamily: 'Inter, system-ui, sans-serif',
      paddingBottom: 130,
    }}>
      <TxDetailHero
        accent={accent} state={state} secLeft={secLeft}
        recipient="Adjoua Kouamé" amount={30000} txType={txType}
      />
      <CancelCTA state={state} secLeft={secLeft} />
      <TxTimeline state={state} />
      <TxReceipt accent={accent} state={state} />
      <BeneficiaryCard accent={accent} recipient="Adjoua Kouamé" />
      <TxActions accent={accent} state={state} />

      {/* Footer disclaimer */}
      <div style={{
        margin: '4px 22px 0', padding: '12px 14px', borderRadius: 14,
        background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)',
        fontSize: 10.5, lineHeight: 1.5, color: EYESPAY.textMuted, textAlign: 'center',
      }}>
        Toute transaction Eyespay peut être annulée gratuitement dans l'heure qui suit l'envoi,
        tant que le destinataire ne l'a pas encore retirée.
      </div>
    </div>
  );
}

Object.assign(window, {
  TxDetail, TxDetailHero, CancelCTA, TxTimeline, TxReceipt, TxActions, BeneficiaryCard,
  TX_WINDOW_SEC, fmtCountdown,
});
