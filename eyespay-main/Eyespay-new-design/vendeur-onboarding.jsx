// Eyespay Pro — Présentation mobile (Splash + Onboarding) — DENSE VERSION
// Screens: Splash · Onboarding 1/2/3 · Bienvenue

// ─── Reusable illustration backdrop ──────────────────────────
function StageBg({ hue = 145, intensity = 0.6 }) {
  return (
    <React.Fragment>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(120% 80% at 50% 0%, #1f5b3b 0%, #0e3a25 35%, #06241a 60%, #040806 95%)',
      }} />
      <div style={{
        position: 'absolute', top: -80, left: '50%', transform: 'translateX(-50%)',
        width: 380, height: 380, borderRadius: '50%',
        background: `radial-gradient(circle, oklch(0.72 0.20 ${hue} / ${intensity}) 0%, transparent 70%)`,
        filter: 'blur(12px)',
      }} />
      <svg width="402" height="600" viewBox="0 0 402 600"
        style={{ position: 'absolute', top: 0, left: 0, opacity: 0.18, pointerEvents: 'none' }}>
        {[...Array(11)].map((_, i) => {
          const y = 80 + i * 50;
          const pts = [...Array(8)].map((_, j) => [j * 60, y + Math.sin((i + j) * 0.65) * 22]);
          return <path key={i} d={smoothPath(pts)} fill="none" stroke="#fff" strokeWidth="1" />;
        })}
      </svg>
    </React.Fragment>
  );
}

// ─── Wordmark EYESPAY PRO ────────────────────────────────────
function ProWordmark({ size = 28 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{
        width: size * 1.1, height: size * 1.1, borderRadius: size * 0.32,
        background: EP_PRO.limeSweep, color: EP_PRO.ink,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: `0 6px 16px ${EYESPAY.greenLime}66`,
        fontWeight: 800, fontSize: size * 0.55, letterSpacing: -0.5,
      }}>E</div>
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 0.95 }}>
        <span style={{
          fontSize: size, fontWeight: 800, color: '#fff', letterSpacing: -0.8,
        }}>eyespay</span>
        <span style={{
          fontSize: size * 0.36, fontWeight: 800, color: EYESPAY.greenLime,
          letterSpacing: 3, textTransform: 'uppercase', marginTop: 2,
        }}>· P R O ·</span>
      </div>
    </div>
  );
}

