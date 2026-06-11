// Eyespay Pro — Authentification
// Screens: Connexion · Mot de passe oublié · Vérification OTP

// ─── Reusable: floating-label input pill ─────────────────────
function AuthField({ label, value, placeholder, icon, type = 'text', right, hint, error }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{
        display: 'block', fontSize: 10, fontWeight: 800,
        color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8,
        marginBottom: 8,
      }}>{label}</label>
      <div style={{
        padding: '14px 16px', borderRadius: 16,
        background: 'rgba(255,255,255,0.04)',
        border: `1px solid ${error ? 'rgba(251,113,133,0.5)' : 'rgba(255,255,255,0.08)'}`,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        {icon && <span style={{ color: 'rgba(255,255,255,0.5)' }}>{icon}</span>}
        <span style={{
          flex: 1, fontSize: 14, fontWeight: 600,
          color: value ? '#fff' : 'rgba(255,255,255,0.35)',
          fontFamily: type === 'password' || type === 'email' ? 'JetBrains Mono' : 'Inter',
          letterSpacing: type === 'password' ? 4 : 0,
        }}>{value || placeholder}</span>
        {right}
      </div>
      {hint && <div style={{ fontSize: 10, color: error ? EYESPAY.rose : EYESPAY.greenLime, fontWeight: 700, marginTop: 6, letterSpacing: 0.2 }}>{hint}</div>}
    </div>
  );
}

