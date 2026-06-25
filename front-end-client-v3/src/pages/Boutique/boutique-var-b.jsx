import React from 'react'
import { EYESPAY, Icon, fmt } from '../../shared/index.jsx'
import {
  G, SHOPX, CATSX, PRODX, POPULARX, filterSortX, catCountX, kCount,
  GlassBtn, Verified, MediaBG, PricePill, Stars, SearchFieldX, ChipX,
  ProductCardX, ProductRowX, EmptyX, featuredX,
} from './boutique-data.jsx'

// ── Backdrop + wrapper commun ─────────────────────────────────
function SheetBackdrop({ onClose, children }) {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 70 }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.62)', backdropFilter: 'blur(4px)', animation: 'avFade .22s ease' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, background: '#0a1510', borderRadius: '28px 28px 0 0', border: `1px solid ${EYESPAY.cardLine}`, borderBottom: 'none', boxShadow: '0 -22px 60px rgba(0,0,0,0.6)', animation: 'avSlideUp .32s cubic-bezier(.2,.85,.25,1)', maxHeight: '92%', display: 'flex', flexDirection: 'column' }}>
        <div style={{ paddingTop: 10, display: 'flex', justifyContent: 'center', flexShrink: 0 }}>
          <div style={{ width: 40, height: 4, borderRadius: 9, background: 'rgba(255,255,255,0.22)' }} />
        </div>
        {children}
      </div>
    </div>
  )
}

function ShopMini({ size = 44, accent }) {
  const shop = SHOPX
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
      <div style={{ width: size, height: size, borderRadius: size * 0.3, background: `linear-gradient(135deg, oklch(0.64 0.17 ${shop.hue}), oklch(0.42 0.18 ${shop.hue + 34}))`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon d="M4 8h16l-1 12H5zM8 8V5a4 4 0 0 1 8 0v3" size={size * 0.45} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ fontSize: 15, fontWeight: 800, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{shop.name}</span>
          {shop.verified && <Verified accent={accent} size={13} />}
        </div>
        <div style={{ fontSize: 11.5, color: EYESPAY.textMuted, marginTop: 1, display: 'flex', alignItems: 'center', gap: 5 }}>
          <Icon d={G.star} size={11} stroke={0} style={{ fill: EYESPAY.yellow }} /> {shop.rating} · {shop.cat}
        </div>
      </div>
    </div>
  )
}

function FakeQR({ size = 140, fg = '#fff' }) {
  const n = 21
  const cells = React.useMemo(() => {
    const out = []
    let s = 7
    for (let i = 0; i < n * n; i++) { s = (s * 9301 + 49297) % 233280; out.push(s % 100 > 52) }
    return out
  }, [])
  const isCorner = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7)
  return (
    <svg viewBox={`0 0 ${n} ${n}`} width={size} height={size} style={{ display: 'block' }}>
      {cells.map((on, i) => {
        const r = Math.floor(i / n), c = i % n
        if (isCorner(r, c)) return null
        return on ? <rect key={i} x={c + 0.1} y={r + 0.1} width={0.8} height={0.8} rx={0.18} fill={fg} /> : null
      })}
      {[[0, 0], [0, n - 7], [n - 7, 0]].map(([y, x], k) => (
        <g key={k} fill={fg}>
          <rect x={x} y={y} width={7} height={7} rx={1.4} />
          <rect x={x + 1} y={y + 1} width={5} height={5} rx={1} fill="#0a1510" />
          <rect x={x + 2} y={y + 2} width={3} height={3} rx={0.5} fill={fg} />
        </g>
      ))}
      <g>
        <rect x={n / 2 - 2.5} y={n / 2 - 2.5} width={5} height={5} rx={1.4} fill="#0a1510" />
        <rect x={n / 2 - 1.6} y={n / 2 - 1.6} width={3.2} height={3.2} rx={0.8} fill={fg} />
      </g>
    </svg>
  )
}

