import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { EYESPAY, Icon, I, Avatar, fmt, HeroTopo } from '../../shared/index.jsx'
import { api } from '../../services/api.js'
import { NavContext } from '../../ctx.jsx'

// ════════════════════════════════════════════════════════════
// Détail d'une transaction (repris du design eyespay-new-design
// "Transaction Detail.html"), branché aux vraies transactions.
// 3 états : 'cancellable' (INITIE, <1h), 'cancelled' (ANNULE),
// 'expired' (CONFIRME, réglé). L'annulation n'apparaît que pour
// une transaction réellement annulable.
// ════════════════════════════════════════════════════════════

const TX_WINDOW_SEC = 3600 // fenêtre d'annulation 1h

function fmtCountdown(sec) {
  sec = Math.max(0, Math.round(sec))
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function dateLongue(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleString('fr-FR', {
    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  }).replace(',', ' ·')
}
function heure(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
}
function maskPhone(tel) {
  if (!tel) return ''
  const t = tel.replace(/\s/g, '')
  if (t.length < 6) return tel
  return t.slice(0, 6) + ' ••• ' + t.slice(-2)
}

// Convertit l'état backend → état d'affichage du design.
function etatAffichage(tx) {
  if (!tx) return 'expired'
  if (tx.statut === 'ANNULE') return 'cancelled'
  if (tx.annulable) return 'cancellable'
  return 'expired' // CONFIRME (ou INITIE hors fenêtre) = réglé
}

// ─── Hero ─────────────────────────────────────────────────────
function TxHero({ accent, tx, state, secLeft, onBack }) {
  const isCancelled = state === 'cancelled'
  const isExpired = state === 'expired'
  const isCancellable = state === 'cancellable'
  const recu = tx.sens === 'RECU'
  const progress = isCancellable ? 1 - secLeft / TX_WINDOW_SEC : 1
  const RING = 96, STROKE = 4
  const radius = RING / 2 - STROKE
  const circ = 2 * Math.PI * radius

  const heroBg = isCancelled
    ? 'linear-gradient(180deg, #4a1d24 0%, #2a0e12 100%)'
    : isExpired
      ? `linear-gradient(180deg, ${EYESPAY.greenMid} 0%, #0d4a2e 100%)`
      : 'linear-gradient(180deg, #a8650e 0%, #4a2c0a 100%)'

  const statusPill = isCancelled
    ? { bg: 'rgba(251,113,133,0.20)', fg: EYESPAY.rose, label: 'Annulé', dot: EYESPAY.rose }
    : isExpired
      ? (recu
        ? { bg: 'rgba(74,222,128,0.18)', fg: EYESPAY.greenBright, label: 'Reçu', dot: EYESPAY.greenBright }
        : { bg: 'rgba(74,222,128,0.18)', fg: EYESPAY.greenBright, label: 'Effectué', dot: EYESPAY.greenBright })
      : { bg: 'rgba(250,204,21,0.22)', fg: EYESPAY.yellow, label: 'En attente · annulable', dot: EYESPAY.yellow }

  const recipient = tx.contrepartie?.nom || 'Transaction'
  const montantSigne = recu ? `+${fmt(tx.montant)}` : `−${fmt(tx.montant)}`
  const total = tx.montant + tx.frais

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 360, background: heroBg, overflow: 'hidden' }}>
        <HeroTopo accent={isCancelled ? EYESPAY.rose : isExpired ? accent : EYESPAY.yellow} style="topo" />
        <svg width="100%" height="40" viewBox="0 0 402 40" preserveAspectRatio="none" style={{ position: 'absolute', bottom: -1, left: 0 }}>
          <path d="M0 40 Q 201 0 402 40 L 402 40 L 0 40 Z" fill={EYESPAY.bgDeep} />
        </svg>
      </div>

      {/* Top bar */}
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'calc(env(safe-area-inset-top, 44px) + 12px) 22px 0', color: '#fff' }}>
        <div onClick={onBack} style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>{I.back}</div>
        <span style={{ fontSize: 15, fontWeight: 700 }}>Détail</span>
        <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{I.more}</div>
      </div>

      {/* Status pill */}
      <div style={{ position: 'relative', marginTop: 22, display: 'flex', justifyContent: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '6px 12px', borderRadius: 999, background: statusPill.bg, color: statusPill.fg, border: `1px solid ${statusPill.fg}33`, fontSize: 11, fontWeight: 700, letterSpacing: 0.4, textTransform: 'uppercase' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: statusPill.dot, boxShadow: isCancellable ? `0 0 8px ${statusPill.dot}` : 'none' }} />
          {statusPill.label}
        </div>
      </div>

      {/* Avatar + ring */}
      <div style={{ position: 'relative', marginTop: 14, display: 'flex', justifyContent: 'center' }}>
        <div style={{ position: 'relative', width: RING, height: RING }}>
          {isCancellable && (
            <svg width={RING} height={RING} style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
              <circle cx={RING / 2} cy={RING / 2} r={radius} stroke="rgba(255,255,255,0.12)" strokeWidth={STROKE} fill="none" />
              <circle cx={RING / 2} cy={RING / 2} r={radius} stroke={EYESPAY.yellow} strokeWidth={STROKE} fill="none" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * progress} style={{ transition: 'stroke-dashoffset 0.9s linear' }} />
            </svg>
          )}
          {!isCancellable && (
            <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `${STROKE}px solid ${isCancelled ? EYESPAY.rose + '55' : accent + '66'}` }} />
          )}
          <div style={{ position: 'absolute', inset: STROKE + 4, borderRadius: '50%', overflow: 'hidden' }}>
            <Avatar name={recipient} size={RING - (STROKE + 4) * 2} ring="transparent" />
          </div>
          <div style={{ position: 'absolute', bottom: -2, right: -2, width: 30, height: 30, borderRadius: '50%', background: isCancelled ? EYESPAY.rose : isExpired ? EYESPAY.greenBright : EYESPAY.yellow, display: 'flex', alignItems: 'center', justifyContent: 'center', color: isCancelled ? '#fff' : '#1a1006', border: `3px solid ${isCancelled ? '#2a0e12' : isExpired ? '#0d4a2e' : '#4a2c0a'}`, boxShadow: '0 4px 10px rgba(0,0,0,0.40)' }}>
            {isCancelled
              ? <Icon d="M6 6 18 18M18 6 6 18" size={14} stroke={2.6} />
              : <Icon d={recu ? 'M17 7 7 17M9 17h8v-8' : 'm7 17 10-10M9 7h8v8'} size={14} stroke={2.6} />}
          </div>
        </div>
      </div>

      {/* Nom */}
      <div style={{ position: 'relative', marginTop: 14, textAlign: 'center', color: '#fff' }}>
        <div style={{ fontSize: 11, opacity: 0.65, fontWeight: 600, letterSpacing: 0.6, textTransform: 'uppercase' }}>
          {recu ? 'Reçu de' : tx.type === 'PAIEMENT' ? 'Paiement à' : 'Envoi à'}
        </div>
        <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: -0.3, marginTop: 3 }}>{recipient}</div>
        {tx.contrepartie?.telephone && (
          <div style={{ fontSize: 11, opacity: 0.55, marginTop: 2, fontFamily: 'JetBrains Mono, monospace' }}>{maskPhone(tx.contrepartie.telephone)}</div>
        )}
      </div>

      {/* Montant */}
      <div style={{ position: 'relative', marginTop: 16, textAlign: 'center', color: '#fff' }}>
        <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1.8, lineHeight: 1, textDecoration: isCancelled ? 'line-through' : 'none', textDecorationColor: 'rgba(255,255,255,0.45)', textDecorationThickness: 3 }}>
          {montantSigne}<span style={{ fontSize: 20, opacity: 0.7, fontWeight: 700 }}> XOF</span>
        </div>
        <div style={{ marginTop: 6, fontSize: 12, color: 'rgba(255,255,255,0.70)', fontWeight: 600 }}>
          {isCancelled
            ? `+${fmt(total)} XOF remboursés sur ton solde`
            : recu
              ? 'Crédité sur ton solde'
              : `Frais ${fmt(tx.frais)} XOF · Total ${fmt(total)} XOF`}
        </div>
      </div>

      <div style={{ height: 30 }} />
    </div>
  )
}