// =================================================================
// CONNEXION
// =================================================================
function Connexion() {
  const lime = EYESPAY.greenLime;
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: EYESPAY.bgDeep }}>
      {/* Top decorative glow */}
      <div style={{
        position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)',
        width: 380, height: 380, borderRadius: '50%',
        background: `radial-gradient(circle, ${lime}33 0%, transparent 70%)`,
        filter: 'blur(20px)', pointerEvents: 'none',
      }} />

      <ProStatusBar />

      {/* Header */}
      <div style={{ padding: '6px 22px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ width: 40, height: 40, borderRadius: 13,
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>{IP.back}</div>
        <ProWordmark size={18} />
      </div>

      <div style={{ padding: '36px 28px 0' }}>
        <div style={{
          fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 800,
          color: lime, letterSpacing: 1.5, textTransform: 'uppercase',
        }}>Connexion vendeur</div>
        <h1 style={{
          margin: '8px 0 6px', fontSize: 30, fontWeight: 800, color: '#fff',
          letterSpacing: -1, lineHeight: 1.05,
        }}>Bon retour 👋</h1>
        <p style={{
          margin: 0, fontSize: 13, fontWeight: 500,
          color: 'rgba(255,255,255,0.55)', lineHeight: 1.5,
        }}>Connecte-toi pour ouvrir ta caisse.</p>
      </div>

      <div style={{ padding: '28px 28px 0' }}>
        <AuthField
          label="Email professionnel"
          value="aicha@maisondiallo.ci"
          type="email"
          icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>}
          right={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="3" strokeLinecap="round"><path d="m5 13 5 5L20 7" /></svg>}
        />

        <div style={{ marginTop: -4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
            <span style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8 }}>Mot de passe</span>
            <span style={{ fontSize: 11, fontWeight: 800, color: lime }}>Oublié ?</span>
          </div>
          <div style={{
            padding: '14px 16px', borderRadius: 16,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <span style={{ color: 'rgba(255,255,255,0.5)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
            </span>
            <span style={{ flex: 1, fontSize: 18, fontWeight: 700, color: '#fff', letterSpacing: 6, fontFamily: 'JetBrains Mono' }}>
              ••••••••
            </span>
            <span style={{ color: 'rgba(255,255,255,0.5)' }}>{IP.eye}</span>
          </div>
        </div>

        {/* Remember me */}
        <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 18, height: 18, borderRadius: 6,
            background: lime, display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 4px 10px ${lime}55`,
          }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={EP_PRO.ink} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
          </div>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>Garder ma session active</span>
        </div>
      </div>

      {/* Bottom area */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        padding: '20px 28px 28px',
        background: 'linear-gradient(180deg, transparent 0%, rgba(4,8,6,0.85) 30%, #040806 100%)',
      }}>
        <PrimaryCTA icon={
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        }>Se connecter</PrimaryCTA>

        {/* Divider */}
        <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
          <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 800, letterSpacing: 1.2, textTransform: 'uppercase' }}>Ou</span>
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
        </div>

        {/* Biometric — bold rounded button */}
        <div style={{
          marginTop: 16, padding: '13px 16px', borderRadius: 16,
          background: 'rgba(255,255,255,0.04)', border: `1px solid ${lime}33`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          color: '#fff', fontSize: 13, fontWeight: 800,
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6.5 4.5A11 11 0 0 1 17.5 4.5" />
            <path d="M3 8.5A14 14 0 0 1 21 8.5" />
            <path d="M5 21c1.5-3 1.5-7 1-10.5M19 21c-1.5-3-1.5-7-1-10.5" />
            <path d="M8 21c.5-3 1-6 .5-10M16 21c-.5-3-1-6-.5-10" />
            <path d="M12 21V8.5" />
          </svg>
          <span>Connexion biométrique · Face ID</span>
        </div>

        {/* Footer */}
        <div style={{ marginTop: 22, textAlign: 'center' }}>
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', fontWeight: 600 }}>Pas encore vendeur ? </span>
          <span style={{ fontSize: 12, color: lime, fontWeight: 800 }}>Créer ma boutique</span>
        </div>
      </div>
    </div>
  );
}

// =================================================================
// MOT DE PASSE OUBLIÉ — Étape 1 : email
// =================================================================
function MotDePasseOublie() {
  const lime = EYESPAY.greenLime;
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: EYESPAY.bgDeep }}>
      <div style={{
        position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)',
        width: 380, height: 380, borderRadius: '50%',
        background: `radial-gradient(circle, ${lime}22 0%, transparent 70%)`,
        filter: 'blur(20px)', pointerEvents: 'none',
      }} />

      <ProStatusBar />

      <div style={{ padding: '6px 22px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ width: 40, height: 40, borderRadius: 13,
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>{IP.back}</div>
        <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase' }}>
          Étape 1 / 2
        </span>
      </div>

      {/* Lock illustration */}
      <div style={{ padding: '32px 0 0', display: 'flex', justifyContent: 'center' }}>
        <div style={{ position: 'relative', width: 96, height: 96 }}>
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '50%',
            background: `radial-gradient(circle, ${lime}33 0%, transparent 70%)`,
            filter: 'blur(8px)',
          }} />
          <div style={{
            position: 'absolute', inset: 8, borderRadius: 26,
            background: `linear-gradient(135deg, ${lime}26, ${lime}08)`,
            border: `1px solid ${lime}44`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="3" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              <circle cx="12" cy="16.5" r="1.5" fill={lime} />
            </svg>
          </div>
        </div>
      </div>

      <div style={{ padding: '24px 28px 0' }}>
        <div style={{
          fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 800,
          color: lime, letterSpacing: 1.5, textTransform: 'uppercase',
        }}>Récupération</div>
        <h1 style={{
          margin: '8px 0 6px', fontSize: 28, fontWeight: 800, color: '#fff',
          letterSpacing: -0.8, lineHeight: 1.1, textWrap: 'balance',
        }}>Réinitialise ton mot de passe.</h1>
        <p style={{
          margin: 0, fontSize: 13, fontWeight: 500,
          color: 'rgba(255,255,255,0.55)', lineHeight: 1.55,
        }}>Saisis l'email de ta boutique. On t'envoie un code à 6 chiffres pour vérifier ton identité.</p>
      </div>

      <div style={{ padding: '28px 28px 0' }}>
        <AuthField
          label="Email professionnel"
          value="aicha@maisondiallo.ci"
          type="email"
          icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>}
          hint="Compte trouvé · Maison Diallo"
        />

        {/* Méthode alternative */}
        <div style={{
          marginTop: 8, padding: '12px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 30, height: 30, borderRadius: 10,
            background: `${lime}1a`, color: lime,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.13 12 19.79 19.79 0 0 1 2.06 3.18 2 2 0 0 1 4.05 1h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8 9a16 16 0 0 0 7 7l1.36-1.36a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Recevoir par SMS</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600 }}>Au +225 07 84 ••• 12</div>
          </div>
          <span style={{ fontSize: 11, color: lime, fontWeight: 800 }}>Utiliser</span>
        </div>
      </div>

      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        padding: '20px 28px 28px',
        background: 'linear-gradient(180deg, transparent 0%, rgba(4,8,6,0.85) 30%, #040806 100%)',
      }}>
        <PrimaryCTA icon={
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4 20-7z" /></svg>
        }>Envoyer le code</PrimaryCTA>
      </div>
    </div>
  );
}

// =================================================================
// VÉRIFICATION OTP — Étape 2
// =================================================================
function VerificationOTP() {
  const lime = EYESPAY.greenLime;
  const code = ['7', '3', '4', '9', '2', ''];
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: EYESPAY.bgDeep }}>
      <div style={{
        position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)',
        width: 380, height: 380, borderRadius: '50%',
        background: `radial-gradient(circle, ${lime}33 0%, transparent 70%)`,
        filter: 'blur(20px)', pointerEvents: 'none',
      }} />

      <ProStatusBar />

      <div style={{ padding: '6px 22px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ width: 40, height: 40, borderRadius: 13,
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>{IP.back}</div>
        <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase' }}>
          Étape 2 / 2
        </span>
      </div>

      <div style={{ padding: '32px 28px 0' }}>
        <div style={{
          fontFamily: 'JetBrains Mono', fontSize: 10, fontWeight: 800,
          color: lime, letterSpacing: 1.5, textTransform: 'uppercase',
        }}>Vérification</div>
        <h1 style={{
          margin: '8px 0 6px', fontSize: 30, fontWeight: 800, color: '#fff',
          letterSpacing: -1, lineHeight: 1.05,
        }}>Saisis le code reçu.</h1>
        <p style={{
          margin: 0, fontSize: 13, fontWeight: 500,
          color: 'rgba(255,255,255,0.55)', lineHeight: 1.55,
        }}>Code envoyé par SMS au <span style={{ color: '#fff', fontWeight: 800, fontFamily: 'JetBrains Mono' }}>+225 07 84 ••• 12</span></p>
      </div>

      {/* OTP grid */}
      <div style={{ padding: '36px 28px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
          {code.map((d, i) => {
            const isFocus = i === 5;
            return (
              <div key={i} style={{
                aspectRatio: '1 / 1.2', borderRadius: 14, position: 'relative',
                background: d ? `${lime}10` : 'rgba(255,255,255,0.04)',
                border: `1.5px solid ${isFocus ? lime : (d ? `${lime}44` : 'rgba(255,255,255,0.08)')}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'JetBrains Mono', fontSize: 24, fontWeight: 700,
                color: '#fff', letterSpacing: -1,
                boxShadow: isFocus ? `0 0 0 4px ${lime}22, 0 0 16px ${lime}33` : 'none',
              }}>
                {d}
                {isFocus && (
                  <div style={{
                    position: 'absolute', bottom: 10, left: '50%', transform: 'translateX(-50%)',
                    width: 14, height: 2, borderRadius: 2, background: lime,
                    boxShadow: `0 0 8px ${lime}`,
                    animation: 'epBlink 1s ease-in-out infinite',
                  }} />
                )}
              </div>
            );
          })}
        </div>

        {/* Resend timer */}
        <div style={{
          marginTop: 20, padding: '12px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: `${lime}1a`, color: lime,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{IP.clock}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Renvoyer le code</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600 }}>Disponible dans <span style={{ color: lime, fontFamily: 'JetBrains Mono', fontWeight: 800 }}>00:42</span></div>
          </div>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', fontWeight: 800 }}>Renvoyer</span>
        </div>
      </div>

      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        padding: '20px 28px 28px',
        background: 'linear-gradient(180deg, transparent 0%, rgba(4,8,6,0.85) 30%, #040806 100%)',
      }}>
        <PrimaryCTA icon={
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
        }>Vérifier le code</PrimaryCTA>
        <div style={{ marginTop: 12, textAlign: 'center' }}>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', fontWeight: 600 }}>Mauvais numéro ? </span>
          <span style={{ fontSize: 11, color: lime, fontWeight: 800 }}>Modifier</span>
        </div>
      </div>

      <style>{`
        @keyframes epBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}

Object.assign(window, { Connexion, MotDePasseOublie, VerificationOTP, AuthField });