// =================================================================
// SPLASH — denser
// =================================================================
function SplashPro() {
  const lime = EYESPAY.greenLime;
  const gold = '#f5d04a';
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <StageBg intensity={0.7} />
      <ProStatusBar />

      {/* Background floating tokens */}
      <div style={{
        position: 'absolute', top: 110, left: 30,
        padding: '6px 11px', borderRadius: 999,
        background: 'rgba(20,35,28,0.7)', border: `1px solid ${lime}44`,
        backdropFilter: 'blur(10px)', transform: 'rotate(-6deg)',
        display: 'flex', alignItems: 'center', gap: 6,
      }}>
        <span style={{ width: 6, height: 6, borderRadius: 999, background: lime, boxShadow: `0 0 6px ${lime}` }} />
        <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 800, color: '#fff' }}>+15 000</span>
      </div>
      <div style={{
        position: 'absolute', top: 90, right: 24,
        padding: '6px 11px', borderRadius: 999,
        background: 'rgba(20,35,28,0.7)', border: `1px solid ${gold}44`,
        backdropFilter: 'blur(10px)', transform: 'rotate(8deg)',
        display: 'flex', alignItems: 'center', gap: 6,
      }}>
        <span style={{ color: gold }}>★</span>
        <span style={{ fontSize: 10, fontWeight: 800, color: '#fff' }}>4,8</span>
      </div>
      <div style={{
        position: 'absolute', bottom: 220, left: 16,
        padding: '6px 11px', borderRadius: 999,
        background: 'rgba(20,35,28,0.7)', border: `1px solid rgba(255,255,255,0.10)`,
        backdropFilter: 'blur(10px)', transform: 'rotate(-4deg)',
        fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.7)', letterSpacing: 0.5, textTransform: 'uppercase',
      }}>● Caisse ouverte</div>
      <div style={{
        position: 'absolute', bottom: 240, right: 22,
        padding: '6px 11px', borderRadius: 999,
        background: 'rgba(20,35,28,0.7)', border: `1px solid ${EYESPAY.blue}44`,
        backdropFilter: 'blur(10px)', transform: 'rotate(5deg)',
        fontFamily: 'JetBrains Mono', fontSize: 9, fontWeight: 800, color: EYESPAY.blue,
      }}>↗ +18%</div>

      {/* Concentric rings */}
      <svg width="402" height="402" viewBox="0 0 402 402"
        style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.5 }}>
        {[60, 100, 150, 200, 260].map((r, i) => (
          <circle key={i} cx="201" cy="201" r={r}
            fill="none" stroke={lime} strokeOpacity={0.28 - i * 0.04} strokeWidth="1" />
        ))}
      </svg>

      <div style={{
        position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 22,
      }}>
        <div style={{
          width: 124, height: 124, borderRadius: 36,
          background: EP_PRO.limeSweep, color: EP_PRO.ink,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 30px 80px ${lime}66, inset 0 2px 0 rgba(255,255,255,0.45)`,
          position: 'relative',
        }}>
          <span style={{ fontSize: 62, fontWeight: 800, letterSpacing: -3 }}>E</span>
          <span style={{
            position: 'absolute', bottom: 8, right: 10,
            fontFamily: 'JetBrains Mono', fontSize: 9, fontWeight: 800,
            color: 'rgba(6,35,26,0.65)', letterSpacing: 1.5,
          }}>PRO</span>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: 32, fontWeight: 800, color: '#fff', letterSpacing: -1,
          }}>eyespay</div>
          <div style={{
            marginTop: 6, fontSize: 12, fontWeight: 800, color: lime,
            letterSpacing: 4, textTransform: 'uppercase',
          }}>L'APP DES VENDEURS</div>
        </div>
      </div>

      {/* Bottom */}
      <div style={{
        position: 'absolute', bottom: 50, left: 0, right: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
      }}>
        {/* Trust strip */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: 0.7 }}>
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.5)', letterSpacing: 0.8, textTransform: 'uppercase' }}>
            Soutenu par
          </span>
          <div style={{ display: 'flex', gap: 10 }}>
            {['BCEAO', 'GIM-UEMOA', 'Orange', 'MTN'].map(b => (
              <span key={b} style={{
                fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.6)',
                letterSpacing: 0.5, fontFamily: 'JetBrains Mono',
              }}>{b}</span>
            ))}
          </div>
        </div>
        <div style={{ width: 140, height: 3, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
          <div style={{
            width: '62%', height: '100%',
            background: `linear-gradient(90deg, transparent, ${lime}, transparent)`,
            boxShadow: `0 0 12px ${lime}`,
          }} />
        </div>
        <div style={{
          fontFamily: 'JetBrains Mono', fontSize: 9, fontWeight: 700,
          color: 'rgba(255,255,255,0.4)', letterSpacing: 1.2, textTransform: 'uppercase',
        }}>Chargement · v2.4.0</div>
      </div>
    </div>
  );
}

// =================================================================
// ILLUSTRATION · SCAN — denser
// =================================================================
function IllustrationScan() {
  const lime = EYESPAY.greenLime;
  const gold = '#f5d04a';
  return (
    <div style={{ position: 'relative', width: 360, height: 400 }}>
      {/* Soft glow */}
      <div style={{
        position: 'absolute', top: 40, left: 60, width: 240, height: 240, borderRadius: '50%',
        background: `radial-gradient(circle, ${lime}44 0%, transparent 65%)`,
        filter: 'blur(10px)',
      }} />

      {/* Back phone (silhouette, blurred) */}
      <div style={{
        position: 'absolute', top: 30, left: 20, width: 130, height: 240,
        borderRadius: 28, transform: 'rotate(-12deg)',
        background: 'linear-gradient(135deg, #1a3a28, #06120c)',
        border: '2px solid rgba(255,255,255,0.06)',
        opacity: 0.55, filter: 'blur(1.5px)',
      }} />

      {/* Main phone */}
      <div style={{
        position: 'absolute', top: 40, left: 102, width: 170, height: 290,
        borderRadius: 32, transform: 'rotate(-5deg)',
        background: '#06120c',
        border: '2px solid rgba(255,255,255,0.12)',
        boxShadow: `0 40px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08)`,
        overflow: 'hidden',
      }}>
        {/* notch */}
        <div style={{
          position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)',
          width: 50, height: 14, borderRadius: 999, background: '#000',
        }} />
        {/* Status mini */}
        <div style={{ padding: '24px 14px 8px', display: 'flex', justifyContent: 'space-between', fontSize: 8, color: '#fff', fontWeight: 700, fontFamily: 'JetBrains Mono' }}>
          <span>9:41</span><span>● ● ●</span>
        </div>
        {/* Mini header */}
        <div style={{ padding: '0 14px 8px', display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 18, height: 18, borderRadius: 6, background: EP_PRO.limeSweep, color: EP_PRO.ink,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 800 }}>MD</div>
          <div style={{ fontSize: 8, fontWeight: 800, color: '#fff' }}>Encaisser</div>
          <div style={{ marginLeft: 'auto', width: 6, height: 6, borderRadius: 999, background: lime, boxShadow: `0 0 6px ${lime}` }} />
        </div>
        {/* QR area with glow */}
        <div style={{
          margin: '4px 14px 0',
          padding: 10, borderRadius: 14,
          background: `linear-gradient(135deg, ${lime}26, ${lime}06)`,
          border: `1px solid ${lime}55`,
          display: 'flex', justifyContent: 'center',
        }}>
          <div style={{ padding: 6, background: '#fff', borderRadius: 8 }}>
            <MiniQR size={84} color="#040806" bg="transparent" />
          </div>
        </div>
        {/* Amount + customer */}
        <div style={{ margin: '10px 14px 0', textAlign: 'center' }}>
          <div style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.5)', letterSpacing: 0.5, textTransform: 'uppercase' }}>
            Reçu de Fatou S.
          </div>
          <div style={{
            marginTop: 2, fontFamily: 'JetBrains Mono', fontSize: 22, fontWeight: 700, color: '#fff',
            letterSpacing: -0.8,
          }}>+15 000</div>
        </div>
        {/* Mini cta */}
        <div style={{
          position: 'absolute', bottom: 14, left: 14, right: 14,
          padding: '8px 0', borderRadius: 12,
          background: EP_PRO.limeSweep, color: EP_PRO.ink,
          textAlign: 'center', fontSize: 10, fontWeight: 800,
        }}>Nouveau scan</div>
      </div>

      {/* Scanner brackets */}
      <div style={{
        position: 'absolute', top: 70, right: 18, width: 96, height: 96,
        transform: 'rotate(6deg)',
      }}>
        {[
          { t: 0, l: 0, br: '12px 0 0 0', bs: '3px 0 0 3px' },
          { t: 0, r: 0, br: '0 12px 0 0', bs: '3px 3px 0 0' },
          { b: 0, l: 0, br: '0 0 0 12px', bs: '0 0 0 3px' },
          { b: 0, r: 0, br: '0 0 12px 0', bs: '0 0 3px 0' },
        ].map((c, i) => (
          <div key={i} style={{
            position: 'absolute', top: c.t, bottom: c.b, left: c.l, right: c.r,
            width: 22, height: 22,
            borderRadius: c.br, borderWidth: c.bs, borderStyle: 'solid',
            borderColor: lime, boxShadow: `0 0 12px ${lime}66`,
          }} />
        ))}
        <div style={{
          position: 'absolute', left: 4, right: 4, top: '50%', height: 2,
          background: `linear-gradient(90deg, transparent, ${lime}, transparent)`,
          boxShadow: `0 0 10px ${lime}`,
        }} />
      </div>

      {/* Floating: notification "Paiement reçu" */}
      <div style={{
        position: 'absolute', bottom: 78, left: 0,
        padding: '8px 12px', borderRadius: 14,
        background: 'rgba(20,35,28,0.92)', border: `1px solid ${lime}55`,
        backdropFilter: 'blur(10px)',
        display: 'flex', alignItems: 'center', gap: 8,
        boxShadow: `0 16px 40px rgba(0,0,0,0.5)`,
        transform: 'rotate(-3deg)',
      }}>
        <div style={{
          width: 26, height: 26, borderRadius: 8, background: `${lime}22`, color: lime,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
        </div>
        <div>
          <div style={{ fontSize: 10, fontWeight: 800, color: '#fff' }}>Paiement reçu</div>
          <div style={{ fontSize: 8, color: lime, fontWeight: 700, fontFamily: 'JetBrains Mono' }}>+ 15 000 XOF</div>
        </div>
      </div>

      {/* Floating: method chips */}
      <div style={{
        position: 'absolute', top: 14, left: 26,
        padding: '5px 10px', borderRadius: 999,
        background: 'rgba(20,35,28,0.8)', border: `1px solid ${lime}44`,
        backdropFilter: 'blur(10px)',
        fontSize: 9, fontWeight: 800, color: lime,
        letterSpacing: 0.5, textTransform: 'uppercase',
        display: 'flex', alignItems: 'center', gap: 5,
        transform: 'rotate(-3deg)',
      }}>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M4 17v2a1 1 0 0 0 1 1h2M17 20h2a1 1 0 0 0 1-1v-2M3 12h18" /></svg>
        Scan QR
      </div>
      <div style={{
        position: 'absolute', top: 200, right: 8,
        padding: '5px 10px', borderRadius: 999,
        background: 'rgba(96,165,250,0.18)', border: `1px solid ${EYESPAY.blue}55`,
        backdropFilter: 'blur(10px)',
        fontSize: 9, fontWeight: 800, color: EYESPAY.blue,
        letterSpacing: 0.5, textTransform: 'uppercase',
        transform: 'rotate(4deg)',
      }}>Lien</div>
      <div style={{
        position: 'absolute', bottom: 28, right: 30,
        padding: '5px 10px', borderRadius: 999,
        background: 'rgba(245,208,74,0.18)', border: `1px solid #f5d04a55`,
        backdropFilter: 'blur(10px)',
        fontSize: 9, fontWeight: 800, color: gold,
        letterSpacing: 0.5, textTransform: 'uppercase',
        transform: 'rotate(-2deg)',
      }}>NFC</div>

      {/* Customer avatars stack */}
      <div style={{
        position: 'absolute', bottom: 0, right: 8,
        padding: '7px 10px 7px 7px', borderRadius: 999,
        background: 'rgba(20,35,28,0.8)', border: '1px solid rgba(255,255,255,0.1)',
        backdropFilter: 'blur(10px)',
        display: 'flex', alignItems: 'center', gap: 6,
        transform: 'rotate(3deg)',
      }}>
        <div style={{ display: 'flex' }}>
          {['F', 'A', 'K'].map((n, i) => (
            <div key={i} style={{
              width: 18, height: 18, borderRadius: '50%',
              background: ['#fb923c', '#60a5fa', '#a78bfa'][i],
              color: '#fff', fontSize: 9, fontWeight: 800,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginLeft: i === 0 ? 0 : -6,
              border: '2px solid #06120c',
            }}>{n}</div>
          ))}
        </div>
        <span style={{ fontSize: 9, fontWeight: 800, color: '#fff' }}>+23 aujourd'hui</span>
      </div>
    </div>
  );
}

