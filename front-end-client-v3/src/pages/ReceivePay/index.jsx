import React from 'react'
import { EYESPAY, Icon, I, Avatar, HeroTopo } from '../../shared/index.jsx'
import { getSession } from '../../services/api.js'

// ── Deterministic QR-like grid ───────────────────────────────
function FakeQR({ size = 240, fg = '#0a1410', bg = '#fff', accent = '#a3e635', initial = 'E' }) {
  const N = 21;
  const cells = [];
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      const isMarker =
        (r < 7 && c < 7) || (r < 7 && c >= N - 7) || (r >= N - 7 && c < 7);
      if (isMarker) continue;
      const on = ((r * 7 + c * 13 + r * c + 11) % 5) < 2;
      if (on) cells.push([r, c]);
    }
  }
  function Marker({ r, c }) {
    return (
      <g transform={`translate(${c * 12}, ${r * 12})`}>
        <rect width="84" height="84" rx="14" fill={bg} />
        <rect x="6" y="6" width="72" height="72" rx="10" fill={fg} />
        <rect x="14" y="14" width="56" height="56" rx="6" fill={bg} />
        <rect x="22" y="22" width="40" height="40" rx="4" fill={fg} />
      </g>
    );
  }
  const inner = N * 12;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${inner} ${inner}`}>
      {cells.map(([r, c], i) => (
        <rect key={i} x={c * 12} y={r * 12} width="10" height="10" rx="2" fill={fg} />
      ))}
      <Marker r={0} c={0} />
      <Marker r={0} c={N - 7} />
      <Marker r={N - 7} c={0} />
      <g transform={`translate(${inner / 2 - 30}, ${inner / 2 - 30})`}>
        <rect width="60" height="60" rx="14" fill={bg} />
        <rect x="4" y="4" width="52" height="52" rx="12" fill={accent} />
        <text x="30" y="40" textAnchor="middle" fontSize="28" fontWeight="900"
          fill={fg} fontFamily="Inter, system-ui">{initial}</text>
      </g>
    </svg>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  RECEIVE                                                     ║
// ╚══════════════════════════════════════════════════════════════╝
function ReceiveScreen({ accent, onBack }) {
  const [amount, setAmount] = React.useState('0');
  const [editing, setEditing] = React.useState(false);
  const storedUser = React.useMemo(() => {
    try { return JSON.parse(localStorage.getItem('eyespay_user') ?? '{}') } catch { return {} }
  }, [])
  const { userId } = getSession()
  const displayName = storedUser.fullName || storedUser.firstName || 'Mon compte'
  const displayInitial = displayName.charAt(0).toUpperCase() || 'E'
  const shortId = userId ? userId.slice(-12).toUpperCase() : '—'
  const num = parseInt(amount) || 0;
  const hasAmount = num > 0;

  return (
    <div style={{
      width: '100%', height: '100%', overflow: 'auto', position: 'relative',
      background: EYESPAY.bgDeep,
    }}>
      {/* Aurora top */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 240,
        background: `linear-gradient(180deg, ${EYESPAY.greenMid} 0%, #0d4a2e 100%)`,
        overflow: 'hidden',
      }}>
        <HeroTopo accent={accent} style="topo" />
        <svg width="100%" height="40" viewBox="0 0 390 40" preserveAspectRatio="none" style={{ position: 'absolute', bottom: -1, left: 0 }}>
          <path d="M0 40 Q 195 0 390 40 L 390 40 L 0 40 Z" fill={EYESPAY.bgDeep} />
        </svg>
      </div>

      {/* Top bar */}
      <div style={{
        position: 'relative', padding: 'calc(env(safe-area-inset-top,44px) + 12px) 14px 0',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div onClick={onBack} style={{
          width: 38, height: 38, borderRadius: '50%',
          background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
          backdropFilter: 'blur(12px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer',
        }}>{I.back}</div>
        <div style={{ textAlign: 'center', color: '#fff' }}>
          <div style={{ fontSize: 14, opacity: 0.75, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>Recevoir</div>
          <div style={{ fontSize: 15, fontWeight: 800 }}>Mon QR Eyespay</div>
        </div>
        <div style={{
          width: 38, height: 38, borderRadius: '50%',
          background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
          backdropFilter: 'blur(12px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
        }}>{I.more}</div>
      </div>

      {/* QR card */}
      <div style={{ padding: '22px 16px 0', position: 'relative' }}>
        <div style={{
          padding: 18, borderRadius: 28,
          background: '#fff',
          boxShadow: `0 24px 60px ${accent}22, 0 8px 30px rgba(0,0,0,0.45)`,
          position: 'relative', overflow: 'hidden',
        }}>
          {/* Decorative ticket notches */}
          <div style={{
            position: 'absolute', top: '50%', left: -10, width: 20, height: 20, borderRadius: '50%',
            background: EYESPAY.bgDeep, transform: 'translateY(-50%)',
          }} />
          <div style={{
            position: 'absolute', top: '50%', right: -10, width: 20, height: 20, borderRadius: '50%',
            background: EYESPAY.bgDeep, transform: 'translateY(-50%)',
          }} />

          {/* Brand row */}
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
              fontSize: 9, fontWeight: 800, whiteSpace: 'nowrap',
            }}>● VÉRIFIÉ</span>
          </div>

          {/* QR */}
          <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
            <div style={{ position: 'relative' }}>
              <FakeQR size={232} accent={accent} initial={displayInitial} />
              {[[0, 0, 0], [0, 1, 90], [1, 0, -90], [1, 1, 180]].map(([y, x, rot], i) => (
                <div key={i} style={{
                  position: 'absolute',
                  top: y ? undefined : -8,
                  bottom: y ? -8 : undefined,
                  left: x ? undefined : -8,
                  right: x ? -8 : undefined,
                  width: 18, height: 18,
                  borderTop: `2.5px solid ${accent}`,
                  borderLeft: `2.5px solid ${accent}`,
                  transform: `rotate(${rot}deg)`,
                  borderRadius: 4,
                }} />
              ))}
            </div>
          </div>

          {/* Identity */}
          <div style={{ marginTop: 14, textAlign: 'center' }}>
            <div style={{ fontSize: 17, fontWeight: 800, color: '#0a1410', letterSpacing: -0.4 }}>{displayName}</div>
            <div style={{ fontSize: 14, color: 'rgba(0,0,0,0.50)', fontFamily: 'JetBrains Mono, monospace', marginTop: 2, whiteSpace: 'nowrap' }}>
              EYP · {shortId}
            </div>
            {hasAmount && (
              <div style={{
                marginTop: 10, padding: '6px 12px', borderRadius: 999,
                background: `${accent}22`, color: '#06231a',
                display: 'inline-flex', alignItems: 'center', gap: 4,
                fontSize: 14, fontWeight: 800, whiteSpace: 'nowrap',
              }}>
                Demande {num.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Amount setter (collapsible) */}
      <div style={{ padding: '14px 16px 0' }}>
        {editing ? (
          <div style={{
            padding: 14, borderRadius: 18,
            background: 'rgba(255,255,255,0.04)', border: `1px solid ${accent}40`,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
                Montant demandé
              </span>
              <span onClick={() => { setEditing(false); setAmount('0'); }} style={{
                fontSize: 14, color: accent, fontWeight: 700, cursor: 'pointer',
              }}>Effacer</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 6, marginBottom: 10 }}>
              <span style={{ fontSize: 36, fontWeight: 800, color: '#fff', letterSpacing: -1.4, whiteSpace: 'nowrap' }}>
                {num.toLocaleString('fr-FR').replace(/ /g, ' ')}
              </span>
              <span style={{ fontSize: 14, color: EYESPAY.textSoft, fontWeight: 700 }}>XOF</span>
            </div>
            <div className="h-scroll" style={{ display: 'flex', gap: 6, overflowX: 'auto' }}>
              {[5000, 10000, 25000, 50000].map(q => (
                <div key={q}
                  onClick={() => setAmount(String(q))}
                  style={{
                    flexShrink: 0, padding: '7px 13px', borderRadius: 999,
                    background: num === q ? `${accent}22` : 'rgba(255,255,255,0.05)',
                    border: num === q ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.08)',
                    color: num === q ? '#fff' : EYESPAY.textSoft,
                    fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap',
                    cursor: 'pointer',
                  }}>
                  {q.toLocaleString('fr-FR').replace(/ /g, ' ')}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div
            onClick={() => { setEditing(true); setAmount('10000'); }}
            style={{
              padding: '12px 14px', borderRadius: 16,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
              display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer',
            }}>
            <div style={{
              width: 32, height: 32, borderRadius: 10,
              background: `${accent}1f`, color: accent,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <Icon d="M12 5v14M5 12h14" size={14} stroke={2.5} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Demander un montant précis</div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>Le QR contiendra le montant</div>
            </div>
            <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
          </div>
        )}
      </div>

      {/* Share strip */}
      <div style={{
        margin: '14px 16px 0',
        padding: '8px 8px 8px 14px', borderRadius: 999,
        background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
        boxShadow: `0 10px 24px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.30)`,
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <Icon d="M4 12v8h16v-8M12 4v12M8 8l4-4 4 4" size={18} style={{ color: '#06231a' }} />
        <span style={{ flex: 1, fontSize: 14, fontWeight: 800, color: '#06231a', letterSpacing: 0.2 }}>
          Partager mon QR
        </span>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: '#fff', color: '#06231a',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{I.chev}</div>
      </div>

      {/* Quick share row */}
      <div style={{
        marginTop: 14, padding: '0 16px',
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8,
      }}>
        {[
          { l: 'WhatsApp', ic: '💬' },
          { l: 'Lien', ic: '🔗' },
          { l: 'Copier ID', ic: '⎘' },
          { l: 'Imprimer', ic: '🖨' },
        ].map((s, i) => (
          <div key={i} style={{
            padding: '12px 4px 10px', borderRadius: 14,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
          }}>
            <span style={{ fontSize: 18 }}>{s.ic}</span>
            <span style={{ fontSize: 10, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap' }}>{s.l}</span>
          </div>
        ))}
      </div>

      {/* Recent receivers */}
      <div style={{ padding: '22px 16px 14px' }}>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
          Reçu récemment
        </div>
        <div style={{
          borderRadius: 16, overflow: 'hidden',
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        }}>
          {[
            { n: 'Kouamé Adjoua', amt: 15000, time: '09:12' },
            { n: 'Bilal Coulibaly', amt: 7200, time: 'Hier' },
            { n: 'Boutique Akwaba', amt: 28000, time: '15 mai' },
          ].map((r, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '11px 14px',
              borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.04)',
            }}>
              <Avatar name={r.n} size={32} ring={EYESPAY.bgDeep} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.n}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>via QR · {r.time}</div>
              </div>
              <div style={{ fontSize: 14, fontWeight: 800, color: accent, whiteSpace: 'nowrap' }}>
                +{r.amt.toLocaleString('fr-FR').replace(/ /g, ' ')}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div style={{ padding: '0 16px calc(100px + env(safe-area-inset-bottom, 0px))', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {[
          { l: 'Reçu via QR · mois', v: '480 200', sub: 'XOF' },
          { l: 'Personnes', v: '24', sub: 'Scans uniques' },
        ].map((s, i) => (
          <div key={i} style={{
            padding: 12, borderRadius: 14,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>{s.l}</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#fff', marginTop: 2, whiteSpace: 'nowrap' }}>
              {s.v.replace(/ /g, ' ')}
            </div>
            <div style={{ fontSize: 9, color: EYESPAY.textDim, fontWeight: 600, marginTop: 1 }}>{s.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  PAY (scanner)                                               ║
// ╚══════════════════════════════════════════════════════════════╝
function PayScreen({ accent, onBack }) {
  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
      background: '#050a08',
    }}>
      {/* Faux camera viewport */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(80% 60% at 50% 35%, oklch(0.30 0.10 220) 0%, oklch(0.12 0.06 240) 70%, #020604 100%)`,
      }}>
        {/* Subtle noise/scan lines */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04, pointerEvents: 'none',
          backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.5) 0 1px, transparent 1px 3px)',
        }} />
        <div style={{
          position: 'absolute', top: '30%', left: '20%', width: 140, height: 90,
          borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          transform: 'rotate(-3deg)',
        }} />
        <div style={{
          position: 'absolute', top: '50%', right: '15%', width: 110, height: 130,
          borderRadius: 12, background: 'rgba(255,255,255,0.03)',
          transform: 'rotate(2deg)',
        }} />
      </div>

      {/* Dark vignette overlay outside the scan zone */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(60% 50% at 50% 45%, transparent 30%, rgba(0,0,0,0.78) 100%)',
        pointerEvents: 'none',
      }} />

      {/* Top bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, zIndex: 5,
        padding: 'calc(env(safe-area-inset-top,44px) + 12px) 14px 0',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div onClick={onBack} style={{
          width: 38, height: 38, borderRadius: '50%',
          background: 'rgba(0,0,0,0.50)', border: '1px solid rgba(255,255,255,0.10)',
          backdropFilter: 'blur(16px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer',
        }}>{I.back}</div>
        <div style={{
          padding: '6px 14px', borderRadius: 999,
          background: 'rgba(0,0,0,0.50)', border: '1px solid rgba(255,255,255,0.10)',
          backdropFilter: 'blur(16px)',
          display: 'flex', alignItems: 'center', gap: 6,
          color: '#fff', fontSize: 14, fontWeight: 800,
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: '50%', background: accent,
            boxShadow: `0 0 6px ${accent}`,
            animation: 'pay-blink 1.6s infinite',
          }} />
          Scanner pour payer
        </div>
        <div style={{
          width: 38, height: 38, borderRadius: '50%',
          background: 'rgba(0,0,0,0.50)', border: '1px solid rgba(255,255,255,0.10)',
          backdropFilter: 'blur(16px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
        }}>
          <Icon d="M12 2v3M12 19v3M2 12h3M19 12h3M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" size={16} />
        </div>
        <style>{`@keyframes pay-blink { 0%,100% { opacity: 1; } 50% { opacity: 0.35; } }`}</style>
      </div>

      {/* Scan frame */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -55%)',
        width: 260, height: 260, zIndex: 4,
      }}>
        {[
          { top: 0, left: 0, rot: 0 },
          { top: 0, right: 0, rot: 90 },
          { bottom: 0, right: 0, rot: 180 },
          { bottom: 0, left: 0, rot: -90 },
        ].map((p, i) => (
          <div key={i} style={{
            position: 'absolute', ...p,
            width: 46, height: 46,
            borderTop: `4px solid ${accent}`,
            borderLeft: `4px solid ${accent}`,
            transform: `rotate(${p.rot}deg)`,
            borderRadius: 14,
            boxShadow: `0 0 20px ${accent}88`,
            animation: 'pay-bracket 2s ease-in-out infinite',
            animationDelay: `${i * 0.15}s`,
          }} />
        ))}
        {/* Sweeping laser line */}
        <div style={{
          position: 'absolute', left: 12, right: 12, top: '50%',
          height: 2, borderRadius: 999,
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          boxShadow: `0 0 18px ${accent}, 0 0 36px ${accent}55`,
          animation: 'pay-sweep 2.4s ease-in-out infinite',
        }} />
        {/* Faint guideline */}
        <div style={{
          position: 'absolute', inset: 24,
          border: '1.5px dashed rgba(255,255,255,0.10)',
          borderRadius: 16,
        }} />
        <style>{`
          @keyframes pay-bracket {
            0%, 100% { transform: scale(1) rotate(var(--rot, 0deg)); }
            50% { transform: scale(1.05); }
          }
          @keyframes pay-sweep {
            0% { top: 14%; opacity: 0; }
            8% { opacity: 1; }
            50% { top: 86%; opacity: 1; }
            58% { opacity: 0; }
            100% { top: 14%; opacity: 0; }
          }
        `}</style>
      </div>

      {/* Caption under scan zone */}
      <div style={{
        position: 'absolute', top: 'calc(50% + 100px)', left: 0, right: 0, zIndex: 4,
        textAlign: 'center',
      }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', letterSpacing: -0.2 }}>
          Cadre le QR du marchand
        </div>
        <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', marginTop: 4 }}>
          Détection automatique · paiement protégé
        </div>
      </div>

      {/* Tool strip — flashlight, gallery, NFC */}
      <div style={{
        position: 'absolute', bottom: 250, left: 0, right: 0, zIndex: 5,
        display: 'flex', justifyContent: 'center', gap: 16,
      }}>
        {[
          { ic: <Icon d="M9 2 7 7H4l5 4-1 6 4-3 4 3-1-6 5-4h-3l-2-5z" size={18} />, l: 'Flash' },
          { ic: <Icon d="M3 5h18v14H3zM3 16l5-5 5 5M14 14l3-3 4 4" size={18} />, l: 'Galerie' },
          { ic: <Icon d="M4 12c0-4 4-8 8-8M12 4c4 0 8 4 8 8M20 12c0 4-4 8-8 8M12 20c-4 0-8-4-8-8" size={18} />, l: 'NFC' },
        ].map((b, i) => (
          <div key={i} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: '50%',
              background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.15)',
              backdropFilter: 'blur(16px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff',
            }}>{b.ic}</div>
            <span style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.75)' }}>{b.l}</span>
          </div>
        ))}
      </div>

      {/* Bottom sheet — peek style */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 6,
        padding: '14px 16px 30px',
        background: 'rgba(15, 26, 20, 0.92)',
        backdropFilter: 'blur(24px) saturate(160%)',
        borderTop: '1px solid rgba(255,255,255,0.10)',
        borderRadius: '24px 24px 0 0',
      }}>
        {/* Drag handle */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
          <div style={{ width: 38, height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.20)' }} />
        </div>

        {/* Manual entry pill */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '12px 14px', borderRadius: 16,
          background: 'rgba(255,255,255,0.05)', border: `1px solid ${accent}33`,
          marginBottom: 12,
        }}>
          <span style={{ color: accent }}>{I.search}</span>
          <span style={{ flex: 1, fontSize: 14, color: EYESPAY.textSoft, fontWeight: 600 }}>
            Saisir un numéro Eyespay ou téléphone
          </span>
          <div style={{
            padding: '4px 10px', borderRadius: 999,
            background: `${accent}26`, color: accent,
            fontSize: 10, fontWeight: 800, whiteSpace: 'nowrap',
          }}>Manuel</div>
        </div>

        {/* Recent merchants chips */}
        <div className="h-scroll" style={{
          display: 'flex', gap: 8, overflowX: 'auto',
          marginLeft: -16, marginRight: -16, paddingLeft: 16, paddingRight: 16,
        }}>
          {[
            { n: 'Marché Akwaba', last: '12 500', hue: 145 },
            { n: 'Coumba Café', last: '4 200', hue: 30 },
            { n: 'Pharmacie+', last: '8 750', hue: 200 },
            { n: 'Tech Boutik', last: '88 000', hue: 220 },
          ].map((m, i) => (
            <div key={i} style={{
              flexShrink: 0, padding: '8px 12px 8px 8px', borderRadius: 999,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <div style={{
                width: 26, height: 26, borderRadius: 8,
                background: `linear-gradient(135deg, oklch(0.55 0.18 ${m.hue}), oklch(0.32 0.20 ${m.hue + 40}))`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', flexShrink: 0,
              }}>{I.shop}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', whiteSpace: 'nowrap' }}>{m.n}</div>
                <div style={{ fontSize: 9, color: EYESPAY.textMuted, whiteSpace: 'nowrap' }}>
                  Dernier · {m.last} XOF
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Main page with tab switcher ──────────────────────────────
function ReceivePay({ tweaks = {} }) {
  const {
    accent = EYESPAY.greenBright,
    mode = 'receive', // 'receive' | 'pay'
  } = tweaks;
  const [tab, setTab] = React.useState(mode);

  return (
    <div style={{
      width: '100%', minHeight: '100%', position: 'relative',
      background: EYESPAY.bgDeep,
    }}>
      {/* Tab switcher — pinned at bottom above nav */}
      <div style={{
        position: 'fixed', bottom: 100, left: '50%', transform: 'translateX(-50%)',
        zIndex: 20, padding: '4px', borderRadius: 999,
        background: 'rgba(10,26,19,0.92)',
        backdropFilter: 'blur(20px) saturate(160%)',
        border: '1px solid rgba(255,255,255,0.10)',
        display: 'flex', gap: 4,
        boxShadow: '0 8px 24px rgba(0,0,0,0.40)',
      }}>
        {[
          { id: 'receive', l: 'Recevoir' },
          { id: 'pay', l: 'Payer (Scanner)' },
        ].map(t => (
          <div key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              padding: '8px 18px', borderRadius: 999,
              background: tab === t.id ? `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})` : 'transparent',
              color: tab === t.id ? '#06231a' : 'rgba(255,255,255,0.70)',
              fontSize: 14, fontWeight: 800, cursor: 'pointer', whiteSpace: 'nowrap',
              boxShadow: tab === t.id ? `0 4px 12px ${accent}44` : 'none',
              transition: 'all 0.2s',
            }}>{t.l}</div>
        ))}
      </div>

      {/* Page content */}
      <div style={{ width: '100%', minHeight: '100%' }}>
        {tab === 'receive'
          ? <ReceiveScreen accent={accent} onBack={() => {}} />
          : <PayScreen accent={accent} onBack={() => {}} />
        }
      </div>
    </div>
  );
}

export default function ReceivePayWrapper() {
  return <ReceivePay tweaks={{}} />;
}
