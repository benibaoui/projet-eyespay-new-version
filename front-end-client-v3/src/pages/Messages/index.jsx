import React from 'react'
import { EYESPAY, Icon, I, Avatar } from '../../shared/index.jsx'
import { ConversationV3Plus } from '../Conversation/index.jsx'
import { api, getSession } from '../../services/api.js'
import { usePresence } from '../../services/presence.js'
import { useSwipeBack } from '../../services/useSwipeBack.js'
import { useChatSocket } from '../../services/chat.js'

// ── Helpers date conversation ─────────────────────────────────
function fmtConvTime(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  const now = new Date()
  const diff = Math.floor((now - d) / 86400000)
  if (diff === 0) return d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
  if (diff === 1) return 'Hier'
  if (diff < 7)  return d.toLocaleDateString('fr-FR', { weekday: 'short' })
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
}

function mapLastMsg(msg, myId) {
  const isMine = msg.expediteurId === myId
  switch (msg.type) {
    case 'PAIEMENT_ENVOYE': return isMine
      ? { kind:'payment_sent',     amount: Number(msg.montant) }
      : { kind:'payment_received', amount: Number(msg.montant) }
    case 'DEMANDE_ARGENT':  return { kind:'request', amount: Number(msg.montant) }
    case 'VOCAL':           return { kind:'voice', dur:'—', mine: isMine }
    default:                return { kind:'text', text: msg.contenu || '…', mine: isMine }
  }
}

// ── Small icon helpers specific to messages ──────────────────
const MI = {
  edit:   <Icon d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />,
  check2: <Icon d="m6 12 4 4 12-14M2 12l4 4" />,
  check:  <Icon d="m5 12 5 5 9-12" />,
  mic:    <Icon d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM19 11a7 7 0 0 1-14 0M12 18v3M9 21h6" />,
  smile:  <Icon d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />,
  phone:  <Icon d="M22 17a2 2 0 0 1-2 2c-9 0-17-8-17-17a2 2 0 0 1 2-2h3l2 5-2 1a11 11 0 0 0 6 6l1-2 5 2v5z" />,
  video:  <Icon d="M23 7l-7 5 7 5V7zM2 5h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />,
  request:<Icon d="M3 7h18v10H3zM3 11h18M8 15h4" />,
  copy:   <Icon d="M8 4h11a2 2 0 0 1 2 2v11M4 8v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z" />,
}

// ── Payment bubble (exported for Conversation use) ───────────
export function PaymentBubble({ msg, accent }) {
  const mine = msg.from === 'me'
  const sent = msg.kind === 'payment_sent'
  const color = sent ? EYESPAY.rose : accent
  return (
    <div style={{
      display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start',
      marginBottom: 6, marginTop: 6,
    }}>
      <div style={{ maxWidth: '80%', display: 'flex', flexDirection: 'column', alignItems: mine ? 'flex-end' : 'flex-start', gap: 4 }}>
        <div style={{
          padding: 14, borderRadius: 20,
          background: 'linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))',
          border: `1px solid ${color}40`,
          boxShadow: `0 0 24px ${color}1f`,
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%',
            background: `radial-gradient(circle, ${color}33 0%, transparent 70%)`,
          }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8, position: 'relative' }}>
            <div style={{
              width: 22, height: 22, borderRadius: 7,
              background: `${color}26`, color,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {sent ? I.arrowUR : I.arrowDL}
            </div>
            <span style={{ fontSize: 10, fontWeight: 700, color, textTransform: 'uppercase', letterSpacing: 0.8 }}>
              {sent ? 'Paiement envoyé' : 'Paiement reçu'}
            </span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#fff', letterSpacing: -0.6, lineHeight: 1, position: 'relative' }}>
            {sent ? '-' : '+'}{msg.amount.toLocaleString('fr-FR').replace(/ /g, ' ')}
            <span style={{ fontSize: 11, opacity: 0.55, fontWeight: 700, marginLeft: 4 }}>XOF</span>
          </div>
          {msg.note && (
            <div style={{ fontSize: 11, color: EYESPAY.textSoft, marginTop: 6, fontStyle: 'italic', position: 'relative' }}>
              "{msg.note}"
            </div>
          )}
          <div style={{
            marginTop: 10, paddingTop: 8, borderTop: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 9, color: EYESPAY.textMuted, fontFamily: 'JetBrains Mono, monospace' }}>
              <span>Réf · {msg.ref || 'EYP-—'}</span>
              <span style={{ color: EYESPAY.textMuted }}>{MI.copy}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: accent, boxShadow: `0 0 6px ${accent}` }} />
              <span style={{ fontSize: 9, fontWeight: 700, color: accent }}>Confirmé</span>
            </div>
          </div>
        </div>
        <span style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 600, padding: '0 4px' }}>{msg.time}</span>
      </div>
    </div>
  )
}

// ── Request bubble (exported for Conversation use) ───────────
export function RequestBubble({ msg, accent }) {
  const mine = msg.from === 'me'
  return (
    <div style={{
      display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start',
      marginBottom: 6, marginTop: 6,
    }}>
      <div style={{ maxWidth: '82%', display: 'flex', flexDirection: 'column', alignItems: mine ? 'flex-end' : 'flex-start', gap: 4 }}>
        <div style={{
          borderRadius: 22, overflow: 'hidden',
          background: 'linear-gradient(135deg, rgba(250,204,21,0.10), rgba(250,204,21,0.02))',
          border: '1px solid rgba(250,204,21,0.35)',
          boxShadow: '0 0 22px rgba(250,204,21,0.10)',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute', top: -20, right: -20, width: 90, height: 90, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(250,204,21,0.30) 0%, transparent 70%)',
          }} />
          <div style={{ padding: '14px 16px 10px', position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
              <div style={{
                width: 22, height: 22, borderRadius: 7,
                background: 'rgba(250,204,21,0.20)', color: EYESPAY.yellow,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{MI.request}</div>
              <span style={{ fontSize: 10, fontWeight: 700, color: EYESPAY.yellow, textTransform: 'uppercase', letterSpacing: 0.8 }}>
                Demande d'argent
              </span>
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: -0.6, lineHeight: 1 }}>
              {msg.amount.toLocaleString('fr-FR').replace(/ /g, ' ')}
              <span style={{ fontSize: 14, opacity: 0.55, fontWeight: 700, marginLeft: 4 }}>XOF</span>
            </div>
            {msg.note && (
              <div style={{ fontSize: 14, color: EYESPAY.textSoft, marginTop: 6, fontStyle: 'italic' }}>
                "{msg.note}"
              </div>
            )}
            {msg.status === 'confirmed' && (
              <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 5 }}>
                <span style={{ color: accent }}>{MI.check2}</span>
                <span style={{ fontSize: 10, fontWeight: 700, color: accent }}>Payé</span>
              </div>
            )}
          </div>
          {!mine && msg.status !== 'confirmed' && (
            <div style={{ display: 'flex', borderTop: '1px solid rgba(250,204,21,0.20)' }}>
              <div className="clickable-action" style={{
                flex: 1, padding: '10px 0', textAlign: 'center',
                fontSize: 14, fontWeight: 700, color: EYESPAY.textSoft,
                borderRight: '1px solid rgba(250,204,21,0.20)',
                cursor: 'pointer',
              }}>Refuser</div>
              <div className="clickable-action" style={{
                flex: 1.4, padding: '10px 0', textAlign: 'center',
                fontSize: 14, fontWeight: 800, color: EYESPAY.yellow,
                background: 'rgba(250,204,21,0.10)',
                cursor: 'pointer',
              }}>Payer {msg.amount.toLocaleString('fr-FR').replace(/ /g, ' ')}</div>
            </div>
          )}
        </div>
        <span style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 600, padding: '0 4px' }}>{msg.time}</span>
      </div>
    </div>
  )
}

