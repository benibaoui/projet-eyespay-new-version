// PORTEFEUILLE (transactions) — 3 stades  +  HOME · Jour 1 (post-1er dépôt)

// ╔════════════════════════════════════════════════════════════╗
// ║  PORTEFEUILLE — Mouvements                                  ║
// ╚════════════════════════════════════════════════════════════╝

function WalletBalanceCard({ accent, balance, delta, activated }) {
  return (
    <div style={{ padding: '14px 16px 0' }}>
      <div style={{
        padding: 16, borderRadius: 22,
        background: `linear-gradient(155deg, ${accent}22 0%, ${EYESPAY.greenMid}11 100%)`,
        border: `1px solid ${accent}33`,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -30, right: -30, width: 110, height: 110,
          borderRadius: '50%', background: `radial-gradient(circle, ${accent}55 0%, transparent 70%)`,
          filter: 'blur(8px)',
        }} />
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
              Solde du portefeuille
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
              <span style={{ fontSize: 32, fontWeight: 800, color: '#fff', letterSpacing: -1, whiteSpace: 'nowrap' }}>
                {balance}
              </span>
              <span style={{ fontSize: 13, color: EYESPAY.textSoft, fontWeight: 700 }}>XOF</span>
            </div>
            {delta && (
              <div style={{
                marginTop: 6, display: 'inline-flex', alignItems: 'center', gap: 4,
                padding: '3px 9px', borderRadius: 999,
                background: `${accent}26`, color: accent,
                fontSize: 10, fontWeight: 800,
              }}>{delta}</div>
            )}
          </div>
          <div style={{
            padding: '4px 10px', borderRadius: 999,
            background: activated ? `${accent}22` : 'rgba(250,204,21,0.18)',
            border: activated ? `1px solid ${accent}55` : '1px solid rgba(250,204,21,0.40)',
            fontSize: 9, fontWeight: 800,
            color: activated ? accent : EYESPAY.yellowSoft,
            whiteSpace: 'nowrap', letterSpacing: 0.4, textTransform: 'uppercase',
          }}>
            {activated ? '● Actif' : 'À activer'}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Wallet · Vide (J0) ──────────────────────────────────────
function WalletEmpty({ accent }) {
  return (
    <JScreen accent={accent} scroll>
      <JTopBar back={false} title="Mouvements" action={I.filter} />

      <WalletBalanceCard accent={accent} balance="0" delta={null} activated={false} />

      {/* Disabled filter row */}
      <div style={{ padding: '14px 16px 0' }}>
        <div className="h-scroll" style={{ display: 'flex', gap: 6, overflowX: 'auto', opacity: 0.45 }}>
          {['Tout', 'Reçus', 'Envoyés', 'Tontines', 'Boutiques'].map((f, i) => (
            <span key={i} style={{
              fontSize: 10, fontWeight: 800, padding: '5px 11px', borderRadius: 999,
              background: 'rgba(255,255,255,0.04)', color: EYESPAY.textMuted,
              border: '1px solid rgba(255,255,255,0.06)', whiteSpace: 'nowrap',
            }}>{f}</span>
          ))}
        </div>
      </div>

      <JEmptyHero
        accent={accent}
        illus={Illus.receipt(accent)}
        eyebrow="Tout est vide ici"
        title="Pas encore de transaction"
        subtitle="Recharge ton portefeuille pour démarrer. Ton 1er dépôt débloque le bonus de bienvenue."
        cta="Recharger maintenant"
        secondaryCta="Recevoir un paiement"
      />

      {/* Quick options grid */}
      <JSection eyebrow="3 façons de recevoir" accent={accent} mt={4}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
          {[
            { ic: I.qr,        l: 'QR Code',     s: 'Encaisse en boutique' },
            { ic: I.send,      l: 'Mon numéro',  s: 'Partage ton ID' },
            { ic: I.scan,      l: 'Scanner',     s: 'Capture un QR' },
          ].map((s, i) => (
            <div key={i} style={{
              padding: '12px 8px', borderRadius: 14,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
              textAlign: 'center',
            }}>
              <div style={{
                margin: '0 auto', width: 32, height: 32, borderRadius: 10,
                background: `${accent}1f`, color: accent,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{s.ic}</div>
              <div style={{ marginTop: 6, fontSize: 11, fontWeight: 800, color: '#fff' }}>{s.l}</div>
              <div style={{ fontSize: 9, color: EYESPAY.textMuted, marginTop: 1 }}>{s.s}</div>
            </div>
          ))}
        </div>
      </JSection>
    </JScreen>
  );
}

// ─── Wallet · Premier (J1) ───────────────────────────────────
function WalletFirst({ accent }) {
  return (
    <JScreen accent={accent} scroll>
      <JTopBar back={false} title="Mouvements" action={I.filter} />

      <WalletBalanceCard accent={accent} balance="15 000" delta="↗ Premier dépôt aujourd'hui" activated />

      <div style={{ padding: '14px 16px 0' }}>
        <div className="h-scroll" style={{ display: 'flex', gap: 6, overflowX: 'auto' }}>
          {[{l:'Tout', on:true}, {l:'Reçus'}, {l:'Envoyés'}, {l:'Tontines'}].map((f, i) => (
            <span key={i} style={{
              fontSize: 10, fontWeight: 800, padding: '5px 11px', borderRadius: 999,
              background: f.on ? '#fff' : 'rgba(255,255,255,0.04)',
              color: f.on ? '#06231a' : EYESPAY.textSoft,
              border: f.on ? 'none' : '1px solid rgba(255,255,255,0.06)', whiteSpace: 'nowrap',
            }}>{f.l}</span>
          ))}
        </div>
      </div>

      {/* First-tx celebration */}
      <JSection eyebrow="Aujourd'hui" accent={accent}>
        <div style={{
          padding: 14, borderRadius: 18,
          background: `linear-gradient(135deg, ${accent}22 0%, rgba(255,255,255,0.04) 100%)`,
          border: `1px solid ${accent}44`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 42, height: 42, borderRadius: 13,
              background: accent, color: '#06231a',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>{I.arrowDL}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>1er dépôt</span>
                <span style={{
                  fontSize: 8, fontWeight: 800, padding: '2px 6px', borderRadius: 999,
                  background: accent, color: '#06231a',
                }}>NOUVEAU</span>
              </div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 2 }}>Orange Money · 09:42</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: accent, whiteSpace: 'nowrap' }}>+ 10 000</div>
              <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, marginTop: 1 }}>XOF</div>
            </div>
          </div>
          <div style={{
            marginTop: 10, padding: '8px 10px', borderRadius: 11,
            background: 'rgba(0,0,0,0.20)',
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <span style={{ fontSize: 14 }}>🎁</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#fff', flex: 1 }}>Bonus de bienvenue</span>
            <span style={{ fontSize: 12, fontWeight: 800, color: accent }}>+ 5 000 XOF</span>
          </div>
        </div>
      </JSection>

      {/* Suggested actions */}
      <JSection eyebrow="Et maintenant" title="Continue ton parcours" accent={accent}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {[
            { ic: I.send,    l: 'Fais ton 1er envoi',  s: 'À un proche en 10 secondes', tint: accent, primary: true },
            { ic: I.qr,      l: 'Encaisse un client',  s: 'Affiche ton QR', tint: EYESPAY.yellow },
            { ic: I.users,   l: 'Rejoins une tontine', s: '12 ouvertes près de toi', tint: EYESPAY.blue },
          ].map((a, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '11px 12px', borderRadius: 14,
              background: a.primary ? `${a.tint}1a` : 'rgba(255,255,255,0.04)',
              border: a.primary ? `1px solid ${a.tint}44` : '1px solid rgba(255,255,255,0.06)',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 11,
                background: `${a.tint}26`, color: a.tint,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>{a.ic}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>{a.l}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{a.s}</div>
              </div>
              <div style={{
                padding: '4px 10px', borderRadius: 999,
                background: a.primary ? a.tint : 'rgba(255,255,255,0.06)',
                color: a.primary ? '#06231a' : '#fff',
                fontSize: 10, fontWeight: 800, whiteSpace: 'nowrap',
              }}>Faire</div>
            </div>
          ))}
        </div>
      </JSection>
    </JScreen>
  );
}

// ─── Wallet · Actif (J7+) ────────────────────────────────────
function WalletActive({ accent }) {
  const groups = [
    {
      label: 'Aujourd\'hui · 09:12',
      items: [
        { ic: I.arrowDL, who: 'Kouamé Adjoua', tag: 'Reçu',     amt: 15000,  pos: true, tint: accent },
        { ic: I.shop,    who: 'Marché Akwaba', tag: 'Paiement', amt: -7500,  pos: false, tint: EYESPAY.blue },
      ]
    },
    {
      label: 'Hier',
      items: [
        { ic: I.send,    who: 'Bilal Coulibaly', tag: 'Envoyé',  amt: -5000,  pos: false, tint: EYESPAY.textSoft },
        { ic: I.users,   who: 'Tontine Famille', tag: 'Versement', amt: -25000, pos: false, tint: EYESPAY.yellow },
        { ic: I.plus,    who: 'Wave',           tag: 'Dépôt',    amt: 30000,  pos: true, tint: accent },
      ]
    },
    {
      label: 'Cette semaine',
      items: [
        { ic: <Icon d="m22 2-7 20-4-9-9-4 20-7z" size={16} />, who: 'Awa S', tag: 'Envoyé', amt: -3000, pos: false, tint: EYESPAY.textSoft },
        { ic: I.arrowDL, who: 'Boutique Akwaba', tag: 'Cashback', amt: 250, pos: true, tint: accent },
      ]
    },
  ];
  return (
    <JScreen accent={accent} scroll>
      <JTopBar back={false} title="Mouvements" action={I.filter} />

      <WalletBalanceCard accent={accent} balance="2 540 800" delta="↗ + 7,05% ce mois" activated />

      {/* Monthly KPIs */}
      <div style={{ padding: '12px 16px 0', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
        {[
          { l: 'Reçus',  v: '+ 128 500', c: accent },
          { l: 'Envoyés', v: '- 86 200', c: '#fff' },
          { l: 'Frais',  v: '1 850',    c: EYESPAY.textSoft },
        ].map((k, i) => (
          <div key={i} style={{
            padding: '8px 10px', borderRadius: 11,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5 }}>{k.l}</div>
            <div style={{ fontSize: 12, fontWeight: 800, color: k.c, marginTop: 1, whiteSpace: 'nowrap' }}>{k.v}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ padding: '12px 16px 0' }}>
        <div className="h-scroll" style={{ display: 'flex', gap: 6, overflowX: 'auto' }}>
          {[{l:'Tout',on:true}, {l:'Reçus'}, {l:'Envoyés'}, {l:'Tontines'}, {l:'Boutiques'}, {l:'En attente'}].map((f, i) => (
            <span key={i} style={{
              fontSize: 10, fontWeight: 800, padding: '5px 11px', borderRadius: 999,
              background: f.on ? '#fff' : 'rgba(255,255,255,0.04)',
              color: f.on ? '#06231a' : EYESPAY.textSoft,
              border: f.on ? 'none' : '1px solid rgba(255,255,255,0.06)', whiteSpace: 'nowrap',
            }}>{f.l}</span>
          ))}
        </div>
      </div>

      {/* Grouped transactions */}
      {groups.map((g, gi) => (
        <div key={gi} style={{ padding: '14px 16px 0' }}>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 }}>
            {g.label}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {g.items.map((t, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 12px', borderRadius: 12,
                background: 'rgba(255,255,255,0.03)',
              }}>
                <div style={{
                  width: 34, height: 34, borderRadius: 11,
                  background: `${t.tint}1f`, color: t.tint,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>{t.ic}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.who}</div>
                  <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{t.tag}</div>
                </div>
                <div style={{
                  fontSize: 13, fontWeight: 800,
                  color: t.pos ? accent : '#fff', whiteSpace: 'nowrap',
                }}>
                  {t.pos ? '+' : '-'}{fmt(Math.abs(t.amt))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div style={{ height: 20 }} />
    </JScreen>
  );
}

// ╔════════════════════════════════════════════════════════════╗
// ║  HOME · Jour 1 (juste après 1er dépôt)                      ║
// ╚════════════════════════════════════════════════════════════╝
// J0 (vide) et J7 (actif) existent déjà dans home-new-user.jsx et home-v3-plus-v2.jsx.

function HomeJ1({ accent }) {
  const [menuOpen, setMenuOpen] = React.useState(false);
  return (
    <JScreen accent={accent} scroll>
      {/* Hero with gradient */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 300,
        background: `linear-gradient(180deg, ${EYESPAY.greenMid} 0%, #0d4a2e 100%)`,
        overflow: 'hidden',
      }}>
        <svg width="380" height="300" viewBox="0 0 380 300" style={{ position: 'absolute', top: 0, left: 0, opacity: 0.18 }}>
          {[...Array(7)].map((_, i) => {
            const y = 40 + i * 42;
            const pts = [...Array(8)].map((_, j) => [j * 60, y + Math.sin((i + j) * 0.7) * 16]);
            return <path key={i} d={smoothPath(pts)} fill="none" stroke="#fff" strokeWidth="1" />;
          })}
        </svg>
        <div style={{
          position: 'absolute', top: -60, right: -50, width: 220, height: 220,
          borderRadius: '50%', background: `radial-gradient(circle, ${accent}88 0%, transparent 70%)`,
          filter: 'blur(10px)',
        }} />
        <svg width="380" height="40" viewBox="0 0 380 40" style={{ position: 'absolute', bottom: -1, left: 0 }}>
          <path d="M0 40 Q 190 0 380 40 L 380 40 L 0 40 Z" fill={EYESPAY.bgDeep} />
        </svg>
      </div>

      {/* Top bar — richer with welcome streak + actions */}
      <div style={{
        position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '14px 16px 0',
      }}>
        <div onClick={() => setMenuOpen(o => !o)} style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '4px 11px 4px 4px', borderRadius: 999,
          background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.15)',
          cursor: 'pointer', position: 'relative', zIndex: 30,
        }}>
          <Avatar name="Nick Ohmy" size={26} ring="transparent" />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <span style={{ fontSize: 8, fontWeight: 700, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
              Bonjour
            </span>
            <span style={{ fontSize: 12, fontWeight: 800, color: '#fff', marginTop: 2 }}>Nick</span>
          </div>
          <span style={{
            color: 'rgba(255,255,255,0.6)', marginLeft: 2,
            transform: menuOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s',
          }}>{I.chevD}</span>
        </div>

        {/* Streak badge — middle */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 4,
          padding: '5px 10px', borderRadius: 999,
          background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(250,204,21,0.45)',
          fontSize: 10, fontWeight: 800, color: EYESPAY.yellow,
        }}>
          <span style={{ fontSize: 12 }}>🔥</span>
          Jour 1
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          <div style={{
            width: 34, height: 34, borderRadius: '50%',
            background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
          }}>{I.search}</div>
          <div style={{
            width: 34, height: 34, borderRadius: '50%',
            background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', color: '#fff',
          }}>
            {I.bell}
            <span style={{
              position: 'absolute', top: 4, right: 5,
              minWidth: 12, height: 12, padding: '0 3px', borderRadius: 999,
              background: EYESPAY.yellow, color: '#3a2308',
              fontSize: 8, fontWeight: 900,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: `1.5px solid ${EYESPAY.greenMid}`,
              boxShadow: '0 0 6px rgba(250,204,21,0.8)',
            }}>2</span>
          </div>
        </div>
      </div>

      {/* Account dropdown menu */}
      {menuOpen && (
        <>
          <div onClick={() => setMenuOpen(false)} style={{
            position: 'absolute', inset: 0, zIndex: 20,
          }} />
          <div style={{
            position: 'absolute', top: 56, left: 16, zIndex: 25,
            width: 220, padding: 6, borderRadius: 16,
            background: 'rgba(10, 26, 19, 0.92)',
            backdropFilter: 'blur(24px) saturate(160%)',
            border: '1px solid rgba(255,255,255,0.10)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.50), inset 0 1px 0 rgba(255,255,255,0.10)',
            animation: 'eypMenuIn 0.16s ease-out',
          }}>
            <style>{`@keyframes eypMenuIn { from { opacity: 0; transform: translateY(-6px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }`}</style>

            {/* Current account row */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 10px', borderRadius: 12,
              background: `${accent}14`, border: `1px solid ${accent}33`,
            }}>
              <Avatar name="Nick Ohmy" size={32} ring={EYESPAY.bgDeep} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Nick Ohmy</div>
                <div style={{ fontSize: 9, color: accent, fontWeight: 700, marginTop: 1 }}>Compte principal</div>
              </div>
              <span style={{
                width: 18, height: 18, borderRadius: '50%',
                background: accent, color: '#06231a',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Icon d="M5 12l4 4 10-10" size={9} stroke={3} />
              </span>
            </div>

            <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', margin: '6px 0' }} />

            {/* Profile button */}
            <div onClick={() => setMenuOpen(false)} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 10px', borderRadius: 12, cursor: 'pointer',
              color: '#fff',
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: 9,
                background: 'rgba(255,255,255,0.06)', color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{I.user}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>Mon profil</div>
                <div style={{ fontSize: 9, color: EYESPAY.textMuted, marginTop: 1 }}>Infos, KYC, sécurité</div>
              </div>
              <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
            </div>

            {/* Add second account */}
            <div onClick={() => setMenuOpen(false)} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 10px', borderRadius: 12, cursor: 'pointer',
              color: '#fff',
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: 9,
                background: `${accent}1f`, color: accent,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: `1px dashed ${accent}88`,
              }}>{I.plus}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>Ajouter un compte</div>
                <div style={{ fontSize: 9, color: EYESPAY.textMuted, marginTop: 1 }}>Pro, épargne, famille…</div>
              </div>
              <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
            </div>
          </div>
        </>
      )}

      {/* Greeting + Balance */}
      <div style={{ position: 'relative', padding: '22px 22px 0', color: '#fff' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          padding: '3px 9px', borderRadius: 999,
          background: 'rgba(0,0,0,0.32)', border: `1px solid ${accent}66`,
          fontSize: 9, fontWeight: 800, color: accent, textTransform: 'uppercase', letterSpacing: 0.6,
        }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: accent }} />
          Bonus crédité · à l'instant
        </div>
        <div style={{ marginTop: 8, fontSize: 22, fontWeight: 800, letterSpacing: -0.6, lineHeight: 1.1 }}>
          Top, Nick 🎉
        </div>

        <div style={{ marginTop: 14, fontSize: 11, opacity: 0.72, fontWeight: 600 }}>Solde disponible</div>
        <div style={{ marginTop: 2, display: 'flex', alignItems: 'baseline', gap: 6, whiteSpace: 'nowrap' }}>
          <span style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1.6, lineHeight: 0.95 }}>15 000</span>
          <span style={{ fontSize: 14, opacity: 0.6, fontWeight: 700 }}>XOF</span>
        </div>
        <div style={{ marginTop: 4, fontSize: 10, color: 'rgba(255,255,255,0.65)', fontWeight: 600 }}>
          dont 10 000 dépôt · 5 000 bonus
        </div>
      </div>

      <div style={{ height: 20 }} />

      {/* Celebration stats row — fills the gap between balance and checklist */}
      <div style={{ padding: '0 16px', position: 'relative' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6,
          padding: 8, borderRadius: 16,
          background: 'rgba(10, 26, 19, 0.62)',
          backdropFilter: 'blur(20px) saturate(160%)',
          border: '1px solid rgba(255,255,255,0.10)',
          boxShadow: '0 14px 30px rgba(0,0,0,0.40), inset 0 1px 0 rgba(255,255,255,0.08)',
        }}>
          {[
            {
              ic: <span style={{ fontSize: 13 }}>🎁</span>,
              v: '+5 000',
              l: 'Bonus',
              tint: EYESPAY.yellow,
            },
            {
              ic: <Icon d="M5 12l4 4 10-10" size={13} stroke={2.6} />,
              v: 'OK',
              l: 'Vérifié',
              tint: accent,
            },
            {
              ic: <span style={{ fontSize: 13 }}>🔥</span>,
              v: '0 frais',
              l: 'Cette sem.',
              tint: EYESPAY.rose,
            },
          ].map((s, i) => (
            <div key={i} style={{
              padding: '7px 6px', borderRadius: 11,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <div style={{
                width: 26, height: 26, borderRadius: 8,
                background: `${s.tint}22`, color: s.tint,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>{s.ic}</div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#fff', letterSpacing: -0.2, whiteSpace: 'nowrap' }}>
                  {s.v}
                </div>
                <div style={{ fontSize: 8, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, marginTop: 1 }}>
                  {s.l}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ height: 14 }} />

      {/* Checklist (2/4 done now) */}
      <div style={{ padding: '0 16px' }}>
        <div style={{
          padding: 14, borderRadius: 20,
          background: 'linear-gradient(160deg, rgba(74,222,128,0.10), rgba(255,255,255,0.03))',
          border: '1px solid rgba(255,255,255,0.08)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div>
              <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>Mise en route</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginTop: 2 }}>Plus que 2 étapes</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <svg width="30" height="30" viewBox="0 0 30 30">
                <circle cx="15" cy="15" r="12" fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="3" />
                <circle cx="15" cy="15" r="12" fill="none" stroke={accent} strokeWidth="3"
                  strokeDasharray={`${2 * Math.PI * 12 * 0.5} ${2 * Math.PI * 12}`}
                  strokeLinecap="round" transform="rotate(-90 15 15)" />
              </svg>
              <span style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>2/4</span>
            </div>
          </div>
          {[
            { done: true,  label: 'Compte créé' },
            { done: true,  label: 'Portefeuille activé', tint: accent, sub: '✓ Dépôt confirmé · +5 000 bonus' },
            { done: false, label: 'Faire mon 1er envoi', sub: 'À un proche · gratuit', primary: true },
            { done: false, label: 'Inviter 1 ami', sub: '+1 000 XOF pour vous deux' },
          ].map((s, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '9px 10px', borderRadius: 12, marginTop: i ? 5 : 0,
              background: s.primary ? `${accent}1f` : 'rgba(255,255,255,0.03)',
              border: s.primary ? `1px solid ${accent}55` : '1px solid rgba(255,255,255,0.05)',
            }}>
              <div style={{
                width: 22, height: 22, borderRadius: '50%',
                background: s.done ? accent : 'transparent',
                border: s.done ? 'none' : '1.5px dashed rgba(255,255,255,0.25)',
                color: '#06231a',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                {s.done ? <Icon d="M5 12l4 4 10-10" size={11} stroke={3} /> :
                  <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.45)', fontWeight: 800 }}>{i + 1}</span>}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: 12, fontWeight: 700,
                  color: s.done ? 'rgba(255,255,255,0.55)' : '#fff',
                  textDecoration: s.done ? 'line-through' : 'none',
                }}>{s.label}</div>
                {s.sub && (
                  <div style={{ fontSize: 9, color: s.tint || EYESPAY.textMuted, marginTop: 1, fontWeight: 600 }}>{s.sub}</div>
                )}
              </div>
              {!s.done && (
                <div style={{
                  width: 24, height: 24, borderRadius: '50%',
                  background: s.primary ? accent : 'rgba(255,255,255,0.08)',
                  color: s.primary ? '#06231a' : '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: s.primary ? `0 6px 14px ${accent}55` : 'none',
                }}>{I.chev}</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ marginTop: 16, padding: '0 20px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
        {[
          { l: 'Envoyer', ic: I.send, c: accent, badge: true },
          { l: 'Recevoir', ic: I.arrowDL, c: EYESPAY.yellow },
          { l: 'Payer', ic: I.qr, c: EYESPAY.blue },
          { l: 'Recharger', ic: I.plus, c: EYESPAY.rose },
        ].map((a, i) => (
          <div key={i} style={{
            padding: '10px 4px 8px', borderRadius: 14,
            background: a.badge ? `${a.c}1f` : 'rgba(255,255,255,0.04)',
            border: a.badge ? `1px solid ${a.c}55` : '1px solid rgba(255,255,255,0.07)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            position: 'relative',
          }}>
            {a.badge && (
              <span style={{
                position: 'absolute', top: -4, right: -4,
                width: 10, height: 10, borderRadius: '50%',
                background: a.c, boxShadow: `0 0 6px ${a.c}`,
              }} />
            )}
            <div style={{
              width: 30, height: 30, borderRadius: 10,
              background: `${a.c}1f`, color: a.c,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{a.ic}</div>
            <span style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.82)' }}>{a.l}</span>
          </div>
        ))}
      </div>

      {/* First transaction in history */}
      <JSection eyebrow="Historique" title="Ta 1re transaction" accent={accent} mt={18}>
        <div style={{
          padding: '11px 12px', borderRadius: 14,
          background: `${accent}10`, border: `1px solid ${accent}33`,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 11,
            background: `${accent}26`, color: accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>{I.arrowDL}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>Dépôt · Orange Money</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>Auj. 09:42 · ✓ Bonus inclus</div>
          </div>
          <div style={{ fontSize: 13, fontWeight: 800, color: accent, whiteSpace: 'nowrap' }}>+ 15 000</div>
        </div>
      </JSection>

      <div style={{ height: 20 }} />
    </JScreen>
  );
}

// ╔════════════════════════════════════════════════════════════╗
// ║  CHOIX D'INTERFACE (juste après création de compte)         ║
// ╚════════════════════════════════════════════════════════════╝
function InterfaceChoice({ accent }) {
  const [selected, setSelected] = React.useState('detailed');
  const [showModal, setShowModal] = React.useState(false);

  // Mini preview of "Simple" mode
  const SimplePreview = () => (
    <div style={{
      width: '100%', borderRadius: 12, padding: 10,
      background: 'rgba(0,0,0,0.30)',
      border: '1px solid rgba(255,255,255,0.08)',
      display: 'flex', flexDirection: 'column', gap: 8,
    }}>
      <div style={{ fontSize: 20, fontWeight: 900, color: '#fff', letterSpacing: -0.6, textAlign: 'center' }}>
        125 000
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 4 }}>
        {[accent, EYESPAY.yellow, EYESPAY.rose].map((c, i) => (
          <div key={i} style={{ height: 22, borderRadius: 7, background: `${c}33`, border: `1px solid ${c}66` }} />
        ))}
      </div>
    </div>
  );

  // Mini preview of "Détaillé" mode
  const DetailedPreview = () => (
    <div style={{
      width: '100%', borderRadius: 12, padding: 10,
      background: 'rgba(0,0,0,0.30)',
      border: '1px solid rgba(255,255,255,0.08)',
      display: 'flex', flexDirection: 'column', gap: 5,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>125K</div>
        <svg width="40" height="14" viewBox="0 0 40 14">
          <path d="M0 10 Q 10 4 20 8 T 40 2" fill="none" stroke={accent} strokeWidth="1.4" />
        </svg>
      </div>
      <div style={{ display: 'flex', gap: 3 }}>
        {[0, 1, 2, 3, 4].map(i => (
          <div key={i} style={{ flex: 1, height: 12, borderRadius: 4, background: 'rgba(255,255,255,0.10)' }} />
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 3 }}>
        <div style={{ height: 22, borderRadius: 5, background: `${accent}22` }} />
        <div style={{ height: 22, borderRadius: 5, background: 'rgba(250,204,21,0.18)' }} />
      </div>
    </div>
  );

  const Card = ({ id, tone, label, subtitle, recommended, preview, onClick }) => {
    const isSelected = selected === id;
    return (
      <div onClick={onClick} style={{
        flex: 1, padding: 14, borderRadius: 22,
        position: 'relative', overflow: 'hidden', cursor: 'pointer',
        background: isSelected
          ? `linear-gradient(155deg, ${tone}22 0%, rgba(255,255,255,0.03) 100%)`
          : 'rgba(255,255,255,0.04)',
        border: isSelected ? `1.5px solid ${tone}` : '1px solid rgba(255,255,255,0.08)',
        boxShadow: isSelected ? `0 12px 28px ${tone}33, 0 0 0 4px ${tone}1a` : 'none',
        transition: 'all 0.18s',
      }}>
        {isSelected && (
          <div style={{
            position: 'absolute', top: 10, right: 10,
            width: 22, height: 22, borderRadius: '50%',
            background: tone, color: '#06231a',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 4px 10px ${tone}66`,
          }}>
            <Icon d="M5 12l4 4 10-10" size={11} stroke={3} />
          </div>
        )}
        {recommended && !isSelected && (
          <div style={{
            position: 'absolute', top: 12, right: 12,
            padding: '3px 8px', borderRadius: 999,
            background: EYESPAY.yellow, color: '#3a2308',
            fontSize: 8, fontWeight: 900, letterSpacing: 0.4, textTransform: 'uppercase',
          }}>Conseillé</div>
        )}

        {preview}

        <div style={{ marginTop: 14, fontSize: 16, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>
          {label}
        </div>
        <div style={{ marginTop: 2, fontSize: 11, color: EYESPAY.textSoft }}>
          {subtitle}
        </div>
      </div>
    );
  };

  return (
    <JScreen accent={accent} scroll>
      {/* Title — minimal */}
      <div style={{ padding: '34px 22px 0', textAlign: 'center' }}>
        <div style={{
          fontSize: 24, fontWeight: 800, color: '#fff', letterSpacing: -0.6,
          textWrap: 'balance', maxWidth: 280, margin: '0 auto', lineHeight: 1.15,
        }}>
          Choisis ton style d'app
        </div>
      </div>

      {/* Two cards */}
      <div style={{ padding: '22px 16px 0', display: 'flex', gap: 10 }}>
        <Card
          id="simple"
          tone={accent}
          label="Simple"
          subtitle="L'essentiel, en gros"
          onClick={() => setShowModal(true)}
          preview={<SimplePreview />}
        />
        <Card
          id="detailed"
          tone={accent}
          label="Détaillé"
          subtitle="Tout, d'un coup d'œil"
          recommended
          onClick={() => setSelected('detailed')}
          preview={<DetailedPreview />}
        />
      </div>

      {/* Modifiable later note */}
      <div style={{
        padding: '16px 22px 0', textAlign: 'center',
        fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600,
      }}>
        Modifiable à tout moment dans les paramètres.
      </div>

      {/* CTA */}
      <div style={{ padding: '22px 16px 0' }}>
        <div style={{
          padding: '14px 18px', borderRadius: 16,
          background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          color: '#06231a',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          fontSize: 14, fontWeight: 800,
          boxShadow: `0 14px 28px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.30)`,
        }}>
          Continuer
          <Icon d="m9 6 6 6-6 6" size={14} stroke={2.6} />
        </div>
      </div>

      <div style={{ height: 24 }} />

      {/* Modal — Simple mode confirmation */}
      {showModal && (
        <div style={{
          position: 'absolute', inset: 0, zIndex: 50,
          background: 'rgba(5, 10, 8, 0.75)',
          backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 22,
        }}
          onClick={() => setShowModal(false)}>
          <div style={{
            width: '100%', borderRadius: 22, padding: 18,
            background: '#0a1a13',
            border: `1px solid ${accent}33`,
            boxShadow: `0 20px 50px rgba(0,0,0,0.6), 0 0 0 4px ${accent}1a`,
            position: 'relative', overflow: 'hidden',
          }}
            onClick={e => e.stopPropagation()}>
            {/* glow */}
            <div style={{
              position: 'absolute', top: -40, right: -40, width: 140, height: 140, borderRadius: '50%',
              background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
              filter: 'blur(20px)',
            }} />

            {/* icon */}
            <div style={{
              width: 48, height: 48, borderRadius: 14,
              background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
              color: '#06231a',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 8px 18px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.30)`,
              position: 'relative',
            }}>
              <Icon d="M4 6h16v12H4zM8 10h8M8 14h5" size={22} stroke={2} />
            </div>

            <div style={{
              marginTop: 14, fontSize: 17, fontWeight: 800, color: '#fff', letterSpacing: -0.3,
              position: 'relative',
            }}>
              Passer en mode simple ?
            </div>
            <div style={{
              marginTop: 6, fontSize: 12, color: EYESPAY.textSoft, lineHeight: 1.45, position: 'relative',
            }}>
              Tu verras seulement l'essentiel : ton solde et 3 actions. Idéal si tu débutes.
            </div>

            {/* Buttons */}
            <div style={{ marginTop: 16, display: 'flex', gap: 8, position: 'relative' }}>
              <div onClick={() => setShowModal(false)} style={{
                flex: 1, padding: '12px 0', borderRadius: 12, textAlign: 'center',
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.10)',
                color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer',
              }}>
                Annuler
              </div>
              <div onClick={() => { setSelected('simple'); setShowModal(false); }} style={{
                flex: 1.2, padding: '12px 0', borderRadius: 12, textAlign: 'center',
                background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
                color: '#06231a', fontSize: 13, fontWeight: 800, cursor: 'pointer',
                boxShadow: `0 8px 18px ${accent}55`,
              }}>
                Continuer
              </div>
            </div>
          </div>
        </div>
      )}
    </JScreen>
  );
}

// ╔════════════════════════════════════════════════════════════╗
// ║  HOME · Jour 7+ · MODE SIMPLE                               ║
// ╚════════════════════════════════════════════════════════════╝
// Same visual DNA as the "détaillé" home (topo hero, green gradient,
// balance card, glass dock) — but stripped to its essentials.
function HomeJ7Simple({ accent }) {
  const txs = [
    { who: 'Adjoua Kouamé', when: "Aujourd'hui", amt: -30000 },
    { who: 'Salaire Mai',   when: 'Hier',        amt: 280000 },
    { who: 'Marché Akwaba', when: '24 mai',      amt: -7500  },
  ];

  return (
    <JScreen accent={accent} scroll={false}>
      {/* Topo hero — same DNA as detailed home */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 340,
        background: `linear-gradient(180deg, ${EYESPAY.greenMid} 0%, #0d4a2e 100%)`,
        overflow: 'hidden',
      }}>
        <svg width="380" height="340" viewBox="0 0 380 340" style={{ position: 'absolute', top: 0, left: 0, opacity: 0.18 }}>
          {[...Array(8)].map((_, i) => {
            const y = 40 + i * 42;
            const pts = [...Array(8)].map((_, j) => [j * 60, y + Math.sin((i + j) * 0.7) * 16]);
            return <path key={i} d={smoothPath(pts)} fill="none" stroke="#fff" strokeWidth="1" />;
          })}
        </svg>
        <div style={{
          position: 'absolute', top: -60, right: -50, width: 220, height: 220,
          borderRadius: '50%', background: `radial-gradient(circle, ${accent}88 0%, transparent 70%)`,
          filter: 'blur(10px)',
        }} />
      </div>

      {/* Top row — avatar + bell */}
      <div style={{
        position: 'relative', padding: '4px 22px 0',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Avatar name="Nick Ohmy" size={40} ring={EYESPAY.bgDeep} />
          <div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.75)', fontWeight: 600 }}>Bonjour</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>Nick</div>
          </div>
        </div>
        <div style={{
          width: 38, height: 38, borderRadius: '50%',
          background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
          color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative',
        }}>
          {I.bell}
          <span style={{
            position: 'absolute', top: 6, right: 6,
            width: 8, height: 8, borderRadius: '50%',
            background: EYESPAY.yellow, border: `2px solid ${EYESPAY.greenMid}`,
          }} />
        </div>
      </div>

      {/* HUGE balance — center */}
      <div style={{ position: 'relative', padding: '38px 22px 0' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.78)', textTransform: 'uppercase', letterSpacing: 0.8 }}>
          Mon argent
        </div>
        <div style={{
          marginTop: 6, display: 'flex', alignItems: 'baseline', gap: 8,
          fontSize: 50, fontWeight: 800, color: '#fff', letterSpacing: -1.8, lineHeight: 1,
        }}>
          125 000
          <span style={{ fontSize: 18, opacity: 0.75, fontWeight: 700 }}>XOF</span>
        </div>
        {/* Sparkline — same vibe as detailed */}
        <svg width="180" height="32" viewBox="0 0 180 32" style={{ marginTop: 10 }}>
          <path d={smoothPath([
            [0, 22], [30, 18], [60, 24], [90, 14], [120, 18], [150, 8], [180, 4],
          ])} fill="none" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="180" cy="4" r="3.5" fill={accent} stroke="#fff" strokeWidth="1.2" />
        </svg>
      </div>

      {/* 3 BIG action buttons floating card */}
      <div style={{
        position: 'relative', margin: '32px 16px 0',
        padding: 10, borderRadius: 22,
        background: 'rgba(10, 26, 19, 0.78)',
        backdropFilter: 'blur(24px) saturate(160%)',
        border: '1px solid rgba(255,255,255,0.10)',
        boxShadow: '0 18px 40px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)',
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8,
      }}>
        {[
          { l: 'Envoyer',   ic: I.send,    tint: accent },
          { l: 'Recevoir',  ic: I.arrowDL, tint: EYESPAY.yellow },
          { l: 'Recharger', ic: I.plus,    tint: EYESPAY.rose },
        ].map((a) => (
          <div key={a.l} style={{
            padding: '14px 6px 12px', borderRadius: 16,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: 14,
              background: `${a.tint}26`, color: a.tint,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 0 18px ${a.tint}33`,
            }}>{a.ic}</div>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>{a.l}</div>
          </div>
        ))}
      </div>

      {/* Recent operations — large readable rows */}
      <div style={{ padding: '24px 22px 0' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12,
        }}>
          <span style={{ fontSize: 13, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Dernières opérations
          </span>
          <span style={{ fontSize: 12, fontWeight: 700, color: accent }}>Tout voir</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {txs.map((t, i) => {
            const positive = t.amt > 0;
            return (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '14px 14px', borderRadius: 18,
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 14,
                  background: positive ? `${accent}1f` : 'rgba(255,255,255,0.06)',
                  color: positive ? accent : '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  {positive ? I.arrowDL : I.arrowUR}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontSize: 14, fontWeight: 800, color: '#fff',
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  }}>{t.who}</div>
                  <div style={{ fontSize: 11, color: EYESPAY.textSoft, marginTop: 2, fontWeight: 600 }}>{t.when}</div>
                </div>
                <div style={{
                  fontSize: 15, fontWeight: 800, letterSpacing: -0.3,
                  color: positive ? accent : '#fff', textAlign: 'right', whiteSpace: 'nowrap',
                }}>
                  {positive ? '+' : '−'}{Math.abs(t.amt).toLocaleString('fr-FR').replace(/\u202f/g, ' ')}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Glass dock — same as detailed home */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 18, height: 70,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        pointerEvents: 'none',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 4, padding: 6,
          background: 'rgba(20, 35, 28, 0.55)',
          backdropFilter: 'blur(24px) saturate(150%)',
          border: '1px solid rgba(255,255,255,0.10)',
          borderRadius: 999,
          boxShadow: '0 16px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.10)',
        }}>
          {[I.home, I.chart, I.card, I.bell].map((ic, i) => (
            <div key={i} style={{
              width: 44, height: 44, borderRadius: 999,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: i === 0 ? '#fff' : 'transparent',
              color: i === 0 ? '#0a1410' : 'rgba(255,255,255,0.7)',
              boxShadow: i === 0 ? `0 6px 16px ${accent}66, inset 0 0 0 2px ${accent}44` : 'none',
            }}>{ic}</div>
          ))}
        </div>
      </div>
    </JScreen>
  );
}

Object.assign(window, { WalletEmpty, WalletFirst, WalletActive, HomeJ1, InterfaceChoice, HomeJ7Simple });
