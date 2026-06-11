// Eyespay Pro — Vendor Dashboard Variations (1/2)
// V1 · Aurora Pro       — direct sibling of the client home
// V2 · Cash Drawer      — minimal POS-feel, huge Encaisser CTA
// V3 · Bento Analytics  — Stripe-style data grid
//
// All variations are mounted inside a 402×874 iOS frame.
// Content can exceed 874px — the artboard wraps in a scrollable column.

// ─────────────────────────────────────────────────────────────
// Scrollable inner column helper
// ─────────────────────────────────────────────────────────────
function Scroller({ children, bg }) {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: bg || EYESPAY.bgDeep,
      overflowY: 'auto', overflowX: 'hidden',
    }} className="device-scroll">
      {children}
    </div>
  );
}

// =================================================================
// V1 · AURORA PRO
// =================================================================
function DashAuroraPro() {
  const accent = EYESPAY.greenLime;
  return (
    <Scroller>
      {/* Hero — topo + revenue + dual CTA */}
      <div style={{
        position: 'relative', paddingBottom: 18, overflow: 'hidden',
        background: EP_PRO.forestHero,
      }}>
        <ProStatusBar />

        {/* topo lines */}
        <svg width="402" height="380" viewBox="0 0 402 380"
          style={{ position: 'absolute', top: 0, left: 0, opacity: 0.22 }}>
          {[...Array(9)].map((_, i) => {
            const y = 40 + i * 40;
            const pts = [...Array(8)].map((_, j) => [j * 60, y + Math.sin((i + j) * 0.7) * 18]);
            return <path key={i} d={smoothPath(pts)} fill="none" stroke="#fff" strokeWidth="1" />;
          })}
        </svg>
        <div style={{
          position: 'absolute', top: -100, right: -60, width: 260, height: 260,
          borderRadius: '50%', background: `radial-gradient(circle, ${accent}66 0%, transparent 70%)`,
          filter: 'blur(8px)'
        }} />

        <ShopHeader accent={accent} />

        {/* Revenue */}
        <div style={{ padding: '0 22px', position: 'relative' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 1 }}>
            CA aujourd'hui · jeu. 09 juin
          </div>
          <div style={{
            marginTop: 6, fontFamily: 'JetBrains Mono, monospace',
            fontSize: 44, fontWeight: 700, color: '#fff', letterSpacing: -1.5,
            display: 'flex', alignItems: 'baseline', gap: 8,
            whiteSpace: 'nowrap',
          }}>
            <span>142&thinsp;850</span>
            <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', fontFamily: 'Inter', fontWeight: 600 }}>XOF</span>
          </div>
          <div style={{ marginTop: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{
              fontSize: 11, fontWeight: 800, color: accent,
              background: `${accent}1a`, padding: '3px 8px', borderRadius: 999,
              display: 'inline-flex', alignItems: 'center', gap: 3,
            }}>↗ +15,2%</span>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', fontWeight: 600 }}>vs hier · 23 ventes</span>
          </div>

          {/* Mini week chart inline */}
          <div style={{ marginTop: 10 }}>
            <Spark data={[42, 38, 55, 48, 60, 72, 84]} w={358} h={44} color={accent} />
            <div style={{ marginTop: 4, display: 'flex', justifyContent: 'space-between', fontSize: 9, color: 'rgba(255,255,255,0.4)', fontWeight: 700 }}>
              {['L','M','M','J','V','S','D'].map((d,i) => <span key={i}>{d}</span>)}
            </div>
          </div>

          {/* KPI strip */}
          <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
            {[
              { l: 'Solde', v: '847 250', c: '#fff' },
              { l: 'En attente', v: '28 000', c: EYESPAY.yellow },
              { l: 'Note', v: '4,8 ★', c: accent },
            ].map((k, i) => (
              <div key={i} style={{
                padding: '10px 12px', borderRadius: 14,
                background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(8px)',
              }}>
                <div style={{ fontSize: 9, fontWeight: 700, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.6 }}>{k.l}</div>
                <div style={{ fontSize: 14, fontWeight: 800, color: k.c, marginTop: 3, fontFamily: 'JetBrains Mono' }}>{k.v}</div>
              </div>
            ))}
          </div>

          {/* Dual CTA */}
          <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
            <div style={{
              flex: 1.4, padding: '14px 16px', borderRadius: 18,
              background: EP_PRO.limeSweep, color: EP_PRO.ink,
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              boxShadow: `0 10px 26px ${accent}66, inset 0 1px 0 rgba(255,255,255,0.5)`,
            }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 800, opacity: 0.7, textTransform: 'uppercase', letterSpacing: 0.6 }}>Encaisser</div>
                <div style={{ fontSize: 15, fontWeight: 800, marginTop: 1 }}>Scanner le client</div>
              </div>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: 'rgba(6,35,26,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {IP.scan}
              </div>
            </div>
            <div style={{
              flex: 1, padding: '14px 16px', borderRadius: 18,
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
              color: '#fff',
            }}>
              <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.6 }}>Partager</div>
              <div style={{ fontSize: 14, fontWeight: 700, marginTop: 1 }}>Lien paiement</div>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '18px 0 120px' }}>
        {/* Quick actions */}
        <div style={{ padding: '0 22px', display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 8 }}>
          {[
            { l: 'Catalogue', ic: IP.pkg, c: accent },
            { l: 'Clients',  ic: IP.customers, c: EYESPAY.blue },
            { l: 'Retirer',  ic: IP.withdraw, c: EYESPAY.yellow },
            { l: 'Stats',    ic: IP.chart, c: EYESPAY.rose },
            { l: 'Plus',     ic: IP.more, c: '#a78bfa' },
          ].map((a, i) => (
            <div key={i} style={{
              padding: '11px 4px 8px', borderRadius: 16,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                background: `${a.c}1f`, color: a.c,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{a.ic}</div>
              <span style={{ fontSize: 9.5, fontWeight: 700, color: 'rgba(255,255,255,0.78)' }}>{a.l}</span>
            </div>
          ))}
        </div>

        {/* Transactions du jour */}
        <div style={{ padding: '22px 22px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 10 }}>
            <div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>Aujourd'hui</div>
              <div style={{ fontSize: 16, fontWeight: 800, marginTop: 2, color: '#fff' }}>Encaissements en direct</div>
            </div>
            <span style={{ fontSize: 11, color: accent, fontWeight: 700 }}>Tout →</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { who: 'Fatou Soro',     m: 'Scan QR · il y a 5 min',  amt: 15000, ok: true,  ic: IP.scan },
              { who: 'Lien #LP-3421',  m: 'Payé · 11:23',            amt: 42500, ok: true,  ic: IP.link },
              { who: 'Adjoua K.',      m: 'Scan QR · 10:58',         amt:  8500, ok: true,  ic: IP.scan },
              { who: 'Lien #LP-3420',  m: 'En attente · 10:45',      amt: 28000, ok: false, ic: IP.clock },
              { who: 'Kouamé B.',      m: 'Scan QR · 09:34',         amt: 12000, ok: true,  ic: IP.scan },
            ].map((t, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 14px', borderRadius: 16,
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 11,
                  background: t.ok ? `${accent}26` : 'rgba(250,204,21,0.16)',
                  color: t.ok ? accent : EYESPAY.yellow,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{t.ic}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{t.who}</div>
                  <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{t.m}</div>
                </div>
                <div style={{
                  fontSize: 14, fontWeight: 800, fontFamily: 'JetBrains Mono',
                  color: t.ok ? accent : 'rgba(255,255,255,0.6)',
                }}>{t.ok ? '+' : ''}{fmt(t.amt)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Boutique mini-card */}
        <div style={{ padding: '20px 22px 0' }}>
          <div style={{
            padding: 14, borderRadius: 20,
            background: 'linear-gradient(135deg, rgba(74,222,128,0.08), rgba(163,230,53,0.04))',
            border: `1px solid ${accent}33`,
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{
              width: 46, height: 46, borderRadius: 14,
              background: EP_PRO.limeSweep, color: EP_PRO.ink,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{IP.store}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>Ma boutique</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginTop: 1 }}>Maison Diallo</div>
              <div style={{ fontSize: 11, color: accent, fontWeight: 700, marginTop: 2 }}>
                eyespay.me/maison-diallo · 128 avis
              </div>
            </div>
            <div style={{
              width: 32, height: 32, borderRadius: 10,
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
            }}>{IP.arrowRt}</div>
          </div>
        </div>
      </div>

      <ProDock active={0} accent={accent} />
    </Scroller>
  );
}

// =================================================================
// V2 · CASH DRAWER (minimal POS)
// =================================================================
function DashCashDrawer() {
  const accent = EYESPAY.greenLime;
  return (
    <Scroller bg="#040806">
      <ProStatusBar />

      {/* Brand strip — extremely quiet */}
      <div style={{
        padding: '4px 22px 16px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 8, height: 8, borderRadius: 999, background: accent,
            boxShadow: `0 0 10px ${accent}`,
          }} />
          <span style={{ fontSize: 11, fontWeight: 700, color: '#fff', letterSpacing: 0.4, textTransform: 'uppercase' }}>
            Caisse ouverte · 03:24
          </span>
        </div>
        <span style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600 }}>Maison Diallo</span>
      </div>

      {/* Main balance — monumental */}
      <div style={{ padding: '8px 22px 0', textAlign: 'left' }}>
        <div style={{ fontSize: 10, fontWeight: 800, color: EYESPAY.textMuted, textTransform: 'uppercase', letterSpacing: 1.2 }}>
          Encaissé aujourd'hui
        </div>
        <div style={{
          marginTop: 8, fontFamily: 'JetBrains Mono', fontWeight: 700,
          fontSize: 64, lineHeight: 1, color: '#fff', letterSpacing: -3,
        }}>
          142<span style={{ color: 'rgba(255,255,255,0.25)' }}>k</span>
        </div>
        <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.7)' }}>142&thinsp;850 XOF</span>
          <span style={{ fontSize: 11, fontWeight: 800, color: accent }}>↗ 15,2%</span>
        </div>
      </div>

      {/* HUGE Encaisser button */}
      <div style={{ padding: '24px 22px 0' }}>
        <div style={{
          height: 168, borderRadius: 28,
          background: EP_PRO.limeSweep,
          position: 'relative', overflow: 'hidden',
          color: EP_PRO.ink,
          boxShadow: `0 24px 50px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.5)`,
        }}>
          {/* radial sheen */}
          <div style={{
            position: 'absolute', top: -50, right: -30, width: 200, height: 200,
            borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.45) 0%, transparent 70%)',
          }} />
          <div style={{ position: 'relative', height: '100%', padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.65, textTransform: 'uppercase', letterSpacing: 1 }}>
                  Tap pour démarrer
                </div>
                <div style={{ fontSize: 32, fontWeight: 800, marginTop: 6, letterSpacing: -1, lineHeight: 1 }}>
                  Encaisser
                </div>
              </div>
              <div style={{
                width: 56, height: 56, borderRadius: 18,
                background: 'rgba(6,35,26,0.18)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{IP.scan}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700 }}>
              <span>Scanner</span>
              <span style={{ opacity: 0.5 }}>·</span>
              <span>Saisir montant</span>
              <span style={{ opacity: 0.5 }}>·</span>
              <span>Lien</span>
            </div>
          </div>
        </div>
      </div>

      {/* Two tiles: Solde + Retirer */}
      <div style={{ padding: '12px 22px 0', display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 10 }}>
        <div style={{
          padding: 14, borderRadius: 18,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
        }}>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.7 }}>Solde portefeuille</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono', marginTop: 4, letterSpacing: -0.5 }}>
            847&thinsp;250
          </div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 2 }}>XOF · disponible</div>
        </div>
        <div style={{
          padding: 14, borderRadius: 18, position: 'relative',
          background: 'rgba(96,165,250,0.10)', border: '1px solid rgba(96,165,250,0.30)',
          color: EYESPAY.blue,
        }}>
          <div style={{
            width: 30, height: 30, borderRadius: 10,
            background: 'rgba(96,165,250,0.18)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8,
          }}>{IP.withdraw}</div>
          <div style={{ fontSize: 13, fontWeight: 800 }}>Retirer</div>
          <div style={{ fontSize: 10, color: 'rgba(96,165,250,0.7)', fontWeight: 600, marginTop: 2 }}>
            Vers Mobile Money
          </div>
        </div>
      </div>

      {/* Recent — only 3, hyper minimal */}
      <div style={{ padding: '22px 22px 0' }}>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
          Dernières ventes
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {[
            { who: 'Fatou S.',     m: '5 min', amt: 15000 },
            { who: 'Lien #LP-3421',m: '11:23', amt: 42500 },
            { who: 'Adjoua K.',    m: '10:58', amt:  8500 },
          ].map((t, i) => (
            <div key={i} style={{
              padding: '14px 0',
              borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.05)' : 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{t.who}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1, fontWeight: 600 }}>il y a {t.m}</div>
              </div>
              <div style={{ fontSize: 15, fontWeight: 800, color: accent, fontFamily: 'JetBrains Mono' }}>
                +{fmt(t.amt)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ height: 140 }} />
      <ProDock active={0} accent={accent} />
    </Scroller>
  );
}

// =================================================================
// V3 · BENTO ANALYTICS
// =================================================================
function DashBento() {
  const accent = EYESPAY.greenBright;
  const wkCur  = [22, 35, 28, 48, 40, 60, 52, 70, 65, 78, 84];
  return (
    <Scroller>
      <ProStatusBar />
      <ShopHeader accent={accent} />

      {/* Tabs */}
      <div style={{ padding: '0 22px', display: 'flex', gap: 16, marginBottom: 14 }}>
        {['Aujourd\'hui', '7 jours', '30 jours'].map((t, i) => (
          <div key={t} style={{
            fontSize: 12, fontWeight: 800, paddingBottom: 6,
            color: i === 1 ? '#fff' : EYESPAY.textMuted,
            borderBottom: i === 1 ? `2px solid ${accent}` : '2px solid transparent',
          }}>{t}</div>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{
          fontSize: 11, fontWeight: 700, color: EYESPAY.textSoft,
          display: 'flex', alignItems: 'center', gap: 4,
        }}>{IP.calendar}<span>3–9 juin</span></div>
      </div>

      {/* Bento grid */}
      <div style={{ padding: '0 22px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {/* Big revenue card — full width */}
        <div style={{
          gridColumn: 'span 2', padding: 16, borderRadius: 22,
          background: 'linear-gradient(135deg, rgba(74,222,128,0.16), rgba(74,222,128,0.04))',
          border: `1px solid ${accent}33`,
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
                Chiffre d'affaires · 7 jours
              </div>
              <div style={{ fontSize: 30, fontWeight: 800, color: '#fff', marginTop: 6, fontFamily: 'JetBrains Mono', letterSpacing: -1 }}>
                984&thinsp;200 <span style={{ fontSize: 13, color: EYESPAY.textMuted, fontFamily: 'Inter' }}>XOF</span>
              </div>
            </div>
            <span style={{
              fontSize: 11, fontWeight: 800, color: accent,
              background: `${accent}22`, padding: '4px 10px', borderRadius: 999,
            }}>↗ 18%</span>
          </div>
          <div style={{ marginTop: 10 }}>
            <Spark data={wkCur} w={340} h={64} color={accent} />
          </div>
        </div>

        {/* Small: ventes */}
        <div style={{
          padding: 14, borderRadius: 20,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{
              width: 30, height: 30, borderRadius: 10,
              background: `${accent}22`, color: accent,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{IP.bag}</div>
            <span style={{ fontSize: 10, color: accent, fontWeight: 800 }}>+8</span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#fff', marginTop: 10, fontFamily: 'JetBrains Mono' }}>156</div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>Ventes 7j</div>
        </div>

        {/* Small: panier moyen */}
        <div style={{
          padding: 14, borderRadius: 20,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{
              width: 30, height: 30, borderRadius: 10,
              background: 'rgba(250,204,21,0.18)', color: EYESPAY.yellow,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{IP.trend}</div>
            <span style={{ fontSize: 10, color: EYESPAY.yellow, fontWeight: 800 }}>↗ 4%</span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#fff', marginTop: 10, fontFamily: 'JetBrains Mono' }}>6,3<span style={{ fontSize: 14, color: EYESPAY.textMuted }}>k</span></div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>Panier moyen</div>
        </div>

        {/* CTA Encaisser — full width */}
        <div style={{
          gridColumn: 'span 2', padding: 16, borderRadius: 22,
          background: EP_PRO.limeSweep, color: EP_PRO.ink,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          boxShadow: `0 14px 30px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.4)`,
        }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 800, opacity: 0.7, textTransform: 'uppercase', letterSpacing: 0.8 }}>
              Action rapide
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, marginTop: 2 }}>Encaisser un paiement</div>
            <div style={{ fontSize: 11, fontWeight: 700, marginTop: 2, opacity: 0.7 }}>QR · Lien · Saisie manuelle</div>
          </div>
          <div style={{
            width: 46, height: 46, borderRadius: 14,
            background: 'rgba(6,35,26,0.18)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{IP.zap2}</div>
        </div>

        {/* Top produit */}
        <div style={{
          gridColumn: 'span 2', padding: 14, borderRadius: 20,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
              Top produits · 7 jours
            </div>
            <span style={{ fontSize: 11, color: accent, fontWeight: 700 }}>Tout →</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { n: 'Pagne wax · 6 yards', s: 42, p: 0.85 },
              { n: 'Boubou femme',        s: 28, p: 0.58 },
              { n: 'Foulard satin',       s: 19, p: 0.40 },
            ].map((p, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: `linear-gradient(135deg, oklch(0.65 0.18 ${140 + i * 30}), oklch(0.35 0.20 ${180 + i * 30}))`,
                  position: 'relative', overflow: 'hidden',
                }}>
                  <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.07) 0 3px, transparent 3px 12px)' }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{p.n}</div>
                  <div style={{ marginTop: 5, height: 3, borderRadius: 999, background: 'rgba(255,255,255,0.06)' }}>
                    <div style={{ width: `${p.p * 100}%`, height: '100%', background: accent, borderRadius: 999 }} />
                  </div>
                </div>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono' }}>{p.s}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Conversion donut */}
        <div style={{
          padding: 14, borderRadius: 20,
          background: 'rgba(96,165,250,0.08)', border: '1px solid rgba(96,165,250,0.20)',
        }}>
          <div style={{ fontSize: 10, color: 'rgba(96,165,250,0.85)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7 }}>
            Liens · 7j
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
            <svg width="56" height="56" viewBox="0 0 60 60">
              <circle cx="30" cy="30" r="22" fill="none" stroke="rgba(96,165,250,0.18)" strokeWidth="6" />
              <circle cx="30" cy="30" r="22" fill="none" stroke={EYESPAY.blue} strokeWidth="6"
                strokeDasharray={`${2*Math.PI*22*0.72} ${2*Math.PI*22}`}
                strokeLinecap="round" transform="rotate(-90 30 30)" />
            </svg>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono' }}>72%</div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700 }}>payés</div>
            </div>
          </div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 8 }}>
            18 / 25 · 3 en attente
          </div>
        </div>

        {/* Avis */}
        <div style={{
          padding: 14, borderRadius: 20,
          background: 'rgba(250,204,21,0.08)', border: '1px solid rgba(250,204,21,0.22)',
        }}>
          <div style={{ fontSize: 10, color: EYESPAY.yellowSoft, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7 }}>
            Avis
          </div>
          <div style={{ marginTop: 8, display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span style={{ fontSize: 26, fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono' }}>4,8</span>
            <span style={{ fontSize: 14, color: EYESPAY.yellow }}>★</span>
          </div>
          <div style={{ display: 'flex', gap: 2, marginTop: 6 }}>
            {[0,1,2,3,4,5,6,7,8,9].map(i => (
              <div key={i} style={{
                flex: 1, height: 4, borderRadius: 999,
                background: i < 9 ? EYESPAY.yellow : 'rgba(250,204,21,0.18)',
              }} />
            ))}
          </div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 8 }}>
            128 avis · +6 cette sem.
          </div>
        </div>
      </div>

      <div style={{ height: 130 }} />
      <ProDock active={0} accent={accent} />
    </Scroller>
  );
}

Object.assign(window, { DashAuroraPro, DashCashDrawer, DashBento, Scroller });
