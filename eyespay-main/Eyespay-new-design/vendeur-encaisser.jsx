// Eyespay Pro — Encaisser flow
// Screens: Choix méthode · Saisir le montant (V2 repurposed) ·
//          Scan QR client · Confirmation · Succès

// =================================================================
// EncaisserChoix — méthode d'encaissement
// =================================================================
function EncaisserChoix() {
  const accent = EYESPAY.greenBright;
  const lime   = EYESPAY.greenLime;
  return (
    <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, overflowY: 'auto' }} className="device-scroll">
      <ProStatusBar />
      <PageHeader title="Encaisser" sub="Choisissez la méthode" right={
        <div style={{ width: 38, height: 38, borderRadius: 12,
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>{IP.clock}</div>
      } />

      <div style={{ padding: '8px 20px 0' }}>
        {/* Primary: Scan QR client (recommended) */}
        <div style={{
          padding: 16, borderRadius: 22, position: 'relative', overflow: 'hidden',
          background: `linear-gradient(135deg, ${lime}22, ${lime}06)`,
          border: `1px solid ${lime}55`, marginBottom: 12,
        }}>
          <div style={{
            position: 'absolute', top: -30, right: -30, width: 130, height: 130,
            borderRadius: '50%', background: `radial-gradient(circle, ${lime}55 0%, transparent 70%)`,
          }} />
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              width: 52, height: 52, borderRadius: 16,
              background: EP_PRO.limeSweep, color: EP_PRO.ink,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 8px 20px ${lime}66`,
            }}>{IP.scan}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 15, fontWeight: 800, color: '#fff' }}>Scanner le QR client</span>
                <span style={{
                  fontSize: 8, fontWeight: 800, letterSpacing: 0.5, textTransform: 'uppercase',
                  background: lime, color: EP_PRO.ink, padding: '2px 7px', borderRadius: 999,
                }}>Rapide</span>
              </div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)', marginTop: 3, lineHeight: 1.45 }}>
                Le client présente son QR EyesPay, vous prélevez en un geste.
              </div>
            </div>
            <div style={{ color: lime }}>{IP.chev}</div>
          </div>
        </div>

        {/* Other options */}
        {[
          { ic: IP.link,    t: 'Lien de paiement',    d: 'Partagez par WhatsApp, SMS ou email.', c: EYESPAY.blue },
          { ic: IP.qr,      t: 'Afficher mon QR',     d: 'Le client scanne et saisit le montant.', c: '#a78bfa' },
          { ic: IP.customers,t:'Numéro de téléphone', d: 'Demander à un numéro EyesPay précis.',   c: EYESPAY.yellow },
        ].map((o, i) => (
          <div key={i} style={{
            padding: 14, borderRadius: 18, marginBottom: 10,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
            display: 'flex', alignItems: 'center', gap: 14,
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: 13,
              background: `${o.c}1a`, color: o.c,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{o.ic}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>{o.t}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', marginTop: 2, lineHeight: 1.4 }}>{o.d}</div>
            </div>
            <div style={{ color: 'rgba(255,255,255,0.4)' }}>{IP.chev}</div>
          </div>
        ))}

        {/* Plafond info */}
        <div style={{
          marginTop: 12, padding: 12, borderRadius: 14,
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', gap: 10, alignItems: 'flex-start',
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: 9, flexShrink: 0,
            background: `${accent}1a`, color: accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>Plafond encaissement</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 1 }}>
              200 000 XOF / opération · illimité par jour
            </div>
          </div>
        </div>
      </div>

      <div style={{ height: 120 }} />
      <ProDock active={2} accent={accent} raised={false} />
    </div>
  );
}

// =================================================================
// SaisirMontant — V2 Cash Drawer repurposed as keypad amount entry
// =================================================================
function SaisirMontant() {
  const accent = EYESPAY.greenLime;
  const amt = '15000'; // simulated entered amount
  return (
    <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, display: 'flex', flexDirection: 'column' }}>
      <ProStatusBar />
      <PageHeader title="Saisir le montant" sub="Étape 1 sur 2" transparent />

      {/* Customer chip */}
      <div style={{ padding: '0 20px 14px' }}>
        <div style={{
          padding: '8px 10px 8px 8px', borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <Avatar name="Fatou Soro" size={32} ring="#0a1410" />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Fatou Soro</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600 }}>+225 07 84 ••• 12 · scanné via QR</div>
          </div>
          <span style={{ fontSize: 10, color: accent, fontWeight: 800 }}>Changer</span>
        </div>
      </div>

      {/* Big monumental amount */}
      <div style={{ padding: '10px 20px 0', textAlign: 'center' }}>
        <div style={{ fontSize: 10, fontWeight: 800, color: EYESPAY.textMuted, textTransform: 'uppercase', letterSpacing: 1.2 }}>
          Montant à encaisser
        </div>
        <div style={{
          marginTop: 14, fontFamily: 'JetBrains Mono', fontWeight: 700,
          fontSize: 56, lineHeight: 1, color: '#fff', letterSpacing: -2.5,
          display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 10,
        }}>
          <span>15&thinsp;000</span>
          <span style={{ fontSize: 16, fontFamily: 'Inter', fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>XOF</span>
        </div>
        {/* Quick chips */}
        <div style={{ marginTop: 16, display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
          {['+1k', '+5k', '+10k', '+25k', 'Effacer'].map((c, i) => (
            <div key={c} style={{
              padding: '6px 12px', borderRadius: 999,
              background: i === 4 ? 'rgba(251,113,133,0.10)' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${i === 4 ? 'rgba(251,113,133,0.25)' : 'rgba(255,255,255,0.08)'}`,
              color: i === 4 ? EYESPAY.rose : 'rgba(255,255,255,0.78)',
              fontSize: 11, fontWeight: 800,
            }}>{c}</div>
          ))}
        </div>

        {/* Note input */}
        <div style={{
          marginTop: 16, padding: '10px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, fontWeight: 600,
          color: 'rgba(255,255,255,0.35)',
        }}>
          {IP.receipt}
          <span style={{ flex: 1, textAlign: 'left' }}>Ajouter une note (optionnel)</span>
        </div>
      </div>

      {/* Keypad */}
      <div style={{ padding: '20px 20px 0', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {['1','2','3','4','5','6','7','8','9','.','0','⌫'].map((k, i) => (
          <div key={k} style={{
            height: 50, borderRadius: 16,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'JetBrains Mono', fontSize: 22, fontWeight: 600, color: '#fff',
          }}>{k}</div>
        ))}
      </div>

      <div style={{ flex: 1 }} />

      <BottomBar>
        <PrimaryCTA icon={IP.arrowRt}>Confirmer · 15&thinsp;000 XOF</PrimaryCTA>
      </BottomBar>
    </div>
  );
}

