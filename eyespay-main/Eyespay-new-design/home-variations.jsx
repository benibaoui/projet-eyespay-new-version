// Eyespay — Home variations (3 takes on the wallet home screen)
// Each variation is a 390×844 mobile artboard. Wrap in IOSDevice for bezel.

// ╔══════════════════════════════════════════════════════════════╗
// ║  V1 · AURORA FOREST                                          ║
// ║  Closest to the reference but original: full-bleed green     ║
// ║  aurora gradient header, huge balance, quick-send avatars,   ║
// ║  fan-stacked virtual cards, glassy dock.                     ║
// ╚══════════════════════════════════════════════════════════════╝
function HomeAurora() {
  const peers = [
    { name: 'Adjoua K' }, { name: 'Moussa T' },
    { name: 'Fatou D' }, { name: 'Yao N' }, { name: 'Awa B' },
  ];
  return (
    <div style={{
      position: 'relative', width: 390, height: 844, overflow: 'hidden',
      background: EYESPAY.bgDeep, fontFamily: 'Inter, system-ui, sans-serif',
      color: EYESPAY.text,
    }}>
      {/* Aurora top */}
      <div style={{
        position: 'absolute', inset: '0 0 36% 0',
        background: EYESPAY.auroraBright,
      }} />
      {/* grain/glow halos */}
      <div style={{
        position: 'absolute', top: -120, right: -80, width: 320, height: 320,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(163,230,53,0.6) 0%, transparent 70%)',
        filter: 'blur(20px)',
      }} />
      <div style={{
        position: 'absolute', top: 100, left: -100, width: 280, height: 280,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(74,222,128,0.45) 0%, transparent 70%)',
        filter: 'blur(30px)',
      }} />

      {/* Header chips */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', padding: '58px 22px 0',
      }}>
        <div style={{
          width: 42, height: 42, borderRadius: '50%',
          background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff',
        }}>{I.grid}</div>
        <div style={{
          width: 42, height: 42, borderRadius: '50%',
          background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff',
        }}>{I.search}</div>
      </div>

      {/* Balance */}
      <div style={{ padding: '24px 26px 0' }}>
        <div style={{
          fontSize: 14, color: 'rgba(255,255,255,0.85)', fontWeight: 500,
          letterSpacing: 0.1, marginBottom: 4,
        }}>Solde total</div>
        <div style={{
          fontSize: 52, fontWeight: 700, letterSpacing: -1.6, lineHeight: 1,
          textShadow: '0 4px 24px rgba(0,0,0,0.20)',
          display: 'flex', alignItems: 'baseline', gap: 8,
        }}>
          <span>2 540 800</span>
          <span style={{ fontSize: 22, fontWeight: 500, opacity: 0.75 }}>XOF</span>
        </div>
        <div style={{
          marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '4px 10px', borderRadius: 999,
          background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.2)',
          fontSize: 12, fontWeight: 600,
        }}>
          <span style={{ color: '#fff' }}>↗ +7,05%</span>
          <span style={{ opacity: 0.75 }}>aujourd'hui</span>
        </div>
      </div>

      {/* Quick send */}
      <div style={{ marginTop: 26, padding: '0 26px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12,
        }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>Envoi rapide</span>
          <div style={{
            width: 28, height: 28, borderRadius: '50%',
            background: 'rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff',
          }}>
            <Icon d="M12 5v14M5 12h14" size={16} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          {peers.map((p, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <Avatar name={p.name} size={44} ring="rgba(255,255,255,0.4)" />
              <span style={{ fontSize: 10, opacity: 0.8, fontWeight: 500 }}>{p.name.split(' ')[0]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Card stack */}
      <div style={{ marginTop: 28, padding: '0 22px', position: 'relative', height: 250 }}>
        {/* back card */}
        <div style={{
          position: 'absolute', top: 0, left: 36, right: 36, height: 110, borderRadius: 22,
          background: 'rgba(255,255,255,0.25)', backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.3)',
          padding: '14px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          color: '#fff', boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
        }}>
          <span style={{ fontSize: 11, letterSpacing: 2, fontWeight: 600 }}>NICK OHMY</span>
          <span style={{ fontFamily: 'Georgia, serif', fontSize: 22, fontWeight: 800, fontStyle: 'italic' }}>VISA</span>
        </div>
        {/* mid card */}
        <div style={{
          position: 'absolute', top: 50, left: 22, right: 22, height: 130, borderRadius: 24,
          background: `linear-gradient(135deg, ${EYESPAY.greenLime}, ${EYESPAY.greenMid})`,
          padding: '16px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
          color: '#06231a', boxShadow: '0 10px 30px rgba(22, 163, 74, 0.4)',
        }}>
          <span style={{ fontSize: 11, letterSpacing: 2, fontWeight: 700 }}>NICK OHMY</span>
          <span style={{ fontFamily: 'Georgia, serif', fontSize: 22, fontWeight: 800, fontStyle: 'italic' }}>VISA</span>
        </div>
        {/* front card */}
        <div style={{
          position: 'absolute', top: 110, left: 8, right: 8, height: 160, borderRadius: 26,
          background: 'linear-gradient(160deg, #0c1f17 0%, #050a08 100%)',
          padding: '18px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          color: '#fff', boxShadow: '0 20px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.06)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ width: 32, height: 22, borderRadius: 4, background: 'linear-gradient(135deg, #d4af37, #f7d878)' }} />
            <span style={{ fontFamily: 'Georgia, serif', fontSize: 22, fontWeight: 800, fontStyle: 'italic' }}>VISA</span>
          </div>
          <div style={{
            fontFamily: 'JetBrains Mono, ui-monospace, monospace', fontSize: 22,
            letterSpacing: 2, fontWeight: 500,
          }}>1234 5678 9000 0000</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <div style={{ fontSize: 9, opacity: 0.5, letterSpacing: 1 }}>CARD HOLDER</div>
              <div style={{ fontSize: 13, letterSpacing: 1, fontWeight: 600 }}>NICK OHMY</div>
            </div>
            <span style={{ fontSize: 13, fontWeight: 500, opacity: 0.9 }}>05/24</span>
          </div>
        </div>
      </div>

      <GlassDock active={0} />
    </div>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  V2 · PULSE WIDGET                                           ║
// ║  Black-first w/ thin grid, balance shrunk into a tile,       ║
// ║  centerpiece is a concentric "pulse" widget showing today's  ║
// ║  flow, tontine ring beside it, bento layout.                 ║
// ╚══════════════════════════════════════════════════════════════╝
function HomePulse() {
  const segs = [
    { v: 0.65, c: EYESPAY.greenBright, label: 'Reçu' },
    { v: 0.38, c: EYESPAY.yellow, label: 'Envoyé' },
    { v: 0.22, c: EYESPAY.blue, label: 'Épargne' },
  ];
  // ring math
  const ringRadius = (i) => 78 - i * 14;
  return (
    <div style={{
      position: 'relative', width: 390, height: 844, overflow: 'hidden',
      background: EYESPAY.bgDeep, fontFamily: 'Inter, system-ui, sans-serif',
      color: EYESPAY.text,
      backgroundImage: `
        linear-gradient(rgba(74,222,128,0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(74,222,128,0.04) 1px, transparent 1px)
      `,
      backgroundSize: '40px 40px',
    }}>
      {/* glow */}
      <div style={{
        position: 'absolute', top: 200, left: '50%', transform: 'translateX(-50%)',
        width: 360, height: 360, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(74,222,128,0.18) 0%, transparent 65%)',
        filter: 'blur(20px)',
      }} />

      {/* Top row */}
      <div style={{
        padding: '58px 22px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Avatar name="Nick Ohmy" size={40} ring={EYESPAY.bgDeep} />
          <div>
            <div style={{ fontSize: 11, color: EYESPAY.textMuted }}>Bonsoir</div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Nick Ohmy</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {[I.scan, I.bell].map((ic, i) => (
            <div key={i} style={{
              width: 38, height: 38, borderRadius: '50%',
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'rgba(255,255,255,0.85)',
            }}>{ic}</div>
          ))}
        </div>
      </div>

      {/* Balance tile small */}
      <div style={{ padding: '22px 22px 0' }}>
        <div style={{
          padding: 18, borderRadius: 24,
          background: 'linear-gradient(135deg, rgba(74,222,128,0.16), rgba(74,222,128,0.04))',
          border: '1px solid rgba(74,222,128,0.25)',
          backdropFilter: 'blur(12px)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontSize: 11, color: EYESPAY.textSoft, fontWeight: 500, textTransform: 'uppercase', letterSpacing: 1 }}>Solde · XOF</span>
            <span style={{
              fontSize: 11, color: EYESPAY.greenBright,
              padding: '2px 8px', borderRadius: 999,
              background: 'rgba(74,222,128,0.12)',
              fontWeight: 600,
            }}>↗ +7,05%</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: -1 }}>2 540 800</div>
            <Sparkline data={[3, 5, 4, 6, 5, 7, 6, 8, 9]} w={70} h={28} color={EYESPAY.greenBright} />
          </div>
        </div>
      </div>

      {/* Pulse widget */}
      <div style={{ marginTop: 18, padding: '0 22px' }}>
        <div style={{
          padding: '20px 18px', borderRadius: 28,
          background: 'linear-gradient(180deg, #0a1a13 0%, #050a08 100%)',
          border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', gap: 18,
        }}>
          <svg width={180} height={180} viewBox="0 0 200 200" style={{ flexShrink: 0 }}>
            <defs>
              <radialGradient id="pulseGlow">
                <stop offset="0%" stopColor={EYESPAY.greenBright} stopOpacity="0.4" />
                <stop offset="100%" stopColor={EYESPAY.greenBright} stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="100" cy="100" r="88" fill="url(#pulseGlow)" />
            {segs.map((s, i) => {
              const r = ringRadius(i);
              const c = 2 * Math.PI * r;
              return (
                <g key={i}>
                  <circle cx="100" cy="100" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={8} />
                  <circle cx="100" cy="100" r={r} fill="none" stroke={s.c} strokeWidth={8}
                    strokeDasharray={`${c * s.v} ${c}`} strokeDashoffset={c / 4}
                    transform={`rotate(-90 100 100)`} strokeLinecap="round" />
                </g>
              );
            })}
            <text x="100" y="96" textAnchor="middle" fill="#fff" fontSize="11" opacity="0.6"
              fontFamily="Inter, sans-serif" fontWeight="500">Cette semaine</text>
            <text x="100" y="116" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="700"
              fontFamily="Inter, sans-serif">+128 500</text>
          </svg>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {segs.map((s, i) => (
              <div key={i}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                  <span style={{ width: 8, height: 8, borderRadius: 2, background: s.c }} />
                  <span style={{ fontSize: 10, color: EYESPAY.textMuted, textTransform: 'uppercase', letterSpacing: 0.8, fontWeight: 600 }}>{s.label}</span>
                </div>
                <div style={{ fontSize: 16, fontWeight: 700 }}>
                  {[128500, 75200, 44000][i].toLocaleString('fr-FR').replace(/\u202f/g, ' ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bento grid */}
      <div style={{
        marginTop: 14, padding: '0 22px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12,
      }}>
        {/* Tontine */}
        <div style={{
          padding: 14, borderRadius: 20,
          background: 'linear-gradient(135deg, rgba(250,204,21,0.18), rgba(250,204,21,0.04))',
          border: '1px solid rgba(250,204,21,0.25)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
            <span style={{ color: EYESPAY.yellow }}>{I.users}</span>
            <span style={{ fontSize: 10, color: EYESPAY.yellow, fontWeight: 600 }}>4/8</span>
          </div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginBottom: 2 }}>Tontine Famille</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>200 000</div>
          <div style={{
            marginTop: 8, height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.08)',
            overflow: 'hidden',
          }}>
            <div style={{ width: '50%', height: '100%', background: EYESPAY.yellow }} />
          </div>
        </div>
        {/* Boutiques */}
        <div style={{
          padding: 14, borderRadius: 20,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
            <span style={{ color: EYESPAY.greenBright }}>{I.shop}</span>
            <span style={{ fontSize: 10, color: EYESPAY.textMuted }}>+3 aujourd'hui</span>
          </div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginBottom: 2 }}>Boutiques proches</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>12 ouvertes</div>
          <div style={{ marginTop: 8, display: 'flex', gap: -8 }}>
            {['Akwaba', 'Marché', 'Coumba'].map((n, i) => (
              <div key={i} style={{ marginLeft: i ? -8 : 0 }}>
                <Avatar name={n} size={18} ring={EYESPAY.bgDeep} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <GlassDock active={0} />
    </div>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  V3 · CINEMATIC HERO                                         ║
// ║  Full-bleed wave hero w/ huge balance, "live" sparkline,     ║
// ║  scroll-style content underneath: actions row, tontine card  ║
// ║  with progress ring, transactions preview. More editorial.   ║
// ╚══════════════════════════════════════════════════════════════╝
function HomeCinematic() {
  return (
    <div style={{
      position: 'relative', width: 390, height: 844, overflow: 'hidden',
      background: EYESPAY.bgDeep, fontFamily: 'Inter, system-ui, sans-serif',
      color: EYESPAY.text,
    }}>
      {/* Hero */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 380,
        background: `linear-gradient(180deg, #16a34a 0%, #0d4a2e 100%)`,
        overflow: 'hidden',
      }}>
        {/* topo lines */}
        <svg width="390" height="380" viewBox="0 0 390 380" style={{ position: 'absolute', top: 0, left: 0, opacity: 0.18 }}>
          {[...Array(7)].map((_, i) => {
            const y = 60 + i * 50;
            const pts = [...Array(8)].map((_, j) => [j * 60, y + Math.sin((i + j) * 0.7) * 18]);
            return <path key={i} d={smoothPath(pts)} fill="none" stroke="#fff" strokeWidth="1" />;
          })}
        </svg>
        {/* glow */}
        <div style={{
          position: 'absolute', top: -100, right: -60, width: 260, height: 260,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(163,230,53,0.55) 0%, transparent 70%)',
          filter: 'blur(10px)',
        }} />
        {/* curved bottom */}
        <svg width="390" height="50" viewBox="0 0 390 50" style={{ position: 'absolute', bottom: -1, left: 0 }}>
          <path d="M0 50 Q 195 0 390 50 L 390 50 L 0 50 Z" fill={EYESPAY.bgDeep} />
        </svg>
      </div>

      {/* Top chips */}
      <div style={{
        position: 'relative', display: 'flex', justifyContent: 'space-between',
        padding: '56px 22px 6px',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '6px 12px 6px 6px', borderRadius: 999,
          background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
        }}>
          <Avatar name="Nick Ohmy" size={28} ring="transparent" />
          <span style={{ fontSize: 13, fontWeight: 600 }}>Nick</span>
          <span style={{ color: 'rgba(255,255,255,0.5)' }}>{I.chevD}</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{
            width: 38, height: 38, borderRadius: '50%',
            background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{I.search}</div>
          <div style={{
            width: 38, height: 38, borderRadius: '50%',
            background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
          }}>
            {I.bell}
            <span style={{
              position: 'absolute', top: 9, right: 11, width: 6, height: 6, borderRadius: '50%',
              background: EYESPAY.yellow, boxShadow: '0 0 6px rgba(250,204,21,0.8)',
            }} />
          </div>
        </div>
      </div>

      {/* Balance hero */}
      <div style={{ position: 'relative', padding: '46px 28px 0' }}>
        <div style={{ fontSize: 13, opacity: 0.78, fontWeight: 500, letterSpacing: 0.2 }}>Mon solde</div>
        <div style={{
          marginTop: 6, fontSize: 60, fontWeight: 800, letterSpacing: -2.2, lineHeight: 0.95,
        }}>
          2,540
          <span style={{ fontSize: 38, opacity: 0.6, fontWeight: 700 }}>.800</span>
        </div>
        <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 13, opacity: 0.75 }}>XOF · Disponible</span>
          <div style={{ width: 1, height: 12, background: 'rgba(255,255,255,0.3)' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sparkline data={[3, 5, 4, 6, 7, 5, 7, 8, 9, 10]} w={56} h={18} color="#a3e635" />
            <span style={{ fontSize: 12, fontWeight: 600, color: EYESPAY.greenLime }}>+7,05%</span>
          </div>
        </div>
      </div>

      {/* Quick actions row */}
      <div style={{
        position: 'relative', marginTop: 70, padding: '0 22px',
        display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10,
      }}>
        {[
          { l: 'Envoyer', ic: I.send, c: EYESPAY.greenBright },
          { l: 'Recevoir', ic: I.arrowDL, c: EYESPAY.yellow },
          { l: 'Payer', ic: I.qr, c: EYESPAY.blue },
          { l: 'Recharger', ic: I.plus, c: EYESPAY.rose },
        ].map((a, i) => (
          <div key={i} style={{
            padding: '14px 8px 12px', borderRadius: 20,
            background: 'rgba(255,255,255,0.045)', border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: 12,
              background: `${a.c}1f`, color: a.c,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 0 18px ${a.c}33`,
            }}>{a.ic}</div>
            <span style={{ fontSize: 11, fontWeight: 500, color: 'rgba(255,255,255,0.85)' }}>{a.l}</span>
          </div>
        ))}
      </div>

      {/* Tontine featured card */}
      <div style={{
        margin: '14px 22px 0', padding: 16, borderRadius: 22,
        background: 'linear-gradient(110deg, #1a2e22 0%, #0a1a13 100%)',
        border: '1px solid rgba(74,222,128,0.18)',
        display: 'flex', alignItems: 'center', gap: 14,
      }}>
        {/* progress ring */}
        <svg width="64" height="64" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="5" />
          <circle cx="32" cy="32" r="26" fill="none" stroke={EYESPAY.greenBright} strokeWidth="5"
            strokeDasharray={`${2 * Math.PI * 26 * 0.62} ${2 * Math.PI * 26}`}
            strokeDashoffset={2 * Math.PI * 26 * 0.25} strokeLinecap="round"
            transform="rotate(-90 32 32)" />
          <text x="32" y="36" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">62%</text>
        </svg>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginBottom: 2 }}>Tontine "Famille" · cycle 4/8</div>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>Prochain versement</div>
          <div style={{ fontSize: 12, color: EYESPAY.greenBright }}>25 000 XOF · dans 4 jours</div>
        </div>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: EYESPAY.greenBright, color: '#06231a',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{I.arrowUR}</div>
      </div>

      {/* Transactions preview header */}
      <div style={{
        padding: '20px 22px 6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <span style={{ fontSize: 14, fontWeight: 700 }}>Transactions</span>
        <span style={{ fontSize: 12, color: EYESPAY.greenBright, fontWeight: 600 }}>Tout voir →</span>
      </div>
      <div style={{ padding: '0 22px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[
          { who: 'Kouamé Adjoua', ago: 'Auj. 09:12', amt: 15000, pos: true },
          { who: 'Boutique Akwaba', ago: 'Hier 18:45', amt: -7500, pos: false },
        ].map((t, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '10px 14px', borderRadius: 16,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 12,
              background: t.pos ? 'rgba(74,222,128,0.15)' : 'rgba(251,113,133,0.12)',
              color: t.pos ? EYESPAY.greenBright : EYESPAY.rose,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{t.pos ? I.arrowDL : I.arrowUR}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{t.who}</div>
              <div style={{ fontSize: 11, color: EYESPAY.textMuted }}>{t.ago}</div>
            </div>
            <div style={{
              fontSize: 14, fontWeight: 700,
              color: t.pos ? EYESPAY.greenBright : '#fff',
            }}>{t.pos ? '+' : '-'}{fmt(Math.abs(t.amt))}</div>
          </div>
        ))}
      </div>

      <GlassDock active={0} />
    </div>
  );
}

Object.assign(window, { HomeAurora, HomePulse, HomeCinematic });