// ── PAY SHEET ────────────────────────────────────────────────
export function PaySheetB({ onClose, accent, _initialSuccess }) {
  const [amount, setAmount] = React.useState(15000)
  const [method, setMethod] = React.useState('eyespay')
  const [step, setStep] = React.useState(_initialSuccess ? 'success' : 'input')
  const presets = [5000, 10000, 25000, 50000]
  const methods = [
    { key: 'eyespay', name: 'Solde Eyespay',  sub: '82 450 F disponibles', chip: 'E',  bg: accent,    fg: '#06231a', protected: true },
    { key: 'orange',  name: 'Orange Money',   sub: '•• •• •• 4521',        chip: 'OM', bg: '#ff7a00', fg: '#fff' },
    { key: 'wave',    name: 'Wave',            sub: '•• •• •• 7782',        chip: 'W',  bg: '#1ec3ff', fg: '#001624' },
    { key: 'mtn',     name: 'MTN MoMo',       sub: '•• •• •• 9012',        chip: 'M',  bg: '#ffce00', fg: '#3a2900' },
  ]
  const m = methods.find(x => x.key === method) || methods[0]
  const fees = method === 'eyespay' ? 0 : Math.round(amount * 0.01)
  const total = amount + fees

  if (step === 'success') {
    return (
      <SheetBackdrop onClose={onClose}>
        <div style={{ padding: '8px 24px 32px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', flex: 1 }}>
          <div style={{ width: 96, height: 96, borderRadius: '50%', marginTop: 28, background: `radial-gradient(circle at 50% 40%, ${accent}55, transparent 65%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <div style={{ width: 70, height: 70, borderRadius: '50%', background: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 14px 30px ${accent}66` }}>
              <Icon d={G.check} size={36} stroke={3.2} style={{ color: '#06231a' }} />
            </div>
          </div>
          <h2 style={{ margin: '22px 0 6px', fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.4 }}>Paiement protégé</h2>
          <p style={{ margin: 0, fontSize: 13.5, color: EYESPAY.textMuted, maxWidth: 280, lineHeight: 1.45 }}>
            Tes fonds sont en séquestre. Marché Akwaba sera crédité dès que tu confirmes la réception.
          </p>
          <div style={{ width: '100%', marginTop: 22, borderRadius: 18, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, padding: 16, textAlign: 'left' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <ShopMini accent={accent} />
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 19, fontWeight: 800, color: '#fff' }}>{fmt(total)}</div>
            </div>
            <div style={{ height: 1, background: EYESPAY.cardLine, margin: '13px 0' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 12.5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: EYESPAY.textMuted }}><span>Méthode</span><span style={{ color: '#fff', fontWeight: 600 }}>{m.name}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: EYESPAY.textMuted }}><span>Référence</span><span style={{ color: '#fff', fontFamily: 'JetBrains Mono, monospace' }}>EY-8A42K</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: EYESPAY.textMuted }}><span>Statut</span><span style={{ color: accent, fontWeight: 700 }}>● En séquestre</span></div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 9, width: '100%', marginTop: 18 }}>
            <button onClick={onClose} style={{ flex: 1, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer', padding: '13px', borderRadius: 14, fontSize: 14, fontWeight: 800, background: 'transparent', color: '#fff' }}>Fermer</button>
            <button onClick={onClose} style={{ flex: 1, border: 'none', cursor: 'pointer', padding: '13px', borderRadius: 14, fontSize: 14, fontWeight: 800, background: accent, color: '#06231a' }}>Voir le suivi</button>
          </div>
        </div>
      </SheetBackdrop>
    )
  }

  return (
    <SheetBackdrop onClose={onClose}>
      <div style={{ padding: '12px 20px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>Payer ce vendeur</h2>
        <div onClick={onClose} style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: EYESPAY.textSoft }}>
          <Icon d={G.x} size={16} stroke={2.4} />
        </div>
      </div>
      <div className="scr" style={{ padding: '14px 20px 16px', overflowY: 'auto', flex: 1 }}>
        {/* recipient */}
        <div style={{ padding: 14, borderRadius: 16, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}` }}>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 10 }}>Destinataire</div>
          <ShopMini accent={accent} size={42} />
        </div>
        {/* amount */}
        <div style={{ marginTop: 18, padding: '22px 18px 16px', borderRadius: 18, background: `linear-gradient(160deg, ${accent}1a, ${accent}05)`, border: `1px solid ${accent}33`, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>Montant</div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 8 }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 44, fontWeight: 800, color: '#fff', letterSpacing: -1.5 }}>{amount.toLocaleString('fr-FR')}</span>
            <span style={{ fontSize: 16, fontWeight: 700, color: EYESPAY.textSoft }}>F</span>
          </div>
          <div style={{ display: 'flex', gap: 7, justifyContent: 'center', marginTop: 14, flexWrap: 'wrap' }}>
            {presets.map(v => (
              <span key={v} onClick={() => setAmount(v)} style={{ padding: '7px 13px', borderRadius: 999, fontSize: 12.5, fontWeight: 700, cursor: 'pointer', background: v === amount ? '#fff' : 'rgba(255,255,255,0.06)', color: v === amount ? '#06231a' : '#fff', border: `1px solid ${v === amount ? '#fff' : EYESPAY.cardLine}` }}>{v.toLocaleString('fr-FR')} F</span>
            ))}
          </div>
        </div>
        {/* methods */}
        <div style={{ marginTop: 18, fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 9 }}>Moyen de paiement</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {methods.map(opt => (
            <div key={opt.key} onClick={() => setMethod(opt.key)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 13px', borderRadius: 14, cursor: 'pointer', background: EYESPAY.cardFill, border: `1.5px solid ${opt.key === method ? accent : EYESPAY.cardLine}`, boxShadow: opt.key === method ? `0 0 0 3px ${accent}1c` : 'none', transition: 'all .15s' }}>
              <div style={{ width: 36, height: 36, borderRadius: 11, background: opt.bg, color: opt.fg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800, letterSpacing: -0.4, fontFamily: 'JetBrains Mono, monospace', flexShrink: 0 }}>{opt.chip}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{opt.name}</div>
                <div style={{ fontSize: 11.5, color: EYESPAY.textMuted, marginTop: 1 }}>{opt.sub}</div>
              </div>
              <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${opt.key === method ? accent : EYESPAY.cardLine}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {opt.key === method && <div style={{ width: 10, height: 10, borderRadius: '50%', background: accent }} />}
              </div>
            </div>
          ))}
        </div>
        {/* summary */}
        <div style={{ marginTop: 18, padding: 13, borderRadius: 14, background: 'rgba(255,255,255,0.03)', border: `1px solid ${EYESPAY.cardLine}`, fontSize: 12.5 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: EYESPAY.textMuted }}><span>Montant</span><span style={{ color: '#fff', fontFamily: 'JetBrains Mono, monospace' }}>{fmt(amount)}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, color: EYESPAY.textMuted }}><span>Frais</span><span style={{ color: fees ? '#fff' : accent, fontFamily: 'JetBrains Mono, monospace' }}>{fees ? fmt(fees) : 'Gratuit'}</span></div>
          <div style={{ height: 1, background: EYESPAY.cardLine, margin: '9px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span style={{ color: '#fff', fontWeight: 800, fontSize: 13.5 }}>Total à débiter</span><span style={{ color: '#fff', fontFamily: 'JetBrains Mono, monospace', fontWeight: 800, fontSize: 16 }}>{fmt(total)}</span></div>
        </div>
      </div>
      {/* sticky CTA */}
      <div style={{ padding: '12px 20px 22px', borderTop: `1px solid ${EYESPAY.cardLine}`, background: '#0a1510', flexShrink: 0 }}>
        <button onClick={() => setStep('success')} style={{ width: '100%', border: 'none', cursor: 'pointer', padding: '15px', borderRadius: 16, fontSize: 15, fontWeight: 800, background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: `0 12px 30px ${accent}55` }}>
          <Icon d={G.shield} size={18} stroke={0} style={{ fill: '#06231a' }} /> Payer {fmt(total)} en séquestre
        </button>
        <div style={{ marginTop: 9, textAlign: 'center', fontSize: 11, color: EYESPAY.textMuted, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
          <Icon d={G.shield} size={11} style={{ color: accent }} /> Tes fonds ne sont libérés qu'à la réception
        </div>
      </div>
    </SheetBackdrop>
  )
}

// ── SHARE SHEET ──────────────────────────────────────────────
export function ShareSheetB({ onClose, accent }) {
  const [copied, setCopied] = React.useState(false)
  const link = 'eyespay.app/m/akwaba'
  const targets = [
    { key: 'wa',   name: 'WhatsApp',   bg: '#25d366', fg: '#fff',    d: 'M20 4.5C16.5 1 11.5.6 7.7 3 4 5.3 2.4 9.9 4 14L3 20l6.2-1.6c3.8 2 8.5 1.4 11.4-1.6 3.6-3.7 3.6-9.7-.6-12.3z' },
    { key: 'sms',  name: 'Messages',   bg: '#34c759', fg: '#fff',    d: 'M21 11.5a8.5 8.5 0 0 1-12.6 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5Z' },
    { key: 'dm',   name: 'Eyespay DM', bg: accent,    fg: '#06231a', d: G.bolt },
    { key: 'more', name: 'Plus',       bg: 'rgba(255,255,255,0.08)', fg: '#fff', d: 'M5 12h.01M12 12h.01M19 12h.01' },
  ]
  const copy = () => { setCopied(true); setTimeout(() => setCopied(false), 1800) }

  return (
    <SheetBackdrop onClose={onClose}>
      <div style={{ padding: '12px 20px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>Partager la boutique</h2>
        <div onClick={onClose} style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: EYESPAY.textSoft }}>
          <Icon d={G.x} size={16} stroke={2.4} />
        </div>
      </div>
      <div className="scr" style={{ padding: '16px 20px 24px', overflowY: 'auto', flex: 1 }}>
        {/* preview card */}
        <div style={{ position: 'relative', borderRadius: 22, overflow: 'hidden', border: `1px solid ${EYESPAY.cardLine}` }}>
          <div style={{ position: 'relative', height: 130 }}>
            <MediaBG hue={SHOPX.hue} showStamp={false} dim={0.2} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 30%, rgba(10,21,16,0.85) 100%)' }} />
            <div style={{ position: 'absolute', top: 12, right: 12, padding: '6px 11px', borderRadius: 999, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)', fontSize: 11, fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: 5 }}>
              <Icon d={G.shield} size={11} style={{ color: accent }} /> Vendeur protégé
            </div>
          </div>
          <div style={{ padding: '14px 16px 16px', background: '#0c1a13', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <ShopMini accent={accent} size={44} />
            <div style={{ flexShrink: 0, padding: '6px 10px', borderRadius: 10, background: accent, color: '#06231a', fontWeight: 800, fontSize: 11.5, fontFamily: 'JetBrains Mono, monospace' }}>EYESPAY</div>
          </div>
        </div>
        {/* link */}
        <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 8, padding: '5px 6px 5px 14px', borderRadius: 14, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}` }}>
          <Icon d={G.share} size={15} style={{ color: EYESPAY.textMuted, flexShrink: 0 }} />
          <span style={{ flex: 1, fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{link}</span>
          <button onClick={copy} style={{ border: 'none', cursor: 'pointer', padding: '8px 14px', borderRadius: 10, fontSize: 12.5, fontWeight: 800, background: copied ? accent : '#fff', color: '#06231a', display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0, transition: 'all .2s' }}>
            {copied ? <><Icon d={G.check} size={13} stroke={3} />Copié</> : 'Copier'}
          </button>
        </div>
        {/* share targets */}
        <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {targets.map(t => (
            <div key={t.key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, cursor: 'pointer' }}>
              <div style={{ width: 54, height: 54, borderRadius: 17, background: t.bg, color: t.fg, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 18px rgba(0,0,0,0.25)' }}>
                <Icon d={t.d} size={24} stroke={t.key === 'more' ? 2.6 : 1.8} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, color: EYESPAY.textSoft, textAlign: 'center' }}>{t.name}</span>
            </div>
          ))}
        </div>
        {/* QR */}
        <div style={{ marginTop: 22, padding: 18, borderRadius: 20, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ padding: 9, borderRadius: 14, background: 'rgba(255,255,255,0.04)', flexShrink: 0 }}>
            <FakeQR size={104} fg="#fff" />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 800, color: '#fff' }}>Scanner en magasin</div>
            <div style={{ fontSize: 11.5, color: EYESPAY.textMuted, marginTop: 4, lineHeight: 1.45 }}>Ton client ouvre la boutique en un scan, sans tapoter un lien.</div>
            <div style={{ marginTop: 9, display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 9px', borderRadius: 999, background: `${accent}1a`, color: accent, fontSize: 11, fontWeight: 800 }}>
              <Icon d={G.shield} size={11} /> Sécurisé Eyespay
            </div>
          </div>
        </div>
        <div style={{ marginTop: 18, display: 'flex', gap: 9 }}>
          <button style={{ flex: 1, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer', padding: '13px', borderRadius: 14, fontSize: 13, fontWeight: 700, background: 'transparent', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
            <Icon d={G.bookmark} size={15} /> Sauvegarder
          </button>
          <button style={{ flex: 1, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer', padding: '13px', borderRadius: 14, fontSize: 13, fontWeight: 700, background: 'transparent', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
            <Icon d="M14 6h6v6M20 6 10 16M5 5h5v5M5 14h5v5" size={15} /> Télécharger QR
          </button>
        </div>
      </div>
    </SheetBackdrop>
  )
}

// ── Overlay de recherche plein écran ──────────────────────────
function SearchOverlayB({ q, setQ, onClose, accent, onPick }) {
  const results = filterSortX(PRODX, { q, sort: 'pop' })
  const qq = q.trim()
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 60, background: 'rgba(4,9,7,0.96)', backdropFilter: 'blur(8px)', display: 'flex', flexDirection: 'column', animation: 'avFade .2s ease' }}>
      <div style={{ padding: '54px 14px 12px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1 }}>
          <SearchFieldX value={q} onChange={setQ} onClear={() => setQ('')} accent={accent} autoFocus glow placeholder="Que cherches-tu chez Akwaba ?" />
        </div>
        <span onClick={onClose} style={{ fontSize: 14, fontWeight: 700, color: accent, cursor: 'pointer', whiteSpace: 'nowrap' }}>Annuler</span>
      </div>
      <div className="scr" style={{ flex: 1, overflowY: 'auto', padding: '4px 16px 16px' }}>
        {!qq && (
          <>
            <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, margin: '6px 0 10px' }}>Recherches populaires</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 22 }}>
              {POPULARX.map(t => <ChipX key={t} label={t} onClick={() => setQ(t)} />)}
            </div>
            <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, margin: '6px 0 10px' }}>Catégories</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {CATSX.slice(1).map(c => (
                <div key={c} onClick={() => setQ(c)} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '11px 12px', borderRadius: 13, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer' }}>
                  <div style={{ width: 30, height: 30, borderRadius: 9, background: `${accent}22`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon d="M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z" size={15} />
                  </div>
                  <span style={{ flex: 1, fontSize: 14, fontWeight: 700 }}>{c}</span>
                  <span style={{ fontSize: 12, color: EYESPAY.textMuted }}>{catCountX(c)}</span>
                </div>
              ))}
            </div>
          </>
        )}
        {qq && (
          <>
            <div style={{ fontSize: 12.5, color: EYESPAY.textSoft, margin: '6px 2px 12px' }}>
              <b style={{ color: '#fff' }}>{results.length}</b> résultat{results.length > 1 ? 's' : ''} en direct
            </div>
            {results.length === 0
              ? <EmptyX q={q} accent={accent} onReset={() => setQ('')} />
              : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {results.map(p => <ProductRowX key={p.id} p={p} accent={accent} q={q} onClick={onPick} />)}
                </div>
              )}
          </>
        )}
      </div>
    </div>
  )
}