// =================================================================
// ILLUSTRATION · BOUTIQUE — denser
// =================================================================
function IllustrationBoutique() {
  const lime = EYESPAY.greenLime;
  const gold = '#f5d04a';
  return (
    <div style={{ position: 'relative', width: 360, height: 400 }}>
      {/* Soft glow */}
      <div style={{
        position: 'absolute', top: 30, left: 60, width: 240, height: 240, borderRadius: '50%',
        background: `radial-gradient(circle, ${lime}44 0%, transparent 65%)`,
        filter: 'blur(10px)',
      }} />

      {/* Back card 1 (smallest) */}
      <div style={{
        position: 'absolute', top: 40, left: 14, width: 130, height: 170,
        borderRadius: 18, transform: 'rotate(-12deg)',
        background: 'linear-gradient(135deg, #1a3a28, #06120c)',
        border: '1px solid rgba(255,255,255,0.06)',
        boxShadow: '0 16px 30px rgba(0,0,0,0.4)',
        overflow: 'hidden',
        opacity: 0.85,
      }}>
        <div style={{ height: 100, position: 'relative', background: 'linear-gradient(135deg, oklch(0.55 0.18 200), oklch(0.30 0.22 250))' }}>
          <Photo src={PHOTOS.foulard} alt="Foulard" />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 40%, rgba(6,18,12,0.7) 100%)' }} />
        </div>
        <div style={{ padding: '8px 10px' }}>
          <div style={{ fontSize: 9, fontWeight: 800, color: '#fff' }}>Foulard satin</div>
          <div style={{ fontSize: 10, fontWeight: 800, color: lime, marginTop: 2, fontFamily: 'JetBrains Mono' }}>8 500</div>
        </div>
      </div>

      {/* Back card 2 */}
      <div style={{
        position: 'absolute', top: 30, right: 14, width: 150, height: 200,
        borderRadius: 20, transform: 'rotate(10deg)',
        background: 'linear-gradient(135deg, #2a5b3e, #0e3a25)',
        border: '1px solid rgba(255,255,255,0.10)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
        overflow: 'hidden',
      }}>
        <div style={{ height: 110, position: 'relative', background: 'linear-gradient(135deg, oklch(0.55 0.18 30), oklch(0.30 0.22 60))' }}>
          <Photo src={PHOTOS.boubouFem} alt="Boubou femme" />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 50%, rgba(6,18,12,0.5) 100%)' }} />
          <span style={{
            position: 'absolute', top: 6, left: 6, padding: '2px 6px', borderRadius: 999,
            background: gold, color: '#1a1308', fontSize: 7, fontWeight: 800, letterSpacing: 0.3, textTransform: 'uppercase',
            zIndex: 1,
          }}>Hot</span>
        </div>
        <div style={{ padding: '10px 12px' }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: '#fff' }}>Boubou femme</div>
          <div style={{ fontSize: 12, fontWeight: 800, color: lime, marginTop: 4, fontFamily: 'JetBrains Mono' }}>32 000</div>
          <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ color: gold, fontSize: 8 }}>★</span>
            <span style={{ fontSize: 8, fontWeight: 700, color: 'rgba(255,255,255,0.6)' }}>4,9 · 28 vendus</span>
          </div>
        </div>
      </div>

      {/* Main storefront card */}
      <div style={{
        position: 'absolute', top: 100, left: '50%', transform: 'translateX(-50%) rotate(-2deg)',
        width: 240, height: 180, borderRadius: 22,
        background: '#06120c',
        border: `1px solid ${lime}55`,
        boxShadow: `0 30px 60px rgba(0,0,0,0.7), 0 0 0 4px rgba(163,230,53,0.06)`,
        padding: 14,
        overflow: 'hidden',
      }}>
        {/* mini cover at top — REAL photo */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 56,
          background: 'linear-gradient(135deg, #1f5b3b, #06241a)',
          overflow: 'hidden',
        }}>
          <Photo src={PHOTOS.shopInside} alt="Boutique" />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(6,18,12,0.2) 0%, rgba(6,18,12,0.85) 100%)' }} />
        </div>

        <div style={{ position: 'relative', marginTop: 32, display: 'flex', alignItems: 'flex-end', gap: 10 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 14,
            background: EP_PRO.limeSweep, color: EP_PRO.ink,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16, fontWeight: 800,
            border: '2px solid #06120c',
            boxShadow: `0 4px 10px ${lime}55`,
          }}>MD</div>
          <div style={{ flex: 1, paddingBottom: 2 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Maison Diallo</span>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 12 2 2 4-4M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" /></svg>
            </div>
            <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.55)', fontWeight: 700, fontFamily: 'JetBrains Mono' }}>
              eyespay.me/maison-diallo
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ marginTop: 12, display: 'flex', gap: 6 }}>
          {[
            { v: '4,8★', c: gold },
            { v: '128 avis', c: 'rgba(255,255,255,0.85)' },
            { v: '12 prod.', c: lime },
          ].map((t, i) => (
            <span key={i} style={{
              padding: '3px 8px', borderRadius: 999, fontSize: 8, fontWeight: 800,
              background: 'rgba(255,255,255,0.06)', color: t.c,
              border: '1px solid rgba(255,255,255,0.08)', fontFamily: 'JetBrains Mono',
            }}>{t.v}</span>
          ))}
        </div>

        {/* Status pill bottom */}
        <div style={{
          position: 'absolute', bottom: 12, right: 12,
          display: 'inline-flex', alignItems: 'center', gap: 5,
          padding: '3px 8px 3px 5px', borderRadius: 999,
          background: `${lime}26`, border: `1px solid ${lime}55`,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: lime, boxShadow: `0 0 6px ${lime}` }} />
          <span style={{ fontSize: 8, fontWeight: 800, color: lime, letterSpacing: 0.4, textTransform: 'uppercase' }}>Ouvert</span>
        </div>
      </div>

      {/* Floating: review */}
      <div style={{
        position: 'absolute', bottom: 70, left: 4,
        width: 170, padding: 10, borderRadius: 14,
        background: 'rgba(20,35,28,0.92)', border: '1px solid rgba(255,255,255,0.10)',
        backdropFilter: 'blur(10px)', boxShadow: '0 16px 40px rgba(0,0,0,0.5)',
        transform: 'rotate(-4deg)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{
            width: 22, height: 22, borderRadius: '50%',
            background: '#fb923c', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 10, fontWeight: 800,
          }}>F</div>
          <div>
            <div style={{ fontSize: 9, fontWeight: 800, color: '#fff' }}>Fatou S.</div>
            <div style={{ display: 'flex', gap: 1, color: gold }}>
              {[1,2,3,4,5].map(i => <span key={i} style={{ fontSize: 7 }}>★</span>)}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 6, fontSize: 9, color: 'rgba(255,255,255,0.7)', lineHeight: 1.4 }}>
          "Magnifique boubou, livraison rapide !"
        </div>
      </div>

      {/* Floating: order count */}
      <div style={{
        position: 'absolute', bottom: 40, right: 6,
        padding: '7px 12px', borderRadius: 14,
        background: 'rgba(20,35,28,0.92)', border: `1px solid ${lime}44`,
        backdropFilter: 'blur(10px)', boxShadow: '0 12px 30px rgba(0,0,0,0.5)',
        transform: 'rotate(4deg)',
      }}>
        <div style={{ fontSize: 8, fontWeight: 800, color: 'rgba(255,255,255,0.55)', letterSpacing: 0.4, textTransform: 'uppercase' }}>
          Commandes
        </div>
        <div style={{
          fontFamily: 'JetBrains Mono', fontSize: 18, fontWeight: 800, color: lime, marginTop: 1, letterSpacing: -0.5,
        }}>+8</div>
      </div>

      {/* Floating: link chip */}
      <div style={{
        position: 'absolute', top: 12, right: 30,
        padding: '5px 9px 5px 5px', borderRadius: 999,
        background: 'rgba(20,35,28,0.8)', border: '1px solid rgba(255,255,255,0.10)',
        backdropFilter: 'blur(10px)',
        display: 'flex', alignItems: 'center', gap: 5,
        transform: 'rotate(6deg)',
      }}>
        <span style={{ width: 16, height: 16, borderRadius: 5, background: '#25D366',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 9 }}>w</span>
        <span style={{ fontSize: 9, fontWeight: 800, color: '#fff' }}>Partagé</span>
      </div>
    </div>
  );
}

