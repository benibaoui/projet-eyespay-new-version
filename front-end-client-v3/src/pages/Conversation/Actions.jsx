import React from 'react'
import { EYESPAY, Icon, I, Avatar } from '../../shared/index.jsx'
import { api, getSession } from '../../services/api.js'
import { startLiveShare } from '../../services/liveLocation.js'

// ── Contact pill ──────────────────────────────────────────────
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
          <span style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{contact.n}</span>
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

// ── Generic page header ───────────────────────────────────────
function PageHeader({ accent, title, subtitle, color = '#fff', onBack }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '54px 14px 12px',
    }}>
      <div onClick={onBack} style={{
        width: 36, height: 36, borderRadius: '50%',
        background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff', cursor: 'pointer',
      }}>{I.back}</div>
      <div style={{ textAlign: 'center', flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 800, color }}>{title}</div>
        {subtitle && <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{subtitle}</div>}
      </div>
      <div onClick={onBack} style={{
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
// ║  ACTION SEND                                                 ║
// ╚══════════════════════════════════════════════════════════════╝
export function ActionSend({ accent = EYESPAY.greenBright, contact, onBack, onSent }) {
  const { userId } = getSession();
  const [amount, setAmount] = React.useState('5000');
  const [note, setNote] = React.useState('');
  const QUICK = [1000, 5000, 10000, 25000];
  const num = parseInt(amount) || 0;
  const FEE = Math.ceil(num * 0.01);
  const total = num + FEE;

  // Données RÉELLES : solde de l'envoyeur + wallet du destinataire
  const [balance, setBalance] = React.useState(null);     // null = en cours
  const [recepteurWalletId, setRecepteurWalletId] = React.useState(null);
  const [sending, setSending] = React.useState(false);
  const [error, setError] = React.useState('');

  const ct = contact || { n: '—' };

  React.useEffect(() => {
    if (!userId) return;
    api.getWallet(userId)
      .then(w => setBalance(Number(w?.solde || 0)))
      .catch(() => setBalance(0));
  }, [userId]);

  React.useEffect(() => {
    if (!ct.contactId) return;
    api.getWallet(ct.contactId)
      .then(w => setRecepteurWalletId(w?.id || null))
      .catch(() => setRecepteurWalletId(null));
  }, [ct.contactId]);

  const after = balance === null ? null : balance - total;
  const soldeInsuffisant = balance !== null && total > balance;

  const handleSend = async () => {
    setError('');
    if (num <= 0) { setError('Montant invalide'); return; }
    if (soldeInsuffisant) { setError('Solde insuffisant'); return; }
    if (!recepteurWalletId) { setError('Destinataire introuvable'); return; }
    setSending(true);
    try {
      // 1) Vrai transfert d'argent (débit/crédit en base)
      await api.sendMoney({ recepteurId: recepteurWalletId, montant: num, type: 'ENVOI' });
      // 2) Message paiement dans le chat (bulle + temps réel via WebSocket)
      await api.sendMessage({
        expediteurId:   userId,
        destinataireId: ct.contactId,
        type:           'PAIEMENT_ENVOYE',
        montant:        num,
        contenu:        note || null,
      });
      onSent && onSent({ montant: num, note });
      onBack && onBack();
    } catch (e) {
      setError(e.message || "Échec de l'envoi");
      setSending(false);
    }
  };

  return (
    <div style={{
      width: '100%', height: '100%', overflow: 'auto',
      background: 'linear-gradient(180deg, #0a1a13 0%, #050a08 100%)',
    }}>
      <PageHeader accent={accent} title="Envoyer de l'argent" subtitle="Direct · sans rétention" onBack={onBack} />
      <ContextPill accent={accent} contact={ct} />

      {/* Balance hint — RÉEL */}
      <div style={{
        margin: '0 16px 18px', padding: '10px 14px', borderRadius: 14,
        background: `${accent}10`, border: `1px solid ${accent}33`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
          Solde disponible
        </div>
        <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>
          {balance === null ? '…' : `${balance.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF`}
        </div>
      </div>

      {/* Big amount */}
      <div style={{ textAlign: 'center', padding: '6px 16px 16px' }}>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
          Montant
        </div>
        <div style={{ marginTop: 8, display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 6, whiteSpace: 'nowrap' }}>
          <span style={{ fontSize: 50, fontWeight: 800, letterSpacing: -2, lineHeight: 1, color: '#fff' }}>
            {num.toLocaleString('fr-FR').replace(/ /g, ' ')}
          </span>
          <span style={{ fontSize: 16, color: EYESPAY.textSoft, fontWeight: 600 }}>XOF</span>
        </div>
        <div style={{ marginTop: 6, fontSize: 14, color: (after === null || after >= 0) ? accent : EYESPAY.rose, fontWeight: 600, whiteSpace: 'nowrap' }}>
          {after === null
            ? 'Calcul du solde…'
            : `Solde après envoi : ${Math.max(0, after).toLocaleString('fr-FR').replace(/ /g, ' ')} XOF`}
        </div>
      </div>

      {/* Quick chips */}
      <div style={{ display: 'flex', gap: 6, padding: '0 16px 14px' }}>
        {QUICK.map(q => (
          <div key={q} onClick={() => setAmount(String(q))} style={{
            flex: 1, padding: '8px 0', borderRadius: 999,
            background: num === q ? `${accent}22` : 'rgba(255,255,255,0.04)',
            border: num === q ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.08)',
            color: num === q ? '#fff' : EYESPAY.textSoft,
            fontSize: 14, fontWeight: 700, textAlign: 'center', cursor: 'pointer',
          }}>
            {q.toLocaleString('fr-FR').replace(/ /g, ' ')}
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
            color: '#fff', fontSize: 14, fontFamily: 'Inter',
          }}
        />
        <div style={{ display: 'flex', gap: 4 }}>
          {['🎉', '🙏', '💕'].map(e => (
            <span key={e} onClick={() => setNote(n => n + ' ' + e)} style={{ fontSize: 14, cursor: 'pointer' }}>{e}</span>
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
              color: k === '⌫' ? EYESPAY.rose : '#fff', cursor: 'pointer',
            }}>{k}</div>
        ))}
      </div>

      {/* Fee row */}
      <div style={{
        margin: '0 16px 14px', padding: '10px 14px', borderRadius: 14,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        fontSize: 14,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: EYESPAY.textSoft }}>
          <span>Frais Eyespay (1%)</span>
          <span style={{ color: '#fff', fontWeight: 700 }}>{FEE.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF</span>
        </div>
        <div style={{
          marginTop: 8, paddingTop: 8, borderTop: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
        }}>
          <span style={{ color: '#fff', fontWeight: 700 }}>Total</span>
          <span style={{ color: accent, fontSize: 16, fontWeight: 800 }}>
            {total.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF
          </span>
        </div>
      </div>

      {/* Message d'erreur éventuel */}
      {error && (
        <div style={{
          margin: '0 16px 10px', padding: '10px 14px', borderRadius: 12,
          background: 'rgba(251,113,133,0.12)', border: '1px solid rgba(251,113,133,0.35)',
          color: EYESPAY.rose, fontSize: 13, fontWeight: 700, textAlign: 'center',
        }}>{error}</div>
      )}

      {/* Bouton Envoyer — RÉEL (débit/crédit + bulle paiement) */}
      <div
        onClick={() => { if (!sending && !soldeInsuffisant && num > 0) handleSend(); }}
        className="clickable-action"
        style={{
          margin: '0 16px 24px',
          height: 52, borderRadius: 999,
          background: (soldeInsuffisant || num <= 0)
            ? 'rgba(255,255,255,0.08)'
            : `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          boxShadow: (soldeInsuffisant || num <= 0) ? 'none' : `0 10px 24px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.3)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          color: (soldeInsuffisant || num <= 0) ? EYESPAY.textMuted : '#06231a',
          fontSize: 15, fontWeight: 800, letterSpacing: 0.3,
          cursor: (sending || soldeInsuffisant || num <= 0) ? 'default' : 'pointer',
          opacity: sending ? 0.7 : 1,
        }}>
        {sending
          ? 'Envoi en cours…'
          : soldeInsuffisant
            ? 'Solde insuffisant'
            : <>{I.arrowUR} Envoyer {num.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF</>}
      </div>
    </div>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  ACTION REQUEST                                              ║
// ╚══════════════════════════════════════════════════════════════╝
export function ActionRequest({ accent = EYESPAY.greenBright, contact, onBack }) {
  const [amount, setAmount] = React.useState('5000');
  const [reason, setReason] = React.useState('');
  const QUICK = [1000, 2500, 5000, 10000];
  const num = parseInt(amount) || 0;
  const REASONS = ['🍽️ Déjeuner', '🛒 Courses', '🏠 Loyer', '🚗 Transport', '🎁 Cadeau', '💊 Pharmacie'];
  const ct = contact || { n: 'Adjoua Kouamé', phone: '+221 07 12 34 56' };

  return (
    <div style={{
      width: '100%', height: '100%', overflow: 'auto',
      background: 'linear-gradient(180deg, #1a1408 0%, #050a08 100%)',
    }}>
      <PageHeader accent={EYESPAY.yellow} title="Demander de l'argent" subtitle={`À ${ct.n.split(' ')[0]}`} onBack={onBack} />
      <ContextPill accent={accent} contact={ct} />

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
          <span style={{ fontSize: 48, fontWeight: 800, letterSpacing: -2, lineHeight: 1, color: '#fff' }}>
            {num.toLocaleString('fr-FR').replace(/ /g, ' ')}
          </span>
          <span style={{ fontSize: 16, color: EYESPAY.textSoft, fontWeight: 600 }}>XOF</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 6, padding: '0 16px 16px' }}>
        {QUICK.map(q => (
          <div key={q} onClick={() => setAmount(String(q))} style={{
            flex: 1, padding: '8px 0', borderRadius: 999,
            background: num === q ? 'rgba(250,204,21,0.22)' : 'rgba(255,255,255,0.04)',
            border: num === q ? '1px solid rgba(250,204,21,0.66)' : '1px solid rgba(255,255,255,0.08)',
            color: num === q ? EYESPAY.yellow : EYESPAY.textSoft,
            fontSize: 14, fontWeight: 700, textAlign: 'center', cursor: 'pointer',
          }}>
            {q.toLocaleString('fr-FR').replace(/ /g, ' ')}
          </div>
        ))}
      </div>

      <div style={{ padding: '0 16px 12px' }}>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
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
              color: '#fff', fontSize: 14, fontFamily: 'Inter', resize: 'none',
            }}
          />
        </div>
      </div>

      <div style={{ padding: '0 16px 16px' }}>
        <div className="h-scroll" style={{
          display: 'flex', gap: 6, overflowX: 'auto',
          marginLeft: -16, marginRight: -16, paddingLeft: 16, paddingRight: 16,
        }}>
          {REASONS.map(r => (
            <div key={r} onClick={() => setReason(r)} style={{
              flexShrink: 0, padding: '6px 12px', borderRadius: 999,
              background: reason === r ? 'rgba(250,204,21,0.18)' : 'rgba(255,255,255,0.04)',
              border: reason === r ? '1px solid rgba(250,204,21,0.40)' : '1px solid rgba(255,255,255,0.08)',
              color: reason === r ? EYESPAY.yellow : EYESPAY.textSoft,
              fontSize: 14, fontWeight: 700, cursor: 'pointer',
            }}>{r}</div>
          ))}
        </div>
      </div>

      {/* Preview */}
      <div style={{
        margin: '0 16px 14px', padding: 14, borderRadius: 18,
        background: 'linear-gradient(135deg, rgba(250,204,21,0.10), rgba(250,204,21,0.02))',
        border: '1px solid rgba(250,204,21,0.35)',
      }}>
        <div style={{ fontSize: 10, color: EYESPAY.yellowSoft, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 6 }}>
          Aperçu pour {ct.n.split(' ')[0]}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Avatar name="Nick Ohmy" size={28} ring={EYESPAY.bgDeep} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Nick te demande</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: EYESPAY.yellow, marginTop: 1 }}>
              {num.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF
            </div>
            {reason && <div style={{ fontSize: 14, color: EYESPAY.textSoft, marginTop: 2, fontStyle: 'italic' }}>"{reason}"</div>}
          </div>
        </div>
      </div>

      <div style={{
        margin: '0 16px 24px',
        padding: '14px 0', borderRadius: 999,
        background: `linear-gradient(135deg, ${EYESPAY.yellow}, #f59e0b)`,
        boxShadow: '0 10px 24px rgba(250,204,21,0.45), inset 0 1px 0 rgba(255,255,255,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        color: '#3a2308', fontSize: 14, fontWeight: 800, letterSpacing: 0.3,
      }}>
        Envoyer la demande · {num.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF
      </div>
    </div>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  ACTION TONTINE                                              ║
// ╚══════════════════════════════════════════════════════════════╝
export function ActionTontine({ accent = EYESPAY.greenBright, contact, onBack }) {
  const [selected, setSelected] = React.useState(0);
  const ct = contact || { n: 'Adjoua Kouamé', phone: '+221 07 12 34 56' };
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
      <PageHeader accent={accent} title="Inviter à une tontine" subtitle={ct.n} onBack={onBack} />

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
            Invite {ct.n.split(' ')[0]} à rejoindre une tontine
          </div>
          <div style={{ fontSize: 14, color: EYESPAY.textSoft, marginTop: 3 }}>
            Vous épargnez ensemble, chacun reçoit son tour.
          </div>
        </div>
      </div>

      <div style={{ padding: '0 16px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
          Tes tontines actives
        </span>
        <span style={{
          padding: '4px 10px', borderRadius: 999,
          background: '#a78bfa', color: '#1f1147',
          fontSize: 10, fontWeight: 800, whiteSpace: 'nowrap',
        }}>+ Nouvelle</span>
      </div>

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
            }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>{tn.name}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: EYESPAY.textMuted, marginTop: 2, whiteSpace: 'nowrap' }}>
                  <span>{tn.cotis.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF / mois</span>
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
                <div style={{ width: 22, height: 22, borderRadius: '50%', border: '1.5px solid rgba(255,255,255,0.20)' }} />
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

      <div style={{ padding: '0 16px 14px' }}>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
          Message à {ct.n.split(' ')[0]} (optionnel)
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
              color: '#fff', fontSize: 14, fontFamily: 'Inter',
            }}
          />
        </div>
      </div>

      <div style={{
        margin: '0 16px 24px',
        padding: '14px 0', borderRadius: 999,
        background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
        boxShadow: '0 10px 24px rgba(139,92,246,0.45), inset 0 1px 0 rgba(255,255,255,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        color: '#fff', fontSize: 14, fontWeight: 800, letterSpacing: 0.3, whiteSpace: 'nowrap',
      }}>
        Envoyer l'invitation
      </div>
    </div>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  ACTION QR                                                   ║
// ╚══════════════════════════════════════════════════════════════╝
export function ActionQR({ accent = EYESPAY.greenBright, contact, onBack }) {
  const N = 21;
  const cells = [];
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      const isMarker = (r < 7 && c < 7) || (r < 7 && c >= N - 7) || (r >= N - 7 && c < 7);
      if (isMarker) continue;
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

      <div style={{
        margin: '0 16px 14px',
        padding: 20, borderRadius: 28,
        background: '#fff',
        boxShadow: '0 24px 60px rgba(74,222,128,0.10), 0 8px 30px rgba(0,0,0,0.40)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 30, height: 30, borderRadius: 9,
              background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#06231a',
            }}>{I.sparkle}</div>
            <span style={{ fontSize: 16, fontWeight: 800, color: '#0a1410', letterSpacing: -0.4 }}>Eyespay</span>
          </div>
          <span style={{
            padding: '4px 10px', borderRadius: 999,
            background: '#0a1410', color: '#fff',
            fontSize: 10, fontWeight: 800, whiteSpace: 'nowrap',
          }}>● PERSONNEL</span>
        </div>

        <div style={{
          background: '#fff', borderRadius: 16,
          display: 'flex', justifyContent: 'center', position: 'relative',
        }}>
          <svg width="260" height="260" viewBox="0 0 252 252">
            {cells.map(([r, c], i) => (
              <rect key={i} x={c * 12} y={r * 12} width="10" height="10" rx="2" fill="#0a1410" />
            ))}
            <Marker r={0} c={0} />
            <Marker r={0} c={N - 7} />
            <Marker r={N - 7} c={0} />
            <g transform="translate(96, 96)">
              <rect width="60" height="60" rx="14" fill="#fff" />
              <rect x="4" y="4" width="52" height="52" rx="12" fill={accent} />
              <text x="30" y="40" textAnchor="middle" fontSize="28" fontWeight="900" fill="#06231a" fontFamily="Inter, system-ui">E</text>
            </g>
          </svg>
        </div>

        <div style={{ marginTop: 14, textAlign: 'center' }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#0a1410', letterSpacing: -0.4 }}>Nick Ohmy</div>
          <div style={{ fontSize: 14, color: 'rgba(0,0,0,0.50)', fontFamily: 'JetBrains Mono, monospace', marginTop: 2 }}>
            EYP · 7842 1199 0058
          </div>
        </div>
      </div>

      <div style={{ padding: '0 16px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        {[
          { l: 'Partager', ic: <Icon d="M4 12v8h16v-8M12 4v12M8 8l4-4 4 4" size={18} />, c: accent, primary: true },
          { l: 'Enregistrer', ic: <Icon d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" size={18} />, c: '#fff' },
          { l: "Copier l'ID", ic: <Icon d="M8 4h11a2 2 0 0 1 2 2v11M4 8v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z" size={16} />, c: '#fff' },
        ].map((a, i) => (
          <div key={i} style={{
            padding: '14px 6px 10px', borderRadius: 16,
            background: a.primary ? `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})` : 'rgba(255,255,255,0.05)',
            border: a.primary ? 'none' : '1px solid rgba(255,255,255,0.08)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
            boxShadow: a.primary ? `0 6px 16px ${accent}55` : 'none',
            color: a.primary ? '#06231a' : '#fff', cursor: 'pointer',
          }}>
            {a.ic}
            <span style={{ fontSize: 14, fontWeight: 800 }}>{a.l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Location composer ──────────────────────────────────────────
export function ActionLocation({ accent = EYESPAY.greenBright, contact, onBack = () => {}, onSent }) {
  const { userId } = getSession();
  const ct = contact || { n: '—' };
  const [pos, setPos]       = React.useState(null);   // { lat, lng, accuracy }
  const [place, setPlace]   = React.useState('');     // nom du lieu (reverse geocoding)
  const [status, setStatus] = React.useState('loading'); // loading | ready | error
  const [error, setError]   = React.useState('');
  const [sending, setSending] = React.useState(false);
  // Recherche de lieu spécifique (Nominatim)
  const [query, setQuery]     = React.useState('');
  const [results, setResults] = React.useState([]);
  const [searching, setSearching] = React.useState(false);
  // Mode d'affichage (élément de design original) : actuelle | recherche | live
  const [mode, setMode] = React.useState('actuelle');

  React.useEffect(() => {
    const q = query.trim();
    if (q.length < 3) { setResults([]); return; }
    setSearching(true);
    const t = setTimeout(() => {
      fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=5&q=${encodeURIComponent(q)}`, {
        headers: { 'Accept-Language': 'fr' },
      })
        .then(r => r.json())
        .then(d => setResults(Array.isArray(d) ? d : []))
        .catch(() => setResults([]))
        .finally(() => setSearching(false));
    }, 500);
    return () => clearTimeout(t);
  }, [query]);

  // Choisir un lieu de la recherche → devient la position à partager
  const choisirLieu = (r) => {
    setPos({ lat: parseFloat(r.lat), lng: parseFloat(r.lon), accuracy: 0 });
    setPlace(r.display_name || '');
    setResults([]);
    setQuery('');
    setStatus('ready');
  };

  const locate = React.useCallback(() => {
    setStatus('loading'); setError('');
    if (!('geolocation' in navigator)) {
      setStatus('error'); setError('Géolocalisation non supportée'); return;
    }
    navigator.geolocation.getCurrentPosition(
      (p) => {
        const lat = p.coords.latitude, lng = p.coords.longitude;
        setPos({ lat, lng, accuracy: p.coords.accuracy });
        setStatus('ready');
        // Reverse geocoding (Nominatim OSM, gratuit, sans clé)
        fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=16&addressdetails=1`, {
          headers: { 'Accept-Language': 'fr' },
        })
          .then(r => r.json())
          .then(d => { if (d && d.display_name) setPlace(d.display_name); })
          .catch(() => {});
      },
      (err) => {
        setStatus('error');
        setError(err.code === 1
          ? 'Autorisation de localisation refusée'
          : 'Position indisponible — réessaie');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }, []);

  React.useEffect(() => { locate(); }, [locate]);

  const partager = async () => {
    if (!pos || !userId || !ct.contactId) return;
    setSending(true);
    const label   = place ? place.split(',').slice(0, 2).join(', ') : 'Ma position';
    const address = place || '';
    const locData = { lat: Number(pos.lat.toFixed(6)), lng: Number(pos.lng.toFixed(6)), place: label, address };
    try {
      await api.sendMessage({
        expediteurId: userId, destinataireId: ct.contactId,
        type: 'LOCALISATION', contenu: JSON.stringify(locData),
      });
      onSent && onSent({ location: locData });
      onBack && onBack();
    } catch (e) {
      setSending(false);
      setError(e.message || "Échec de l'envoi");
    }
  };

  // Démarre un partage de position EN DIRECT pour `durationMs`
  const partagerLive = async (durationMs) => {
    if (!pos || !userId || !ct.contactId) return;
    setSending(true);
    const label   = place ? place.split(',').slice(0, 2).join(', ') : 'Ma position';
    const address = place || '';
    const expiresAt = Date.now() + durationMs;
    const locData = {
      lat: Number(pos.lat.toFixed(6)), lng: Number(pos.lng.toFixed(6)),
      place: label, address, live: true, expiresAt,
    };
    try {
      const msg = await api.sendMessage({
        expediteurId: userId, destinataireId: ct.contactId,
        type: 'LOCALISATION', contenu: JSON.stringify(locData),
      });
      // Le sessionId = id du message → permet d'associer les updates live
      const sessionId = msg?.id;
      startLiveShare({ sessionId, toUserId: ct.contactId, durationMs });
      onSent && onSent({ location: { ...locData, sessionId } });
      onBack && onBack();
    } catch (e) {
      setSending(false);
      setError(e.message || "Échec du partage en direct");
    }
  };

  // Aperçu carte réel via iframe OpenStreetMap (gratuit, sans clé)
  const bbox = pos
    ? `${(pos.lng - 0.005).toFixed(5)},${(pos.lat - 0.004).toFixed(5)},${(pos.lng + 0.005).toFixed(5)},${(pos.lat + 0.004).toFixed(5)}`
    : '';

  return (
    <div style={{
      width: '100%', height: '100%', overflow: 'auto',
      background: 'linear-gradient(180deg, #0a1a13 0%, #050a08 100%)',
    }}>
      <PageHeader accent={accent} title="Partager ma position" subtitle={ct.n} onBack={onBack} />

      {/* Aperçu carte RÉEL */}
      <div style={{
        margin: '0 16px 14px',
        height: 280, borderRadius: 22, overflow: 'hidden',
        background: 'linear-gradient(135deg, #1a2e22 0%, #050a08 100%)',
        position: 'relative', border: '1px solid rgba(255,255,255,0.07)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {status === 'ready' && pos ? (
          <iframe
            title="map"
            width="100%" height="100%" style={{ border: 0 }}
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${pos.lat},${pos.lng}`}
          />
        ) : status === 'loading' ? (
          <div style={{ textAlign: 'center', color: EYESPAY.textMuted }}>
            <div className="shimmer-bg" style={{ width: 50, height: 50, borderRadius: '50%', margin: '0 auto 12px' }} />
            <div style={{ fontSize: 13, fontWeight: 700 }}>Localisation en cours…</div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: 24 }}>
            <div style={{ fontSize: 30, marginBottom: 8 }}>📍</div>
            <div style={{ fontSize: 13, color: EYESPAY.rose, fontWeight: 700, marginBottom: 12 }}>{error}</div>
            <div onClick={locate} className="clickable-action" style={{
              display: 'inline-block', padding: '8px 16px', borderRadius: 999,
              background: `${accent}22`, border: `1px solid ${accent}55`,
              color: accent, fontSize: 13, fontWeight: 800, cursor: 'pointer',
            }}>Réessayer</div>
          </div>
        )}
      </div>

      {/* Détail de la position réelle */}
      {status === 'ready' && pos && (
        <div style={{
          margin: '0 16px 14px', padding: '12px 14px', borderRadius: 14,
          background: `${accent}10`, border: `1px solid ${accent}33`,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 40, height: 40, borderRadius: 12, flexShrink: 0,
            background: `${accent}22`, color: accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon d="M12 2a8 8 0 0 1 8 8c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 8-8zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" size={18} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>
              {place ? place.split(',').slice(0, 2).join(', ') : 'Position détectée'}
            </div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1, fontFamily: 'JetBrains Mono, monospace' }}>
              {pos.lat.toFixed(5)}, {pos.lng.toFixed(5)} · ±{Math.round(pos.accuracy)}m
            </div>
          </div>
        </div>
      )}

      {/* Sélecteur de mode (design original, branché au réel) */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{
          display: 'flex', padding: 4, borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        }}>
          {[
            { id: 'actuelle', l: 'Position actuelle' },
            { id: 'recherche', l: 'Lieu spécifique' },
            { id: 'live', l: 'En direct' },
          ].map((m) => {
            const active = mode === m.id;
            return (
              <div key={m.id} onClick={() => setMode(m.id)} className="clickable-action" style={{
                flex: 1, padding: '9px 0', borderRadius: 10, textAlign: 'center',
                background: active ? (m.id === 'live' ? EYESPAY.rose : accent) : 'transparent',
                color: active ? '#06231a' : EYESPAY.textSoft,
                fontSize: 13, fontWeight: active ? 800 : 700,
                boxShadow: active ? `0 4px 10px ${(m.id === 'live' ? EYESPAY.rose : accent)}44` : 'none',
                cursor: 'pointer',
              }}>{m.l}</div>
            );
          })}
        </div>
      </div>

      {/* MODE : Lieu spécifique — recherche Nominatim (réelle) */}
      {mode === 'recherche' && (
        <div style={{ margin: '0 16px 14px', position: 'relative' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '11px 14px', borderRadius: 14,
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          }}>
            <span style={{ color: 'rgba(255,255,255,0.50)' }}>{I.search}</span>
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Chercher une adresse, un lieu…"
              style={{
                flex: 1, background: 'transparent', border: 0, outline: 'none',
                color: '#fff', fontSize: 14, fontFamily: 'Inter',
              }}
            />
            {searching && <span style={{ fontSize: 11, color: EYESPAY.textMuted }}>…</span>}
          </div>
          {results.length > 0 && (
            <div style={{
              position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 10, marginTop: 4,
              background: '#0d1f16', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 14,
              overflow: 'hidden', boxShadow: '0 14px 30px rgba(0,0,0,0.5)',
            }}>
              {results.map((r, i) => (
                <div key={i} onClick={() => { choisirLieu(r); }} className="clickable-action" style={{
                  padding: '10px 14px', cursor: 'pointer',
                  borderBottom: i < results.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <span style={{ color: accent, flexShrink: 0 }}>
                    <Icon d="M12 2a8 8 0 0 1 8 8c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 8-8zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" size={14} />
                  </span>
                  <span style={{ fontSize: 12, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {r.display_name}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* MODE : Actuelle ou Recherche → bouton Partager (statique) */}
      {(mode === 'actuelle' || mode === 'recherche') && (
        <div
          onClick={() => { if (status === 'ready' && !sending) partager(); }}
          className="clickable-action"
          style={{
            margin: '0 16px 24px',
            padding: '14px 0', borderRadius: 999,
            background: status === 'ready'
              ? `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`
              : 'rgba(255,255,255,0.08)',
            boxShadow: status === 'ready' ? `0 10px 24px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.3)` : 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            color: status === 'ready' ? '#06231a' : EYESPAY.textMuted,
            fontSize: 14, fontWeight: 800, letterSpacing: 0.3, whiteSpace: 'nowrap',
            cursor: status === 'ready' && !sending ? 'pointer' : 'default',
            opacity: sending ? 0.7 : 1,
          }}>
          <Icon d="M12 2a8 8 0 0 1 8 8c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 8-8zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" size={16} />
          {sending ? 'Envoi…' : (mode === 'recherche' ? 'Partager ce lieu' : 'Partager ma position')}
        </div>
      )}

      {/* MODE : En direct — choix de durée */}
      {mode === 'live' && (
        <div style={{ margin: '0 16px 24px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10,
          }}>
            <span style={{
              width: 8, height: 8, borderRadius: '50%', background: EYESPAY.rose,
              boxShadow: `0 0 8px ${EYESPAY.rose}`, animation: 'eyp-live-pulse 1.4s infinite',
            }} />
            <style>{`@keyframes eyp-live-pulse{0%,100%{opacity:1}50%{opacity:0.3}}`}</style>
            <span style={{ fontSize: 12, color: EYESPAY.textMuted, fontWeight: 700 }}>
              Ta position se met à jour en temps réel pendant la durée choisie
            </span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {[
              { l: '15 min', ms: 15 * 60 * 1000 },
              { l: '1 heure', ms: 60 * 60 * 1000 },
              { l: '8 heures', ms: 8 * 60 * 60 * 1000 },
            ].map((d) => (
              <div key={d.l}
                onClick={() => { if (status === 'ready' && !sending) partagerLive(d.ms); }}
                className="clickable-action"
                style={{
                  flex: 1, padding: '13px 0', borderRadius: 14, textAlign: 'center',
                  background: 'rgba(251,113,133,0.10)', border: '1px solid rgba(251,113,133,0.30)',
                  color: status === 'ready' ? EYESPAY.rose : EYESPAY.textMuted,
                  fontSize: 13, fontWeight: 800,
                  cursor: status === 'ready' && !sending ? 'pointer' : 'default',
                  opacity: status === 'ready' ? 1 : 0.5,
                }}>
                {d.l}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Gallery composer ────────────────────────────────────────────
export function ActionGallery({ accent = EYESPAY.greenBright, contact = { n: 'Adjoua' }, onBack = () => {} }) {
  const [selected, setSelected] = React.useState([0, 2]);
  const photos = Array.from({ length: 9 }, (_, i) => ({
    hue: (i * 47 + 80) % 360,
    label: ["Aujourd'hui", 'Hier', 'Hier', '14 mai', '14 mai', '12 mai', '10 mai', '8 mai', '5 mai'][i],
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
            <span style={{ fontSize: 14, fontWeight: 800 }}>Caméra</span>
          </div>
          <div style={{ flex: 1, display: 'flex', gap: 6, overflowX: 'auto' }}>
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
      <div style={{ padding: '0 16px 14px', display: 'flex', gap: 6, overflowX: 'auto' }}>
        {['Récents', 'Favoris', 'Captures', 'Voyages', 'Partagés'].map((a, i) => (
          <div key={a} style={{
            flexShrink: 0, padding: '6px 12px', borderRadius: 999,
            background: i === 0 ? `${accent}22` : 'rgba(255,255,255,0.04)',
            border: i === 0 ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.08)',
            color: i === 0 ? '#fff' : EYESPAY.textSoft,
            fontSize: 14, fontWeight: 700, cursor: 'pointer',
          }}>{a}</div>
        ))}
      </div>

      {/* Grid */}
      <div style={{ padding: '0 16px 14px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4 }}>
        {photos.map((p, i) => (
          <div key={i} onClick={() => toggle(i)} style={{
            aspectRatio: '1', borderRadius: 12,
            background: `linear-gradient(135deg, oklch(0.55 0.18 ${p.hue}), oklch(0.30 0.20 ${p.hue + 50}))`,
            position: 'relative', overflow: 'hidden', cursor: 'pointer',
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
                color: '#06231a', fontSize: 10, fontWeight: 800,
              }}>
                {selected.includes(i) ? selected.indexOf(i) + 1 : null}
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
          fontSize: 14, fontWeight: 800,
        }}>{selected.length}</div>
        <span style={{
          flex: 1, color: selected.length > 0 ? '#06231a' : EYESPAY.textSoft,
          fontSize: 14, fontWeight: 800, letterSpacing: 0.2,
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

// ── Gift composer ───────────────────────────────────────────────
export function ActionGift({ accent = EYESPAY.greenBright, contact = { n: 'Adjoua' }, onBack = () => {} }) {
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
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.25, pointerEvents: 'none',
            backgroundImage: 'radial-gradient(circle at 12% 18%, #fff 1.5px, transparent 2px), radial-gradient(circle at 78% 28%, #fff 1px, transparent 1.5px), radial-gradient(circle at 30% 70%, #fff 2px, transparent 2.5px), radial-gradient(circle at 88% 78%, #fff 1.5px, transparent 2px), radial-gradient(circle at 50% 45%, #fff 1px, transparent 1.5px)',
            backgroundSize: '100% 100%',
          }} />
          <div style={{
            position: 'absolute', top: -40, right: -40, width: 140, height: 140, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.50) 0%, transparent 70%)',
          }} />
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
          <div style={{ position: 'relative', marginTop: 28 }}>
            <div style={{ fontSize: 10, opacity: 0.75, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>Montant</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 2, whiteSpace: 'nowrap' }}>
              <span style={{ fontSize: 38, fontWeight: 800, letterSpacing: -1.4, lineHeight: 1, whiteSpace: 'nowrap' }}>
                {num.toLocaleString('fr-FR').replace(/ /g, ' ')}
              </span>
              <span style={{ fontSize: 14, opacity: 0.65, fontWeight: 700 }}>XOF</span>
            </div>
          </div>
          <div style={{
            position: 'relative', marginTop: 18, padding: '10px 12px', borderRadius: 14,
            background: 'rgba(10,20,16,0.12)',
            display: 'flex', alignItems: 'center', gap: 8,
            fontSize: 14, fontWeight: 700,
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
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
          Choisis un modèle
        </div>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingLeft: 16, paddingRight: 16, marginLeft: -16, marginRight: -16 }}>
          {templates.map((tt, i) => (
            <div key={tt.name} onClick={() => setTplIdx(i)} style={{
              flexShrink: 0, width: 84, padding: 8, borderRadius: 16,
              background: i === tplIdx ? `linear-gradient(135deg, ${tt.from}, ${tt.to})` : 'rgba(255,255,255,0.04)',
              border: i === tplIdx ? '2px solid #fff' : '1px solid rgba(255,255,255,0.08)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              cursor: 'pointer',
              boxShadow: i === tplIdx ? `0 6px 14px ${tt.from}55` : 'none',
            }}>
              <div style={{ fontSize: 28, lineHeight: 1 }}>{tt.emoji}</div>
              <span style={{ fontSize: 10, fontWeight: 700, color: i === tplIdx ? '#0a1410' : EYESPAY.textSoft, whiteSpace: 'nowrap' }}>{tt.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Amount chips */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
          Montant du cadeau
        </div>
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingLeft: 16, paddingRight: 16, marginLeft: -16, marginRight: -16 }}>
          {QUICK.map(q => (
            <div key={q} onClick={() => setAmount(String(q))} style={{
              flexShrink: 0, padding: '8px 14px', borderRadius: 999,
              background: num === q ? `linear-gradient(135deg, ${tpl.from}, ${tpl.to})` : 'rgba(255,255,255,0.04)',
              border: num === q ? '1px solid transparent' : '1px solid rgba(255,255,255,0.08)',
              color: num === q ? '#0a1410' : EYESPAY.textSoft,
              fontSize: 14, fontWeight: 800, whiteSpace: 'nowrap', cursor: 'pointer',
            }}>
              {q.toLocaleString('fr-FR').replace(/ /g, ' ')}
            </div>
          ))}
        </div>
      </div>

      {/* Personal message */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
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
              color: '#fff', fontSize: 14, fontFamily: 'Inter', resize: 'none', lineHeight: 1.4,
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', fontSize: 9, color: EYESPAY.textDim, marginTop: 2 }}>
            {message.length} / 160
          </div>
        </div>
      </div>

      {/* Delivery toggle */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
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
            <div key={d.id} onClick={() => setDelivery(d.id)} style={{
              flex: 1, padding: '8px 0', borderRadius: 10,
              background: delivery === d.id ? `linear-gradient(135deg, ${tpl.from}, ${tpl.to})` : 'transparent',
              textAlign: 'center', cursor: 'pointer',
              color: delivery === d.id ? '#0a1410' : EYESPAY.textSoft,
              boxShadow: delivery === d.id ? `0 4px 10px ${tpl.from}44` : 'none',
            }}>
              <div style={{ fontSize: 14, fontWeight: 800, whiteSpace: 'nowrap' }}>{d.l}</div>
              <div style={{ fontSize: 9, opacity: 0.65, fontWeight: 600, marginTop: 1, whiteSpace: 'nowrap' }}>{d.sub}</div>
            </div>
          ))}
        </div>
      </div>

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
            <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600 }}>Date d'envoi</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#fff', marginTop: 1 }}>Lun. 25 mai 2026 · 08:00</div>
          </div>
          <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
        </div>
      )}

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
          <div style={{ flex: 1, fontSize: 14, color: EYESPAY.textSoft, lineHeight: 1.4 }}>
            {contact.n.split(' ')[0]} verra une animation d'ouverture avant de découvrir le montant et ton message.
          </div>
        </div>
      )}

      {/* Recipient summary */}
      <div style={{
        margin: '0 16px 14px', padding: '12px 14px', borderRadius: 14,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <Avatar name={contact.n} size={32} ring={EYESPAY.bgDeep} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Aperçu côté {contact.n.split(' ')[0]}</div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>
            Recevra une carte {tpl.name.toLowerCase()} {tpl.emoji} de {num.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF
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
        color: '#0a1410', fontSize: 14, fontWeight: 800, letterSpacing: 0.3, whiteSpace: 'nowrap',
      }}>
        <span style={{ fontSize: 16 }}>{tpl.emoji}</span>
        Envoyer le cadeau · {num.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF
      </div>
    </div>
  );
}

// ── Gift catalog ────────────────────────────────────────────────
export function ActionGiftCatalog({ accent = EYESPAY.greenBright, contact = { n: 'Adjoua' }, onBack = () => {}, onPickType }) {
  const [cat, setCat] = React.useState('Tous');
  const cats = ['Tous', 'Argent', 'Boutiques', 'Expériences', 'Solidaire'];

  const types = [
    { id: 'egift', cat: 'Argent', name: 'eGift Eyespay', desc: 'Envoie un montant en carte cadeau personnalisée', hue: 330, emoji: '🎁', tag: 'POPULAIRE', stat: 'Instantané · Tous montants' },
    { id: 'voucher', cat: 'Boutiques', name: "Bon d'achat marchand", desc: 'Crédit utilisable chez un commerçant partenaire', hue: 145, emoji: '🛍️', tag: '-10% bonus', stat: '32 boutiques · Cocody' },
    { id: 'recharge', cat: 'Argent', name: 'Recharge mobile', desc: 'Crédit téléphone Orange · MTN · Moov', hue: 30, emoji: '📱', tag: null, stat: 'Dès 500 XOF' },
    { id: 'tontine', cat: 'Argent', name: 'Cagnotte tontine', desc: 'Inscris {name} dans une de tes tontines', hue: 270, emoji: '👥', tag: null, stat: '3 tontines actives' },
    { id: 'meal', cat: 'Expériences', name: 'Bon restaurant', desc: 'Coumba Café · Bara Foods · Le Marché', hue: 15, emoji: '🍽️', tag: null, stat: '8 restaurants partenaires' },
    { id: 'event', cat: 'Expériences', name: 'Pass événement', desc: 'Cinéma, concert, parc — ticket Eyespay', hue: 220, emoji: '🎟️', tag: 'NOUVEAU', stat: '5 événements à venir' },
    { id: 'charity', cat: 'Solidaire', name: 'Don au nom de…', desc: 'Faire un don à une asso au nom de {name}', hue: 200, emoji: '❤️', tag: null, stat: '12 associations vérifiées' },
    { id: 'school', cat: 'Solidaire', name: 'Frais de scolarité', desc: "Payer une partie de la scolarité d'un enfant", hue: 180, emoji: '🎓', tag: null, stat: 'Justificatif requis' },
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
      <div onClick={() => onPickType && onPickType('egift')} style={{
        margin: '0 16px 22px', borderRadius: 24, overflow: 'hidden',
        background: 'linear-gradient(135deg, #f43f5e 0%, #c026d3 60%, #7c3aed 100%)',
        color: '#fff',
        boxShadow: '0 20px 50px rgba(244,63,94,0.40), inset 0 1px 0 rgba(255,255,255,0.30)',
        position: 'relative', cursor: 'pointer',
      }}>
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.30, pointerEvents: 'none',
          backgroundImage: 'radial-gradient(circle at 15% 25%, #fff 1.5px, transparent 2px), radial-gradient(circle at 80% 30%, #fff 1px, transparent 1.5px), radial-gradient(circle at 30% 75%, #fff 2px, transparent 2.5px), radial-gradient(circle at 85% 80%, #fff 1.5px, transparent 2px)',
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
              <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: -0.5, marginTop: 10 }}>{featured.name}</div>
              <div style={{ fontSize: 14, opacity: 0.85, marginTop: 3, maxWidth: 220 }}>
                Carte personnalisée · 6 thèmes · animation surprise
              </div>
            </div>
            <div style={{ fontSize: 42, lineHeight: 1, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.25))' }}>🎁</div>
          </div>
          <div style={{
            marginTop: 16, padding: '8px 12px', borderRadius: 999,
            background: 'rgba(0,0,0,0.22)',
            display: 'inline-flex', alignItems: 'center', gap: 6,
            fontSize: 14, fontWeight: 800,
          }}>
            <span>Commencer</span>
            <Icon d="m9 6 6 6-6 6" size={12} stroke={2.5} />
          </div>
        </div>
      </div>

      {/* Category chips */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
          Types de cadeaux
        </div>
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingLeft: 16, paddingRight: 16, marginLeft: -16, marginRight: -16 }}>
          {cats.map(c => (
            <div key={c} onClick={() => setCat(c)} style={{
              flexShrink: 0, padding: '6px 12px', borderRadius: 999,
              background: cat === c ? `${accent}22` : 'rgba(255,255,255,0.04)',
              border: cat === c ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.08)',
              color: cat === c ? '#fff' : EYESPAY.textSoft,
              fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap', cursor: 'pointer',
            }}>{c}</div>
          ))}
        </div>
      </div>

      {/* Grid of gift types */}
      <div style={{ padding: '0 16px 14px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
        {filtered.map(g => (
          <div key={g.id} onClick={() => onPickType && onPickType(g.id)} style={{
            padding: 14, borderRadius: 18,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
            position: 'relative', overflow: 'hidden', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', gap: 6, minHeight: 156,
          }}>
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
              <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginTop: 4 }}>{g.name}</div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, lineHeight: 1.4, marginTop: 4 }}>
                {g.desc.replace('{name}', firstName)}
              </div>
            </div>
            <div style={{
              position: 'relative', display: 'flex', alignItems: 'center', gap: 4,
              paddingTop: 6, borderTop: '1px solid rgba(255,255,255,0.06)',
            }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: `oklch(0.70 0.20 ${g.hue})`, flexShrink: 0 }} />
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
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
        }}>↺</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Renvoyer le dernier cadeau ?</div>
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
        <div style={{ flex: 1, fontSize: 14, color: EYESPAY.textSoft, lineHeight: 1.4 }}>
          Tous les cadeaux Eyespay sont <strong style={{ color: '#fff' }}>traçables</strong> et peuvent être annulés tant qu'ils ne sont pas ouverts.
        </div>
      </div>
    </div>
  );
}

export default ActionSend;