// =================================================================
// ScanQRClient — camera view with scanning line
// =================================================================
function ScanQRClient() {
  const accent = EYESPAY.greenLime;
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#000' }}>
      {/* simulated camera background — dark gradient */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(120% 80% at 50% 40%, #1a2a22 0%, #050a08 60%, #000 100%)',
      }} />
      {/* dotted noise */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.18,
        background: 'radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px) 0 0/14px 14px',
      }} />

      <ProStatusBar />

      {/* Top close + flash */}
      <div style={{
        position: 'absolute', top: 50, left: 0, right: 0, padding: '0 18px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 20,
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: 12,
          background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.15)',
          backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </div>
        <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Scanner le QR client</div>
        <div style={{
          width: 40, height: 40, borderRadius: 12,
          background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.15)',
          backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: accent,
        }}>{IP.zap2}</div>
      </div>

      {/* Scanner frame */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: 260, height: 260,
      }}>
        {/* Corner brackets */}
        {[
          { t: 0, l: 0, br: '14px 0 0 0', bs: '4px 0 0 4px' },
          { t: 0, r: 0, br: '0 14px 0 0', bs: '4px 4px 0 0' },
          { b: 0, l: 0, br: '0 0 0 14px', bs: '0 0 0 4px' },
          { b: 0, r: 0, br: '0 0 14px 0', bs: '0 0 4px 0' },
        ].map((c, i) => (
          <div key={i} style={{
            position: 'absolute', top: c.t, bottom: c.b, left: c.l, right: c.r,
            width: 40, height: 40,
            borderRadius: c.br, borderWidth: c.bs, borderStyle: 'solid',
            borderColor: accent,
            boxShadow: `0 0 18px ${accent}88`,
          }} />
        ))}

        {/* Scan line */}
        <div style={{
          position: 'absolute', left: 4, right: 4, top: '40%', height: 2,
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          boxShadow: `0 0 12px ${accent}, 0 0 24px ${accent}`,
        }} />

        {/* Centered QR (detected) */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          padding: 8, background: 'rgba(255,255,255,0.92)', borderRadius: 10,
          boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
        }}>
          <MiniQR size={120} color="#040806" bg="transparent" />
        </div>
      </div>

      {/* Info pill */}
      <div style={{
        position: 'absolute', bottom: 200, left: 0, right: 0,
        display: 'flex', justifyContent: 'center',
      }}>
        <div style={{
          padding: '8px 14px', borderRadius: 999,
          background: `${accent}1a`, border: `1px solid ${accent}55`,
          backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', gap: 8,
          fontSize: 11, fontWeight: 800, color: accent, letterSpacing: 0.4, textTransform: 'uppercase',
        }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: accent, boxShadow: `0 0 8px ${accent}` }} />
          QR détecté · Fatou S.
        </div>
      </div>

      {/* Manual entry & history shortcuts */}
      <div style={{
        position: 'absolute', bottom: 30, left: 0, right: 0, padding: '0 22px',
        display: 'flex', gap: 10,
      }}>
        <div style={{
          flex: 1, padding: '12px 14px', borderRadius: 16,
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)',
          backdropFilter: 'blur(14px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          color: '#fff', fontSize: 12, fontWeight: 700,
        }}>{IP.customers}<span>Saisir n°</span></div>
        <div style={{
          flex: 2, padding: '12px 14px', borderRadius: 16,
          background: EP_PRO.limeSweep, color: EP_PRO.ink,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          fontSize: 13, fontWeight: 800,
          boxShadow: `0 10px 24px ${accent}55`,
        }}>{IP.arrowRt}<span>Continuer</span></div>
      </div>
    </div>
  );
}

