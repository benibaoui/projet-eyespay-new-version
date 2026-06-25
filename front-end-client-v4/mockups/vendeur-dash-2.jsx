// Eyespay Pro — Vendor Dashboard Variations (2/2)
// V4 · Storefront First — boutique-as-hero (cover photo)
// V5 · Live Pulse       — temps réel, caisse ouverte, flux entrant

// =================================================================
// V4 · STOREFRONT FIRST
// =================================================================
function DashStorefront() {
  const accent = EYESPAY.greenBright;
  return (
    <Scroller>
      {/* Cover */}
      <div style={{
        position: 'relative', height: 240, overflow: 'hidden',
        background: `linear-gradient(135deg, #0e3a25 0%, #1f5b3b 50%, #04140d 100%)`,
      }}>
        {/* REAL storefront photo */}
        <Photo src={PHOTOS.shopInside} alt="Maison Diallo cover" />
        {/* Dark gradient overlay to keep top chrome readable */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(4,8,6,0.55) 0%, rgba(4,8,6,0.25) 30%, rgba(4,8,6,0.0) 60%, rgba(4,8,6,0.85) 100%)',
        }} />
        <div style={{
          position: 'absolute', top: -60, right: -40, width: 220, height: 220,
          borderRadius: '50%', background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
          filter: 'blur(10px)',
        }} />
        <ProStatusBar />
        {/* Top actions */}
        <div style={{
          position: 'absolute', top: 50, left: 0, right: 0, padding: '0 18px',
          display: 'flex', justifyContent: 'space-between',
        }}>
          <div style={{
            width: 38, height: 38, borderRadius: 12,
            background: 'rgba(4,8,6,0.55)', border: '1px solid rgba(255,255,255,0.10)',
            backdropFilter: 'blur(10px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
          }}>{IP.back}</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {[IP.share, IP.eye, IP.more].map((ic, i) => (
              <div key={i} style={{
                width: 38, height: 38, borderRadius: 12,
                background: 'rgba(4,8,6,0.55)', border: '1px solid rgba(255,255,255,0.10)',
                backdropFilter: 'blur(10px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
              }}>{ic}</div>
            ))}
          </div>
        </div>
        {/* Live badge */}
        <div style={{
          position: 'absolute', top: 50, left: 0, right: 0,
          display: 'flex', justifyContent: 'center', pointerEvents: 'none',
        }}>
          <div style={{
            padding: '6px 12px', borderRadius: 999,
            background: 'rgba(4,8,6,0.7)', border: '1px solid rgba(255,255,255,0.10)',
            backdropFilter: 'blur(10px)',
            display: 'flex', alignItems: 'center', gap: 6,
            fontSize: 10, fontWeight: 800, color: accent, letterSpacing: 0.5, textTransform: 'uppercase',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: accent, boxShadow: `0 0 8px ${accent}` }} />
            Aperçu boutique
          </div>
        </div>
        {/* placeholder mono explainer */}
        <div style={{
          position: 'absolute', bottom: 60, left: '50%', transform: 'translateX(-50%)',
          fontFamily: 'JetBrains Mono', fontSize: 10, color: 'rgba(255,255,255,0.55)',
          letterSpacing: 0.5, textTransform: 'uppercase',
          padding: '3px 9px', borderRadius: 999,
          background: 'rgba(4,8,6,0.55)', backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.1)',
        }}>
          Photo de couverture
        </div>
      </div>

      {/* Logo + name */}
      <div style={{ padding: '0 22px', marginTop: -36, position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14 }}>
          <div style={{
            width: 72, height: 72, borderRadius: 18,
            background: EP_PRO.limeSweep, color: EP_PRO.ink,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 22, fontWeight: 800,
            border: '3px solid #040806',
            boxShadow: `0 10px 30px ${accent}55`,
          }}>MD</div>
          <div style={{ flex: 1, paddingBottom: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>Maison Diallo</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m9 12 2 2 4-4M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" /></svg>
            </div>
            <div style={{ fontSize: 12, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 2 }}>
              Mode · Cocody · Ouvert
            </div>
          </div>
        </div>

        {/* Inline stats */}
        <div style={{ marginTop: 14, display: 'flex', gap: 16 }}>
          {[
            { v: '4,8★', l: '128 avis' },
            { v: '2 348', l: 'clients' },
            { v: '94%', l: 'satisfait' },
          ].map((s, i) => (
            <div key={i} style={{ flex: 1 }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono' }}>{s.v}</div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, marginTop: 2, textTransform: 'uppercase', letterSpacing: 0.4 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Today strip */}
      <div style={{ padding: '18px 22px 0' }}>
        <div style={{
          padding: 16, borderRadius: 20,
          background: 'linear-gradient(135deg, rgba(74,222,128,0.16), rgba(74,222,128,0.04))',
          border: `1px solid ${accent}33`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.7 }}>
              Aujourd'hui · 23 ventes
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, color: '#fff', marginTop: 4, fontFamily: 'JetBrains Mono', letterSpacing: -0.5 }}>
              142&thinsp;850 <span style={{ fontSize: 12, color: EYESPAY.textMuted, fontFamily: 'Inter' }}>XOF</span>
            </div>
          </div>
          <div style={{
            padding: '8px 14px', borderRadius: 14, background: EP_PRO.limeSweep,
            color: EP_PRO.ink, fontSize: 12, fontWeight: 800,
            display: 'flex', alignItems: 'center', gap: 6,
            boxShadow: `0 6px 18px ${accent}66`,
          }}>
            {IP.zap2}<span>Encaisser</span>
          </div>
        </div>
      </div>

      {/* Catalogue preview */}
      <div style={{ marginTop: 22 }}>
        <div style={{ padding: '0 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>Catalogue</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginTop: 2 }}>12 produits</div>
          </div>
          <span style={{ fontSize: 11, color: accent, fontWeight: 700 }}>Gérer →</span>
        </div>
        <div style={{
          display: 'flex', gap: 10, overflowX: 'auto', padding: '0 22px',
          scrollSnapType: 'x mandatory',
        }}>
          {[
            { n: 'Pagne wax', p: '15 000', hue: 145, badge: 'Bestseller', photo: PHOTOS.pagneWax },
            { n: 'Boubou femme', p: '32 000', hue: 30, badge: null,        photo: PHOTOS.boubouFem },
            { n: 'Foulard satin', p: '8 500', hue: 200, badge: '-10%',     photo: PHOTOS.foulard },
            { n: 'Boubou homme', p: '28 000', hue: 80, badge: null,        photo: PHOTOS.boutique1 },
          ].map((s, i) => (
            <div key={i} style={{
              flexShrink: 0, width: 140, borderRadius: 18, overflow: 'hidden',
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
              scrollSnapAlign: 'start',
            }}>
              <div style={{
                height: 100, position: 'relative', overflow: 'hidden',
                background: `linear-gradient(135deg, oklch(0.6 0.18 ${s.hue}), oklch(0.32 0.20 ${s.hue + 40}))`,
              }}>
                <Photo src={s.photo} alt={s.n} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 50%, rgba(6,18,12,0.4) 100%)' }} />
                {s.badge && (
                  <span style={{
                    position: 'absolute', top: 8, left: 8, zIndex: 1,
                    padding: '3px 8px', borderRadius: 999,
                    background: accent, color: EP_PRO.ink, fontSize: 9, fontWeight: 800,
                  }}>{s.badge}</span>
                )}
              </div>
              <div style={{ padding: '10px 12px' }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{s.n}</div>
                <div style={{ fontSize: 11, fontWeight: 800, color: accent, marginTop: 4, fontFamily: 'JetBrains Mono' }}>{s.p}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Boutique URL row */}
      <div style={{ padding: '20px 22px 0' }}>
        <div style={{
          padding: '12px 14px', borderRadius: 16,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: `${accent}22`, color: accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{IP.link}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>Lien boutique</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#fff', fontFamily: 'JetBrains Mono', marginTop: 1 }}>
              eyespay.me/maison-diallo
            </div>
          </div>
          <div style={{
            width: 30, height: 30, borderRadius: 9,
            background: 'rgba(255,255,255,0.06)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{IP.copy}</div>
        </div>
      </div>

      <div style={{ height: 130 }} />
      <ProDock active={1} accent={accent} />
    </Scroller>
  );
}

// =================================================================
// V5 · LIVE PULSE — temps réel, caisse ouverte
// =================================================================
function DashLivePulse() {
  const accent = EYESPAY.greenBright;
  const lime   = EYESPAY.greenLime;
  return (
    <Scroller>
      <ProStatusBar />

      {/* Caisse ouverte status */}
      <div style={{ padding: '6px 22px 12px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          padding: '6px 10px', borderRadius: 999,
          background: `${accent}1a`, border: `1px solid ${accent}44`,
          display: 'flex', alignItems: 'center', gap: 6,
          fontSize: 10, fontWeight: 800, color: accent, letterSpacing: 0.4, textTransform: 'uppercase',
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: 999, background: accent,
            boxShadow: `0 0 0 4px ${accent}33, 0 0 8px ${accent}`,
            animation: 'epPulse 1.6s ease-out infinite',
          }} />
          En direct · Caisse ouverte
        </div>
        <div style={{
          marginLeft: 'auto',
          fontSize: 11, fontWeight: 700, color: EYESPAY.textSoft, fontFamily: 'JetBrains Mono',
        }}>03:24:18</div>
      </div>

      {/* Brand strip */}
      <div style={{ padding: '0 22px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 10,
          background: EP_PRO.limeSweep, color: EP_PRO.ink,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11, fontWeight: 800,
        }}>MD</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Maison Diallo · Aïcha</div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600 }}>Session #1248 · 23 ventes</div>
        </div>
        <div style={{
          width: 32, height: 32, borderRadius: 10, color: '#fff',
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{IP.bell}</div>
      </div>

      {/* Pulse hero — gradient with QR + amount */}
      <div style={{ padding: '0 22px' }}>
        <div style={{
          padding: 18, borderRadius: 26, position: 'relative', overflow: 'hidden',
          background: EP_PRO.forestHero,
          border: `1px solid ${accent}33`,
        }}>
          {/* Concentric pulse rings */}
          <svg width="402" height="240" viewBox="0 0 402 240" style={{ position: 'absolute', top: -10, left: -40, opacity: 0.55, pointerEvents: 'none' }}>
            {[60, 95, 130, 165].map((r, i) => (
              <circle key={i} cx="320" cy="40" r={r}
                fill="none" stroke={accent} strokeOpacity={0.25 - i * 0.05} strokeWidth="1" />
            ))}
          </svg>

          <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>
                Encaissé · Session
              </div>
              <div style={{
                marginTop: 6, fontFamily: 'JetBrains Mono',
                fontSize: 38, fontWeight: 700, color: '#fff', letterSpacing: -1.5,
              }}>
                142&thinsp;850
              </div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', fontWeight: 700, marginTop: 2 }}>
                XOF · 23 paiements
              </div>
            </div>
            {/* QR */}
            <div style={{
              padding: 6, borderRadius: 12, background: '#fff',
              boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
            }}>
              <MiniQR size={56} color="#040806" bg="#fff" />
            </div>
          </div>

          {/* Big tap button */}
          <div style={{
            marginTop: 16, padding: 14, borderRadius: 18,
            background: EP_PRO.limeSweep, color: EP_PRO.ink,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            boxShadow: `0 14px 30px ${lime}55, inset 0 1px 0 rgba(255,255,255,0.5)`,
          }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 800, opacity: 0.65, textTransform: 'uppercase', letterSpacing: 0.8 }}>
                Nouveau paiement
              </div>
              <div style={{ fontSize: 17, fontWeight: 800, marginTop: 2 }}>Scanner le client</div>
            </div>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: 'rgba(6,35,26,0.18)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{IP.scan}</div>
          </div>

          {/* Secondary row */}
          <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
            {[
              { l: 'Lien', ic: IP.link },
              { l: 'Saisir', ic: IP.cash },
              { l: 'Mon QR', ic: IP.qr },
            ].map((a, i) => (
              <div key={i} style={{
                flex: 1, padding: '10px 8px', borderRadius: 14,
                background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
                color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                fontSize: 11, fontWeight: 800,
              }}>{a.ic}<span>{a.l}</span></div>
            ))}
          </div>
        </div>
      </div>

      {/* Live feed */}
      <div style={{ padding: '20px 22px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
              Flux en direct
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginTop: 2 }}>Paiements entrants</div>
          </div>
          <span style={{ fontSize: 11, color: accent, fontWeight: 700 }}>Pause ⏸</span>
        </div>
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {/* Vertical guide */}
          <div style={{
            position: 'absolute', left: 18, top: 6, bottom: 6, width: 1,
            background: `linear-gradient(180deg, ${accent}44 0%, transparent 100%)`,
          }} />
          {[
            { who: 'Fatou Soro',      m: 'à l\'instant', amt: 15000, fresh: true,  ic: IP.scan },
            { who: 'Lien #LP-3421',   m: 'il y a 4 min', amt: 42500, fresh: false, ic: IP.link },
            { who: 'Adjoua K.',       m: 'il y a 18 min',amt:  8500, fresh: false, ic: IP.scan },
            { who: 'Kouamé B.',       m: '09:34',        amt: 12000, fresh: false, ic: IP.scan },
          ].map((t, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '11px 14px 11px 12px', borderRadius: 16,
              background: t.fresh
                ? `linear-gradient(90deg, ${accent}18, transparent 60%)`
                : 'rgba(255,255,255,0.04)',
              border: t.fresh ? `1px solid ${accent}44` : '1px solid rgba(255,255,255,0.06)',
              position: 'relative', zIndex: 1,
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 11,
                background: `${accent}26`, color: accent,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: t.fresh ? `0 0 0 4px ${accent}22` : 'none',
              }}>{t.ic}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{t.who}</span>
                  {t.fresh && (
                    <span style={{
                      padding: '1px 7px', borderRadius: 999,
                      background: accent, color: EP_PRO.ink,
                      fontSize: 8, fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase',
                    }}>Nouveau</span>
                  )}
                </div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1, fontWeight: 600 }}>{t.m}</div>
              </div>
              <div style={{
                fontSize: 14, fontWeight: 800, color: accent, fontFamily: 'JetBrains Mono',
              }}>+{fmt(t.amt)}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Session footer */}
      <div style={{ padding: '20px 22px 0' }}>
        <div style={{
          padding: 14, borderRadius: 16,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 11,
            background: 'rgba(251,113,133,0.12)', color: EYESPAY.rose,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{IP.clock}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Clôturer la session</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600 }}>
              Récapitulatif & retrait disponible
            </div>
          </div>
          <div style={{
            padding: '7px 12px', borderRadius: 999,
            background: 'rgba(251,113,133,0.18)',
            color: EYESPAY.rose, fontSize: 11, fontWeight: 800,
          }}>Clôturer</div>
        </div>
      </div>

      <style>{`
        @keyframes epPulse {
          0% { box-shadow: 0 0 0 0 ${accent}88, 0 0 8px ${accent}; }
          70% { box-shadow: 0 0 0 8px ${accent}00, 0 0 8px ${accent}; }
          100% { box-shadow: 0 0 0 0 ${accent}00, 0 0 8px ${accent}; }
        }
      `}</style>

      <div style={{ height: 130 }} />
      <ProDock active={0} accent={accent} />
    </Scroller>
  );
}

Object.assign(window, { DashStorefront, DashLivePulse });
