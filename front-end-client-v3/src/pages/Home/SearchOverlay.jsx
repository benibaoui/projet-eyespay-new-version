import React from 'react'
import { useNavigate } from 'react-router-dom'
import { EYESPAY, Icon, I, Avatar } from '../../shared/index.jsx'

// ── Données statiques ─────────────────────────────────────────
const QUICK_PILLS = ['Tontine famille', 'Recharger', 'Marché Akwaba', 'Adjoua', 'Tontines voisines']

const RECENT_ITEMS = [
  { ic: 'users',  l: 'Tontine Famille',  s: 'Cycle 4/8',                tint: 'accent' },
  { ic: 'shop',   l: 'Marché Akwaba',    s: 'Boutique · Treichville',   tint: 'blue' },
  { ic: 'send',   l: 'Adjoua Kouamé',    s: 'Dernier envoi : 5 000',    tint: 'yellow' },
]

const EXPLORE_SECTIONS = [
  { l: 'Tontines',     n: 3,  tint: 'accent',  ic: 'users' },
  { l: 'Boutiques',    n: 12, tint: 'blue',    ic: 'shop' },
  { l: 'Contacts',     n: 28, tint: 'rose',    ic: 'user' },
  { l: 'Transactions', n: 87, tint: 'purple',  ic: 'tx' },
]

// ── Données de résultats factices (contacts / tontines / txs) ─
const MOCK_TONTINES = [
  { l: 'Tontine Famille', s: '8 membres · 25 000 / mois', badge: 'active' },
  { l: 'Tontine Bureau',  s: '6 membres · 10 000 / mois', badge: 'attente' },
]
const MOCK_CONTACTS = [
  { l: 'Adjoua Kouamé', s: 'Sœur · 15 transferts' },
  { l: 'Adja Diallo',   s: '3 transferts' },
  { l: 'Koffi Adjé',    s: '1 transfert' },
]
const MOCK_TXS = [
  { l: 'Envoyé · Adjoua',  s: 'Auj. 09:12', amt: -5000 },
  { l: 'Reçu · Adjoua',    s: '24 mai',      amt: 15000 },
  { l: 'Adjé — Koffi',     s: '12 avr.',     amt: -2500 },
]

// ── Highlight du terme cherché dans un texte ──────────────────
function Highlight({ text, q, accent }) {
  if (!q) return <>{text}</>
  const idx = text.toLowerCase().indexOf(q.toLowerCase())
  if (idx < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, idx)}
      <span style={{ color: accent, fontWeight: 800 }}>{text.slice(idx, idx + q.length)}</span>
      {text.slice(idx + q.length)}
    </>
  )
}

// ── Icône par clé ─────────────────────────────────────────────
function TintIcon({ key: k, tintColor }) {
  const icons = {
    users:  I.users,
    shop:   I.shop,
    send:   I.send,
    user:   I.user,
    tx:     <Icon d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" size={18} />,
    arrowDL: I.arrowDL,
  }
  return icons[k] || I.sparkle
}