// =================================================================
// ConfirmationEncaissement — review before charging
// =================================================================
function ConfirmationEncaissement() {
  const accent = EYESPAY.greenBright;
  const lime   = EYESPAY.greenLime;
  return (
    <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, display: 'flex', flexDirection: 'column' }}>
      <ProStatusBar />
      <PageHeader title="Confirmation" sub="Étape 2 sur 2" transparent />

      <div style={{ padding: '8px 20px 0' }}>
        {/* Amount hero card */}
        <div style={{
          padding: 18, borderRadius: 22, position: 'relative', overflow: 'hidden',
          background: EP_PRO.forestHero,
          border: `1px solid ${accent}33`,
          textAlign: 'center',
        }}>
          <div style={{
            position: 'absolute', top: -40, right: -30, width: 180, height: 180,
            borderRadius: '50%', background: `radial-gradient(circle, ${lime}44 0%, transparent 70%)`,
          }} />
          <div style={{ position: 'relative' }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 1 }}>
              Vous allez encaisser
            </div>
            <div style={{
              marginTop: 8, fontFamily: 'JetBrains Mono', fontWeight: 700,
              fontSize: 44, color: '#fff', letterSpacing: -1.5,
              display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 8,
              whiteSpace: 'nowrap',
            }}>
              <span>15&thinsp;000</span>
              <span style={{ fontSize: 14, fontFamily: 'Inter', color: 'rgba(255,255,255,0.55)', fontWeight: 600 }}>XOF</span>
            </div>
            <div style={{ fontSize: 11, color: lime, fontWeight: 700, marginTop: 4 }}>
              Net : 14 750 XOF · frais 1,67%
            </div>
          </div>
        </div>

        {/* Customer block */}
        <div style={{
          marginTop: 14, padding: 14, borderRadius: 18,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <Avatar name="Fatou Soro" size={42} ring="#0a1410" />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Fatou Soro</div>
            <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 1 }}>
              +225 07 84 ••• 12
            </div>
          </div>
          <span style={{
            fontSize: 9, fontWeight: 800, color: accent,
            background: `${accent}1a`, padding: '3px 8px', borderRadius: 999, letterSpacing: 0.4, textTransform: 'uppercase',
          }}>Vérifié</span>
        </div>

        {/* Détails */}
        <div style={{
          marginTop: 14, padding: '4px 14px', borderRadius: 18,
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
        }}>
          {[
            ['Méthode', 'Scan QR client'],
            ['Référence', '#TX-849213'],
            ['Note', 'Pagne wax × 1'],
            ['Date', '9 juin · 09:12'],
          ].map((r, i, all) => (
            <div key={r[0]} style={{
              padding: '11px 0', borderBottom: i < all.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <span style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700 }}>{r[0]}</span>
              <span style={{ fontSize: 12, color: '#fff', fontWeight: 700 }}>{r[1]}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1 }} />

      <BottomBar>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ flex: 1 }}>
            <GhostBtn>Annuler</GhostBtn>
          </div>
          <div style={{ flex: 2 }}>
            <PrimaryCTA icon={IP.zap2}>Valider l'encaissement</PrimaryCTA>
          </div>
        </div>
        <div style={{
          marginTop: 10, textAlign: 'center', fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600,
        }}>
          Le client recevra une notification de confirmation.
        </div>
      </BottomBar>
    </div>
  );
}