// =================================================================
// ILLUSTRATION · STATS — denser
// =================================================================
function IllustrationStats() {
  const lime = EYESPAY.greenLime;
  const bright = EYESPAY.greenBright;
  const gold = '#f5d04a';
  return (
    <div style={{ position: 'relative', width: 360, height: 400 }}>
      <div style={{
        position: 'absolute', top: 60, left: 60, width: 240, height: 240, borderRadius: '50%',
        background: `radial-gradient(circle, ${bright}44 0%, transparent 65%)`,
        filter: 'blur(10px)',
      }} />

      {/* Main chart card */}
      <div style={{
        position: 'absolute', top: 50, left: '50%', transform: 'translateX(-50%) rotate(-2deg)',
        width: 280, height: 200, borderRadius: 22, padding: 14,
        background: 'rgba(20,35,28,0.85)', border: `1px solid ${lime}33`,
        backdropFilter: 'blur(12px)',
        boxShadow: '0 30px 60px rgba(0,0,0,0.7)',
        overflow: 'hidden',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 8, fontWeight: 800, color: 'rgba(255,255,255,0.55)', letterSpacing: 0.6, textTransform: 'uppercase' }}>
              CA · 7 jours
            </div>
            <div style={{
              fontSize: 22, fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono',
              letterSpacing: -0.6, marginTop: 4, whiteSpace: 'nowrap',
            }}>984 200 <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter' }}>XOF</span></div>
          </div>
          <span style={{
            padding: '3px 8px', borderRadius: 999,
            background: `${lime}26`, color: lime, fontSize: 9, fontWeight: 800,
          }}>↗ +18%</span>
        </div>

        {/* Bars + sparkline */}
        <div style={{ position: 'relative', marginTop: 14, height: 110 }}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', gap: 6 }}>
            {[28, 42, 36, 60, 50, 72, 88].map((h, i) => (
              <div key={i} style={{
                flex: 1, height: h, borderRadius: '6px 6px 3px 3px',
                background: i === 6
                  ? `linear-gradient(180deg, ${lime}, ${bright})`
                  : 'linear-gradient(180deg, rgba(74,222,128,0.3), rgba(74,222,128,0.06))',
                boxShadow: i === 6 ? `0 0 16px ${lime}88` : 'none',
              }} />
            ))}
          </div>
          <svg width="100%" height="110" viewBox="0 0 252 110" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <path d={smoothPath([[18, 80],[54, 65],[90, 70],[126, 45],[162, 55],[198, 30],[234, 20]])}
              fill="none" stroke={lime} strokeWidth="2" strokeLinecap="round"
              style={{ filter: `drop-shadow(0 0 6px ${lime}88)` }} />
            <circle cx="234" cy="20" r="4" fill={lime} style={{ filter: `drop-shadow(0 0 8px ${lime})` }} />
          </svg>
        </div>

        {/* X axis days */}
        <div style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between', fontSize: 7, color: 'rgba(255,255,255,0.4)', fontWeight: 700, letterSpacing: 0.5 }}>
          {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => <span key={i}>{d}</span>)}
        </div>
      </div>

      {/* Floating KPI: CA jour */}
      <div style={{
        position: 'absolute', top: 16, left: 6,
        padding: 10, borderRadius: 14,
        background: 'rgba(20,35,28,0.92)', border: `1px solid ${lime}55`,
        backdropFilter: 'blur(10px)', boxShadow: '0 16px 40px rgba(0,0,0,0.5)',
        transform: 'rotate(-5deg)',
      }}>
        <div style={{ fontSize: 8, fontWeight: 800, color: 'rgba(255,255,255,0.55)', letterSpacing: 0.5, textTransform: 'uppercase' }}>
          CA jour
        </div>
        <div style={{
          fontSize: 18, fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono',
          letterSpacing: -0.5, whiteSpace: 'nowrap',
        }}>142 850</div>
        <div style={{ fontSize: 8, fontWeight: 800, color: lime, marginTop: 1 }}>↗ +15,2%</div>
      </div>

      {/* Floating KPI: ventes */}
      <div style={{
        position: 'absolute', top: 12, right: 6,
        padding: 10, borderRadius: 14,
        background: 'rgba(96,165,250,0.15)', border: `1px solid ${EYESPAY.blue}55`,
        backdropFilter: 'blur(10px)', boxShadow: '0 14px 30px rgba(0,0,0,0.5)',
        transform: 'rotate(4deg)',
      }}>
        <div style={{ fontSize: 8, fontWeight: 800, color: 'rgba(255,255,255,0.55)', letterSpacing: 0.5, textTransform: 'uppercase' }}>
          Ventes
        </div>
        <div style={{ fontSize: 18, fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono', letterSpacing: -0.5 }}>156</div>
        <div style={{ fontSize: 8, fontWeight: 800, color: EYESPAY.blue, marginTop: 1 }}>+8 cette sem.</div>
      </div>

      {/* Floating: panier moyen mini */}
      <div style={{
        position: 'absolute', bottom: 80, left: 2,
        padding: '8px 12px', borderRadius: 14,
        background: 'rgba(245,208,74,0.18)', border: `1px solid ${gold}55`,
        backdropFilter: 'blur(10px)', boxShadow: '0 12px 30px rgba(0,0,0,0.5)',
        transform: 'rotate(-4deg)',
      }}>
        <div style={{ fontSize: 8, fontWeight: 800, color: gold, letterSpacing: 0.5, textTransform: 'uppercase' }}>
          Panier moy.
        </div>
        <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono', marginTop: 1 }}>
          6 312
        </div>
      </div>

      {/* Floating: top produit */}
      <div style={{
        position: 'absolute', bottom: 30, right: 4,
        padding: '8px 10px', borderRadius: 14,
        background: 'rgba(20,35,28,0.92)', border: '1px solid rgba(255,255,255,0.10)',
        backdropFilter: 'blur(10px)', boxShadow: '0 12px 30px rgba(0,0,0,0.5)',
        display: 'flex', alignItems: 'center', gap: 8,
        transform: 'rotate(3deg)',
      }}>
        <div style={{
          width: 28, height: 28, borderRadius: 8,
          background: 'linear-gradient(135deg, oklch(0.55 0.20 30), oklch(0.30 0.22 60))',
        }} />
        <div>
          <div style={{ fontSize: 8, fontWeight: 800, color: 'rgba(255,255,255,0.55)', letterSpacing: 0.4, textTransform: 'uppercase' }}>
            Top produit
          </div>
          <div style={{ fontSize: 10, fontWeight: 800, color: '#fff' }}>Pagne wax</div>
          <div style={{ fontSize: 8, fontWeight: 700, color: lime, fontFamily: 'JetBrains Mono' }}>42 vendus</div>
        </div>
      </div>

      {/* Floating: avis */}
      <div style={{
        position: 'absolute', bottom: 110, right: 30,
        padding: '5px 10px', borderRadius: 999,
        background: 'rgba(20,35,28,0.85)', border: `1px solid ${gold}44`,
        backdropFilter: 'blur(10px)',
        display: 'flex', alignItems: 'center', gap: 5,
        transform: 'rotate(-6deg)',
      }}>
        <span style={{ color: gold, fontSize: 10 }}>★</span>
        <span style={{ fontSize: 10, fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono' }}>4,8</span>
        <span style={{ fontSize: 8, fontWeight: 700, color: 'rgba(255,255,255,0.55)' }}>· 128 avis</span>
      </div>
    </div>
  );
}

// =================================================================
// OnboardingSlide — denser layout
// =================================================================
function OnboardingSlide({ index, total, kicker, title, sub, illustration, hue = 145, proof }) {
  const lime = EYESPAY.greenLime;
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <StageBg hue={hue} />
      <ProStatusBar />

      {/* Top bar */}
      <div style={{
        position: 'relative', padding: '4px 22px 0',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <ProWordmark size={20} />
        <span style={{
          fontSize: 11, fontWeight: 800, color: 'rgba(255,255,255,0.55)',
          letterSpacing: 0.5,
        }}>Passer</span>
      </div>

      {/* Proof chip just under top bar */}
      {proof && (
        <div style={{ position: 'relative', padding: '12px 22px 0', display: 'flex' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '5px 12px 5px 6px', borderRadius: 999,
            background: 'rgba(20,35,28,0.65)', border: `1px solid ${lime}44`,
            backdropFilter: 'blur(10px)',
          }}>
            <span style={{
              padding: '2px 7px', borderRadius: 999,
              background: lime, color: EP_PRO.ink,
              fontSize: 8, fontWeight: 900, letterSpacing: 0.4, textTransform: 'uppercase',
            }}>{proof.tag}</span>
            <span style={{ fontSize: 10, fontWeight: 700, color: '#fff' }}>{proof.text}</span>
          </div>
        </div>
      )}

      {/* Illustration zone — vertically centered between top bar and bottom panel */}
      <div style={{
        position: 'absolute', top: 130, bottom: 320, left: 0, right: 0,
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        pointerEvents: 'none',
      }}>
        {illustration}
      </div>

      {/* Text + dots + CTA */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        padding: '24px 26px 28px',
        background: 'linear-gradient(180deg, transparent 0%, rgba(4,8,6,0.92) 25%, #040806 70%)',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8,
        }}>
          <span style={{
            fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 800,
            color: lime, letterSpacing: 1.5, textTransform: 'uppercase',
          }}>{String(index).padStart(2, '0')} · {String(total).padStart(2, '0')}</span>
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.1)' }} />
          <span style={{
            fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.5)',
            letterSpacing: 0.8, textTransform: 'uppercase',
          }}>{kicker}</span>
        </div>

        <h1 style={{
          margin: 0, fontSize: 30, fontWeight: 800, color: '#fff',
          letterSpacing: -1, lineHeight: 1.1, textWrap: 'balance',
        }}>{title}</h1>

        <p style={{
          margin: '10px 0 0', fontSize: 13, fontWeight: 500,
          color: 'rgba(255,255,255,0.62)', lineHeight: 1.5, textWrap: 'pretty',
        }}>{sub}</p>

        {/* Dots + CTA row */}
        <div style={{
          marginTop: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            {[...Array(total)].map((_, i) => (
              <div key={i} style={{
                height: 4, borderRadius: 999,
                width: i === index - 1 ? 24 : 6,
                background: i === index - 1 ? lime : 'rgba(255,255,255,0.18)',
                boxShadow: i === index - 1 ? `0 0 10px ${lime}` : 'none',
              }} />
            ))}
          </div>

          <div style={{ position: 'relative', width: 60, height: 60 }}>
            <svg width="60" height="60" viewBox="0 0 60 60" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
              <circle cx="30" cy="30" r="27" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
              <circle cx="30" cy="30" r="27" fill="none" stroke={lime} strokeWidth="3"
                strokeDasharray={`${2 * Math.PI * 27 * (index / total)} ${2 * Math.PI * 27}`}
                strokeLinecap="round"
                style={{ filter: `drop-shadow(0 0 8px ${lime}88)` }} />
            </svg>
            <div style={{
              position: 'absolute', inset: 6, borderRadius: '50%',
              background: EP_PRO.limeSweep, color: EP_PRO.ink,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 8px 20px ${lime}66, inset 0 1px 0 rgba(255,255,255,0.4)`,
            }}>
              {index === total ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Three slides — with proof chips
function Onboarding1() {
  return <OnboardingSlide index={1} total={3} hue={145}
    kicker="Encaissement"
    proof={{ tag: 'Live', text: '23 paiements reçus aujourd\'hui chez Maison Diallo' }}
    title="Encaisse en un scan."
    sub="QR, lien ou NFC — le client paie en un geste. Pas d'espèces à compter, pas d'erreur. L'argent tombe direct dans ta caisse EyesPay."
    illustration={<IllustrationScan />} />;
}
function Onboarding2() {
  return <OnboardingSlide index={2} total={3} hue={160}
    kicker="Vitrine"
    proof={{ tag: 'Pro', text: 'Lien partageable WhatsApp · SMS · TikTok' }}
    title="Ta boutique partout."
    sub="Une vitrine en ligne avec ton logo, ton catalogue et tes avis. Partage le lien — tes clients commandent et payent sans bouger."
    illustration={<IllustrationBoutique />} />;
}
function Onboarding3() {
  return <OnboardingSlide index={3} total={3} hue={130}
    kicker="Pilotage"
    proof={{ tag: 'Stats', text: 'CA, panier moyen, top produits — en direct' }}
    title="Pilote ton business."
    sub="Suis ton chiffre, tes meilleurs produits et tes clients fidèles. Retire ton argent vers Mobile Money ou ta banque quand tu veux."
    illustration={<IllustrationStats />} />;
}

// =================================================================
// BIENVENUE — denser with stats + social proof
// =================================================================
function Bienvenue() {
  const lime = EYESPAY.greenLime;
  const gold = '#f5d04a';
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <StageBg hue={145} intensity={0.55} />
      <ProStatusBar />

      <div style={{ position: 'relative', padding: '4px 22px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <ProWordmark size={20} />
        <span style={{
          fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 800,
          color: 'rgba(255,255,255,0.4)', letterSpacing: 0.6,
        }}>v2.4.0</span>
      </div>

      {/* Pro Pass preview teaser */}
      <div style={{ position: 'absolute', top: 160, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div style={{ position: 'relative', width: 320, height: 210, perspective: 800 }}>
          <div style={{
            position: 'absolute', inset: '20px 30px', borderRadius: 22,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
            transform: 'rotate(-3deg) translateY(8px)',
          }} />
          <div style={{
            position: 'absolute', inset: 0, borderRadius: 26, overflow: 'hidden',
            background: '#06120c',
            border: '1px solid rgba(255,255,255,0.12)',
            boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
            padding: 18,
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'conic-gradient(from 200deg at 30% 20%, #a3e635, #4ade80, #34d399, #f5d04a, #fb923c, #a3e635)',
              opacity: 0.25, filter: 'blur(2px)',
            }} />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(120% 80% at 80% 100%, transparent 0%, rgba(4,8,6,0.85) 70%)',
            }} />
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{
                padding: '4px 9px', borderRadius: 999,
                background: `linear-gradient(135deg, ${gold}, #c8941a)`,
                color: '#1a1308', fontSize: 8.5, fontWeight: 900,
                letterSpacing: 0.6, textTransform: 'uppercase',
              }}>Vendeur Pro</span>
              <span style={{ fontFamily: 'JetBrains Mono', fontSize: 9, color: 'rgba(255,255,255,0.4)' }}>EP-2K94</span>
            </div>
            <div style={{ position: 'relative', marginTop: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 52, height: 52, borderRadius: 16,
                background: EP_PRO.limeSweep, color: EP_PRO.ink,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, fontWeight: 800,
                boxShadow: `0 6px 14px ${lime}55`,
              }}>?</div>
              <div>
                <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', fontWeight: 800, letterSpacing: 1, textTransform: 'uppercase' }}>Identité vendeur</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginTop: 2 }}>Bienvenue</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', fontWeight: 600, marginTop: 1 }}>Connecte-toi pour révéler ta carte</div>
              </div>
            </div>
            <div style={{
              position: 'relative', marginTop: 16, paddingTop: 10,
              borderTop: '1px dashed rgba(255,255,255,0.10)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <span style={{ fontFamily: 'JetBrains Mono', fontSize: 8.5, color: 'rgba(255,255,255,0.4)' }}>EYESPAY.ME</span>
              <span style={{ fontSize: 8.5, fontWeight: 800, color: lime, letterSpacing: 0.4, textTransform: 'uppercase' }}>● Verrouillé</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats row under Pro Pass */}
      <div style={{
        position: 'absolute', top: 390, left: 0, right: 0,
        display: 'flex', justifyContent: 'center', padding: '0 22px',
      }}>
        <div style={{
          flex: 1,
          padding: '12px 14px', borderRadius: 18,
          background: 'rgba(20,35,28,0.6)', border: '1px solid rgba(255,255,255,0.08)',
          backdropFilter: 'blur(10px)',
          display: 'flex', justifyContent: 'space-between', gap: 8,
        }}>
          {[
            { v: '23K+', l: 'vendeurs', c: lime },
            { v: '4,8★', l: 'note moy.', c: gold },
            { v: '24h', l: 'activation', c: EYESPAY.blue },
            { v: '0₣',  l: 'frais setup', c: '#fff' },
          ].map((s, i) => (
            <div key={i} style={{
              flex: 1, textAlign: 'center',
              borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.06)' : 'none',
            }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: s.c, fontFamily: 'JetBrains Mono', letterSpacing: -0.5 }}>{s.v}</div>
              <div style={{ fontSize: 8.5, fontWeight: 800, color: EYESPAY.textMuted, marginTop: 2, letterSpacing: 0.4, textTransform: 'uppercase' }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom: heading + CTAs + social proof */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        padding: '22px 26px 26px',
        background: 'linear-gradient(180deg, transparent 0%, rgba(4,8,6,0.92) 25%, #040806 70%)',
      }}>
        <div style={{
          fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 800,
          color: lime, letterSpacing: 1.5, textTransform: 'uppercase',
        }}>L'app des vendeurs</div>
        <h1 style={{
          margin: '6px 0 0', fontSize: 28, fontWeight: 800, color: '#fff',
          letterSpacing: -1, lineHeight: 1.05, textWrap: 'balance',
        }}>Encaisse, vends,<br />retire — en un geste.</h1>
        <p style={{
          margin: '8px 0 0', fontSize: 12.5, fontWeight: 500,
          color: 'rgba(255,255,255,0.55)', lineHeight: 1.5,
        }}>Crée ta boutique en 5 étapes. Active-la en 24h.</p>

        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <PrimaryCTA icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M3 7l1.6-4h14.8L21 7M3 7h18v3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V7z" /></svg>
          }>Créer ma boutique</PrimaryCTA>
          <GhostBtn>J'ai déjà un compte</GhostBtn>
        </div>

        {/* Social proof: avatars + names */}
        <div style={{
          marginTop: 14, padding: '8px 12px', borderRadius: 14,
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{ display: 'flex' }}>
            {['F', 'A', 'K', 'D'].map((n, i) => (
              <div key={i} style={{
                width: 22, height: 22, borderRadius: '50%',
                background: ['#fb923c', '#60a5fa', '#a78bfa', '#f472b6'][i],
                color: '#fff', fontSize: 10, fontWeight: 800,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginLeft: i === 0 ? 0 : -7,
                border: '2px solid #040806',
              }}>{n}</div>
            ))}
          </div>
          <div style={{ flex: 1, fontSize: 10, color: 'rgba(255,255,255,0.65)', fontWeight: 600, lineHeight: 1.4 }}>
            Maison Diallo, Ndiaye Mode et <span style={{ color: lime, fontWeight: 800 }}>23 412 vendeurs</span> ont rejoint EyesPay.
          </div>
        </div>

        <div style={{
          marginTop: 12, textAlign: 'center', fontSize: 9.5, color: EYESPAY.textDim,
          fontWeight: 600, lineHeight: 1.5,
        }}>
          En continuant, tu acceptes nos <span style={{ color: lime, fontWeight: 800 }}>conditions vendeur</span> et notre <span style={{ color: lime, fontWeight: 800 }}>politique de confidentialité</span>.
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  SplashPro, Onboarding1, Onboarding2, Onboarding3, Bienvenue,
  StageBg, ProWordmark,
});