// ── SearchOverlay ─────────────────────────────────────────────
export default function SearchOverlay({ accent = EYESPAY.greenBright, open, onClose, transactions = [] }) {
  const navigate = useNavigate()
  const [query, setQuery] = React.useState('')
  const [mounted, setMounted] = React.useState(false)
  const inputRef = React.useRef(null)

  const tintMap = {
    accent: accent,
    blue:   EYESPAY.blue,
    yellow: EYESPAY.yellow,
    rose:   EYESPAY.rose,
    purple: '#a78bfa',
  }

  // Animation d'entrée
  React.useEffect(() => {
    if (open) {
      requestAnimationFrame(() => {
        setMounted(true)
        setTimeout(() => inputRef.current?.focus(), 120)
      })
    } else {
      setMounted(false)
      setQuery('')
    }
  }, [open])

  if (!open && !mounted) return null

  const visible = open && mounted
  const q = query.trim()

  // Filtrer les vraies transactions si disponibles, sinon mock
  const txResults = React.useMemo(() => {
    if (!q) return []
    const realMatches = transactions.filter(tx =>
      (tx.label || tx.desc || '').toLowerCase().includes(q.toLowerCase())
    )
    if (realMatches.length > 0) return realMatches.slice(0, 4).map(tx => ({
      l: tx.label || tx.desc || 'Transaction',
      s: tx.date || '',
      amt: tx.pos ? Number(tx.amt) : -Number(tx.amt),
    }))
    return MOCK_TXS.filter(t => t.l.toLowerCase().includes(q.toLowerCase()))
  }, [q, transactions])

  const tontineResults = q ? MOCK_TONTINES.filter(t => t.l.toLowerCase().includes(q.toLowerCase())) : []
  const contactResults = q ? MOCK_CONTACTS.filter(c => c.l.toLowerCase().includes(q.toLowerCase())) : []
  const totalResults   = tontineResults.length + contactResults.length + txResults.length

  function handleCancel() {
    onClose()
  }

  function handleNavigate(to) {
    onClose()
    setTimeout(() => navigate(to), 160)
  }

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 9200,
        pointerEvents: open ? 'auto' : 'none',
      }}
    >
      {/* Fond sombre avec gradient accent */}
      <div
        style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(80% 50% at 50% 0%, rgba(74,222,128,0.08), transparent 70%), #040806',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.22s',
        }}
      />

      {/* Conteneur principal — slide down */}
      <div
        style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column',
          transform: visible ? 'translateY(0)' : 'translateY(-18px)',
          opacity: visible ? 1 : 0,
          transition: 'transform 0.28s cubic-bezier(.2,.85,.25,1.05), opacity 0.22s',
          overflowY: 'auto',
          paddingBottom: 'env(safe-area-inset-bottom, 24px)',
        }}
      >
        {/* ── Barre de recherche ── */}
        <div style={{
          padding: 'calc(env(safe-area-inset-top, 44px) + 14px) 16px 0',
          display: 'flex', alignItems: 'center', gap: 10,
          position: 'relative',
        }}>
          <div style={{
            flex: 1, display: 'flex', alignItems: 'center', gap: 10,
            padding: '0 14px', height: 52, borderRadius: 16,
            background: 'rgba(255,255,255,0.07)',
            border: `1px solid ${accent}66`,
            boxShadow: `0 0 0 4px ${accent}14, 0 14px 30px rgba(0,0,0,0.4)`,
          }}>
            <Icon d="M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM20 21l-3.5-3.5" size={20} stroke={2} style={{ color: accent, flexShrink: 0 }} />
            <input
              ref={inputRef}
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Recherche"
              style={{
                flex: 1, fontSize: 16, fontWeight: query ? 600 : 500,
                color: query ? '#fff' : 'rgba(255,255,255,0.35)',
                background: 'transparent', border: 'none', outline: 'none',
                caretColor: accent,
              }}
            />
            {query ? (
              <div
                onClick={() => setQuery('')}
                style={{ width: 22, height: 22, borderRadius: '50%', background: 'rgba(255,255,255,0.10)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', WebkitTapHighlightColor: 'transparent', flexShrink: 0 }}
              >
                <Icon d="M18 6 6 18M6 6l12 12" size={13} stroke={2.4} />
              </div>
            ) : (
              <kbd style={{ fontSize: 10, fontFamily: 'JetBrains Mono, monospace', color: EYESPAY.textDim, border: '1px solid rgba(255,255,255,0.10)', borderRadius: 6, padding: '2px 6px', flexShrink: 0 }}>↵</kbd>
            )}
          </div>
          <span
            onClick={handleCancel}
            style={{ fontSize: 14, fontWeight: 800, color: accent, whiteSpace: 'nowrap', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}
          >
            Annuler
          </span>
        </div>

        <style>{`@keyframes searchCaret { 0%,50% { opacity:1 } 51%,100% { opacity:0 } }`}</style>

        {/* ── FRAME 1 — état vide ── */}
        {!q && (
          <>
            {/* Pills populaires */}
            <div style={{ padding: '22px 16px 0', position: 'relative' }}>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 10 }}>Recherches populaires</div>
              <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
                {QUICK_PILLS.map(p => (
                  <span
                    key={p}
                    onClick={() => setQuery(p)}
                    style={{ padding: '7px 12px', borderRadius: 999, fontSize: 12, fontWeight: 700, background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            {/* Récents */}
            <div style={{ padding: '22px 16px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7 }}>Récents</div>
                <span style={{ fontSize: 11, color: accent, fontWeight: 700, cursor: 'pointer' }}>Effacer</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {RECENT_ITEMS.map((r, i) => {
                  const tint = tintMap[r.tint] || accent
                  const icEl = I[r.ic] || <Icon d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" size={18} />
                  return (
                    <div key={i} onClick={() => setQuery(r.l)} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '10px 12px', borderRadius: 13, background: 'rgba(255,255,255,0.03)', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}>
                      <div style={{ width: 34, height: 34, borderRadius: 11, background: `${tint}1f`, color: tint, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{icEl}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{r.l}</div>
                        <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 1 }}>{r.s}</div>
                      </div>
                      <Icon d="m15 18 6-6-6-6" size={14} style={{ color: EYESPAY.textDim, flexShrink: 0 }} />
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Explorer — grille 2 col */}
            <div style={{ padding: '22px 16px 0' }}>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 10 }}>Explorer</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {EXPLORE_SECTIONS.map((s, i) => {
                  const tint = tintMap[s.tint] || accent
                  const icEl = s.ic === 'tx'
                    ? <Icon d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" size={18} />
                    : (I[s.ic] || I.sparkle)
                  return (
                    <div key={i} style={{ padding: 14, borderRadius: 16, background: `linear-gradient(150deg, ${tint}1a, rgba(255,255,255,0.02))`, border: `1px solid ${tint}33`, position: 'relative', overflow: 'hidden', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}
                      onClick={() => setQuery(s.l.slice(0, -1))}
                    >
                      <div style={{ position: 'absolute', top: -20, right: -20, width: 70, height: 70, borderRadius: '50%', background: `radial-gradient(circle, ${tint}33 0%, transparent 70%)` }} />
                      <div style={{ position: 'relative' }}>
                        <div style={{ width: 34, height: 34, borderRadius: 11, background: `${tint}26`, color: tint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icEl}</div>
                        <div style={{ marginTop: 10, fontSize: 13, fontWeight: 800, color: '#fff' }}>{s.l}</div>
                        <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 1 }}>{s.n} résultats</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </>
        )}

        {/* ── FRAME 2 — résultats en direct ── */}
        {q && (
          <div style={{ padding: '14px 16px 0' }}>
            {/* Compteur */}
            <div style={{ fontSize: 12, color: EYESPAY.textSoft, marginBottom: 14 }}>
              <b style={{ color: '#fff' }}>{totalResults}</b> résultat{totalResults > 1 ? 's' : ''} pour « <span style={{ color: accent, fontWeight: 700 }}>{q}</span> »
            </div>

            {/* Tontines */}
            {tontineResults.length > 0 && (
              <div style={{ marginBottom: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 8 }}>
                  <span style={{ color: accent }}>{I.users}</span> Tontines
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {tontineResults.map((t, i) => (
                    <div key={i} onClick={() => handleNavigate('/tontine')} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '10px 12px', borderRadius: 13, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}>
                      <div style={{ width: 36, height: 36, borderRadius: 11, background: `${accent}1f`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{I.users}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}><Highlight text={t.l} q={q} accent={accent} /></div>
                        <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 1 }}>{t.s}</div>
                      </div>
                      <span style={{ padding: '2px 8px', borderRadius: 999, background: `${accent}26`, color: accent, fontSize: 9.5, fontWeight: 900, letterSpacing: 0.5, textTransform: 'uppercase', flexShrink: 0 }}>{t.badge}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contacts */}
            {contactResults.length > 0 && (
              <div style={{ marginBottom: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 8 }}>
                  <span style={{ color: EYESPAY.yellow }}>{I.user}</span> Contacts
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {contactResults.map((c, i) => (
                    <div key={i} onClick={() => handleNavigate('/send')} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '10px 12px', borderRadius: 13, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}>
                      <Avatar name={c.l} size={36} ring="transparent" />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}><Highlight text={c.l} q={q} accent={accent} /></div>
                        <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 1 }}>{c.s}</div>
                      </div>
                      <div style={{ width: 32, height: 32, borderRadius: 10, background: `${accent}1f`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        {I.send}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Transactions */}
            {txResults.length > 0 && (
              <div style={{ marginBottom: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 8 }}>
                  <span style={{ color: '#a78bfa' }}><Icon d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" size={11} /></span> Transactions
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {txResults.map((t, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '10px 12px', borderRadius: 13, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                      <div style={{ width: 36, height: 36, borderRadius: 11, background: `${accent}1f`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        {t.amt > 0 ? I.arrowDL : I.send}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12.5, fontWeight: 700, color: '#fff' }}><Highlight text={t.l} q={q} accent={accent} /></div>
                        <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 1 }}>{t.s}</div>
                      </div>
                      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 800, color: t.amt > 0 ? accent : '#fff', flexShrink: 0 }}>
                        {t.amt > 0 ? '+' : '−'}{Math.abs(t.amt).toLocaleString('fr-FR')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Aucun résultat */}
            {totalResults === 0 && (
              <div style={{ textAlign: 'center', padding: '40px 0', color: EYESPAY.textMuted }}>
                <div style={{ fontSize: 32, marginBottom: 10 }}>🔍</div>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginBottom: 4 }}>Aucun résultat</div>
                <div style={{ fontSize: 12, color: EYESPAY.textSoft }}>Essaie un autre mot-clé</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