// ─── Bandeau état / annulation ────────────────────────────────
function CancelCTA({ tx, state, secLeft, onCancel, cancelling }) {
  if (state === 'cancelled') {
    return (
      <div style={{ margin: '0 22px 14px', padding: '14px 16px', borderRadius: 18, background: 'rgba(251,113,133,0.08)', border: '1px solid rgba(251,113,133,0.22)', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(251,113,133,0.18)', color: EYESPAY.rose, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon d="M6 6 18 18M18 6 6 18" size={18} stroke={2.4} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>Transaction annulée</div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 1 }}>Annulée le {dateLongue(tx.date)} — Le destinataire n'a rien reçu.</div>
        </div>
      </div>
    )
  }
  if (state === 'expired') {
    const recu = tx.sens === 'RECU'
    return (
      <div style={{ margin: '0 22px 14px', padding: '14px 16px', borderRadius: 18, background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.20)', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(74,222,128,0.16)', color: EYESPAY.greenBright, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon d="M5 12 10 17 19 7" size={18} stroke={2.8} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{recu ? 'Reçu et confirmé' : 'Paiement confirmé'}</div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 1 }}>Transaction réglée et définitive.</div>
        </div>
      </div>
    )
  }

  // Cancellable
  const progress = 1 - secLeft / TX_WINDOW_SEC
  const RING = 56, STROKE = 3
  const radius = RING / 2 - STROKE
  const circ = 2 * Math.PI * radius
  const limite = new Date(new Date(tx.date).getTime() + TX_WINDOW_SEC * 1000)

  return (
    <div style={{ margin: '0 22px 14px', padding: 14, borderRadius: 22, background: 'linear-gradient(135deg, rgba(250,204,21,0.10), rgba(250,204,21,0.04))', border: '1px solid rgba(250,204,21,0.30)', display: 'flex', alignItems: 'center', gap: 14, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -40, right: -40, width: 140, height: 140, borderRadius: '50%', background: 'radial-gradient(circle, rgba(250,204,21,0.18) 0%, transparent 70%)' }} />
      <div style={{ position: 'relative', width: RING, height: RING, flexShrink: 0 }}>
        <svg width={RING} height={RING} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={RING / 2} cy={RING / 2} r={radius} stroke="rgba(255,255,255,0.10)" strokeWidth={STROKE} fill="none" />
          <circle cx={RING / 2} cy={RING / 2} r={radius} stroke={EYESPAY.yellow} strokeWidth={STROKE} fill="none" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * progress} style={{ transition: 'stroke-dashoffset 0.9s linear' }} />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800, color: EYESPAY.yellow, fontFamily: 'JetBrains Mono, monospace', letterSpacing: -0.4 }}>{fmtCountdown(secLeft)}</div>
      </div>
      <div style={{ flex: 1, position: 'relative' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>Tu peux encore annuler</div>
        <div style={{ fontSize: 11, color: EYESPAY.textSoft, marginTop: 2, lineHeight: 1.35 }}>
          Annulation gratuite jusqu'à <strong style={{ color: '#fff' }}>{heure(limite)}</strong>. Après, les fonds sont définitivement crédités.
        </div>
      </div>
      <div onClick={cancelling ? undefined : onCancel} style={{ padding: '10px 16px', borderRadius: 14, background: `linear-gradient(135deg, ${EYESPAY.yellow}, #f59e0b)`, color: '#3a2308', fontSize: 12, fontWeight: 800, boxShadow: '0 6px 16px rgba(250,204,21,0.35)', cursor: cancelling ? 'default' : 'pointer', position: 'relative', display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0, opacity: cancelling ? 0.6 : 1 }}>
        <Icon d="M6 6 18 18M18 6 6 18" size={14} stroke={2.6} />
        {cancelling ? '…' : 'Annuler'}
      </div>
    </div>
  )
}

