// NOTIFICATIONS & INVESTISSEMENTS — 3 progressive states each

// ── Notification tabs (shared) ───────────────────────────────
function NotifTabs({ accent, active = 0 }) {
  const tabs = ['Tout', 'Paiements', 'Tontines', 'Système'];
  return (
    <div style={{ padding: '14px 16px 0' }}>
      <div className="h-scroll" style={{ display: 'flex', gap: 6, overflowX: 'auto' }}>
        {tabs.map((t, i) => (
          <div key={t} style={{
            flexShrink: 0, padding: '7px 14px', borderRadius: 999,
            background: i === active ? '#fff' : 'rgba(255,255,255,0.05)',
            color: i === active ? '#06231a' : EYESPAY.textSoft,
            fontSize: 11, fontWeight: 800, whiteSpace: 'nowrap',
            border: i === active ? 'none' : '1px solid rgba(255,255,255,0.08)',
          }}>{t}</div>
        ))}
      </div>
    </div>
  );
}

// ╔════════════════════════════════════════════════════════════╗
// ║  NOTIFICATIONS — 3 stades                                   ║
// ╚════════════════════════════════════════════════════════════╝

// ─── Notifications · Vide (J0) ───────────────────────────────
function NotificationsEmpty({ accent }) {
  return (
    <JScreen accent={accent} scroll>
      <JTopBar back={false} title="Notifications" action={<Icon d="M3 3h18l-9 11v7l-2-1v-6z" size={18} />} />
      <NotifTabs accent={accent} active={0} />

      <JEmptyHero
        accent={accent}
        illus={Illus.bell(accent)}
        eyebrow="Tout est calme"
        title="Aucune notification"
        subtitle="Tu seras alerté en temps réel pour chaque paiement, transaction et activité importante."
        cta="Personnaliser mes alertes"
      />

      <JSection eyebrow="Types d'alertes" title="Ce que tu recevras" accent={accent} mt={8}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {[
            { ic: I.arrowDL, l: 'Paiements & transferts',   sub: 'Argent envoyé, reçu, en attente', tint: accent },
            { ic: I.users,   l: 'Activité des tontines',    sub: 'Tirages, versements, rappels',   tint: EYESPAY.yellow },
            { ic: I.zap,     l: 'Promotions Eyespay',       sub: 'Bonus, parrainage, cashback',    tint: EYESPAY.blue },
            { ic: <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={14} />, l: 'Sécurité', sub: 'Connexion, PIN, 2FA', tint: EYESPAY.rose },
          ].map((s, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '11px 12px', borderRadius: 14,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                background: `${s.tint}1f`, color: s.tint,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>{s.ic}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{s.l}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{s.sub}</div>
              </div>
              <div style={{
                width: 32, height: 18, borderRadius: 999,
                background: 'rgba(255,255,255,0.10)', position: 'relative',
              }}>
                <div style={{
                  position: 'absolute', top: 2, left: 2, width: 14, height: 14, borderRadius: '50%',
                  background: '#fff',
                }} />
              </div>
            </div>
          ))}
        </div>
      </JSection>
    </JScreen>
  );
}