// ── Chat input bar (exported) ────────────────────────────────
export function ChatInputBar({ accent }) {
  return (
    <div style={{
      padding: '10px 14px 24px',
      background: 'rgba(10,26,19,0.92)',
      backdropFilter: 'blur(20px) saturate(160%)',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      display: 'flex', alignItems: 'center', gap: 8,
    }}>
      <div className="clickable-action" style={{
        width: 40, height: 40, borderRadius: 14,
        background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
        color: '#06231a',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: `0 4px 12px ${accent}40`,
        flexShrink: 0,
        cursor: 'pointer',
      }}>{I.plus}</div>
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', gap: 8,
        padding: '8px 14px', borderRadius: 999,
        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
      }}>
        <span style={{ flex: 1, color: EYESPAY.textMuted, fontSize: 14 }}>Message…</span>
        <span className="clickable-action" style={{ color: EYESPAY.textSoft, cursor: 'pointer' }}>{MI.smile}</span>
      </div>
      <div className="clickable-action" style={{
        width: 40, height: 40, borderRadius: 14,
        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
        color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
        cursor: 'pointer',
      }}>{MI.mic}</div>
    </div>
  )
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  Briques de mise en page (équivalents app des helpers journey) ║
// ╚══════════════════════════════════════════════════════════════╝

// Cadre plein écran d'une page Messages (remplace JScreen)
function MScreen({ children }) {
  return (
    <div style={{
      width: '100%', minHeight: '100%',
      background: EYESPAY.bgDeep,
      color: '#fff',
      fontFamily: 'Inter, system-ui, sans-serif',
      position: 'relative',
      paddingTop: 'env(safe-area-inset-top, 0px)',
      paddingBottom: 'calc(110px + env(safe-area-inset-bottom, 0px))',
    }}>
      {children}
    </div>
  )
}

// Barre de titre (remplace JTopBar)
function MTopBar({ title, action, onAction }) {
  return (
    <div style={{
      padding: '14px 16px 0',
      display: 'flex', alignItems: 'center', gap: 10, color: '#fff',
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 17, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>
          {title}
        </div>
      </div>
      {action && (
        <div onClick={onAction} className="clickable-action" style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
          flexShrink: 0, cursor: 'pointer',
        }}>{action}</div>
      )}
    </div>
  )
}

