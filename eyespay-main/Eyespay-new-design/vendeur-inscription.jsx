// Eyespay Pro — Inscription en 5 étapes + En attente validation

// ─── Reusable step header ────────────────────────────────────
function StepHeader({ step, total = 5, kicker, title, sub }) {
  const lime = EYESPAY.greenLime;
  return (
    <React.Fragment>
      <div style={{ padding: '6px 22px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ width: 40, height: 40, borderRadius: 13,
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>{IP.back}</div>
        <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase' }}>
          Étape {step} / {total}
        </span>
      </div>

      {/* Progress dots */}
      <div style={{ padding: '18px 22px 0', display: 'flex', gap: 6 }}>
        {[...Array(total)].map((_, i) => {
          const done = i < step - 1, active = i === step - 1;
          return (
            <div key={i} style={{
              flex: 1, height: 4, borderRadius: 999,
              background: active
                ? `linear-gradient(90deg, ${lime}, ${EYESPAY.greenBright})`
                : (done ? `${lime}aa` : 'rgba(255,255,255,0.08)'),
              boxShadow: active ? `0 0 10px ${lime}88` : 'none',
            }} />
          );
        })}
      </div>

      <div style={{ padding: '26px 28px 0' }}>
        <div style={{
          fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 800,
          color: lime, letterSpacing: 1.5, textTransform: 'uppercase',
        }}>{kicker}</div>
        <h1 style={{
          margin: '8px 0 6px', fontSize: 26, fontWeight: 800, color: '#fff',
          letterSpacing: -0.8, lineHeight: 1.1, textWrap: 'balance',
        }}>{title}</h1>
        {sub && (
          <p style={{
            margin: 0, fontSize: 12.5, fontWeight: 500,
            color: 'rgba(255,255,255,0.55)', lineHeight: 1.55,
          }}>{sub}</p>
        )}
      </div>
    </React.Fragment>
  );
}

// =================================================================
// ÉTAPE 1 — Compte personnel
// =================================================================
function InscriptionStep1() {
  const lime = EYESPAY.greenLime;
  return (
    <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, display: 'flex', flexDirection: 'column' }}>
      <div style={{
        position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)',
        width: 380, height: 380, borderRadius: '50%',
        background: `radial-gradient(circle, ${lime}26 0%, transparent 70%)`,
        filter: 'blur(20px)', pointerEvents: 'none',
      }} />

      <ProStatusBar />
      <StepHeader step={1} kicker="Inscription · Compte" title="Crée ton compte vendeur." sub="On commence par toi : nom, contact et mot de passe." />

      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px 0' }} className="device-scroll">
        {/* Nom + Prénom */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <AuthField label="Prénom" value="Aïcha" />
          <AuthField label="Nom" value="Diallo" />
        </div>

        <AuthField
          label="Email professionnel"
          value="aicha@maisondiallo.ci"
          type="email"
          icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>}
        />

        {/* Phone with flag prefix */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
            Téléphone
          </label>
          <div style={{
            padding: '14px 16px', borderRadius: 16,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '4px 10px 4px 4px', borderRadius: 10, background: 'rgba(255,255,255,0.05)',
            }}>
              <span style={{ width: 20, height: 14, borderRadius: 2, background: 'linear-gradient(90deg, #f5a623 33%, #fff 33% 66%, #1e8449 66%)' }} />
              <span style={{ fontSize: 12, fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono' }}>+225</span>
            </div>
            <span style={{ flex: 1, fontSize: 16, fontWeight: 700, color: '#fff', fontFamily: 'JetBrains Mono', letterSpacing: 1 }}>
              07 84 12 03 45
            </span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="3" strokeLinecap="round"><path d="m5 13 5 5L20 7" /></svg>
          </div>
        </div>

        {/* Password with strength */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
            Mot de passe
          </label>
          <div style={{
            padding: '14px 16px', borderRadius: 16,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <span style={{ color: 'rgba(255,255,255,0.5)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
            </span>
            <span style={{ flex: 1, fontSize: 18, fontWeight: 700, color: '#fff', letterSpacing: 6, fontFamily: 'JetBrains Mono' }}>
              ••••••••••
            </span>
            <span style={{ color: 'rgba(255,255,255,0.5)' }}>{IP.eye}</span>
          </div>
          {/* Strength bars */}
          <div style={{ marginTop: 8, display: 'flex', gap: 4 }}>
            {[0,1,2,3].map(i => (
              <div key={i} style={{
                flex: 1, height: 4, borderRadius: 999,
                background: i < 3
                  ? `linear-gradient(90deg, ${lime}, ${EYESPAY.greenBright})`
                  : 'rgba(255,255,255,0.08)',
                boxShadow: i < 3 ? `0 0 6px ${lime}66` : 'none',
              }} />
            ))}
          </div>
          <div style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 10, color: lime, fontWeight: 800 }}>Mot de passe robuste</span>
            <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>10 caractères</span>
          </div>
        </div>

        {/* CGU */}
        <div style={{
          display: 'flex', alignItems: 'flex-start', gap: 10,
          padding: '12px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
        }}>
          <div style={{
            width: 18, height: 18, borderRadius: 6, flexShrink: 0,
            background: lime, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={EP_PRO.ink} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
          </div>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', fontWeight: 600, lineHeight: 1.45 }}>
            J'accepte les <span style={{ color: lime, fontWeight: 800 }}>conditions vendeur</span> et la <span style={{ color: lime, fontWeight: 800 }}>politique de confidentialité</span> EyesPay.
          </span>
        </div>
      </div>

      <BottomBar>
        <PrimaryCTA icon={
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        }>Continuer</PrimaryCTA>
      </BottomBar>
    </div>
  );
}

// =================================================================
// ÉTAPE 2 — Infos boutique
// =================================================================
function InscriptionStep2() {
  const lime = EYESPAY.greenLime;
  return (
    <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, display: 'flex', flexDirection: 'column' }}>
      <div style={{
        position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)',
        width: 380, height: 380, borderRadius: '50%',
        background: `radial-gradient(circle, ${lime}26 0%, transparent 70%)`,
        filter: 'blur(20px)', pointerEvents: 'none',
      }} />

      <ProStatusBar />
      <StepHeader step={2} kicker="Inscription · Boutique" title="Parle-nous de ta boutique." sub="Ces infos serviront à tes clients pour te trouver et te payer." />

      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px 0' }} className="device-scroll">
        <AuthField
          label="Nom de la boutique"
          value="Maison Diallo"
          icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8l1.6-4h14.8L21 8M3 8h18v3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V8zM5 11v9h14v-9" /></svg>}
        />

        {/* Handle / URL */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
            Lien boutique
          </label>
          <div style={{
            padding: '14px 16px', borderRadius: 16,
            background: `${lime}10`, border: `1px solid ${lime}33`,
            display: 'flex', alignItems: 'center', gap: 6,
            fontFamily: 'JetBrains Mono',
          }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.45)' }}>eyespay.me/</span>
            <span style={{ flex: 1, fontSize: 13, fontWeight: 800, color: '#fff' }}>maison-diallo</span>
            <span style={{
              padding: '3px 8px', borderRadius: 999,
              background: `${lime}22`, color: lime,
              fontSize: 9, fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase',
            }}>Dispo</span>
          </div>
        </div>

        {/* Category */}
        <AuthField
          label="Catégorie principale"
          value="Mode & Accessoires"
          icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8h14l-1 12H6zM8 8V6a4 4 0 0 1 8 0v2" /></svg>}
          right={IP.chevD}
        />

        {/* Address */}
        <AuthField
          label="Adresse"
          value="Cocody, Riviera 2 — Abidjan"
          icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-8 8-13a8 8 0 1 0-16 0c0 5 8 13 8 13zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" /></svg>}
        />

        {/* Description */}
        <div style={{ marginBottom: 14 }}>
          <label style={{ display: 'block', fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
            Description courte
          </label>
          <div style={{
            padding: '14px 16px', borderRadius: 16, minHeight: 88,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
            fontSize: 13, fontWeight: 600, color: '#fff', lineHeight: 1.5,
          }}>
            Vêtements traditionnels et accessoires faits main pour femmes et hommes.
          </div>
          <div style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>Visible sur ta vitrine publique</span>
            <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 700, fontFamily: 'JetBrains Mono' }}>82 / 120</span>
          </div>
        </div>
      </div>

      <BottomBar>
        <PrimaryCTA icon={
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        }>Continuer</PrimaryCTA>
      </BottomBar>
    </div>
  );
}

// =================================================================
// ÉTAPE 3 — Visuels boutique (cover + logo)
// =================================================================
function InscriptionStep3() {
  const lime = EYESPAY.greenLime;
  return (
    <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, display: 'flex', flexDirection: 'column' }}>
      <ProStatusBar />
      <StepHeader step={3} kicker="Inscription · Visuels" title="L'identité de ta boutique." sub="Ajoute une couverture et un logo. Tu pourras les modifier à tout moment." />

      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px 0' }} className="device-scroll">
        {/* Cover slot */}
        <div style={{ marginBottom: 18 }}>
          <label style={{ display: 'block', fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
            Photo de couverture · 1600×600
          </label>
          <div style={{
            height: 140, borderRadius: 18, position: 'relative', overflow: 'hidden',
            background: 'linear-gradient(135deg, #0e3a25, #1f5b3b, #04140d)',
            border: `1.5px dashed ${lime}44`,
          }}>
            <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.05) 0 3px, transparent 3px 16px)' }} />
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              <div style={{
                width: 46, height: 46, borderRadius: 14,
                background: 'rgba(4,8,6,0.55)', border: `1px solid ${lime}55`, color: lime,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                backdropFilter: 'blur(10px)',
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-5-5L5 21" /></svg>
              </div>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Ajouter une couverture</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)' }}>JPG · PNG · max 5 Mo</div>
            </div>
          </div>
        </div>

        {/* Logo slot */}
        <div style={{ marginBottom: 18 }}>
          <label style={{ display: 'block', fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
            Logo / Photo de profil
          </label>
          <div style={{
            padding: 14, borderRadius: 18,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
            display: 'flex', alignItems: 'center', gap: 14,
          }}>
            {/* Avatar with picker */}
            <div style={{ position: 'relative', width: 80, height: 80 }}>
              <div style={{
                width: '100%', height: '100%', borderRadius: 22,
                background: EP_PRO.limeSweep, color: EP_PRO.ink,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28, fontWeight: 800,
                boxShadow: `0 10px 24px ${lime}55`,
              }}>MD</div>
              <div style={{
                position: 'absolute', bottom: -4, right: -4,
                width: 30, height: 30, borderRadius: '50%',
                background: '#fff', color: EP_PRO.ink,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '3px solid #040806',
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14" /></svg>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Initiales générées</div>
              <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 2, lineHeight: 1.4 }}>
                On a créé un logo à partir de tes initiales. Importe une image pour le remplacer.
              </div>
            </div>
          </div>
        </div>

        {/* Couleur d'accent */}
        <div style={{ marginBottom: 14 }}>
          <label style={{ display: 'block', fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
            Couleur d'accent
          </label>
          <div style={{ display: 'flex', gap: 8 }}>
            {[
              { c: '#a3e635', n: 'Lime' },
              { c: '#fb923c', n: 'Orange' },
              { c: '#60a5fa', n: 'Bleu' },
              { c: '#f472b6', n: 'Rose' },
              { c: '#a78bfa', n: 'Violet' },
              { c: '#facc15', n: 'Jaune' },
            ].map((sw, i) => (
              <div key={sw.n} style={{
                position: 'relative', width: 42, height: 42, borderRadius: 14,
                background: sw.c,
                boxShadow: i === 0 ? `0 0 0 3px ${sw.c}44, 0 6px 14px ${sw.c}66` : 'none',
                border: i === 0 ? '2px solid #040806' : '2px solid transparent',
              }}>
                {i === 0 && (
                  <div style={{
                    position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: EP_PRO.ink,
                  }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomBar>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ flex: 1 }}><GhostBtn>Plus tard</GhostBtn></div>
          <div style={{ flex: 2 }}>
            <PrimaryCTA icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            }>Continuer</PrimaryCTA>
          </div>
        </div>
      </BottomBar>
    </div>
  );
}

// =================================================================
// ÉTAPE 4 — KYC pièce d'identité
// =================================================================
function InscriptionStep4() {
  const lime = EYESPAY.greenLime;
  return (
    <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, display: 'flex', flexDirection: 'column' }}>
      <ProStatusBar />
      <StepHeader step={4} kicker="Inscription · KYC" title="Vérification d'identité." sub="Obligatoire pour activer ta boutique et permettre les retraits." />

      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px 0' }} className="device-scroll">
        {/* Doc type selector */}
        <label style={{ display: 'block', fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
          Type de pièce
        </label>
        <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
          {[
            { l: 'CNI', n: "Carte d'identité", active: true },
            { l: 'PSP', n: 'Passeport' },
            { l: 'PER', n: 'Permis' },
          ].map((t) => (
            <div key={t.l} style={{
              flex: 1, padding: '10px 8px', borderRadius: 14,
              background: t.active ? `${lime}1a` : 'rgba(255,255,255,0.04)',
              border: t.active ? `1px solid ${lime}55` : '1px solid rgba(255,255,255,0.07)',
              textAlign: 'center',
              boxShadow: t.active ? `0 0 0 3px ${lime}11` : 'none',
            }}>
              <div style={{
                fontFamily: 'JetBrains Mono', fontSize: 11, fontWeight: 800,
                color: t.active ? lime : 'rgba(255,255,255,0.55)', letterSpacing: 1,
              }}>{t.l}</div>
              <div style={{ fontSize: 9, color: t.active ? '#fff' : EYESPAY.textMuted, fontWeight: 700, marginTop: 2 }}>
                {t.n}
              </div>
            </div>
          ))}
        </div>

        {/* Two doc photo slots */}
        {[
          { l: 'Recto · face avant', hint: 'Bien cadré, lisible' },
          { l: 'Verso · face arrière', hint: 'Sans reflets' },
        ].map((slot, i) => (
          <div key={i} style={{
            marginBottom: 12,
            padding: 14, borderRadius: 18, position: 'relative', overflow: 'hidden',
            background: i === 0 ? `${lime}10` : 'rgba(255,255,255,0.04)',
            border: i === 0 ? `1.5px solid ${lime}44` : '1.5px dashed rgba(255,255,255,0.10)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{
                width: 88, height: 56, borderRadius: 10, position: 'relative', overflow: 'hidden',
                background: i === 0
                  ? 'linear-gradient(135deg, #1f5b3b, #06241a)'
                  : 'rgba(255,255,255,0.04)',
                border: `1px solid ${i === 0 ? `${lime}55` : 'rgba(255,255,255,0.10)'}`,
              }}>
                {i === 0 ? (
                  <React.Fragment>
                    {/* fake ID card lines */}
                    <div style={{ position: 'absolute', top: 8, left: 8, width: 18, height: 22, borderRadius: 3, background: 'rgba(255,255,255,0.18)' }} />
                    <div style={{ position: 'absolute', top: 10, left: 32, right: 8, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.35)' }} />
                    <div style={{ position: 'absolute', top: 18, left: 32, right: 18, height: 2, borderRadius: 2, background: 'rgba(255,255,255,0.18)' }} />
                    <div style={{ position: 'absolute', top: 24, left: 32, right: 14, height: 2, borderRadius: 2, background: 'rgba(255,255,255,0.18)' }} />
                    <div style={{ position: 'absolute', bottom: 6, left: 8, right: 8, height: 2, borderRadius: 1, background: lime, opacity: 0.7 }} />
                  </React.Fragment>
                ) : (
                  <div style={{
                    position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.35)',
                  }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="3" /></svg>
                  </div>
                )}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>{slot.l}</div>
                <div style={{ fontSize: 10, color: i === 0 ? lime : EYESPAY.textMuted, fontWeight: 700, marginTop: 2 }}>
                  {i === 0 ? '✓ Capturé · qualité OK' : slot.hint}
                </div>
              </div>
              {i === 0 ? (
                <div style={{
                  width: 30, height: 30, borderRadius: 10,
                  background: lime, color: EP_PRO.ink,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
                </div>
              ) : (
                <div style={{
                  padding: '8px 12px', borderRadius: 12,
                  background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
                  color: '#fff', fontSize: 11, fontWeight: 800,
                  display: 'flex', alignItems: 'center', gap: 4,
                }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="13" r="3" /><path d="M2 8h4l2-3h8l2 3h4v12H2z" /></svg>
                  Capturer
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Quality tips */}
        <div style={{
          padding: 12, borderRadius: 14, marginBottom: 10,
          background: 'rgba(96,165,250,0.10)', border: '1px solid rgba(96,165,250,0.25)',
          display: 'flex', gap: 10, alignItems: 'flex-start',
        }}>
          <div style={{
            width: 26, height: 26, borderRadius: 8, flexShrink: 0,
            background: 'rgba(96,165,250,0.18)', color: EYESPAY.blue,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16v.01" /></svg>
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.75)', fontWeight: 600, lineHeight: 1.5 }}>
            Photos lisibles, sans reflets ni doigts sur la pièce. Tout est chiffré et stocké en sécurité.
          </div>
        </div>
      </div>

      <BottomBar>
        <PrimaryCTA icon={
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        }>Continuer</PrimaryCTA>
      </BottomBar>
    </div>
  );
}

// =================================================================
// ÉTAPE 5 — Selfie vidéo (liveness)
// =================================================================
function InscriptionStep5() {
  const lime = EYESPAY.greenLime;
  return (
    <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, display: 'flex', flexDirection: 'column' }}>
      <ProStatusBar />
      <StepHeader step={5} kicker="Inscription · Liveness" title="Selfie vidéo." sub="Une courte vidéo pour confirmer que c'est bien toi. 3 secondes, c'est tout." />

      <div style={{ flex: 1, padding: '24px 28px 0', display: 'flex', flexDirection: 'column' }}>
        {/* Camera circle */}
        <div style={{ position: 'relative', alignSelf: 'center', width: 240, height: 240 }}>
          {/* Outer pulsing rings */}
          {[1,2,3].map(i => (
            <div key={i} style={{
              position: 'absolute', inset: -8 * i, borderRadius: '50%',
              border: `1px solid ${lime}${(40 - i * 10).toString(16).padStart(2,'0')}`,
            }} />
          ))}
          {/* Progress arc */}
          <svg width="240" height="240" viewBox="0 0 240 240" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
            <circle cx="120" cy="120" r="116" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
            <circle cx="120" cy="120" r="116" fill="none" stroke={lime} strokeWidth="4"
              strokeDasharray={`${2 * Math.PI * 116 * 0.66} ${2 * Math.PI * 116}`}
              strokeLinecap="round"
              style={{ filter: `drop-shadow(0 0 10px ${lime})` }} />
          </svg>
          {/* Camera disc */}
          <div style={{
            position: 'absolute', inset: 16, borderRadius: '50%', overflow: 'hidden',
            background: 'radial-gradient(120% 80% at 50% 40%, #1a2a22 0%, #050a08 70%)',
            border: `2px solid ${lime}55`,
            boxShadow: `inset 0 0 30px rgba(0,0,0,0.7)`,
          }}>
            {/* dot grid */}
            <div style={{
              position: 'absolute', inset: 0, opacity: 0.2,
              background: 'radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px) 0 0/12px 12px',
            }} />
            {/* Face guide silhouette */}
            <svg viewBox="0 0 200 200" width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
              <ellipse cx="100" cy="100" rx="55" ry="68" fill="none" stroke={lime} strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="4 4" />
              {/* Eyes */}
              <ellipse cx="82" cy="92" rx="3" ry="2" fill={lime} fillOpacity="0.7" />
              <ellipse cx="118" cy="92" rx="3" ry="2" fill={lime} fillOpacity="0.7" />
              {/* Mouth indicator */}
              <path d="M88 120 Q100 130 112 120" fill="none" stroke={lime} strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
            </svg>
            {/* Recording dot */}
            <div style={{
              position: 'absolute', top: 14, left: '50%', transform: 'translateX(-50%)',
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '4px 10px', borderRadius: 999,
              background: 'rgba(251,113,133,0.18)', border: '1px solid rgba(251,113,133,0.4)',
              backdropFilter: 'blur(10px)',
            }}>
              <span style={{ width: 7, height: 7, borderRadius: 999, background: EYESPAY.rose, boxShadow: `0 0 8px ${EYESPAY.rose}` }} />
              <span style={{ fontSize: 9, fontWeight: 800, color: EYESPAY.rose, letterSpacing: 0.5, textTransform: 'uppercase' }}>REC · 02s</span>
            </div>
          </div>
        </div>

        {/* Instruction */}
        <div style={{
          marginTop: 24, padding: '14px 16px', borderRadius: 18,
          background: `${lime}10`, border: `1px solid ${lime}33`,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 34, height: 34, borderRadius: 11, flexShrink: 0,
            background: lime, color: EP_PRO.ink,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 800, fontFamily: 'JetBrains Mono', fontSize: 14,
          }}>02</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Tourne lentement la tête vers la droite.</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', fontWeight: 600, marginTop: 2 }}>Reste centré dans l'ovale.</div>
          </div>
        </div>

        {/* Step indicators */}
        <div style={{ marginTop: 16, display: 'flex', gap: 8, justifyContent: 'center' }}>
          {[
            { l: 'Sourire', done: true },
            { l: 'Droite', active: true },
            { l: 'Gauche' },
          ].map((s, i) => (
            <div key={s.l} style={{
              padding: '5px 12px', borderRadius: 999, display: 'flex', alignItems: 'center', gap: 5,
              background: s.done ? `${lime}26` : (s.active ? `${lime}10` : 'rgba(255,255,255,0.04)'),
              border: `1px solid ${s.done ? `${lime}55` : (s.active ? `${lime}44` : 'rgba(255,255,255,0.08)')}`,
              color: s.done ? lime : (s.active ? '#fff' : 'rgba(255,255,255,0.45)'),
              fontSize: 10, fontWeight: 800,
            }}>
              {s.done && (
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
              )}
              {s.l}
            </div>
          ))}
        </div>
      </div>

      <BottomBar>
        <div style={{
          padding: '13px 16px', borderRadius: 18,
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
          color: '#fff', fontSize: 13, fontWeight: 800,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          <span style={{ width: 10, height: 10, borderRadius: 999, background: EYESPAY.rose, boxShadow: `0 0 8px ${EYESPAY.rose}` }} />
          Enregistrement en cours…
        </div>
      </BottomBar>
    </div>
  );
}

// =================================================================
// EN ATTENTE DE VALIDATION
// =================================================================
function EnAttenteValidation() {
  const lime = EYESPAY.greenLime;
  const gold = '#f5d04a';
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: EYESPAY.bgDeep }}>
      <StageBg intensity={0.5} />
      <ProStatusBar />

      {/* Top: brand */}
      <div style={{ padding: '4px 22px 0', display: 'flex', justifyContent: 'center' }}>
        <ProWordmark size={18} />
      </div>

      <div style={{ padding: '40px 28px 0', textAlign: 'center' }}>
        {/* Pulse disc with hourglass */}
        <div style={{ position: 'relative', width: 116, height: 116, margin: '0 auto' }}>
          {[1,2,3].map(i => (
            <div key={i} style={{
              position: 'absolute', inset: -10 * i, borderRadius: '50%',
              border: `1px solid ${lime}${(38 - i * 10).toString(16).padStart(2,'0')}`,
              animation: `epWait 2.4s ease-out ${i * 0.5}s infinite`,
            }} />
          ))}
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '50%',
            background: `radial-gradient(circle, ${lime}33 0%, transparent 70%)`,
            filter: 'blur(8px)',
          }} />
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '50%',
            background: EP_PRO.limeSweep, color: EP_PRO.ink,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 24px 50px ${lime}55, inset 0 2px 0 rgba(255,255,255,0.5)`,
          }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2h12M6 22h12" />
              <path d="M6 2v4a6 6 0 0 0 12 0V2M6 22v-4a6 6 0 0 1 12 0v4" />
              <path d="M9 6h6M9 18h6" strokeWidth="2" />
            </svg>
          </div>
        </div>

        <div style={{
          marginTop: 28, fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 800,
          color: gold, letterSpacing: 1.5, textTransform: 'uppercase',
        }}>Demande envoyée · #EP-2K94</div>
        <h1 style={{
          margin: '8px 0 0', fontSize: 26, fontWeight: 800, color: '#fff',
          letterSpacing: -0.8, lineHeight: 1.1, textWrap: 'balance',
        }}>On vérifie ton dossier.</h1>
        <p style={{
          margin: '12px 0 0', fontSize: 13, fontWeight: 500,
          color: 'rgba(255,255,255,0.6)', lineHeight: 1.55,
        }}>Notre équipe revoit tes infos et tes documents. Ça prend généralement <span style={{ color: gold, fontWeight: 800 }}>24h</span>.</p>
      </div>

      {/* Timeline */}
      <div style={{ padding: '26px 28px 0' }}>
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute', left: 17, top: 14, bottom: 14, width: 2,
            background: `linear-gradient(180deg, ${lime}, ${lime}33, rgba(255,255,255,0.08))`,
          }} />
          {[
            { l: 'Dossier reçu',            t: 'À l\'instant',     done: true,  c: lime,  ic:
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
            },
            { l: 'Vérification en cours',   t: 'Sous quelques heures', active: true, c: gold,
              ic: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="5" /></svg>
            },
            { l: 'Boutique activée',        t: 'Sous 24h',          c: 'rgba(255,255,255,0.3)',
              ic: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /></svg>
            },
          ].map((s, i) => (
            <div key={i} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 14, zIndex: 1 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 12, flexShrink: 0,
                background: s.done ? `${s.c}26` : (s.active ? `${s.c}1a` : 'rgba(255,255,255,0.04)'),
                border: `1px solid ${s.done ? `${s.c}66` : (s.active ? `${s.c}44` : 'rgba(255,255,255,0.08)')}`,
                color: s.c,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: s.active ? `0 0 0 4px ${s.c}11` : 'none',
              }}>{s.ic}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: s.done || s.active ? '#fff' : 'rgba(255,255,255,0.45)' }}>
                  {s.l}
                </div>
                <div style={{ fontSize: 10, color: s.done || s.active ? s.c : 'rgba(255,255,255,0.35)', fontWeight: 700, marginTop: 2 }}>
                  {s.t}
                </div>
              </div>
              {s.active && (
                <span style={{
                  padding: '3px 9px', borderRadius: 999,
                  background: `${s.c}22`, color: s.c, fontSize: 9, fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase',
                }}>En cours</span>
              )}
            </div>
          ))}
        </div>

        {/* In-meantime card */}
        <div style={{
          marginTop: 24, padding: 14, borderRadius: 18,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
        }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: EYESPAY.textMuted, letterSpacing: 0.6, textTransform: 'uppercase' }}>
            En attendant
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginTop: 4, lineHeight: 1.5 }}>
            Tu peux déjà <span style={{ color: lime, fontWeight: 800 }}>préparer ton catalogue</span> et <span style={{ color: lime, fontWeight: 800 }}>tester l'app</span> en mode démo.
          </div>
        </div>
      </div>

      <BottomBar>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ flex: 1 }}><GhostBtn>Aide</GhostBtn></div>
          <div style={{ flex: 2 }}>
            <PrimaryCTA icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7l1.6-4h14.8L21 7M3 7h18v3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V7zM5 10v9h14v-9" /></svg>
            }>Préparer mon catalogue</PrimaryCTA>
          </div>
        </div>
      </BottomBar>

      <style>{`
        @keyframes epWait {
          0%   { transform: scale(0.95); opacity: 0.7; }
          70%  { transform: scale(1.2); opacity: 0; }
          100% { transform: scale(1.2); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

Object.assign(window, {
  StepHeader,
  InscriptionStep1, InscriptionStep2, InscriptionStep3, InscriptionStep4, InscriptionStep5,
  EnAttenteValidation,
});
