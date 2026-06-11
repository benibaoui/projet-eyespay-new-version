// Eyespay Pro — Lien de paiement
// Screens: Créer le lien · Partager le lien

// =================================================================
// LienCreer — form to create a payment link
// =================================================================
function LienCreer() {
  const accent = EYESPAY.greenBright;
  return (
    <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, display: 'flex', flexDirection: 'column' }}>
      <ProStatusBar />
      <PageHeader title="Lien de paiement" sub="Génère un lien à partager" transparent />

      <div style={{ padding: '8px 20px 0', flex: 1, overflowY: 'auto' }} className="device-scroll">
        {/* Big amount input — focused */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
            Montant à demander
          </div>
          <div style={{
            padding: '16px 18px', borderRadius: 18,
            background: `linear-gradient(135deg, ${accent}1a, ${accent}06)`,
            border: `1px solid ${accent}44`,
            display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
          }}>
            <div style={{
              fontFamily: 'JetBrains Mono', fontSize: 32, fontWeight: 700, color: '#fff',
              letterSpacing: -1, whiteSpace: 'nowrap',
            }}>42&thinsp;500</div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', fontWeight: 700 }}>XOF</div>
          </div>
          <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {['5k', '10k', '25k', '50k', '100k'].map(c => (
              <div key={c} style={{
                padding: '5px 11px', borderRadius: 999,
                background: c === '50k' ? `${accent}26` : 'rgba(255,255,255,0.05)',
                border: `1px solid ${c === '50k' ? `${accent}55` : 'rgba(255,255,255,0.08)'}`,
                color: c === '50k' ? accent : 'rgba(255,255,255,0.78)',
                fontSize: 11, fontWeight: 800,
              }}>{c}</div>
            ))}
          </div>
        </div>

        <Field label="Description" value="Boubou homme — taille L" icon={IP.pkg} />
        <Field label="Client (optionnel)" placeholder="Fatou Soro · +225 07…" icon={IP.user} optional />
        <Field label="Expire dans" value="24 heures" icon={IP.clock} right={IP.chevD} />

        {/* Options */}
        <div style={{ marginTop: 4 }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
            Options
          </div>
          {[
            { l: 'Lien à usage unique', s: 'Désactivé après paiement', on: true },
            { l: 'Demande l\'adresse de livraison', s: 'Le client renseigne avant paiement', on: false },
            { l: 'Capture la note du client', s: 'Demande un mot du client', on: false },
          ].map((opt, i) => (
            <div key={i} style={{
              padding: '12px 14px', borderRadius: 14,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
              marginBottom: 8,
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>{opt.l}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 1 }}>{opt.s}</div>
              </div>
              {/* Toggle */}
              <div style={{
                width: 36, height: 20, borderRadius: 999, position: 'relative',
                background: opt.on ? accent : 'rgba(255,255,255,0.12)',
                transition: 'background 0.2s',
              }}>
                <div style={{
                  position: 'absolute', top: 2, left: opt.on ? 18 : 2, width: 16, height: 16, borderRadius: '50%',
                  background: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomBar>
        <PrimaryCTA icon={IP.link}>Générer le lien</PrimaryCTA>
      </BottomBar>
    </div>
  );
}

// =================================================================
// LienPartager — success after link generation, with share row
// =================================================================
function LienPartager() {
  const accent = EYESPAY.greenLime;
  const bright = EYESPAY.greenBright;
  return (
    <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, display: 'flex', flexDirection: 'column' }}>
      <ProStatusBar />
      <PageHeader title="Lien créé" sub="Partage-le au client" transparent />

      <div style={{ padding: '8px 20px 0', flex: 1 }} className="device-scroll">
        {/* Hero card */}
        <div style={{
          padding: 18, borderRadius: 22, position: 'relative', overflow: 'hidden',
          background: EP_PRO.forestHero, border: `1px solid ${accent}33`,
        }}>
          <div style={{ position: 'absolute', top: -40, right: -30, width: 180, height: 180, borderRadius: '50%', background: `radial-gradient(circle, ${accent}55 0%, transparent 70%)` }} />

          <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', gap: 14 }}>
            <div style={{ padding: 6, background: '#fff', borderRadius: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.4)' }}>
              <MiniQR size={66} color="#040806" bg="transparent" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>
                Demande de paiement
              </div>
              <div style={{
                marginTop: 4, fontFamily: 'JetBrains Mono', fontWeight: 700,
                fontSize: 28, color: '#fff', letterSpacing: -0.8, whiteSpace: 'nowrap',
              }}>
                42&thinsp;500 <span style={{ fontSize: 12, fontFamily: 'Inter', color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>XOF</span>
              </div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>
                Boubou homme — taille L
              </div>
            </div>
          </div>

          {/* Link row */}
          <div style={{
            marginTop: 14, padding: '10px 12px', borderRadius: 14,
            background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <div style={{ color: accent }}>{IP.link}</div>
            <div style={{
              flex: 1, fontSize: 12, fontWeight: 700, color: '#fff', fontFamily: 'JetBrains Mono',
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>
              eyespay.me/pay/LP-3421
            </div>
            <div style={{
              padding: '5px 12px', borderRadius: 999, background: accent, color: EP_PRO.ink,
              fontSize: 11, fontWeight: 800,
            }}>Copier</div>
          </div>
        </div>

        {/* Status + expiry strip */}
        <div style={{
          marginTop: 12, padding: '10px 14px', borderRadius: 14,
          background: 'rgba(250,204,21,0.08)', border: '1px solid rgba(250,204,21,0.22)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: 9,
            background: 'rgba(250,204,21,0.18)', color: EYESPAY.yellow,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{IP.clock}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>En attente de paiement</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', fontWeight: 600, marginTop: 1 }}>
              Expire dans 23h 58m · Lien #LP-3421
            </div>
          </div>
        </div>

        {/* Share via */}
        <div style={{ marginTop: 18 }}>
          <SectionTitle kicker="Partager via" title="Choisis un canal" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {[
              { l: 'WhatsApp', c: '#25D366' },
              { l: 'SMS',      c: bright },
              { l: 'Email',    c: EYESPAY.blue },
              { l: 'Autres',   c: '#a78bfa' },
            ].map((s, i) => (
              <div key={s.l} style={{
                padding: '12px 4px', borderRadius: 16,
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 12,
                  background: `${s.c}1f`, color: s.c,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{i === 0 ? IP.share : i === 1 ? IP.bell : i === 2 ? IP.receipt : IP.more}</div>
                <span style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.78)' }}>{s.l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick view */}
        <div style={{ marginTop: 18 }}>
          <SectionTitle kicker="Aperçu côté client" title="Ce qu'il verra" />
          <div style={{
            padding: 14, borderRadius: 18,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: 12,
              background: EP_PRO.limeSweep, color: EP_PRO.ink, fontWeight: 800, fontSize: 11,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>MD</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>
                Maison Diallo te demande
              </div>
              <div style={{
                fontSize: 16, fontWeight: 800, color: '#fff', marginTop: 2,
                fontFamily: 'JetBrains Mono', letterSpacing: -0.3, whiteSpace: 'nowrap',
              }}>42&thinsp;500 XOF</div>
            </div>
            <div style={{ color: 'rgba(255,255,255,0.5)' }}>{IP.eye}</div>
          </div>
        </div>
      </div>

      <BottomBar>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ flex: 1 }}><GhostBtn>Fermer</GhostBtn></div>
          <div style={{ flex: 2 }}><PrimaryCTA icon={IP.share}>Partager maintenant</PrimaryCTA></div>
        </div>
      </BottomBar>
    </div>
  );
}

Object.assign(window, { LienCreer, LienPartager });