// ─── Notifications · Premier (J1) ────────────────────────────
function NotificationsFirst({ accent }) {
  const items = [
    {
      ic: '🎁', tint: accent,
      cat: 'Bonus',
      title: 'Bienvenue Nick, +5 000 XOF',
      body: 'Ton bonus de bienvenue a été crédité sur ton portefeuille.',
      t: 'à l\'instant',
      featured: true,
    },
    {
      ic: <Icon d="M5 12l4 4 10-10" size={16} stroke={3} />, tint: accent,
      cat: 'Dépôt',
      title: 'Dépôt de 10 000 XOF confirmé',
      body: 'via Orange Money +225 07 12 34 56 78',
      t: 'il y a 2 min',
    },
    {
      ic: <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={16} />, tint: EYESPAY.yellow,
      cat: 'Sécurité',
      title: 'Active la double authentification',
      body: 'Protège ton compte avec un deuxième niveau de sécurité.',
      t: 'il y a 1h',
    },
  ];
  return (
    <JScreen accent={accent} scroll>
      <JTopBar back={false} title="Notifications" action={<Icon d="M5 12h.01M12 12h.01M19 12h.01" size={18} stroke={2.6} />} />
      <NotifTabs accent={accent} active={0} />

      <JSection eyebrow="Aujourd'hui" title="3 nouveautés" accent={accent} mt={14}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {items.map((n, i) => (
            <div key={i} style={{
              padding: 14, borderRadius: 18,
              background: n.featured
                ? `linear-gradient(135deg, ${n.tint}22 0%, rgba(255,255,255,0.03) 100%)`
                : 'rgba(255,255,255,0.04)',
              border: n.featured ? `1px solid ${n.tint}44` : '1px solid rgba(255,255,255,0.06)',
              position: 'relative',
            }}>
              {/* unread dot */}
              <div style={{
                position: 'absolute', top: 14, left: 14, width: 6, height: 6, borderRadius: '50%',
                background: n.tint, boxShadow: `0 0 6px ${n.tint}`,
              }} />
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, paddingLeft: 14 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 12,
                  background: `${n.tint}1f`, color: n.tint,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, fontSize: 18, lineHeight: 1,
                }}>{n.ic}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6, alignItems: 'baseline' }}>
                    <span style={{
                      fontSize: 9, fontWeight: 800, color: n.tint,
                      textTransform: 'uppercase', letterSpacing: 0.6,
                    }}>{n.cat}</span>
                    <span style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600, flexShrink: 0 }}>{n.t}</span>
                  </div>
                  <div style={{ marginTop: 3, fontSize: 13, fontWeight: 800, color: '#fff', lineHeight: 1.25 }}>
                    {n.title}
                  </div>
                  <div style={{ marginTop: 4, fontSize: 11, color: EYESPAY.textSoft, lineHeight: 1.45 }}>
                    {n.body}
                  </div>
                  {n.featured && (
                    <div style={{
                      marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 4,
                      padding: '5px 11px', borderRadius: 999,
                      background: n.tint, color: '#06231a',
                      fontSize: 10, fontWeight: 800,
                    }}>Voir mon solde {I.chev}</div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </JSection>

      <div style={{ padding: '16px 16px 18px' }}>
        <div style={{
          padding: '11px 14px', borderRadius: 14,
          background: 'rgba(96,165,250,0.10)', border: '1px solid rgba(96,165,250,0.25)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <Icon d="M3 3v6h6M21 12a9 9 0 0 1-15 6.7L3 21" size={16} style={{ color: EYESPAY.blue }} />
          <div style={{ flex: 1, fontSize: 11, color: '#fff', lineHeight: 1.4 }}>
            Tire vers le bas pour rafraîchir le fil.
          </div>
        </div>
      </div>
    </JScreen>
  );
}

// ─── Notifications · Actif (J7) ──────────────────────────────
function NotificationsActive({ accent }) {
  const groups = [
    {
      label: 'Aujourd\'hui',
      items: [
        { tint: accent, ic: I.arrowDL, cat: 'Reçu', t: '12:42',
          title: 'Kouamé Adjoua t\'a envoyé 15 000 XOF',
          body: '"Pour le repas — merci 🙏"', unread: true },
        { tint: EYESPAY.yellow, ic: I.users, cat: 'Tontine', t: '11:08',
          title: 'Versement Famille dans 4 jours',
          body: '25 000 XOF · cycle 4/8', unread: true },
        { tint: EYESPAY.blue, ic: I.shop, cat: 'Paiement', t: '09:15',
          title: 'Marché Akwaba · -7 500 XOF',
          body: '✓ Cashback de 150 XOF crédité' },
      ]
    },
    {
      label: 'Hier',
      items: [
        { tint: accent, ic: I.zap, cat: 'Promo', t: 'Hier',
          title: 'Cashback Coumba Café x2 ce week-end',
          body: 'Doublé sur tes paiements alimentaires.' },
        { tint: EYESPAY.rose, ic: <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={16} />, cat: 'Sécurité', t: 'Hier 19:22',
          title: 'Nouvelle connexion · Treichville',
          body: 'iPhone 15 · ✓ Reconnu' },
      ]
    },
    {
      label: 'Cette semaine',
      items: [
        { tint: EYESPAY.blue, ic: I.bank, cat: 'Système', t: '22 mai',
          title: 'Mise à jour disponible',
          body: 'Eyespay 4.2 — virement instantané + nouvelles cartes.' },
        { tint: accent, ic: I.users, cat: 'Communauté', t: '21 mai',
          title: 'Bilal a rejoint Eyespay grâce à toi',
          body: '+ 1 000 XOF crédités' },
      ]
    },
  ];
  return (
    <JScreen accent={accent} scroll>
      <JTopBar back={false} title="Notifications" action={<Icon d="M5 12h.01M12 12h.01M19 12h.01" size={18} stroke={2.6} />} />
      <NotifTabs accent={accent} active={0} />

      <div style={{
        padding: '14px 16px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '5px 11px', borderRadius: 999,
          background: `${accent}1f`, border: `1px solid ${accent}55`,
          fontSize: 10, fontWeight: 800, color: accent,
        }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: accent, boxShadow: `0 0 6px ${accent}` }} />
          3 non lues
        </div>
        <span style={{ fontSize: 11, color: EYESPAY.textSoft, fontWeight: 700 }}>Tout marquer ✓</span>
      </div>

      {groups.map((g, gi) => (
        <div key={gi} style={{ padding: '16px 16px 0' }}>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
            {g.label}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {g.items.map((n, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'flex-start', gap: 12,
                padding: '11px 12px', borderRadius: 14,
                background: n.unread ? 'rgba(74,222,128,0.06)' : 'rgba(255,255,255,0.03)',
                border: n.unread ? `1px solid ${n.tint}33` : '1px solid rgba(255,255,255,0.05)',
                position: 'relative',
              }}>
                {n.unread && (
                  <div style={{
                    position: 'absolute', top: 14, left: 4, width: 4, height: 4, borderRadius: '50%',
                    background: n.tint, boxShadow: `0 0 6px ${n.tint}`,
                  }} />
                )}
                <div style={{
                  width: 32, height: 32, borderRadius: 10,
                  background: `${n.tint}1f`, color: n.tint,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>{n.ic}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6 }}>
                    <span style={{ fontSize: 9, fontWeight: 800, color: n.tint, textTransform: 'uppercase', letterSpacing: 0.5 }}>{n.cat}</span>
                    <span style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, flexShrink: 0 }}>{n.t}</span>
                  </div>
                  <div style={{ marginTop: 2, fontSize: 12, fontWeight: 700, color: '#fff', lineHeight: 1.3 }}>{n.title}</div>
                  <div style={{ marginTop: 2, fontSize: 10, color: EYESPAY.textSoft, lineHeight: 1.4 }}>{n.body}</div>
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
// ║  INVESTISSEMENTS — 3 stades                                 ║
// ╚════════════════════════════════════════════════════════════╝

// ─── Investments · Vide (J0) ─────────────────────────────────
function InvestEmpty({ accent }) {
  return (
    <JScreen accent={accent} scroll>
      <JTopBar back={false} title="Investir" action={I.more} />

      <JEmptyHero
        accent={accent}
        illus={Illus.chart(accent)}
        eyebrow="Faire fructifier"
        title="Mets ton argent à travailler"
        subtitle="Place tes XOF dans des produits financiers locaux, dès 1 000 XOF. Sans frais d'entrée."
      />

      {/* Profil de risque cards */}
      <JSection eyebrow="Choisis ton profil" accent={accent} mt={0}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {[
            { l: 'Prudent', sub: 'Capital protégé · 3 à 4%', tint: EYESPAY.blue,   risk: 1 },
            { l: 'Équilibré', sub: 'Mix sûr/dynamique · 5 à 7%', tint: accent,     risk: 2, badge: 'Recommandé' },
            { l: 'Dynamique', sub: 'Croissance long terme · 8 à 12%', tint: EYESPAY.yellow, risk: 3 },
          ].map((p, i) => (
            <div key={i} style={{
              padding: '12px 14px', borderRadius: 16,
              background: p.badge
                ? `linear-gradient(135deg, ${p.tint}22 0%, rgba(255,255,255,0.04) 100%)`
                : 'rgba(255,255,255,0.04)',
              border: p.badge ? `1.5px solid ${p.tint}55` : '1px solid rgba(255,255,255,0.06)',
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12,
                background: `${p.tint}1f`, color: p.tint,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <Icon d="M3 21h18M5 17V9M10 17V5M15 17v-7M20 17v-4" size={16} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{p.l}</span>
                  {p.badge && (
                    <span style={{
                      fontSize: 9, fontWeight: 800, padding: '2px 6px', borderRadius: 999,
                      background: p.tint, color: '#06231a',
                    }}>{p.badge}</span>
                  )}
                </div>
                <div style={{ fontSize: 11, color: EYESPAY.textSoft, marginTop: 2 }}>{p.sub}</div>
                <div style={{ marginTop: 6, display: 'flex', gap: 3 }}>
                  {[1,2,3].map(r => (
                    <div key={r} style={{
                      width: 18, height: 4, borderRadius: 999,
                      background: r <= p.risk ? p.tint : 'rgba(255,255,255,0.10)',
                    }} />
                  ))}
                </div>
              </div>
              <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
            </div>
          ))}
        </div>
      </JSection>

      {/* Process */}
      <JSection eyebrow="3 étapes" title="Comment investir" accent={accent}>
        <div style={{ display: 'flex', gap: 6 }}>
          {[
            { n: '1', l: 'Profil',      s: 'Ton appétit risque' },
            { n: '2', l: 'Produit',     s: 'Choisis & alloue' },
            { n: '3', l: 'Suivi',       s: 'Performance live' },
          ].map((s, i) => (
            <div key={i} style={{
              flex: 1, padding: '10px 8px', borderRadius: 14,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
              textAlign: 'center',
            }}>
              <div style={{
                margin: '0 auto', width: 22, height: 22, borderRadius: '50%',
                background: `${accent}26`, color: accent,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 800, fontFamily: 'JetBrains Mono, monospace',
              }}>{s.n}</div>
              <div style={{ marginTop: 6, fontSize: 11, fontWeight: 800, color: '#fff' }}>{s.l}</div>
              <div style={{ fontSize: 9, color: EYESPAY.textMuted, marginTop: 1 }}>{s.s}</div>
            </div>
          ))}
        </div>
      </JSection>

      <div style={{ padding: '16px 16px 18px' }}>
        <div style={{
          padding: '12px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={16} style={{ color: accent }} />
          <div style={{ flex: 1, fontSize: 11, color: EYESPAY.textSoft, lineHeight: 1.45 }}>
            Eyespay est agréé BCEAO. Tes investissements sont régulés et tracés.
          </div>
        </div>
      </div>
    </JScreen>
  );
}

// ─── Investments · Premier (J3) ──────────────────────────────
function InvestFirst({ accent }) {
  const data = [3, 4, 3.5, 5, 5.8, 6.2, 6.5, 7.0, 7.3, 7.8, 8.4, 9.2];
  return (
    <JScreen accent={accent} scroll>
      <JTopBar back={false} title="Investir" action={I.more} />

      {/* Portfolio header */}
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
          Mon portefeuille
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
          <span style={{ fontSize: 32, fontWeight: 800, color: '#fff', letterSpacing: -1, whiteSpace: 'nowrap' }}>
            52&nbsp;100
          </span>
          <span style={{ fontSize: 14, color: EYESPAY.textSoft, fontWeight: 700 }}>XOF</span>
          <div style={{
            marginLeft: 'auto', padding: '3px 9px', borderRadius: 999,
            background: `${accent}22`, color: accent,
            fontSize: 10, fontWeight: 800,
          }}>↗ + 2 100 (4,2%)</div>
        </div>
      </div>

      {/* Active investment card */}
      <JSection eyebrow="Ta 1re position" accent={accent} mt={16}>
        <div style={{
          padding: 14, borderRadius: 20,
          background: `linear-gradient(155deg, ${accent}1f 0%, rgba(255,255,255,0.03) 100%)`,
          border: `1px solid ${accent}33`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 11,
              background: '#fff', color: '#06231a',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 800, fontSize: 11,
            }}>BCEAO</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Obligations BCEAO</div>
              <div style={{ fontSize: 11, color: EYESPAY.textSoft, marginTop: 1 }}>Rendement 5,2% · 24 mois</div>
            </div>
            <span style={{
              fontSize: 10, fontWeight: 800, padding: '3px 9px', borderRadius: 999,
              background: `${accent}26`, color: accent,
            }}>↗ +4,2%</span>
          </div>
          {/* mini sparkline */}
          <svg width="100%" height="60" viewBox="0 0 240 60" preserveAspectRatio="none">
            <defs>
              <linearGradient id="invGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={accent} stopOpacity="0.4" />
                <stop offset="100%" stopColor={accent} stopOpacity="0" />
              </linearGradient>
            </defs>
            {(() => {
              const W = 240, H = 60, pts = data.map((v, i) => [i / (data.length - 1) * W, H - (v / 10) * H * 0.85 - 4]);
              const d = smoothPath(pts);
              return (
                <>
                  <path d={`${d} L ${W} ${H} L 0 ${H} Z`} fill="url(#invGrad)" />
                  <path d={d} fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
                  <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="3.5" fill={accent} />
                </>
              );
            })()}
          </svg>
          <div style={{
            marginTop: 8, display: 'flex', justifyContent: 'space-between',
            fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700,
          }}>
            <span>50 000 investis</span>
            <span style={{ color: '#fff' }}>52 100 XOF</span>
            <span>Maturité oct. 2027</span>
          </div>
        </div>
      </JSection>

      {/* Suggested products */}
      <JSection eyebrow="Pour aller plus loin" title="Produits suggérés" accent={accent} action="Tout →">
        <div className="h-scroll" style={{ display: 'flex', gap: 10, overflowX: 'auto', margin: '0 -16px', padding: '0 16px 4px' }}>
          {[
            { name: 'Fonds Marché Local', rate: '+8,4%', risk: 'Modéré', tint: accent },
            { name: 'Or Allocation',      rate: '+6,1%', risk: 'Faible', tint: EYESPAY.yellow },
            { name: 'Actions UEMOA',      rate: '+11,2%', risk: 'Élevé', tint: EYESPAY.rose },
          ].map((p, i) => (
            <div key={i} style={{
              flexShrink: 0, width: 180,
              padding: 12, borderRadius: 16,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
            }}>
              <div style={{
                fontSize: 9, color: p.tint, fontWeight: 800,
                textTransform: 'uppercase', letterSpacing: 0.6,
              }}>{p.risk}</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fff', marginTop: 2 }}>{p.name}</div>
              <div style={{ marginTop: 8, fontSize: 18, fontWeight: 800, color: p.tint, letterSpacing: -0.4 }}>
                {p.rate}
              </div>
              <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 1 }}>Rendement annuel cible</div>
            </div>
          ))}
        </div>
      </JSection>

      <div style={{ padding: '16px 16px 18px' }}>
        <div style={{
          padding: '12px 14px', borderRadius: 14,
          background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          color: '#06231a', fontSize: 13, fontWeight: 800,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          boxShadow: `0 14px 28px ${accent}55`,
        }}>
          <span>+ Ajouter une position</span>
          {I.chev}
        </div>
      </div>
    </JScreen>
  );
}

// ─── Investments · Actif (J30) ───────────────────────────────
function InvestActive({ accent }) {
  const positions = [
    { name: 'Obligations BCEAO', alloc: 40, val: '152 800', delta: '+ 4,2%', tint: accent },
    { name: 'Fonds Marché Local', alloc: 25, val: '95 500',  delta: '+ 8,4%', tint: EYESPAY.blue },
    { name: 'Or Allocation',      alloc: 20, val: '76 400',  delta: '+ 2,1%', tint: EYESPAY.yellow },
    { name: 'Actions UEMOA',      alloc: 15, val: '57 300',  delta: '+ 11,2%', tint: EYESPAY.rose },
  ];
  const sum = 382000;
  let cumul = 0;
  return (
    <JScreen accent={accent} scroll>
      <JTopBar back={false} title="Investir" action={I.more} />

      {/* Portfolio big number */}
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
          Portefeuille global
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
          <span style={{ fontSize: 36, fontWeight: 800, color: '#fff', letterSpacing: -1.2, whiteSpace: 'nowrap' }}>
            382&nbsp;000
          </span>
          <span style={{ fontSize: 14, color: EYESPAY.textSoft, fontWeight: 700 }}>XOF</span>
        </div>
        <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            padding: '3px 9px', borderRadius: 999,
            background: `${accent}26`, color: accent,
            fontSize: 11, fontWeight: 800,
          }}>↗ + 21 400 ce mois</span>
          <span style={{ fontSize: 11, color: EYESPAY.textSoft, fontWeight: 700 }}>+ 6,3%</span>
        </div>
      </div>

      {/* Donut + KPIs */}
      <div style={{
        padding: '14px 16px 0',
        display: 'grid', gridTemplateColumns: '120px 1fr', gap: 14, alignItems: 'center',
      }}>
        <svg width="120" height="120" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="46" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="14" />
          {positions.map((p, i) => {
            const r = 46, C = 2 * Math.PI * r;
            const len = (p.alloc / 100) * C;
            const off = -((cumul / 100) * C);
            cumul += p.alloc;
            return (
              <circle key={i} cx="60" cy="60" r={r} fill="none" stroke={p.tint} strokeWidth="14"
                strokeDasharray={`${len} ${C - len}`} strokeDashoffset={off}
                transform="rotate(-90 60 60)" strokeLinecap="butt" />
            );
          })}
          <text x="60" y="58" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800" letterSpacing="0.5">SCORE</text>
          <text x="60" y="76" textAnchor="middle" fill={accent} fontSize="18" fontWeight="800">A+</text>
        </svg>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
          {[
            { l: 'Investi',  v: '320 000' },
            { l: 'Gains',    v: '+ 62 000', tint: accent },
            { l: 'Positions', v: '4' },
            { l: 'Rendement', v: '+ 19,4%', tint: accent },
          ].map((k, i) => (
            <div key={i} style={{
              padding: '8px 10px', borderRadius: 11,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5 }}>{k.l}</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: k.tint || '#fff', marginTop: 1, whiteSpace: 'nowrap' }}>{k.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Positions list */}
      <JSection eyebrow="Mes positions" action="Réorganiser" accent={accent}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {positions.map((p, i) => (
            <div key={i} style={{
              padding: 12, borderRadius: 14,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{
                width: 34, height: 34, borderRadius: 10,
                background: `${p.tint}26`, color: p.tint,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                fontSize: 11, fontWeight: 800,
              }}>{p.alloc}%</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>{p.name}</div>
                <div style={{ marginTop: 4, height: 3, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                  <div style={{ width: `${p.alloc * 2}%`, height: '100%', background: p.tint }} />
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#fff', whiteSpace: 'nowrap' }}>{p.val}</div>
                <div style={{ fontSize: 10, color: p.tint, fontWeight: 700, marginTop: 1 }}>{p.delta}</div>
              </div>
            </div>
          ))}
        </div>
      </JSection>

      <div style={{ padding: '14px 16px 20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
        <div style={{
          padding: '11px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          fontSize: 12, fontWeight: 800, color: '#fff', textAlign: 'center',
        }}>Retirer</div>
        <div style={{
          padding: '11px 14px', borderRadius: 14,
          background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          color: '#06231a', fontSize: 12, fontWeight: 800, textAlign: 'center',
          boxShadow: `0 10px 22px ${accent}55`,
        }}>+ Investir</div>
      </div>
    </JScreen>
  );
}

Object.assign(window, { NotificationsEmpty, NotificationsFirst, NotificationsActive, InvestEmpty, InvestFirst, InvestActive });