// =================================================================
// SuccesPaiement — celebratory success
// =================================================================
function SuccesPaiement() {
  const accent = EYESPAY.greenLime;
  const bright = EYESPAY.greenBright;
  return (
    <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, display: 'flex', flexDirection: 'column' }}>
      <ProStatusBar />

      {/* Decorative aurora */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 460,
        background: `radial-gradient(80% 60% at 50% 30%, ${accent}33 0%, transparent 60%)`,
        pointerEvents: 'none',
      }} />

      {/* Close */}
      <div style={{ padding: '0 18px 0', display: 'flex', justifyContent: 'flex-end' }}>
        <div style={{
          width: 40, height: 40, borderRadius: 12,
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </div>
      </div>

      <div style={{ padding: '24px 28px 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Check disc */}
        <div style={{
          width: 116, height: 116, borderRadius: '50%',
          background: EP_PRO.limeSweep, color: EP_PRO.ink,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 30px 60px ${accent}55, inset 0 2px 0 rgba(255,255,255,0.5)`,
          position: 'relative',
        }}>
          {/* Pulse rings */}
          {[1, 2, 3].map(i => (
            <div key={i} style={{
              position: 'absolute', inset: -8 * i, borderRadius: '50%',
              border: `1px solid ${accent}${(40 - i * 10).toString(16).padStart(2,'0')}`,
            }} />
          ))}
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
        </div>

        <div style={{ marginTop: 28, fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: -0.6 }}>
          Encaissement réussi
        </div>
        <div style={{
          marginTop: 8, fontFamily: 'JetBrains Mono', fontWeight: 700,
          fontSize: 36, color: accent, letterSpacing: -1,
          whiteSpace: 'nowrap',
        }}>
          + 15&thinsp;000 XOF
        </div>
        <div style={{ marginTop: 6, fontSize: 12, color: EYESPAY.textSoft, fontWeight: 600 }}>
          Reçu de Fatou Soro · #TX-849213
        </div>

        {/* Receipt-ish summary */}
        <div style={{
          marginTop: 28, width: '100%', padding: 16, borderRadius: 20,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
        }}>
          {[
            ['Solde après', '862 250 XOF'],
            ['Frais', '250 XOF'],
            ['Net reçu', '14 750 XOF'],
          ].map((r, i, all) => (
            <div key={r[0]} style={{
              padding: '8px 0', borderBottom: i < all.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <span style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700 }}>{r[0]}</span>
              <span style={{ fontSize: 13, color: '#fff', fontWeight: 800, fontFamily: 'JetBrains Mono' }}>{r[1]}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1 }} />

      <BottomBar>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 10 }}>
          <GhostBtn icon={IP.receipt}>Reçu</GhostBtn>
          <GhostBtn icon={IP.share}>Partager</GhostBtn>
        </div>
        <PrimaryCTA icon={IP.zap2}>Nouvel encaissement</PrimaryCTA>
      </BottomBar>
    </div>
  );
}

Object.assign(window, { EncaisserChoix, SaisirMontant, ScanQRClient, ConfirmationEncaissement, SuccesPaiement });