// ─── Timeline ─────────────────────────────────────────────────
function TxTimeline({ tx, state }) {
  const d0 = heure(tx.date)
  const limite = heure(new Date(new Date(tx.date).getTime() + TX_WINDOW_SEC * 1000))
  const recu = tx.sens === 'RECU'
  const steps = state === 'cancelled'
    ? [
      { t: recu ? 'Réception initiée' : 'Envoi initié', d: dateLongue(tx.date), done: true, tone: 'green' },
      { t: 'Annulation demandée', d: dateLongue(tx.date), done: true, tone: 'rose' },
      { t: 'Remboursement crédité', d: dateLongue(tx.date), done: true, tone: 'rose' },
    ]
    : state === 'expired'
      ? [
        { t: recu ? 'Réception initiée' : 'Envoi initié', d: dateLongue(tx.date), done: true, tone: 'green' },
        { t: "Fenêtre d'annulation", d: `Expirée à ${limite}`, done: true, tone: 'muted' },
        { t: recu ? 'Crédité sur ton solde' : 'Crédité au destinataire', d: dateLongue(tx.date), done: true, tone: 'green' },
      ]
      : [
        { t: 'Envoi initié', d: `Aujourd'hui · ${d0}`, done: true, tone: 'green' },
        { t: "Fenêtre d'annulation", d: `Active jusqu'à ${limite}`, done: false, tone: 'yellow' },
        { t: 'Crédit définitif', d: `Prévu à ${limite}`, done: false, tone: 'muted' },
      ]

  const toneColor = (t) => t === 'green' ? EYESPAY.greenBright : t === 'rose' ? EYESPAY.rose : t === 'yellow' ? EYESPAY.yellow : EYESPAY.textMuted

  return (
    <div style={{ margin: '0 22px 14px', padding: 18, borderRadius: 22, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: EYESPAY.textSoft, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 14 }}>Suivi</div>
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ position: 'absolute', left: 11, top: 12, bottom: 12, width: 1.5, background: 'rgba(255,255,255,0.08)' }} />
        {steps.map((s, i) => {
          const c = toneColor(s.tone)
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, position: 'relative' }}>
              <div style={{ width: 22, height: 22, borderRadius: '50%', background: s.done ? c : 'rgba(255,255,255,0.04)', color: s.done ? (s.tone === 'yellow' ? '#3a2308' : s.tone === 'rose' ? '#fff' : '#06231a') : c, border: !s.done ? `1.5px solid ${c}66` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 800, flexShrink: 0, position: 'relative', zIndex: 1, boxShadow: !s.done && s.tone === 'yellow' ? `0 0 10px ${c}55` : 'none' }}>
                {s.done
                  ? (s.tone === 'rose'
                    ? <Icon d="M6 6 18 18M18 6 6 18" size={10} stroke={3} />
                    : <Icon d="M5 12 10 17 19 7" size={11} stroke={3} />)
                  : <span style={{ width: 6, height: 6, borderRadius: '50%', background: c, animation: s.tone === 'yellow' ? 'eyespayPulse 1.6s ease-out infinite' : 'none' }} />}
              </div>
              <div style={{ flex: 1, paddingTop: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: s.done || s.tone === 'yellow' ? '#fff' : EYESPAY.textMuted }}>{s.t}</div>
                <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 1 }}>{s.d}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── Reçu ticket ──────────────────────────────────────────────
