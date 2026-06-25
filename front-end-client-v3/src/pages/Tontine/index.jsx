import React from 'react'
import { useNavigate } from 'react-router-dom'
import { EYESPAY, Icon, I, Avatar, HeroTopo } from '../../shared/index.jsx'
import { api, getSession } from '../../services/api.js'
import NewTontineV3Plus from './NewV3Plus.jsx'

// ── TontineHeader ────────────────────────────────────────────
function TontineHeader({ accent, title, subtitle, onBack, action, variant = 'topo', emoji, hue = 145, stat }) {
  if (variant === 'topo') {
    return (
      <div style={{ position: 'relative' }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 200,
          background: `linear-gradient(180deg, #16a34a 0%, #0d4a2e 100%)`,
          overflow: 'hidden',
        }}>
          <HeroTopo accent={accent} style="topo" />
          <svg width="100%" height="40" viewBox="0 0 390 40" preserveAspectRatio="none" style={{ position: 'absolute', bottom: -1, left: 0 }}>
            <path d="M0 40 Q 195 0 390 40 L 390 40 L 0 40 Z" fill={EYESPAY.bgDeep} />
          </svg>
        </div>
        <div style={{
          position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: 'calc(env(safe-area-inset-top,44px) + 12px) 14px 0', color: '#fff',
        }}>
          <div onClick={onBack} style={{
            width: 38, height: 38, borderRadius: '50%',
            background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}>{I.back}</div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 15, fontWeight: 800 }}>{title}</div>
            {subtitle && <div style={{ fontSize: 10, opacity: 0.75 }}>{subtitle}</div>}
          </div>
          {action || (
            <div style={{
              width: 38, height: 38, borderRadius: '50%',
              background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{I.more}</div>
          )}
        </div>
        <div style={{ height: 24 }} />
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div style={{
        position: 'sticky', top: 0, zIndex: 6,
        background: 'rgba(10, 26, 19, 0.92)',
        backdropFilter: 'blur(20px) saturate(160%)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{
          padding: 'calc(env(safe-area-inset-top,44px) + 12px) 14px 12px', display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div onClick={onBack} style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer',
          }}>{I.back}</div>
          {emoji && (
            <div style={{
              width: 36, height: 36, borderRadius: 12,
              background: `linear-gradient(135deg, oklch(0.65 0.20 ${hue}), oklch(0.40 0.18 ${hue + 30}))`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, lineHeight: 1, flexShrink: 0,
            }}>{emoji}</div>
          )}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{title}</div>
            {subtitle && <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600 }}>{subtitle}</div>}
          </div>
          {action || (
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
            }}>{I.more}</div>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'colored') {
    return (
      <div style={{ position: 'relative' }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 220,
          background: `linear-gradient(135deg, oklch(0.60 0.20 ${hue}), oklch(0.32 0.18 ${hue + 40}))`,
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.25, pointerEvents: 'none',
            backgroundImage: 'radial-gradient(circle at 14% 22%, #fff 1.5px, transparent 2px), radial-gradient(circle at 78% 30%, #fff 1px, transparent 1.5px), radial-gradient(circle at 30% 72%, #fff 2px, transparent 2.5px), radial-gradient(circle at 86% 78%, #fff 1.5px, transparent 2px), radial-gradient(circle at 50% 48%, #fff 1px, transparent 1.5px)',
          }} />
          <div style={{
            position: 'absolute', top: -60, right: -60, width: 220, height: 220, borderRadius: '50%',
            background: `radial-gradient(circle, oklch(0.80 0.20 ${hue} / 0.55) 0%, transparent 70%)`,
            filter: 'blur(20px)',
          }} />
          <svg width="100%" height="40" viewBox="0 0 390 40" preserveAspectRatio="none" style={{ position: 'absolute', bottom: -1, left: 0 }}>
            <path d="M0 40 Q 195 0 390 40 L 390 40 L 0 40 Z" fill={EYESPAY.bgDeep} />
          </svg>
        </div>
        <div style={{
          position: 'relative', padding: 'calc(env(safe-area-inset-top,44px) + 12px) 14px 0', color: '#fff',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div onClick={onBack} style={{
              width: 38, height: 38, borderRadius: '50%',
              background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.18)',
              backdropFilter: 'blur(12px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
            }}>{I.back}</div>
            {action || (
              <div style={{
                width: 38, height: 38, borderRadius: '50%',
                background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.18)',
                backdropFilter: 'blur(12px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{I.more}</div>
            )}
          </div>
          <div style={{ padding: '18px 8px 0', display: 'flex', alignItems: 'flex-end', gap: 12 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 18,
              background: 'rgba(255,255,255,0.18)',
              border: '1px solid rgba(255,255,255,0.30)',
              backdropFilter: 'blur(8px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 30, lineHeight: 1, flexShrink: 0,
              boxShadow: '0 8px 20px rgba(0,0,0,0.20)',
            }}>{emoji || '👥'}</div>
            <div style={{ flex: 1, minWidth: 0, paddingBottom: 4 }}>
              <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {title}
              </div>
              {subtitle && <div style={{ fontSize: 14, opacity: 0.80, marginTop: 2, fontWeight: 600 }}>{subtitle}</div>}
            </div>
          </div>
        </div>
        <div style={{ height: 28 }} />
      </div>
    );
  }

  if (variant === 'card-cover') {
    return (
      <>
        <div style={{
          padding: 'calc(env(safe-area-inset-top,44px) + 12px) 14px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div onClick={onBack} style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer',
          }}>{I.back}</div>
          <span style={{ fontSize: 14, fontWeight: 700, color: EYESPAY.textMuted, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            {subtitle || 'Détail'}
          </span>
          {action || (
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
            }}>{I.more}</div>
          )}
        </div>
        <div style={{ padding: '12px 16px 14px' }}>
          <div style={{
            padding: '20px 18px', borderRadius: 24,
            background: `linear-gradient(135deg, oklch(0.45 0.18 ${hue} / 0.45), rgba(255,255,255,0.02))`,
            border: `1px solid oklch(0.65 0.20 ${hue} / 0.40)`,
            position: 'relative', overflow: 'hidden',
            boxShadow: `0 14px 36px oklch(0.50 0.20 ${hue} / 0.30)`,
          }}>
            <div style={{
              position: 'absolute', top: -50, right: -50, width: 180, height: 180, borderRadius: '50%',
              background: `radial-gradient(circle, oklch(0.70 0.20 ${hue} / 0.50) 0%, transparent 70%)`,
              filter: 'blur(20px)',
            }} />
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{
                width: 58, height: 58, borderRadius: 18,
                background: 'rgba(255,255,255,0.16)',
                border: '1px solid rgba(255,255,255,0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 32, lineHeight: 1, flexShrink: 0,
              }}>{emoji || '👥'}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.5 }}>{title}</div>
                {stat && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 4 }}>
                    <span style={{
                      width: 7, height: 7, borderRadius: '50%',
                      background: accent, boxShadow: `0 0 6px ${accent}`,
                    }} />
                    <span style={{ fontSize: 14, color: '#fff', fontWeight: 600 }}>{stat}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return null;
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  TONTINES LIST                                               ║
// ╚══════════════════════════════════════════════════════════════╝
const EMOJIS = ['👥', '💰', '🏘️', '💼', '🎯', '🤝', '🌟', '🏆']
function tontineEmoji(id) { return EMOJIS[id.charCodeAt(0) % EMOJIS.length] }
function fmtEcheance(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  const diff = Math.ceil((d - Date.now()) / 86400000)
  if (diff < 0) return 'Expiré'
  if (diff === 0) return "Aujourd'hui"
  if (diff === 1) return 'Demain'
  if (diff < 7) return `${diff} jours`
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
}

