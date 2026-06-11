// Eyespay Pro — Boutique & Produits
// Screens: Modifier boutique (cover + logo + infos) ·
//          Catalogue (grid) · Ajouter produit · Modifier produit

// =================================================================
// ModifierBoutique — edit shop info with cover & logo
// =================================================================
function ModifierBoutique() {
  const accent = EYESPAY.greenBright;
  const lime   = EYESPAY.greenLime;
  return (
    <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, display: 'flex', flexDirection: 'column' }}>
      <ProStatusBar />
      <PageHeader title="Modifier la boutique" right={
        <span style={{ fontSize: 12, fontWeight: 800, color: lime }}>Enregistrer</span>
      } transparent />

      <div style={{ flex: 1, overflowY: 'auto' }} className="device-scroll">
        {/* Cover slot — placeholder with overlay CTA */}
        <div style={{ padding: '0 20px' }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
            Photo de couverture
          </div>
          <div style={{
            height: 130, borderRadius: 20, position: 'relative', overflow: 'hidden',
            background: `linear-gradient(135deg, #0e3a25, #1f5b3b, #04140d)`,
            border: '1.5px dashed rgba(163,230,53,0.30)',
          }}>
            <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.05) 0 3px, transparent 3px 16px)' }} />
            <div style={{
              position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              <div style={{
                width: 42, height: 42, borderRadius: 14,
                background: 'rgba(4,8,6,0.55)', border: `1px solid ${lime}55`,
                color: lime,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                backdropFilter: 'blur(10px)',
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM8.5 10.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21" /></svg>
              </div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: 'rgba(255,255,255,0.65)', fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase' }}>
                Ajouter une couverture
              </div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>1600 × 600 recommandé</div>
            </div>
          </div>
        </div>

        {/* Logo slot — centered, overlapping */}
        <div style={{ padding: '14px 20px 0', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ position: 'relative' }}>
            <div style={{
              width: 72, height: 72, borderRadius: 18,
              background: EP_PRO.limeSweep, color: EP_PRO.ink,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 22, fontWeight: 800,
              border: '3px solid #040806',
              boxShadow: `0 10px 24px ${lime}55`,
            }}>MD</div>
            <div style={{
              position: 'absolute', bottom: -4, right: -4,
              width: 28, height: 28, borderRadius: '50%',
              background: '#fff', color: EP_PRO.ink,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '2px solid #040806',
            }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
            </div>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Photo de profil</div>
            <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 2, fontWeight: 600 }}>
              JPG ou PNG · max 5 Mo
            </div>
          </div>
        </div>

        {/* Fields */}
        <div style={{ padding: '20px 20px 0' }}>
          <Field label="Nom de la boutique" value="Maison Diallo" icon={IP.store} />
          <Field label="Catégorie" value="Mode & Accessoires" icon={IP.bag} right={IP.chevD} />
          <Field label="Description" value="Vêtements traditionnels et accessoires faits main." icon={IP.receipt} />
          <Field label="Adresse" value="Cocody, Riviera 2 — Abidjan" icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-8 8-13a8 8 0 1 0-16 0c0 5 8 13 8 13zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" /></svg>
          } />
          <Field label="Téléphone" value="+225 07 84 12 03 45" icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.13 12 19.79 19.79 0 0 1 2.06 3.18 2 2 0 0 1 4.05 1h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8 9a16 16 0 0 0 7 7l1.36-1.36a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
          } />

          {/* Statut */}
          <div style={{ marginTop: 4 }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
              Statut
            </div>
            <div style={{
              padding: '12px 14px', borderRadius: 14,
              background: `${accent}10`, border: `1px solid ${accent}33`,
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                background: `${accent}22`, color: accent,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ width: 8, height: 8, borderRadius: 999, background: accent, boxShadow: `0 0 8px ${accent}` }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Boutique ouverte</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', fontWeight: 600 }}>
                  Les clients peuvent acheter et payer
                </div>
              </div>
              <div style={{
                width: 36, height: 20, borderRadius: 999, position: 'relative', background: accent,
              }}>
                <div style={{ position: 'absolute', top: 2, left: 18, width: 16, height: 16, borderRadius: '50%', background: '#fff' }} />
              </div>
            </div>
          </div>
        </div>

        <div style={{ height: 24 }} />
      </div>

      <BottomBar>
        <PrimaryCTA icon={
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
        }>Enregistrer les modifications</PrimaryCTA>
      </BottomBar>
    </div>
  );
}

// =================================================================
// Catalogue — list of products, filter + add
// =================================================================
function Catalogue() {
  const accent = EYESPAY.greenBright;
  const lime   = EYESPAY.greenLime;
  const products = [
    { n: 'Pagne wax 6 yards',  p: '15 000', stock: 12, sales: 42, hue: 145, badge: 'Bestseller', photo: PHOTOS.pagneWax },
    { n: 'Boubou femme brodé', p: '32 000', stock: 4,  sales: 28, hue: 30,  badge: null,         photo: PHOTOS.boubouFem },
    { n: 'Boubou homme L',     p: '28 000', stock: 7,  sales: 18, hue: 80,  badge: null,         photo: PHOTOS.boutique1 },
    { n: 'Foulard satin',      p: '8 500',  stock: 2,  sales: 19, hue: 200, badge: '-10%',       photo: PHOTOS.foulard },
    { n: 'Sandales cuir',      p: '18 000', stock: 0,  sales: 11, hue: 270, badge: 'Rupture',    photo: PHOTOS.boutique2 },
    { n: 'Collier perles',     p: '12 500', stock: 15, sales: 9,  hue: 340, badge: null,         photo: PHOTOS.shopInside },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, display: 'flex', flexDirection: 'column' }}>
      <ProStatusBar />
      <PageHeader title="Catalogue" sub="24 produits · 12 actifs" right={
        <div style={{ width: 38, height: 38, borderRadius: 12,
          background: `${lime}1a`, border: `1px solid ${lime}55`, color: lime,
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
        </div>
      } transparent />

      {/* Search + filter chips */}
      <div style={{ padding: '0 20px 12px' }}>
        <div style={{
          padding: '10px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', alignItems: 'center', gap: 10,
          color: 'rgba(255,255,255,0.35)', fontSize: 13, fontWeight: 600,
        }}>
          {IP.search}<span style={{ flex: 1 }}>Chercher un produit</span>
        </div>
        <div style={{ marginTop: 10, display: 'flex', gap: 6, overflowX: 'auto' }} className="device-scroll">
          {[
            { l: 'Tous', active: true },
            { l: 'Actifs' },
            { l: 'En rupture' },
            { l: 'Promo' },
            { l: 'Mode' },
            { l: 'Accessoires' },
          ].map((c, i) => (
            <div key={c.l} style={{
              flexShrink: 0, padding: '6px 12px', borderRadius: 999,
              background: c.active ? lime : 'rgba(255,255,255,0.04)',
              border: c.active ? 'none' : '1px solid rgba(255,255,255,0.08)',
              color: c.active ? EP_PRO.ink : 'rgba(255,255,255,0.7)',
              fontSize: 11, fontWeight: 800,
            }}>{c.l}</div>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '4px 20px 130px' }} className="device-scroll">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {products.map((p, i) => (
            <div key={i} style={{
              borderRadius: 18, overflow: 'hidden',
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
            }}>
              <div style={{ position: 'relative' }}>
                <div style={{
                  width: '100%', height: 112, position: 'relative', overflow: 'hidden',
                  background: `linear-gradient(135deg, oklch(0.55 0.16 ${p.hue}), oklch(0.30 0.20 ${p.hue + 40}))`,
                }}>
                  <Photo src={p.photo} alt={p.n} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 50%, rgba(6,18,12,0.35) 100%)' }} />
                </div>
                {p.badge && (
                  <span style={{
                    position: 'absolute', top: 8, left: 8,
                    padding: '3px 8px', borderRadius: 999,
                    background: p.badge === 'Rupture' ? EYESPAY.rose : (p.badge === '-10%' ? EYESPAY.yellow : lime),
                    color: p.badge === 'Rupture' ? '#fff' : EP_PRO.ink,
                    fontSize: 9, fontWeight: 800, letterSpacing: 0.4,
                  }}>{p.badge}</span>
                )}
                {/* edit dot */}
                <div style={{
                  position: 'absolute', top: 8, right: 8,
                  width: 26, height: 26, borderRadius: 9,
                  background: 'rgba(4,8,6,0.7)', border: '1px solid rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(8px)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
                }}>{IP.more}</div>
              </div>
              <div style={{ padding: '10px 12px' }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {p.n}
                </div>
                <div style={{ marginTop: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, fontWeight: 800, color: lime, fontFamily: 'JetBrains Mono' }}>{p.p}</span>
                  <span style={{ fontSize: 9, color: p.stock === 0 ? EYESPAY.rose : EYESPAY.textMuted, fontWeight: 700 }}>
                    {p.stock === 0 ? 'Rupture' : `${p.stock} en stock`}
                  </span>
                </div>
                <div style={{ marginTop: 6, fontSize: 9, color: EYESPAY.textDim, fontWeight: 700 }}>
                  {p.sales} ventes · 7j
                </div>
              </div>
            </div>
          ))}
          {/* Add tile */}
          <div style={{
            minHeight: 200, borderRadius: 18,
            border: `1.5px dashed ${lime}55`, background: `${lime}06`,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}>
            <div style={{
              width: 42, height: 42, borderRadius: 14,
              background: `${lime}22`, color: lime,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
            </div>
            <div style={{ fontSize: 11, color: '#fff', fontWeight: 800 }}>Ajouter un produit</div>
          </div>
        </div>
      </div>

      <ProDock active={1} accent={accent} />
    </div>
  );
}

// =================================================================
// AjouterProduit — product form
// =================================================================
function AjouterProduit() {
  const accent = EYESPAY.greenBright;
  const lime   = EYESPAY.greenLime;
  return (
    <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, display: 'flex', flexDirection: 'column' }}>
      <ProStatusBar />
      <PageHeader title="Ajouter un produit" sub="Étape 1 sur 2" transparent />

      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 20px 0' }} className="device-scroll">
        {/* Photo gallery slot */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
            Photos · 1 / 5
          </div>
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }} className="device-scroll">
            {/* Main photo */}
            <div style={{ flexShrink: 0, position: 'relative' }}>
              <div style={{
                width: 130, height: 130, borderRadius: 16, position: 'relative', overflow: 'hidden',
                background: 'linear-gradient(135deg, oklch(0.55 0.16 145), oklch(0.30 0.20 185))',
              }}>
                <Photo src={PHOTOS.pagneWax} alt="Photo principale" />
              </div>
              <span style={{
                position: 'absolute', top: 6, left: 6,
                padding: '2px 7px', borderRadius: 999,
                background: lime, color: EP_PRO.ink, fontSize: 8, fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase',
              }}>Principale</span>
            </div>
            {/* Add slots */}
            {[1,2,3,4].map(i => (
              <div key={i} style={{
                flexShrink: 0, width: 130, height: 130, borderRadius: 16,
                border: `1.5px dashed ${lime}44`, background: `${lime}06`,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6,
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 11,
                  background: `${lime}1a`, color: lime,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </div>
                <span style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  Photo {i + 1}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <Field label="Nom du produit" value="Pagne wax 6 yards" icon={IP.pkg} />
        <Field label="Catégorie" value="Mode · Tissus" icon={IP.bag} right={IP.chevD} />

        {/* Price row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 10, marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 }}>
              Prix
            </div>
            <div style={{
              padding: '12px 14px', borderRadius: 14,
              background: `${lime}10`, border: `1px solid ${lime}33`,
              display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
            }}>
              <span style={{ fontFamily: 'JetBrains Mono', fontSize: 18, fontWeight: 700, color: '#fff' }}>15 000</span>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', fontWeight: 700 }}>XOF</span>
            </div>
          </div>
          <div>
            <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 }}>
              Stock
            </div>
            <div style={{
              padding: '12px 14px', borderRadius: 14,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
            }}>
              <span style={{ fontFamily: 'JetBrains Mono', fontSize: 18, fontWeight: 700, color: '#fff' }}>12</span>
            </div>
          </div>
        </div>

        <Field label="Description" value="Pagne wax authentique, 100 % coton, 6 yards." icon={IP.receipt} />

        {/* Variantes */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8 }}>
              Variantes
            </span>
            <span style={{ fontSize: 11, color: lime, fontWeight: 800 }}>+ Ajouter</span>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {['Bleu', 'Vert', 'Rouge', 'Jaune'].map(v => (
              <div key={v} style={{
                padding: '6px 12px', borderRadius: 999,
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                color: '#fff', fontSize: 11, fontWeight: 700,
                display: 'flex', alignItems: 'center', gap: 6,
              }}>
                <span style={{
                  width: 10, height: 10, borderRadius: 999,
                  background: { Bleu: '#60a5fa', Vert: '#4ade80', Rouge: '#fb7185', Jaune: '#facc15' }[v],
                }} />
                {v}
              </div>
            ))}
          </div>
        </div>

        {/* Visibility */}
        <div style={{
          padding: '12px 14px', borderRadius: 14, marginBottom: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: `${accent}1a`, color: accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{IP.eye}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Visible dans la boutique</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600 }}>Les clients peuvent voir et acheter</div>
          </div>
          <div style={{ width: 36, height: 20, borderRadius: 999, position: 'relative', background: accent }}>
            <div style={{ position: 'absolute', top: 2, left: 18, width: 16, height: 16, borderRadius: '50%', background: '#fff' }} />
          </div>
        </div>
      </div>

      <BottomBar>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ flex: 1 }}><GhostBtn>Brouillon</GhostBtn></div>
          <div style={{ flex: 2 }}><PrimaryCTA icon={IP.arrowRt}>Publier le produit</PrimaryCTA></div>
        </div>
      </BottomBar>
    </div>
  );
}

Object.assign(window, { ModifierBoutique, Catalogue, AjouterProduit });