// ── VARIATION B ───────────────────────────────────────────────
export function BoutiqueB({ initialOverlay = false, initialQuery = '', initialPay = false, initialShare = false, initialPaySuccess = false, accent = EYESPAY.greenBright }) {
  const shop = SHOPX
  const [overlay, setOverlay] = React.useState(initialOverlay)
  const [q, setQ] = React.useState(initialQuery)
  const [follow, setFollow] = React.useState(false)
  const [cat, setCat] = React.useState('Tout')
  const [pay, setPay] = React.useState(initialPay || initialPaySuccess)
  const [share, setShare] = React.useState(initialShare)
  const grid = filterSortX(PRODX, { cat, sort: 'pop' })
  const feat = featuredX

  return (
    <div className="scr" style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, color: '#fff', fontFamily: 'Inter, sans-serif', overflowY: 'auto' }}>

      {/* big cover */}
      <div style={{ position: 'relative', height: 270 }}>
        <MediaBG hue={shop.hue} showStamp={false} dim={0.18} />
        <div style={{ position: 'absolute', top: 52, left: 14, right: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <GlassBtn d={G.back} />
          <div style={{ display: 'flex', gap: 8 }}>
            <GlassBtn d={G.bookmark} />
            <GlassBtn d={G.share} onClick={() => setShare(true)} />
          </div>
        </div>
        <div style={{ position: 'absolute', top: 104, right: 16, display: 'flex', alignItems: 'center', gap: 7, padding: '8px 13px', borderRadius: 999, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.16)' }}>
          <Icon d={G.star} size={15} stroke={0} style={{ fill: EYESPAY.yellow }} />
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 700 }}>{shop.rating}</span>
        </div>
      </div>

      {/* identity */}
      <div style={{ padding: '0 18px 30px', marginTop: -46, position: 'relative', zIndex: 5 }}>
        <div style={{ width: 86, height: 86, borderRadius: 24, background: `linear-gradient(135deg, oklch(0.64 0.17 ${shop.hue}), oklch(0.42 0.18 ${shop.hue + 34}))`, border: `3px solid ${EYESPAY.bgDeep}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 14px 36px rgba(0,0,0,0.55)' }}>
          <Icon d="M4 8h16l-1 12H5zM8 8V5a4 4 0 0 1 8 0v3" size={34} />
        </div>
        <div style={{ marginTop: 13, display: 'flex', alignItems: 'center', gap: 7 }}>
          <h1 style={{ margin: 0, fontSize: 27, fontWeight: 800, letterSpacing: -0.8 }}>{shop.name}</h1>
          {shop.verified && <Verified accent={accent} size={19} />}
        </div>
        <div style={{ marginTop: 6, fontSize: 13, color: EYESPAY.textMuted, display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
          <span style={{ padding: '3px 9px', borderRadius: 999, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, fontWeight: 700, color: EYESPAY.textSoft }}>{shop.cat}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Icon d={G.loc} size={13} /> {shop.loc}</span>
        </div>

        {/* stat strip */}
        <div style={{ marginTop: 15, display: 'flex', alignItems: 'center', borderRadius: 18, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, padding: '12px 0' }}>
          {[['Note', shop.rating, true], ['Avis', kCount(shop.reviews)], ['Abonnés', kCount(shop.followers)]].map((s, i) => (
            <React.Fragment key={s[0]}>
              {i > 0 && <div style={{ width: 1, height: 28, background: EYESPAY.cardLine }} />}
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: 17, fontWeight: 800, color: s[2] ? EYESPAY.yellow : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3 }}>
                  {s[2] && <Icon d={G.star} size={13} stroke={0} style={{ fill: EYESPAY.yellow }} />}{s[1]}
                </div>
                <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 2 }}>{s[0]}</div>
              </div>
            </React.Fragment>
          ))}
        </div>

        <div style={{ marginTop: 11, display: 'flex', gap: 8 }}>
          <button onClick={() => setFollow(f => !f)} style={{ flex: 1, border: follow ? `1px solid ${EYESPAY.cardLine}` : 'none', cursor: 'pointer', padding: '13px', borderRadius: 14, fontSize: 14, fontWeight: 800, background: follow ? 'transparent' : accent, color: follow ? '#fff' : '#06231a' }}>{follow ? 'Abonné ✓' : '+ Suivre'}</button>
          <button onClick={() => setPay(true)} style={{ flex: 1, border: `1px solid ${accent}44`, cursor: 'pointer', padding: '13px', borderRadius: 14, fontSize: 14, fontWeight: 800, background: 'rgba(255,255,255,0.06)', color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
            <Icon d={G.bolt} size={16} /> Payer
          </button>
        </div>

        {/* search pill → overlay */}
        <div onClick={() => setOverlay(true)} style={{ marginTop: 16 }}>
          <SearchFieldX value="" readOnly accent={accent} big glow placeholder="Rechercher dans la boutique…" />
        </div>

        {/* featured best-seller */}
        <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 11 }}>
          <span style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>À la une</span>
        </div>
        <div style={{ borderRadius: 22, overflow: 'hidden', background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer', boxShadow: '0 16px 40px rgba(0,0,0,0.4)' }}>
          <div style={{ position: 'relative', height: 190 }}>
            <MediaBG hue={feat.hue} type={feat.type} showStamp={false} />
            <div style={{ position: 'absolute', bottom: 12, right: 12 }}><PricePill price={feat.price} accent={accent} big /></div>
          </div>
          <div style={{ padding: '13px 15px 15px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: -0.3 }}>{feat.name}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                <Stars value={feat.rating} size={12} />
                <span style={{ fontSize: 11.5, color: EYESPAY.textMuted }}>{feat.rating.toFixed(1)} · {feat.reviews} avis</span>
              </div>
            </div>
            <div style={{ width: 42, height: 42, borderRadius: 13, background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon d="m9 6 6 6-6 6" size={20} stroke={2.4} />
            </div>
          </div>
        </div>

        {/* category tiles */}
        <div style={{ marginTop: 24, fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 11 }}>Explorer par catégorie</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {CATSX.slice(1).map((c, i) => (
            <div key={c} onClick={() => setCat(c === cat ? 'Tout' : c)} style={{ position: 'relative', height: 84, borderRadius: 16, overflow: 'hidden', cursor: 'pointer', border: c === cat ? `2px solid ${accent}` : `1px solid ${EYESPAY.cardLine}` }}>
              <MediaBG hue={(shop.hue + i * 40) % 360} showStamp={false} dim={0.2} />
              <div style={{ position: 'absolute', inset: 0, padding: 12, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                <div style={{ fontSize: 15, fontWeight: 800, textShadow: '0 1px 6px rgba(0,0,0,0.6)' }}>{c}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.8)' }}>{catCountX(c)} articles</div>
              </div>
            </div>
          ))}
        </div>

        {/* all articles */}
        <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 11 }}>
          <span style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>{cat === 'Tout' ? 'Tous les articles' : cat} · {grid.length}</span>
          {cat !== 'Tout' && <span onClick={() => setCat('Tout')} style={{ fontSize: 12.5, fontWeight: 700, color: accent, cursor: 'pointer' }}>Tout voir</span>}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {grid.map(p => <ProductCardX key={p.id} p={p} accent={accent} noSold />)}
        </div>
      </div>

      {overlay && <SearchOverlayB q={q} setQ={setQ} onClose={() => setOverlay(false)} onPick={() => setOverlay(false)} accent={accent} />}
      {pay     && <PaySheetB   onClose={() => setPay(false)}   accent={accent} _initialSuccess={initialPaySuccess} />}
      {share   && <ShareSheetB onClose={() => setShare(false)} accent={accent} />}
    </div>
  )
}