function TontineList({ accent, onOpenDetail, onNew }) {
  const { userId } = getSession()
  const [tontines, setTontines] = React.useState([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    api.getTontines()
      .then(data => {
        const mine = data.filter(t =>
          t.adminId === userId || (t.membres || []).includes(userId)
        )
        setTontines(mine)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [userId])

  const active = tontines.filter(t => t.statut !== 'CLOTURE').map(t => ({
    id:         t.id,
    name:       t.nom,
    emoji:      tontineEmoji(t.id),
    size:       (t.membres || []).length + 1,
    cycle:      1,
    cotis:      Number(t.montantCible),
    hue:        145,
    myTurn:     t.adminId === userId,
    dueIn:      fmtEcheance(t.dateEcheance),
    myPosition: t.adminId === userId ? 1 : ((t.membres || []).indexOf(userId) + 2),
    members:    [],
    admin:      t.admin?.nom || '—',
    collected:  Number(t.montantCollecte || 0),
    _raw:       t,
  }))
  const invitations = []
  const totalPot = active.reduce((s, t) => s + t.cotis, 0)
  const totalCollecte = active.reduce((s, t) => s + t.collected, 0)
  const totalRestant = Math.max(0, totalPot - totalCollecte)

  if (loading) return (
    <div style={{ width:'100%', minHeight:'100%', background:EYESPAY.bgDeep }}>
      <TontineHeader accent={accent} variant="topo" emoji="💰" hue={145} title="Mes Tontines" subtitle="Chargement…" onBack={() => {}} action={<div style={{ width:38 }} />} />
      <div style={{ padding:'0 16px', display:'flex', flexDirection:'column', gap:10 }}>
        {[1,2,3].map(i => <div key={i} className="shimmer-bg" style={{ height:88, borderRadius:18 }} />)}
      </div>
    </div>
  )

  return (
    <div style={{
      width: '100%', height: '100%', overflow: 'auto',
      background: EYESPAY.bgDeep, position: 'relative',
    }}>
      <TontineHeader
        accent={accent}
        variant="topo"
        emoji="💰"
        hue={145}
        title="Mes Tontines"
        subtitle={`${active.length} active${active.length !== 1 ? 's' : ''}`}
        stat={`${totalPot.toLocaleString('fr-FR')} XOF · objectif total`}
        onBack={() => {}}
        action={
          <div onClick={onNew} style={{
            padding: '7px 12px', borderRadius: 999,
            background: '#fff', color: '#06231a',
            fontSize: 14, fontWeight: 800,
            display: 'inline-flex', alignItems: 'center', gap: 4,
            whiteSpace: 'nowrap', cursor: 'pointer',
          }}>
            <Icon d="M12 5v14M5 12h14" size={12} stroke={2.5} />
            Nouvelle
          </div>
        }
      />

      {/* Stats card */}
      <div style={{
        margin: '0 16px 18px', padding: 16, borderRadius: 22,
        background: `linear-gradient(135deg, ${accent}1f, rgba(74,222,128,0.04))`,
        border: `1px solid ${accent}40`,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
              Total dans mes tontines
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4, whiteSpace: 'nowrap' }}>
              <span style={{ fontSize: 28, fontWeight: 800, color: '#fff', letterSpacing: -0.8 }}>
                {totalPot.toLocaleString('fr-FR').replace(/ /g, ' ')}
              </span>
              <span style={{ fontSize: 14, color: EYESPAY.textSoft, fontWeight: 700 }}>XOF</span>
            </div>
            <div style={{ fontSize: 14, color: accent, fontWeight: 700, marginTop: 2 }}>
              {active.length > 0 ? `${totalCollecte.toLocaleString('fr-FR')} XOF déjà collectés` : 'Aucune tontine active'}
            </div>
          </div>
          <div style={{
            padding: '6px 12px', borderRadius: 999,
            background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.10)',
            fontSize: 10, fontWeight: 700, color: '#fff',
          }}>● {active.length} active{active.length !== 1 ? 's' : ''}</div>
        </div>
        <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
          {[
            { l: 'Collecté', v: totalCollecte, c: accent },
            { l: 'Restant', v: totalRestant, c: EYESPAY.textSoft },
            { l: 'Objectif', v: totalPot, c: EYESPAY.textSoft },
          ].map((s, i) => (
            <div key={i} style={{ flex: 1, padding: '8px 10px', borderRadius: 10, background: 'rgba(255,255,255,0.04)' }}>
              <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.4 }}>{s.l}</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: s.c, marginTop: 2, whiteSpace: 'nowrap' }}>
                {s.v.toLocaleString('fr-FR')}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Invitation */}
      {invitations.length > 0 && (
        <div style={{ padding: '0 16px 18px' }}>
          <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
            Invitations · {invitations.length}
          </div>
          {invitations.map((inv, i) => (
            <div key={i} style={{
              padding: 14, borderRadius: 18,
              background: `${accent}10`, border: `1px solid ${accent}40`,
              position: 'relative', overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', top: -30, right: -30, width: 100, height: 100, borderRadius: '50%',
                background: `radial-gradient(circle, ${accent}40 0%, transparent 70%)`,
              }} />
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 14,
                  background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`, color: '#06231a',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: `0 6px 14px ${accent}55`, flexShrink: 0,
                }}>{I.users}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>{inv.name}</div>
                  <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 2 }}>
                    <strong style={{ color: '#fff' }}>{inv.from}</strong> t'invite · {inv.cotis.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF/mois · {inv.size} membres
                  </div>
                </div>
              </div>
              <div style={{ position: 'relative', display: 'flex', gap: 8, marginTop: 12 }}>
                <div style={{
                  flex: 1, padding: '8px 0', borderRadius: 12,
                  background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
                  textAlign: 'center', fontSize: 14, fontWeight: 700, color: EYESPAY.textSoft,
                }}>Plus tard</div>
                <div style={{
                  flex: 1.5, padding: '8px 0', borderRadius: 12,
                  background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
                  textAlign: 'center', fontSize: 14, fontWeight: 800, color: '#06231a',
                  boxShadow: `0 4px 12px ${accent}55`,
                }}>Rejoindre</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Active list */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10,
        }}>
          <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Tontines actives
          </div>
          <span style={{ fontSize: 14, color: accent, fontWeight: 700 }}>Trier ↓</span>
        </div>
        {active.length === 0 && (
          <div style={{ textAlign:'center', padding:'32px 24px', color: EYESPAY.textMuted }}>
            <div style={{ fontSize:32, marginBottom:10 }}>{I.users}</div>
            <div style={{ fontSize:14, fontWeight:700, color:'#fff', marginBottom:6 }}>Aucune tontine</div>
            <div style={{ fontSize: 14, marginBottom:16 }}>Crée ta première tontine ou attends d'être invité.</div>
            <div onClick={onNew} style={{
              display:'inline-flex', alignItems:'center', gap:6,
              padding:'10px 20px', borderRadius:999,
              background:`linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
              color:'#06231a', fontSize: 14, fontWeight:800, cursor:'pointer',
            }}>
              <Icon d="M12 5v14M5 12h14" size={12} stroke={2.5} />
              Créer une tontine
            </div>
          </div>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {active.map((tn, i) => {
            const progress = tn.cycle / tn.size;
            return (
              <div key={i}
                onClick={() => onOpenDetail && onOpenDetail(tn)}
                style={{
                  padding: 14, borderRadius: 18,
                  background: tn.myTurn
                    ? `linear-gradient(135deg, ${accent}1a, rgba(74,222,128,0.04))`
                    : 'rgba(255,255,255,0.04)',
                  border: tn.myTurn
                    ? `1px solid ${accent}66`
                    : '1px solid rgba(255,255,255,0.07)',
                  position: 'relative', overflow: 'hidden',
                  cursor: 'pointer',
                  boxShadow: tn.myTurn ? `0 0 24px ${accent}22` : 'none',
                }}>
                <div style={{
                  position: 'absolute', top: -30, right: -30, width: 110, height: 110, borderRadius: '50%',
                  background: `radial-gradient(circle, oklch(0.65 0.20 ${tn.hue} / 0.25) 0%, transparent 70%)`,
                }} />
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 14,
                    background: `linear-gradient(135deg, oklch(0.65 0.20 ${tn.hue}), oklch(0.40 0.18 ${tn.hue + 30}))`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 22, lineHeight: 1, flexShrink: 0,
                  }}>{tn.emoji}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>{tn.name}</span>
                      {tn.myTurn && (
                        <span style={{
                          padding: '2px 7px', borderRadius: 999,
                          background: accent, color: '#06231a',
                          fontSize: 9, fontWeight: 800, whiteSpace: 'nowrap',
                        }}>● TON TOUR</span>
                      )}
                    </div>
                    <div style={{ fontSize: 14, color: EYESPAY.textMuted, marginTop: 2, whiteSpace: 'nowrap' }}>
                      {tn.cotis.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF/mois · {tn.size} membres
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase' }}>Position</div>
                    <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>{tn.myPosition}<span style={{ opacity: 0.4 }}>/{tn.size}</span></div>
                  </div>
                </div>
                {/* Progress + due */}
                <div style={{ position: 'relative' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, marginBottom: 4 }}>
                    <span style={{ color: EYESPAY.textMuted, fontWeight: 600 }}>Cycle {tn.cycle}/{tn.size}</span>
                    <span style={{ color: tn.myTurn ? accent : EYESPAY.textSoft, fontWeight: 700 }}>
                      Prochain versement · {tn.dueIn}
                    </span>
                  </div>
                  <div style={{
                    height: 5, borderRadius: 999,
                    background: 'rgba(255,255,255,0.08)', overflow: 'hidden',
                  }}>
                    <div style={{
                      width: `${progress * 100}%`, height: '100%',
                      background: `linear-gradient(90deg, ${accent}, ${EYESPAY.greenLime})`,
                      boxShadow: `0 0 8px ${accent}66`,
                    }} />
                  </div>
                  <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                    {tn.members.map((m, j) => (
                      <div key={m} style={{ marginLeft: j ? -8 : 0 }}>
                        <Avatar name={m} size={22} ring={EYESPAY.bgDeep} />
                      </div>
                    ))}
                    <span style={{ fontSize: 10, color: EYESPAY.textSoft, marginLeft: 6, whiteSpace: 'nowrap' }}>
                      +{tn.size - tn.members.length} autres
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Discover */}
      <div style={{ padding: '20px 16px 100px' }}>
        <div style={{
          padding: 14, borderRadius: 18,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 40, height: 40, borderRadius: 12,
            background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
            color: '#06231a',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 6px 14px ${accent}55`,
          }}>
            <Icon d="M12 3v6M12 15v6M3 12h6M15 12h6M5.5 5.5l4 4M14.5 14.5l4 4M5.5 18.5l4-4M14.5 9.5l4-4" size={18} stroke={1.6} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>Découvre des tontines publiques</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>
              Rejoins une tontine de confiance près de chez toi
            </div>
          </div>
          <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
        </div>
      </div>
    </div>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  TONTINE DETAIL                                              ║
// ╚══════════════════════════════════════════════════════════════╝
function TontineDetail({ accent, tontine, onBack }) {
  const navigate = useNavigate();
  const { userId } = getSession();
  const t = tontine || {
    name: 'Tontine', emoji: '👥', size: 1, cycle: 1, cotis: 0, hue: 145,
    myPosition: 1, dueIn: '—',
  };

  // Données réelles : objectif = montantCible, collecté = montantCollecte
  const raw = t._raw || {};
  const pot = Number(raw.montantCible ?? t.cotis) || 0;
  const collected = Number(raw.montantCollecte ?? t.collected ?? 0) || 0;
  const progress = pot > 0 ? Math.min(1, collected / pot) : 0;
  const restant = Math.max(0, pot - collected);

  // Membres réels chargés depuis le backend (admin + membres invités)
  const [members, setMembers] = React.useState([]);
  React.useEffect(() => {
    const id = raw.id || t.id;
    if (!id) return;
    api.getTontine(id)
      .then(d => {
        const list = [];
        // L'admin occupe la première position
        list.push({
          n: d.admin?.nom || 'Admin', role: 'Administrateur', status: 'paid', i: 1, due: '—',
          me: d.adminId === userId,
        });
        // Puis les membres invités
        (d.membres || []).forEach((mid, idx) => {
          list.push({
            n: 'Membre', role: `Membre ${idx + 2}`, status: 'pending', i: idx + 2, due: 'À venir',
            me: mid === userId,
          });
        });
        setMembers(list);
      })
      .catch(() => {});
  }, [raw.id, t.id, userId]);

  // Pas d'historique de versements côté backend pour l'instant
  const history = [];

  return (
    <div style={{
      width: '100%', height: '100%', overflow: 'auto', position: 'relative',
      background: EYESPAY.bgDeep,
    }}>
      <TontineHeader
        accent={accent}
        variant="colored"
        emoji={t.emoji}
        hue={t.hue}
        title={t.name}
        subtitle={`${t.size} membre${t.size > 1 ? 's' : ''} · échéance ${t.dueIn}`}
        stat={`Objectif ${pot.toLocaleString('fr-FR')} XOF · ${t.size} membres`}
        onBack={onBack}
      />

      {/* Big pot card */}
      <div style={{ padding: '0 16px 18px' }}>
        <div style={{
          padding: 20, borderRadius: 24,
          background: `linear-gradient(135deg, oklch(0.45 0.18 ${t.hue} / 0.40), rgba(0,0,0,0.40))`,
          border: `1px solid oklch(0.65 0.20 ${t.hue} / 0.45)`,
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: -50, right: -50, width: 180, height: 180, borderRadius: '50%',
            background: `radial-gradient(circle, oklch(0.70 0.20 ${t.hue} / 0.55) 0%, transparent 70%)`,
            filter: 'blur(10px)',
          }} />

          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <span style={{
              padding: '4px 10px', borderRadius: 999,
              background: 'rgba(255,255,255,0.12)',
              color: '#fff', fontSize: 10, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}>● Cagnotte commune</span>
            <div style={{ fontSize: 32, lineHeight: 1, filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.30))' }}>{t.emoji}</div>
          </div>

          <div style={{ position: 'relative' }}>
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
              Pot total à reverser
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4, whiteSpace: 'nowrap' }}>
              <span style={{ fontSize: 42, fontWeight: 800, color: '#fff', letterSpacing: -1.6 }}>
                {pot.toLocaleString('fr-FR')}</span>
              <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', fontWeight: 700 }}>XOF</span>
            </div>
            <div style={{ fontSize: 14, color: accent, fontWeight: 700, marginTop: 4 }}>
              {collected.toLocaleString('fr-FR')} déjà collectés · {restant.toLocaleString('fr-FR')} restant
            </div>
          </div>

          <div style={{ position: 'relative', marginTop: 14 }}>
            <div style={{
              height: 8, borderRadius: 999,
              background: 'rgba(0,0,0,0.30)', overflow: 'hidden',
            }}>
              <div style={{
                width: `${progress * 100}%`, height: '100%',
                background: `linear-gradient(90deg, ${accent}, ${EYESPAY.greenLime})`,
                boxShadow: `0 0 12px ${accent}88`,
              }} />
            </div>
            <div style={{
              marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              fontSize: 10, fontWeight: 700,
            }}>
              <span style={{ color: 'rgba(255,255,255,0.65)' }}>{Math.round(progress * 100)}% collecté</span>
              <span style={{ color: '#fff' }}>Échéance · {t.dueIn}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action row */}
      <div style={{
        margin: '0 16px 18px',
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8,
      }}>
        {[
          { l: 'Payer ma part', ic: I.send, c: accent, primary: true, onPress: () => navigate('/send') },
          { l: 'Inviter', ic: I.users, onPress: () => navigate('/messages') },
          { l: 'Discussion', ic: <Icon d="M21 11a8 8 0 0 1-3.5 6.5L18 22l-4-2.5a8 8 0 0 1-11-7A8 8 0 0 1 11 3a8 8 0 0 1 10 8z" />, onPress: () => navigate('/messages') },
        ].map((a, i) => (
          <div key={i} onClick={a.onPress} style={{
            padding: '14px 4px 10px', borderRadius: 18,
            background: a.primary ? `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})` : 'rgba(255,255,255,0.05)',
            border: a.primary ? 'none' : '1px solid rgba(255,255,255,0.08)',
            color: a.primary ? '#06231a' : '#fff',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
            boxShadow: a.primary ? `0 6px 16px ${accent}55` : 'none',
            cursor: 'pointer', WebkitTapHighlightColor: 'transparent',
          }}>
            {a.ic}
            <span style={{ fontSize: 14, fontWeight: 800, whiteSpace: 'nowrap' }}>{a.l}</span>
          </div>
        ))}
      </div>

      {/* Current beneficiary highlight */}
      <div style={{
        margin: '0 16px 18px', padding: 14, borderRadius: 18,
        background: `${accent}10`, border: `1px solid ${accent}40`,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <Avatar name={t.admin || 'Admin'} size={42} ring={EYESPAY.bgDeep} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 10, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.6 }}>
            Administrateur de la tontine
          </div>
          <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginTop: 1 }}>{t.admin || '—'}</div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>
            Objectif {pot.toLocaleString('fr-FR')} XOF · échéance {t.dueIn}
          </div>
        </div>
        <div style={{
          padding: '4px 10px', borderRadius: 999,
          background: 'rgba(74,222,128,0.20)', color: accent,
          fontSize: 9, fontWeight: 800, whiteSpace: 'nowrap',
        }}>{t.myTurn ? '★ Admin' : 'Membre'}</div>
      </div>

      {/* Members list */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10,
        }}>
          <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Membres · {members.length}
          </div>
          <span style={{ fontSize: 14, color: accent, fontWeight: 700 }}>Calendrier →</span>
        </div>
        <div style={{
          borderRadius: 18, overflow: 'hidden',
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        }}>
          {members.map((m, i) => {
            const cMap = {
              paid: { c: accent, lbl: '✓' },
              current: { c: accent, lbl: '●' },
              pending: { c: 'rgba(255,255,255,0.20)', lbl: m.i },
            };
            const cm = cMap[m.status];
            return (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '11px 12px',
                borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.04)',
                background: m.status === 'current'
                  ? `${accent}10`
                  : (m.me ? 'rgba(255,255,255,0.04)' : 'transparent'),
              }}>
                <div style={{
                  width: 26, height: 26, borderRadius: '50%',
                  background: m.status === 'paid' ? accent : (m.status === 'current' ? accent : 'rgba(255,255,255,0.06)'),
                  border: m.status === 'pending' ? '1.5px solid rgba(255,255,255,0.15)' : 'none',
                  color: m.status === 'pending' ? '#fff' : '#06231a',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 10, fontWeight: 800, flexShrink: 0,
                }}>{cm.lbl}</div>
                <Avatar name={m.n} size={28} ring={EYESPAY.bgDeep} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {m.n}
                    </span>
                    {m.me && (
                      <span style={{
                        padding: '1px 6px', borderRadius: 999,
                        background: `${accent}26`, color: accent,
                        fontSize: 8, fontWeight: 800,
                      }}>TOI</span>
                    )}
                  </div>
                  <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {m.role}
                  </div>
                </div>
                <div style={{ fontSize: 10, color: m.status === 'current' ? accent : EYESPAY.textSoft, fontWeight: 700, whiteSpace: 'nowrap', flexShrink: 0 }}>
                  {m.due}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* History */}
      <div style={{ padding: '20px 16px 14px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10,
        }}>
          <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Historique
          </div>
          <span style={{ fontSize: 14, color: accent, fontWeight: 700 }}>Tout voir</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {history.length === 0 ? (
            <div style={{
              padding: '18px 14px', borderRadius: 14,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>Aucun versement pour l'instant</div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 3 }}>
                Les versements appara�tront ici d�s le premier paiement.
              </div>
            </div>
          ) : history.map((h, i) => (
            <div key={i} style={{
              padding: '11px 14px', borderRadius: 14,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <div style={{
                width: 30, height: 30, borderRadius: 10,
                background: h.kind === 'received' ? `${accent}1f` : 'rgba(255,255,255,0.06)',
                color: h.kind === 'received' ? accent : EYESPAY.textSoft,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>{h.kind === 'received' ? I.arrowDL : I.arrowUR}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{h.who}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{h.date}</div>
              </div>
              <div style={{
                fontSize: 14, fontWeight: 800,
                color: h.amount > 0 ? accent : '#fff',
                whiteSpace: 'nowrap',
              }}>
                {h.amount > 0 ? '+' : '-'}{Math.abs(h.amount).toLocaleString('fr-FR')}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trust / settings list */}
      <div style={{ padding: '20px 16px 30px' }}>
        <div style={{
          borderRadius: 16, overflow: 'hidden',
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        }}>
          {[
            { ic: I.calendar, l: 'Calendrier', sub: `Prochain versement · ${t.dueIn}` },
            { ic: <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" size={15} />, l: 'Règles', sub: 'Convention de tontine signée', c: accent, badge: '✓' },
            { ic: <Icon d="M8 4h11a2 2 0 0 1 2 2v11M4 8v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z" size={15} />, l: 'Exporter', sub: 'PDF des relevés' },
          ].map((it, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px',
              borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.04)',
            }}>
              <div style={{
                width: 30, height: 30, borderRadius: 10,
                background: 'rgba(255,255,255,0.06)',
                color: it.c || '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>{it.ic}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{it.l}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{it.sub}</div>
              </div>
              {it.badge && (
                <span style={{
                  width: 20, height: 20, borderRadius: '50%',
                  background: accent, color: '#06231a',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 14, fontWeight: 800,
                }}>{it.badge}</span>
              )}
              <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ height: 'calc(100px + env(safe-area-inset-bottom, 0px))' }} />
    </div>
  );
}

// ── Main page with list/detail toggle ───────────────────────
function TontinePage({ tweaks = {} }) {
  const { accent = EYESPAY.greenBright } = tweaks;
  const [view, setView] = React.useState('list'); // 'list' | 'detail' | 'new'
  const [selectedTontine, setSelectedTontine] = React.useState(null);
  const [refreshKey, setRefreshKey] = React.useState(0); // force le re-fetch de la liste

  if (view === 'new') {
    return <NewTontineV3Plus onBack={() => { setRefreshKey(k => k + 1); setView('list'); }} />;
  }

  if (view === 'detail') {
    return (
      <TontineDetail
        accent={accent}
        tontine={selectedTontine}
        onBack={() => setView('list')}
      />
    );
  }

  return (
    <TontineList
      key={refreshKey}
      accent={accent}
      onNew={() => setView('new')}
      onOpenDetail={(tn) => {
        setSelectedTontine(tn);
        setView('detail');
      }}
    />
  );
}

export default function TontineWrapper() {
  return <TontinePage tweaks={{}} />;
}