function TxReceipt({ accent, tx, state }) {
  const isCancelled = state === 'cancelled'
  const total = tx.montant + tx.frais
  const methode = 'Solde Eyespay'
  return (
    <div style={{ margin: '0 22px 14px', padding: 18, borderRadius: 22, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '50%', left: -10, width: 20, height: 20, borderRadius: '50%', background: EYESPAY.bgDeep, transform: 'translateY(-50%)', border: '1px solid rgba(255,255,255,0.06)' }} />
      <div style={{ position: 'absolute', top: '50%', right: -10, width: 20, height: 20, borderRadius: '50%', background: EYESPAY.bgDeep, transform: 'translateY(-50%)', border: '1px solid rgba(255,255,255,0.06)' }} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12, color: EYESPAY.textSoft }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Référence</span>
          <span style={{ color: '#fff', fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>{tx.reference}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Date</span><span style={{ color: '#fff', fontWeight: 600 }}>{dateLongue(tx.date)}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Méthode</span><span style={{ color: '#fff', fontWeight: 600 }}>{methode}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Type</span><span style={{ color: '#fff', fontWeight: 600 }}>{tx.type === 'PAIEMENT' ? 'Paiement boutique' : 'Envoi à un proche'}</span>
        </div>
      </div>

      <div style={{ margin: '14px -10px', borderTop: '1px dashed rgba(255,255,255,0.10)' }} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12, color: EYESPAY.textSoft }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Montant</span><span style={{ color: '#fff', fontWeight: 600 }}>{fmt(tx.montant)} XOF</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Frais Eyespay</span><span style={{ color: '#fff', fontWeight: 600 }}>{fmt(tx.frais)} XOF</span>
        </div>
        {isCancelled && (
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Remboursement</span><span style={{ color: EYESPAY.greenBright, fontWeight: 700 }}>+{fmt(total)} XOF</span>
          </div>
        )}
        <div style={{ paddingTop: 8, borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ color: '#fff', fontWeight: 700 }}>{tx.sens === 'RECU' ? 'Net crédité' : isCancelled ? 'Net débité' : 'Total débité'}</span>
          <span style={{ color: isCancelled ? EYESPAY.textMuted : accent, fontSize: 17, fontWeight: 800, textDecoration: isCancelled ? 'line-through' : 'none' }}>
            {isCancelled ? '0 XOF' : `${fmt(tx.sens === 'RECU' ? tx.montant : total)} XOF`}
          </span>
        </div>
      </div>
    </div>
  )
}