// En-tête de section (remplace JSection)
function MSection({ eyebrow, title, action, accent, children, mt = 18, px = 16 }) {
  return (
    <div style={{ marginTop: mt, padding: `0 ${px}px` }}>
      {(title || eyebrow) && (
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 10,
        }}>
          <div>
            {eyebrow && <div style={{
              fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8,
            }}>{eyebrow}</div>}
            {title && <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginTop: 2 }}>{title}</div>}
          </div>
          {action && <span style={{ fontSize: 11, color: accent, fontWeight: 700 }}>{action}</span>}
        </div>
      )}
      {children}
    </div>
  )
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  MAQUETTE 1 — Messages · Vide (nouvel utilisateur, 0 conv.)   ║
// ╚══════════════════════════════════════════════════════════════╝
function MessagesEmpty({ accent, onStart }) {
  const suggested = [
    { n: 'Adjoua K', online: true },
    { n: 'Moussa B', online: true },
    { n: 'Awa S' },
    { n: 'Kouamé Adjoua' },
    { n: 'Bilal C', online: true },
    { n: 'Coumba D' },
  ]
  return (
    <MScreen>
      <MTopBar
        title="Messages"
        action={<Icon d="M22 11.5A8.4 8.4 0 0 1 13.6 20 8.4 8.4 0 0 1 5 11.6 8.4 8.4 0 0 1 13.4 3 8.4 8.4 0 0 1 22 11.4z" size={16} />}
      />

      {/* Fanned bubble preview (Dribbble-inspired hero) */}
      <div style={{
        position: 'relative', height: 220, margin: '14px 0 0',
        display: 'flex', justifyContent: 'center', alignItems: 'center',
      }}>
        {/* radial glow */}
        <div style={{
          position: 'absolute', inset: '20% 18%', borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
          filter: 'blur(20px)',
        }} />

        {/* left bubble — payment */}
        <div style={{
          position: 'absolute', left: 24, top: 40,
          padding: '10px 12px', borderRadius: '18px 18px 18px 6px',
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          backdropFilter: 'blur(10px)',
          transform: 'rotate(-6deg)',
          boxShadow: '0 14px 28px rgba(0,0,0,0.30)',
          maxWidth: 150,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
            <div style={{
              width: 18, height: 18, borderRadius: 6,
              background: `${accent}33`, color: accent,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}><Icon d="M17 7 7 17M15 17H7v-8" size={11} stroke={2.4} /></div>
            <span style={{ fontSize: 8, fontWeight: 800, color: accent, textTransform: 'uppercase', letterSpacing: 0.6 }}>
              Reçu
            </span>
          </div>
          <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', letterSpacing: -0.4 }}>
            +15 000 <span style={{ fontSize: 9, opacity: 0.55 }}>XOF</span>
          </div>
        </div>

        {/* right bubble — text */}
        <div style={{
          position: 'absolute', right: 26, top: 26,
          padding: '9px 13px', borderRadius: '18px 18px 6px 18px',
          background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          color: '#06231a',
          transform: 'rotate(7deg)',
          boxShadow: `0 14px 28px ${accent}55`,
          fontSize: 11, fontWeight: 700, maxWidth: 130, lineHeight: 1.3,
        }}>
          Salut ! 👋
        </div>

        {/* bottom bubble — request */}
        <div style={{
          position: 'absolute', right: 60, bottom: 18,
          padding: '8px 12px', borderRadius: 14,
          background: 'rgba(250,204,21,0.10)', border: '1px solid rgba(250,204,21,0.40)',
          transform: 'rotate(-3deg)',
          boxShadow: '0 10px 24px rgba(250,204,21,0.18)',
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <div style={{
            width: 18, height: 18, borderRadius: 6,
            background: 'rgba(250,204,21,0.22)', color: EYESPAY.yellow,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 10, fontWeight: 800,
          }}>⊞</div>
          <div>
            <div style={{ fontSize: 8, fontWeight: 800, color: EYESPAY.yellow, textTransform: 'uppercase', letterSpacing: 0.4 }}>
              Demande
            </div>
            <div style={{ fontSize: 11, fontWeight: 800, color: '#fff' }}>5 000 XOF</div>
          </div>
        </div>

        {/* center — illustrated speech bubble */}
        <div style={{
          width: 92, height: 92, borderRadius: 28,
          background: `linear-gradient(135deg, ${accent}33, rgba(255,255,255,0.04))`,
          border: `1px solid ${accent}55`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 18px 40px ${accent}40, inset 0 1px 0 rgba(255,255,255,0.18)`,
          position: 'relative',
          transform: 'rotate(2deg)',
        }}>
          <Icon d="M8 12h.01M12 12h.01M16 12h.01M21 12a8 8 0 0 1-8 8H4l3-3a8 8 0 0 1 14-5z" size={38} stroke={1.6} style={{ color: accent }} />
          <div style={{
            position: 'absolute', top: -6, right: -6,
            width: 22, height: 22, borderRadius: '50%',
            background: EYESPAY.yellow, color: '#3a2308',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 10, fontWeight: 900,
            boxShadow: '0 4px 10px rgba(250,204,21,0.50)',
          }}>!</div>
        </div>
      </div>

      {/* Title + CTA */}
      <div style={{ padding: '4px 22px 0', textAlign: 'center' }}>
        <div style={{ fontSize: 10, fontWeight: 800, color: accent, textTransform: 'uppercase', letterSpacing: 0.8 }}>
          0 conversation
        </div>
        <div style={{ marginTop: 6, fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.5, maxWidth: 280, margin: '6px auto 0', lineHeight: 1.2 }}>
          Lance la conversation.
          <br /><span style={{ color: accent }}>Et le paiement avec.</span>
        </div>
        <div style={{ marginTop: 8, fontSize: 12, color: EYESPAY.textSoft, maxWidth: 280, margin: '8px auto 0', lineHeight: 1.5 }}>
          Discute, envoie et demande de l'argent — tout dans la même bulle.
        </div>
        <div onClick={onStart} className="clickable-action" style={{
          marginTop: 16,
          padding: '13px 18px', borderRadius: 14,
          background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          color: '#06231a', fontWeight: 800, fontSize: 13,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          boxShadow: `0 14px 28px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.30)`,
          maxWidth: 280, margin: '16px auto 0', cursor: 'pointer',
        }}>
          <Icon d="M21 11.5A8.4 8.4 0 0 1 12.6 20 8.4 8.4 0 0 1 4 11.6 8.4 8.4 0 0 1 12.4 3 8.4 8.4 0 0 1 21 11.4zM8 12h.01M12 12h.01M16 12h.01" size={14} />
          Démarrer une discussion
        </div>
      </div>

      {/* Contacts row */}
      <MSection eyebrow="Déjà sur Eyespay" title="Tes contacts" accent={accent} mt={22}
        action={<span>Tout →</span>}>
        <div className="h-scroll" style={{ display: 'flex', gap: 12, overflowX: 'auto', margin: '0 -16px', padding: '2px 16px 4px' }}>
          {suggested.map((c, i) => (
            <div key={i} style={{ flexShrink: 0, textAlign: 'center', width: 68 }}>
              <div style={{ position: 'relative', display: 'inline-block' }}>
                <Avatar name={c.n} size={48} ring={EYESPAY.bgDeep} />
                {c.online && (
                  <div style={{
                    position: 'absolute', bottom: 0, right: 0,
                    width: 12, height: 12, borderRadius: '50%',
                    background: accent, border: `2px solid ${EYESPAY.bgDeep}`,
                    boxShadow: `0 0 6px ${accent}`,
                  }} />
                )}
                <div style={{
                  position: 'absolute', top: -4, right: -4,
                  width: 18, height: 18, borderRadius: '50%',
                  background: `${accent}33`, border: `1.5px solid ${accent}`,
                  color: accent, fontSize: 9, fontWeight: 900,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>E</div>
              </div>
              <div style={{ fontSize: 10, color: EYESPAY.textSoft, marginTop: 6, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {c.n.split(' ')[0]}
              </div>
              <div style={{ fontSize: 8, color: c.online ? accent : EYESPAY.textMuted, marginTop: 1, fontWeight: 600 }}>
                {c.online ? 'En ligne' : 'Hors ligne'}
              </div>
            </div>
          ))}
        </div>
      </MSection>

      {/* Invite reward card */}
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{
          padding: 14, borderRadius: 18, position: 'relative', overflow: 'hidden',
          background: `linear-gradient(135deg, rgba(250,204,21,0.10), rgba(255,255,255,0.02))`,
          border: '1px solid rgba(250,204,21,0.28)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            position: 'absolute', top: -30, right: -30, width: 110, height: 110, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(250,204,21,0.22) 0%, transparent 70%)',
          }} />
          {/* QR-style mini */}
          <div style={{
            width: 54, height: 54, borderRadius: 12,
            background: '#fff', flexShrink: 0,
            display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 2, padding: 5,
            boxShadow: '0 6px 16px rgba(0,0,0,0.30)',
            position: 'relative',
          }}>
            {[1,0,1,0,1, 0,1,1,1,0, 1,0,1,0,1, 0,1,0,1,1, 1,1,1,0,1].map((v, i) => (
              <div key={i} style={{ background: v ? '#0a1410' : 'transparent', borderRadius: 1 }} />
            ))}
          </div>
          <div style={{ flex: 1, minWidth: 0, position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Invite & gagne</span>
              <span style={{
                fontSize: 9, fontWeight: 900, padding: '2px 6px', borderRadius: 999,
                background: EYESPAY.yellow, color: '#3a2308',
              }}>+500 XOF</span>
            </div>
            <div style={{ fontSize: 11, color: EYESPAY.textSoft, marginTop: 2, lineHeight: 1.4 }}>
              Pour chaque ami qui rejoint Eyespay via ton code.
            </div>
          </div>
          <div className="clickable-action" style={{
            padding: '7px 12px', borderRadius: 999,
            background: '#fff', color: '#0a1410',
            fontSize: 11, fontWeight: 800, flexShrink: 0,
            boxShadow: '0 4px 10px rgba(0,0,0,0.25)', cursor: 'pointer',
          }}>Partager</div>
        </div>
      </div>

      <div style={{ height: 24 }} />
    </MScreen>
  )
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  MAQUETTE 2 — Messages · Premier message (1 conversation)     ║
// ╚══════════════════════════════════════════════════════════════╝
function MessagesFirst({ accent, conversations, onSelect, onStart }) {
  const { userId } = getSession()
  const { isOnline, statutOf } = usePresence()
  const conv = conversations[0] || { n: '—', online: false, contactId: null }
  const convEnLigne = isOnline(conv.contactId)

  // Aperçu RÉEL : derniers messages de la vraie conversation avec ce contact.
  const [preview, setPreview] = React.useState(null)
  React.useEffect(() => {
    if (!conv.contactId || !userId) return
    api.getConversation(userId, conv.contactId)
      .then(data => {
        const list = Array.isArray(data) ? data : []
        // On garde les 4 derniers messages pour l'aperçu
        const derniers = list.slice(-4).map(m => {
          const mine = m.expediteurId === userId
          const time = new Date(m.createdAt || m.dateEnvoi)
            .toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
          if (m.type === 'PAIEMENT_ENVOYE')
            return { kind: 'payment', from: mine ? 'me' : 'them', sent: mine, amount: Number(m.montant), time }
          if (m.type === 'DEMANDE_ARGENT')
            return { kind: 'request', from: mine ? 'me' : 'them', amount: Number(m.montant), time }
          if (m.type === 'VOCAL')
            return { kind: 'voice', from: mine ? 'me' : 'them', time }
          return { kind: 'text', from: mine ? 'me' : 'them', text: m.contenu || '…', time }
        })
        setPreview(derniers)
      })
      .catch(() => setPreview([]))
  }, [conv.contactId, userId])

  // Bulle d'aperçu : texte, paiement ou demande — basée sur les vraies données.
  const Bubble = ({ msg }) => {
    const mine = msg.from === 'me'
    if (msg.kind === 'payment') return (
      <div style={{
        alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: '78%',
        padding: 10, borderRadius: mine ? '16px 16px 6px 16px' : '16px 16px 16px 6px',
        background: `linear-gradient(135deg, ${accent}30, ${accent}12)`,
        border: `1px solid ${accent}55`,
        boxShadow: `0 6px 16px ${accent}1f`,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -10, right: -10, width: 50, height: 50, borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
        }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, position: 'relative' }}>
          <div style={{
            width: 18, height: 18, borderRadius: 6,
            background: `${accent}33`, color: accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}><Icon d={msg.sent ? 'M7 17 17 7M9 7h8v8' : 'M17 7 7 17M15 17H7v-8'} size={10} stroke={2.6} /></div>
          <span style={{ fontSize: 8, fontWeight: 800, color: accent, textTransform: 'uppercase', letterSpacing: 0.6 }}>
            {msg.sent ? 'Envoyé' : 'Reçu'}
          </span>
        </div>
        <div style={{ fontSize: 17, fontWeight: 800, color: '#fff', letterSpacing: -0.4, marginTop: 4, position: 'relative' }}>
          {msg.sent ? '−' : '+'}{Number(msg.amount).toLocaleString('fr-FR').replace(/ /g, ' ')} <span style={{ fontSize: 9, opacity: 0.55 }}>XOF</span>
        </div>
        <div style={{ fontSize: 9, color: EYESPAY.textMuted, marginTop: 3, position: 'relative' }}>{msg.time}</div>
      </div>
    )
    if (msg.kind === 'request') return (
      <div style={{
        alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: '78%',
        padding: '9px 12px', borderRadius: 14,
        background: 'rgba(250,204,21,0.10)', border: '1px solid rgba(250,204,21,0.40)',
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <span style={{ fontSize: 13, fontWeight: 800, color: EYESPAY.yellow }}>⊞</span>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>
          Demande {Number(msg.amount).toLocaleString('fr-FR').replace(/ /g, ' ')} XOF
        </span>
      </div>
    )
    if (msg.kind === 'voice') return (
      <div style={{
        alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: '78%',
        padding: '8px 12px', borderRadius: mine ? '16px 16px 6px 16px' : '16px 16px 16px 6px',
        background: mine ? `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})` : 'rgba(255,255,255,0.05)',
        border: mine ? 'none' : '1px solid rgba(255,255,255,0.07)',
        color: mine ? '#06231a' : '#fff', fontSize: 12, fontWeight: 600,
        display: 'flex', alignItems: 'center', gap: 6,
      }}>
        <Icon d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" size={11} /> Message vocal
      </div>
    )
    return (
      <div style={{
        alignSelf: mine ? 'flex-end' : 'flex-start',
        maxWidth: '78%',
        padding: '8px 12px',
        borderRadius: mine ? '16px 16px 6px 16px' : '16px 16px 16px 6px',
        background: mine
          ? `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`
          : 'rgba(255,255,255,0.05)',
        border: mine ? 'none' : '1px solid rgba(255,255,255,0.07)',
        color: mine ? '#06231a' : '#fff',
        fontSize: 12, fontWeight: 500, lineHeight: 1.35,
        boxShadow: mine ? `0 6px 14px ${accent}40` : 'none',
      }}>
        {msg.text}
      </div>
    )
  }

  return (
    <MScreen>
      <MTopBar
        title="Messages"
        action={<Icon d="M22 11.5A8.4 8.4 0 0 1 13.6 20 8.4 8.4 0 0 1 5 11.6 8.4 8.4 0 0 1 13.4 3 8.4 8.4 0 0 1 22 11.4z" size={16} />}
      />

      {/* Celebration banner */}
      <div style={{ padding: '12px 16px 0' }}>
        <div style={{
          padding: '11px 14px', borderRadius: 16, position: 'relative', overflow: 'hidden',
          background: `linear-gradient(135deg, ${accent}26, rgba(250,204,21,0.10))`,
          border: `1px solid ${accent}55`,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          {[14, 80, 230, 290].map(a => (
            <div key={a} style={{
              position: 'absolute', top: '50%', left: '50%',
              width: 3, height: 3, borderRadius: '50%',
              background: EYESPAY.yellow,
              transform: `translate(-50%,-50%) rotate(${a}deg) translateY(-28px)`,
              boxShadow: `0 0 4px ${EYESPAY.yellow}`,
            }} />
          ))}
          <div style={{
            width: 36, height: 36, borderRadius: 12, flexShrink: 0,
            background: `linear-gradient(135deg, ${EYESPAY.yellow}, #f59e0b)`,
            color: '#3a2308',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 6px 14px rgba(250,204,21,0.40)',
          }}>
            <Icon d="m6 9 6 6 6-6M12 3v12M5 21h14" size={18} stroke={2.4} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 9, fontWeight: 900, color: EYESPAY.yellow, textTransform: 'uppercase', letterSpacing: 0.8 }}>
              Trophée débloqué
            </div>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#fff', marginTop: 1 }}>
              Ta 1<sup>re</sup> discussion 🎉
            </div>
          </div>
          <div style={{
            padding: '6px 10px', borderRadius: 999,
            background: 'rgba(0,0,0,0.30)', color: '#fff',
            fontSize: 10, fontWeight: 800,
            border: `1px solid ${accent}66`,
          }}>+50 XP</div>
        </div>
      </div>

      {/* Mini conversation preview — the actual exchange */}
      <MSection eyebrow="Conversation active" title={conv.n} accent={accent}
        action={<span onClick={() => onSelect && onSelect(conv)} style={{ cursor: 'pointer' }}>Ouvrir →</span>}>
        <div onClick={() => onSelect && onSelect(conv)} className="clickable-action" style={{
          padding: 12, borderRadius: 20,
          background: 'rgba(255,255,255,0.025)',
          border: '1px solid rgba(255,255,255,0.06)',
          position: 'relative', cursor: 'pointer',
        }}>
          {/* Header strip with avatar */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 10,
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{ position: 'relative' }}>
              <Avatar name={conv.n} size={32} ring={EYESPAY.bgDeep} />
              {convEnLigne && (
                <div style={{
                  position: 'absolute', bottom: -1, right: -1,
                  width: 10, height: 10, borderRadius: '50%',
                  background: accent, border: `2px solid ${EYESPAY.bgDeep}`,
                }} />
              )}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#fff', display: 'flex', alignItems: 'center', gap: 4 }}>
                {conv.n}
              </div>
              <div style={{ fontSize: 9, color: convEnLigne ? accent : EYESPAY.textMuted, fontWeight: 600 }}>
                {convEnLigne ? 'En ligne' : statutOf(conv.contactId, conv.derniereConnexion)}
              </div>
            </div>
            <div style={{
              fontSize: 8, fontWeight: 900, padding: '3px 7px', borderRadius: 999,
              background: accent, color: '#06231a', letterSpacing: 0.4,
            }}>NOUVEAU</div>
          </div>

          {/* Date pill */}
          <div style={{
            display: 'flex', justifyContent: 'center', padding: '10px 0 6px',
          }}>
            <span style={{
              fontSize: 8, color: EYESPAY.textMuted, fontWeight: 800,
              textTransform: 'uppercase', letterSpacing: 1,
              padding: '3px 8px', borderRadius: 999,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            }}>Aujourd'hui</span>
          </div>

          {/* Bulles — VRAI aperçu des derniers messages de la conversation */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {preview === null ? (
              // Chargement
              [60, 75].map((w, i) => (
                <div key={i} className="shimmer-bg" style={{
                  alignSelf: i % 2 ? 'flex-end' : 'flex-start',
                  height: 30, width: `${w}%`, borderRadius: 14,
                }} />
              ))
            ) : preview.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '12px 0', fontSize: 12, color: EYESPAY.textMuted }}>
                Aucun message pour le moment — appuie pour démarrer.
              </div>
            ) : (
              preview.map((m, i) => <Bubble key={i} msg={m} />)
            )}
          </div>
        </div>
      </MSection>

      {/* Hint card */}
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{
          padding: '11px 14px', borderRadius: 14,
          background: 'rgba(96,165,250,0.10)', border: '1px solid rgba(96,165,250,0.25)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <Icon d="m22 2-7 20-4-9-9-4 20-7z" size={16} style={{ color: EYESPAY.blue }} />
          <div style={{ flex: 1, fontSize: 11, color: '#fff', lineHeight: 1.4 }}>
            <strong>Astuce</strong> · Glisse l'icône XOF pour envoyer un montant en plein chat.
          </div>
        </div>
      </div>

      {/* Suggestions */}
      <MSection eyebrow="Continue à explorer" title="Démarre d'autres discussions" accent={accent}
        action={<span>Tout →</span>}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {[
            { n: 'Moussa B', last: 'Ajouté à tes contacts', online: true },
            { n: 'Awa S',    last: 'Sur Eyespay depuis 2 jours' },
            { n: 'Kouamé Adjoua', last: 'Vient de s\'inscrire', online: true },
          ].map((c, i) => (
            <div key={i} className="clickable-action" onClick={() => onSelect && onSelect(c)} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 12px', borderRadius: 14,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
              cursor: 'pointer',
            }}>
              <div style={{ position: 'relative' }}>
                <Avatar name={c.n} size={36} ring={EYESPAY.bgDeep} />
                {c.online && (
                  <div style={{
                    position: 'absolute', bottom: -1, right: -1, width: 10, height: 10, borderRadius: '50%',
                    background: accent, border: `2px solid ${EYESPAY.bgDeep}`,
                  }} />
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>{c.n}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{c.last}</div>
              </div>
              <div style={{
                padding: '6px 12px', borderRadius: 999,
                background: `${accent}1f`, border: `1px solid ${accent}55`,
                color: accent, fontSize: 10, fontWeight: 800,
              }}>Écrire</div>
            </div>
          ))}
        </div>
      </MSection>

      <div style={{ height: 22 }} />
    </MScreen>
  )
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  MAQUETTE 3 — Messages · Actif (plusieurs conversations)      ║
// ╚══════════════════════════════════════════════════════════════╝
function MessagesActive({ accent, conversations: rawConvs, onSelect, onStart }) {
  const { isOnline } = usePresence()
  // Statut en ligne réel injecté dans chaque conversation
  const conversations = rawConvs.map(c => ({ ...c, online: isOnline(c.contactId) }))
  const lastPreview = (last) => {
    if (!last) return null
    if (last.kind === 'payment_received' || last.kind === 'payment_sent') {
      const received = last.kind === 'payment_received'
      return (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: received ? accent : EYESPAY.rose, fontWeight: 700 }}>
          <Icon d="M7 17 17 7M9 7h8v8" size={10} stroke={2.6} />
          {received ? 'Reçu +' : 'Envoyé −'}{Number(last.amount).toLocaleString('fr-FR').replace(/ /g, ' ')} XOF
        </span>
      )
    }
    if (last.kind === 'request') return (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: EYESPAY.yellow, fontWeight: 700 }}>
        ⊞ Demande {Number(last.amount).toLocaleString('fr-FR').replace(/ /g, ' ')} XOF
      </span>
    )
    if (last.kind === 'voice') return (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: EYESPAY.textSoft }}>
        <Icon d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" size={9} /> Vocal · {last.dur}
      </span>
    )
    return (
      <span style={{ color: EYESPAY.textSoft }}>
        {last.mine && <span style={{ color: accent, marginRight: 3 }}>✓</span>}
        {last.text}
      </span>
    )
  }

  const totalUnread = conversations.reduce((s, c) => s + (c.unread || 0), 0)
  const stories = conversations.slice(0, 5).map(c => ({ n: c.n, online: c.online, unread: (c.unread || 0) > 0 }))

  // Stats hebdo dérivées des conversations
  const recus   = conversations.filter(c => c.last?.kind === 'payment_received').reduce((s, c) => s + Number(c.last.amount || 0), 0)
  const envoyes = conversations.filter(c => c.last?.kind === 'payment_sent').reduce((s, c) => s + Number(c.last.amount || 0), 0)
  const demandes = conversations.filter(c => c.last?.kind === 'request').length

  return (
    <MScreen>
      {/* Header with title + unread chip */}
      <div style={{
        padding: '14px 16px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.4 }}>Messages</span>
          {totalUnread > 0 && (
            <span style={{
              padding: '2px 8px', borderRadius: 999,
              background: EYESPAY.yellow, color: '#3a2308',
              fontSize: 10, fontWeight: 900,
            }}>{totalUnread} nouv.</span>
          )}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div className="clickable-action" style={{
            width: 34, height: 34, borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}>{I.search}</div>
          <div onClick={onStart} className="clickable-action" style={{
            width: 34, height: 34, borderRadius: '50%',
            background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`, color: '#06231a',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 6px 14px ${accent}55`, cursor: 'pointer',
          }}>
            <Icon d="M12 5v14M5 12h14" size={16} stroke={2.4} />
          </div>
        </div>
      </div>

      {/* Weekly digest card */}
      <div style={{ padding: '12px 16px 0' }}>
        <div style={{
          padding: 12, borderRadius: 18, position: 'relative', overflow: 'hidden',
          background: 'linear-gradient(135deg, rgba(74,222,128,0.10), rgba(96,165,250,0.06))',
          border: '1px solid rgba(255,255,255,0.08)',
        }}>
          <div style={{
            position: 'absolute', top: -30, left: -30, width: 120, height: 120, borderRadius: '50%',
            background: `radial-gradient(circle, ${accent}22 0%, transparent 70%)`,
          }} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
            <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>
              Cette semaine
            </div>
            <div style={{ fontSize: 9, color: accent, fontWeight: 800 }}>Détail →</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 10, position: 'relative' }}>
            {[
              { icon: <Icon d="M7 17 17 7M9 7h8v8" size={13} stroke={2.4} />, label: 'Reçu', value: '+' + recus.toLocaleString('fr-FR').replace(/ /g, ' '), tint: accent },
              { icon: <Icon d="M17 7 7 17M15 17H7v-8" size={13} stroke={2.4} />, label: 'Envoyé', value: '−' + envoyes.toLocaleString('fr-FR').replace(/ /g, ' '), tint: EYESPAY.rose },
              { icon: <span style={{ fontSize: 12, fontWeight: 800 }}>⊞</span>, label: 'Demandes', value: String(demandes), tint: EYESPAY.yellow },
            ].map((s, i) => (
              <div key={i} style={{
                padding: '8px 8px', borderRadius: 12,
                background: 'rgba(0,0,0,0.20)', border: '1px solid rgba(255,255,255,0.05)',
              }}>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  width: 22, height: 22, borderRadius: 7,
                  background: `${s.tint}22`, color: s.tint,
                }}>{s.icon}</div>
                <div style={{ fontSize: 9, color: EYESPAY.textMuted, marginTop: 4, fontWeight: 600 }}>{s.label}</div>
                <div style={{ fontSize: 13, color: '#fff', fontWeight: 800, letterSpacing: -0.2, marginTop: 1 }}>
                  {s.value} {s.label !== 'Demandes' && <span style={{ fontSize: 8, opacity: 0.5 }}>XOF</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stories row */}
      <div style={{
        padding: '14px 0 0', overflowX: 'auto',
        display: 'flex', gap: 12, paddingLeft: 16, paddingRight: 16,
      }} className="h-scroll">
        <div onClick={onStart} className="clickable-action" style={{ flexShrink: 0, textAlign: 'center', width: 56, cursor: 'pointer' }}>
          <div style={{
            width: 50, height: 50, borderRadius: '50%',
            background: 'rgba(255,255,255,0.04)', border: `1.5px dashed ${accent}88`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: accent,
          }}>{I.plus}</div>
          <div style={{ fontSize: 9, color: accent, marginTop: 4, fontWeight: 800 }}>Nouveau</div>
        </div>
        {stories.map((s, i) => (
          <div key={i} style={{ flexShrink: 0, textAlign: 'center', width: 56, position: 'relative' }}>
            <div style={{
              padding: s.unread ? 2 : 0, borderRadius: '50%',
              background: s.unread
                ? `conic-gradient(from 0deg, ${accent}, ${EYESPAY.yellow}, ${accent})`
                : 'transparent',
              display: 'inline-block',
            }}>
              <div style={{
                padding: 2, borderRadius: '50%',
                background: s.unread ? EYESPAY.bgDeep : 'transparent',
              }}>
                <Avatar name={s.n} size={44} ring={EYESPAY.bgDeep} />
              </div>
              {s.online && (
                <div style={{
                  position: 'absolute', bottom: 18, right: 6,
                  width: 11, height: 11, borderRadius: '50%',
                  background: accent, border: `2px solid ${EYESPAY.bgDeep}`,
                  boxShadow: `0 0 5px ${accent}`,
                }} />
              )}
            </div>
            <div style={{ fontSize: 9, color: EYESPAY.textSoft, marginTop: 4, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {s.n.split(' ')[0]}
            </div>
          </div>
        ))}
      </div>

      {/* Category pills */}
      <div style={{ padding: '14px 16px 0', display: 'flex', gap: 6, overflowX: 'auto' }} className="h-scroll">
        {[
          { l: 'Tout', active: true },
          { l: 'Non lus', count: totalUnread },
          { l: 'Argent', count: conversations.filter(c => c.last?.kind?.startsWith('payment')).length },
          { l: 'Demandes', count: demandes, tint: EYESPAY.yellow },
        ].map((f, i) => (
          <div key={i} style={{
            display: 'inline-flex', alignItems: 'center', gap: 4,
            padding: '6px 11px', borderRadius: 999,
            background: f.active ? `${accent}26` : 'rgba(255,255,255,0.04)',
            border: f.active ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.08)',
            color: f.active ? '#fff' : EYESPAY.textSoft,
            fontSize: 11, fontWeight: 800, flexShrink: 0,
          }}>
            <span>{f.l}</span>
            {f.count != null && f.count > 0 && (
              <span style={{
                minWidth: 14, height: 14, padding: '0 4px', borderRadius: 999,
                background: f.active ? accent : (f.tint || 'rgba(255,255,255,0.10)'),
                color: f.active || f.tint ? '#06231a' : '#fff',
                fontSize: 9, fontWeight: 900,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              }}>{f.count}</span>
            )}
          </div>
        ))}
      </div>

      {/* Conversations */}
      <div style={{ padding: '14px 12px 18px', display: 'flex', flexDirection: 'column', gap: 4 }}>
        {conversations.map((c, i) => {
          const unread = (c.unread || 0) > 0
          return (
            <div key={i} className="clickable-action" onClick={() => onSelect && onSelect(c)} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '11px 10px', borderRadius: 16, cursor: 'pointer',
              background: unread ? `${accent}0d` : 'transparent',
              border: unread ? `1px solid ${accent}22` : '1px solid transparent',
            }}>
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <Avatar name={c.n} size={44} ring={unread ? `${accent}66` : EYESPAY.bgDeep} />
                {c.online && (
                  <div style={{
                    position: 'absolute', bottom: 0, right: 0,
                    width: 11, height: 11, borderRadius: '50%',
                    background: accent, border: `2px solid ${EYESPAY.bgDeep}`,
                  }} />
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, marginBottom: 2 }}>
                  <span style={{
                    fontSize: 13, fontWeight: unread ? 900 : 800, color: '#fff',
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  }}>{c.n}</span>
                  <span style={{
                    fontSize: 10, fontWeight: unread ? 800 : 600,
                    color: unread ? accent : EYESPAY.textMuted, flexShrink: 0,
                  }}>{c.time}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{
                    flex: 1, minWidth: 0, fontSize: 11,
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  }}>
                    {lastPreview(c.last)}
                  </div>
                  {unread && (
                    <span style={{
                      minWidth: 18, height: 18, padding: '0 5px', borderRadius: 999,
                      background: accent, color: '#06231a',
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 10, fontWeight: 900, flexShrink: 0,
                    }}>{c.unread}</span>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Tontine bottom hint */}
      <div style={{ padding: '0 16px 22px' }}>
        <div style={{
          padding: '10px 12px', borderRadius: 14,
          background: 'rgba(255,255,255,0.03)', border: '1px dashed rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', gap: 10,
          fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600,
        }}>
          <span style={{ color: accent }}>
            <Icon d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2" size={12} />
          </span>
          Les conversations s'archivent automatiquement après 30 jours sans activité.
        </div>
      </div>
    </MScreen>
  )
}

// ── Squelette de chargement ───────────────────────────────────
function MessagesLoading() {
  return (
    <MScreen>
      <MTopBar title="Messages" />
      <div style={{ padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="shimmer-bg" style={{ width: 44, height: 44, borderRadius: '50%' }} />
            <div style={{ flex: 1 }}>
              <div className="shimmer-bg" style={{ height: 12, width: '50%', borderRadius: 6, marginBottom: 8 }} />
              <div className="shimmer-bg" style={{ height: 10, width: '75%', borderRadius: 6 }} />
            </div>
          </div>
        ))}
      </div>
    </MScreen>
  )
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  Composition principale — choisit la maquette selon les conv. ║
// ╚══════════════════════════════════════════════════════════════╝
// ╔══════════════════════════════════════════════════════════════╗
// ║  ÉCRAN « Choisir un contact » (Nouveau message)               ║
// ╚══════════════════════════════════════════════════════════════╝
function ContactPicker({ accent, onBack, onPick }) {
  const { userId } = getSession()
  const { isOnline, statutOf } = usePresence()
  useSwipeBack(onBack)  // balayage gauche → droite = retour
  const [query, setQuery]     = React.useState('')
  const [results, setResults] = React.useState([])
  const [loading, setLoading] = React.useState(true)

  // Invitation : ouvre le partage natif (iOS/Android) ; si la recherche est un
  // numéro, on pré-remplit un SMS pour ce numéro. Fallback : feuille de partage.
  const inviterContact = (q) => {
    const texte = "Salut ! Rejoins-moi sur Eyespay 💚 — l'app pour envoyer de l'argent, payer et discuter. Télécharge-la : https://eyespay.app"
    const estNumero = /^\+?[\d][\d\s.-]{5,}$/.test((q || '').trim())
    if (estNumero) {
      const num = q.replace(/[^\d+]/g, '')
      // iOS et Android acceptent ce format pour pré-remplir un SMS.
      window.location.href = `sms:${num}?&body=${encodeURIComponent(texte)}`
      return
    }
    if (navigator.share) {
      navigator.share({ title: 'Eyespay', text: texte }).catch(() => {})
    } else {
      window.location.href = `sms:?&body=${encodeURIComponent(texte)}`
    }
  }

  React.useEffect(() => {
    let cancelled = false
    setLoading(true)
    api.searchUsers(query.trim())
      .then(data => {
        if (cancelled) return
        const list = (Array.isArray(data) ? data : [])
          .filter(u => u.id !== userId) // ne pas se proposer soi-même
        setResults(list)
      })
      .catch(() => { if (!cancelled) setResults([]) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [query, userId])

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      zIndex: 200,
      display: 'flex', flexDirection: 'column',
      background: EYESPAY.bgDeep, color: '#fff',
      fontFamily: 'Inter, system-ui, sans-serif',
    }}>
      {/* Header — bouton retour + titre + recherche */}
      <div style={{
        paddingTop: 'calc(env(safe-area-inset-top, 0px) + 12px)',
        paddingBottom: 10,
        background: 'rgba(10,26,19,0.96)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{ padding: '0 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div onClick={onBack} className="clickable-action" style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
            flexShrink: 0, cursor: 'pointer',
          }}>{I.back}</div>
          <div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
              Démarrer
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: -0.4, marginTop: 1 }}>
              Nouveau message
            </div>
          </div>
        </div>

        {/* Barre de recherche réelle */}
        <div style={{ padding: '14px 16px 4px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '11px 14px', borderRadius: 14,
            background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.10)',
          }}>
            <span style={{ color: 'rgba(255,255,255,0.50)' }}>{I.search}</span>
            <input
              autoFocus
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Nom, téléphone ou identifiant EYP…"
              style={{
                flex: 1, border: 'none', outline: 'none', background: 'transparent',
                color: '#fff', fontSize: 14, fontFamily: 'Inter, system-ui, sans-serif',
              }}
            />
          </div>
        </div>
      </div>

      {/* Liste des contacts */}
      <div style={{ flex: 1, overflowY: 'auto', WebkitOverflowScrolling: 'touch' }}>
        {loading ? (
          <div style={{ padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
                <div className="shimmer-bg" style={{ width: 44, height: 44, borderRadius: '50%' }} />
                <div style={{ flex: 1 }}>
                  <div className="shimmer-bg" style={{ height: 12, width: '45%', borderRadius: 6, marginBottom: 7 }} />
                  <div className="shimmer-bg" style={{ height: 10, width: '60%', borderRadius: 6 }} />
                </div>
              </div>
            ))}
          </div>
        ) : results.length === 0 ? (
          <div style={{ padding: '60px 32px', textAlign: 'center' }}>
            <div style={{
              width: 70, height: 70, borderRadius: 24, margin: '0 auto 16px',
              background: `${accent}14`, border: `1px solid ${accent}33`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" size={30} style={{ color: accent }} />
            </div>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', marginBottom: 6 }}>
              {query ? 'Aucun contact trouvé' : 'Aucun contact pour le moment'}
            </div>
            <div style={{ fontSize: 12, color: EYESPAY.textMuted, lineHeight: 1.5, maxWidth: 260, margin: '0 auto' }}>
              {query
                ? 'Cette personne n\'est pas encore sur Eyespay. Invite-la à te rejoindre.'
                : 'Recherche un nom, un téléphone ou un identifiant pour démarrer une discussion.'}
            </div>
            {query && (
              <div
                onClick={() => inviterContact(query)}
                className="clickable-action"
                style={{
                  marginTop: 20, display: 'inline-flex', alignItems: 'center', gap: 8,
                  padding: '12px 20px', borderRadius: 14,
                  background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
                  color: '#06231a', fontWeight: 800, fontSize: 13,
                  boxShadow: `0 14px 28px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.30)`,
                  cursor: 'pointer',
                }}>
                <Icon d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13" size={16} stroke={2.2} />
                Inviter sur Eyespay
              </div>
            )}
          </div>
        ) : (
          <div>
            <div style={{
              padding: '14px 18px 8px',
              fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700,
              textTransform: 'uppercase', letterSpacing: 0.8,
            }}>
              Sur Eyespay
            </div>
            {results.map((u, i) => {
              const online = isOnline(u.id)
              return (
              <div key={u.id || i}
                onClick={() => onPick({ n: u.nom, contactId: u.id, online })}
                className="clickable-action"
                style={{
                  display: 'flex', alignItems: 'center', gap: 13,
                  padding: '12px 18px',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                  cursor: 'pointer',
                }}>
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <Avatar name={u.nom} size={44} ring={EYESPAY.bgDeep} />
                  {online && (
                    <div style={{
                      position: 'absolute', bottom: 1, right: 1,
                      width: 11, height: 11, borderRadius: '50%',
                      background: accent, border: `2px solid ${EYESPAY.bgDeep}`,
                      boxShadow: `0 0 6px ${accent}`,
                    }} />
                  )}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{u.nom}</div>
                  <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 1, display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    {u.telephone && <span>+221 {u.telephone}</span>}
                    {u.identifiantEyespay && (
                      <span style={{
                        fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
                        color: accent, fontWeight: 600,
                      }}>{u.identifiantEyespay}</span>
                    )}
                  </div>
                  <div style={{
                    fontSize: 10, marginTop: 2, fontWeight: 600,
                    color: online ? accent : EYESPAY.textMuted,
                  }}>
                    {statutOf(u.id, u.derniereConnexion)}
                  </div>
                </div>
                <div style={{
                  padding: '7px 14px', borderRadius: 999,
                  background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
                  color: '#06231a', fontSize: 12, fontWeight: 800,
                  boxShadow: `0 8px 20px ${accent}44`,
                }}>
                  Message
                </div>
              </div>
              )
            })}
          </div>
        )}
        <div style={{ height: 'calc(40px + env(safe-area-inset-bottom, 0px))' }} />
      </div>
    </div>
  )
}

export default function MessagesWrapper() {
  const accent = EYESPAY.greenBright
  const { userId } = getSession()
  const [conversations, setConversations] = React.useState([])
  const [loading, setLoading] = React.useState(true)
  const [selected, setSelected] = React.useState(null)
  const [picking, setPicking]   = React.useState(false)

  const chargerConversations = React.useCallback(() => {
    if (!userId) { setLoading(false); return }
    api.getConversations(userId)
      .then(data => {
        const mapped = (data || []).map(msg => {
          const contactIsExp = msg.expediteurId !== userId
          const contact = contactIsExp ? msg.expediteur : msg.destinataire
          return {
            n:         contact?.nom ?? '—',
            contactId: contact?.id ?? null,
            time:      fmtConvTime(msg.createdAt),
            unread:    !msg.lu && msg.destinataireId === userId ? 1 : 0,
            online:    false,
            last:      mapLastMsg(msg, userId),
          }
        })
        setConversations(mapped)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [userId])

  React.useEffect(() => { chargerConversations() }, [chargerConversations])

  // Temps réel : un nouveau message arrive → on rafraîchit l'inbox
  useChatSocket({
    onNewMessage: () => { chargerConversations() },
  })

  // Ouverture d'une conversation (a priorité sur le picker)
  if (selected) {
    const contact = {
      n:         selected.n,
      contactId: selected.contactId ?? null,
      online:    selected.online || false,
      lastSeen:  'il y a 5 min',
    }
    return (
      <ConversationV3Plus
        contact={contact}
        onBack={() => setSelected(null)}
        tweaks={{ accent }}
      />
    )
  }

  // Écran « Choisir un contact » (depuis « Démarrer une discussion »)
  if (picking) {
    return (
      <ContactPicker
        accent={accent}
        onBack={() => setPicking(false)}
        onPick={(contact) => { setPicking(false); setSelected(contact) }}
      />
    )
  }

  if (loading) return <MessagesLoading />

  // Choix de la maquette selon le nombre de conversations
  const startDiscussion = () => setPicking(true)
  const count = conversations.length
  if (count === 0) {
    return <MessagesEmpty accent={accent} onStart={startDiscussion} />
  }
  if (count === 1) {
    return <MessagesFirst accent={accent} conversations={conversations} onSelect={setSelected} onStart={startDiscussion} />
  }
  return <MessagesActive accent={accent} conversations={conversations} onSelect={setSelected} onStart={startDiscussion} />
}