// ─── Bénéficiaire ─────────────────────────────────────────────
function BeneficiaryCard({ accent, tx }) {
  if (!tx.contrepartie) return null
  const recu = tx.sens === 'RECU'
  return (
    <div style={{ margin: '0 22px 14px', padding: 14, borderRadius: 20, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 12 }}>
      <Avatar name={tx.contrepartie.nom} size={42} ring={EYESPAY.bgDeep} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{tx.contrepartie.nom}</div>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 1 }}>{recu ? 'Expéditeur' : 'Bénéficiaire'}</div>
      </div>
    </div>
  )
}

// ─── Actions ──────────────────────────────────────────────────
function TxActions({ tx, state, navigate }) {
  const isCancelled = state === 'cancelled'
  const recu = tx.sens === 'RECU'
  return (
    <div style={{ margin: '0 22px 14px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 10 }}>
        {[
          { icon: <Icon d="M12 5v14M5 12h14" size={18} />, label: recu ? 'Renvoyer' : 'Refaire', onClick: () => navigate('/send') },
          { icon: <Icon d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" size={18} />, label: 'Reçu PDF', onClick: () => {} },
          { icon: <Icon d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13" size={18} />, label: 'Partager', onClick: () => {} },
        ].map((a, i) => (
          <div key={i} onClick={a.onClick} style={{ padding: '14px 8px 12px', borderRadius: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, color: '#fff', cursor: 'pointer' }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>{a.icon}</div>
            <div style={{ fontSize: 11, fontWeight: 600 }}>{a.label}</div>
          </div>
        ))}
      </div>

      {!isCancelled && (
        <div style={{ padding: '13px 14px', borderRadius: 16, background: 'rgba(251,113,133,0.06)', border: '1px solid rgba(251,113,133,0.18)', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: 'rgba(251,113,133,0.15)', color: EYESPAY.rose, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon d="M12 9v4M12 17h.01M10.3 3.86 1.82 18a2 2 0 0 0 1.7 3h16.96a2 2 0 0 0 1.7-3L13.7 3.86a2 2 0 0 0-3.4 0z" size={16} stroke={2} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: EYESPAY.rose }}>Signaler un problème</div>
            <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 1 }}>Fraude, montant incorrect, mauvais destinataire…</div>
          </div>
          {I.chev}
        </div>
      )}
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────
export default function TransactionDetail() {
  const navigate = useNavigate()
  const { id } = useParams()
  const accent = EYESPAY.greenBright
  const [tx, setTx] = React.useState(null)
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState('')
  const [cancelling, setCancelling] = React.useState(false)
  const scrollRef = React.useRef(null)
  const [scrolled, setScrolled] = React.useState(false)
  const [, force] = React.useReducer((x) => x + 1, 0)
  const { setHideNav } = React.useContext(NavContext)

  // Plein écran : masque la barre de navigation globale.
  React.useEffect(() => {
    setHideNav(true)
    return () => setHideNav(false)
  }, [setHideNav])

  React.useEffect(() => {
    let vivant = true
    api.getTransactionDetail(id)
      .then((t) => { if (vivant) setTx(t) })
      .catch((e) => { if (vivant) setError(e.message || 'Transaction introuvable') })
      .finally(() => { if (vivant) setLoading(false) })
    return () => { vivant = false }
  }, [id])

  const state = etatAffichage(tx)

  // Compte à rebours vivant si annulable.
  React.useEffect(() => {
    if (state !== 'cancellable') return
    const t = setInterval(force, 1000)
    return () => clearInterval(t)
  }, [state])

  React.useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const h = () => setScrolled(el.scrollTop > 8)
    el.addEventListener('scroll', h, { passive: true })
    return () => el.removeEventListener('scroll', h)
  }, [])

  const secLeft = tx && tx.annulable
    ? Math.max(0, Math.round((new Date(tx.date).getTime() + TX_WINDOW_SEC * 1000 - Date.now()) / 1000))
    : 0

  const annuler = async () => {
    if (!tx || cancelling) return
    setCancelling(true)
    try {
      await api.annulerTransaction(tx.id)
      const maj = await api.getTransactionDetail(id)
      setTx(maj)
    } catch (e) {
      setError(e.message || "Échec de l'annulation")
    } finally {
      setCancelling(false)
    }
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: EYESPAY.bgDeep, color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', overflow: 'hidden' }}>
      <style>{`@keyframes eyespayPulse {0%{transform:scale(1);opacity:1}70%{transform:scale(2.2);opacity:0}100%{transform:scale(2.2);opacity:0}} .tx-scroll::-webkit-scrollbar{display:none} .tx-scroll{scrollbar-width:none}`}</style>

      {loading ? (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: EYESPAY.textMuted }}>Chargement…</div>
      ) : error ? (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 30, textAlign: 'center' }}>
          <div style={{ color: EYESPAY.rose, fontSize: 14, fontWeight: 600 }}>{error}</div>
          <button onClick={() => navigate(-1)} style={{ padding: '12px 22px', borderRadius: 14, border: 'none', background: accent, color: '#06231a', fontWeight: 800, cursor: 'pointer' }}>Retour</button>
        </div>
      ) : (
        <>
          <div ref={scrollRef} className="tx-scroll" style={{ position: 'absolute', inset: 0, overflow: 'auto', overflowX: 'hidden', paddingBottom: 'calc(120px + env(safe-area-inset-bottom, 0px))' }}>
            <TxHero accent={accent} tx={tx} state={state} secLeft={secLeft} onBack={() => navigate(-1)} />
            <CancelCTA tx={tx} state={state} secLeft={secLeft} onCancel={annuler} cancelling={cancelling} />
            <TxTimeline tx={tx} state={state} />
            <TxReceipt accent={accent} tx={tx} state={state} />
            <BeneficiaryCard accent={accent} tx={tx} />
            <TxActions tx={tx} state={state} navigate={navigate} />
            <div style={{ margin: '4px 22px 0', padding: '12px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)', fontSize: 10.5, lineHeight: 1.5, color: EYESPAY.textMuted, textAlign: 'center' }}>
              Toute transaction Eyespay peut être annulée gratuitement dans l'heure qui suit l'envoi, tant que le destinataire ne l'a pas encore retirée.
            </div>
          </div>

          {/* Scrim sous la status bar */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 54, zIndex: 5, background: 'linear-gradient(180deg, rgba(5,10,8,0.78) 55%, rgba(5,10,8,0) 100%)', backdropFilter: 'blur(20px) saturate(150%)', pointerEvents: 'none', opacity: scrolled ? 1 : 0, transition: 'opacity 0.18s ease-out' }} />

          {/* Dock retour */}
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 'calc(24px + env(safe-area-inset-bottom, 0px))', display: 'flex', justifyContent: 'center', zIndex: 100, pointerEvents: 'none' }}>
            <div onClick={() => navigate('/wallet')} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 18px 8px 8px', borderRadius: 999, background: 'rgba(15, 26, 20, 0.78)', backdropFilter: 'blur(24px) saturate(160%)', border: '1px solid rgba(255,255,255,0.10)', boxShadow: '0 16px 40px rgba(0,0,0,0.50), inset 0 1px 0 rgba(255,255,255,0.10)', pointerEvents: 'auto', cursor: 'pointer' }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#fff', color: '#0a1410', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 4px 12px ${accent}44` }}>{I.home}</div>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#fff', letterSpacing: 0.2 }}>Retour à l'historique</span>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
