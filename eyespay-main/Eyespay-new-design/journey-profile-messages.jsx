// PROFIL & MESSAGES — 3 progressive states each

// ╔════════════════════════════════════════════════════════════╗
// ║  PROFIL — 3 stades                                          ║
// ╚════════════════════════════════════════════════════════════╝

// ─── Profil · Vide (J0) ──────────────────────────────────────
function ProfileEmpty({ accent }) {
  const steps = [
    { l: 'Photo',    ic: <Icon d="M3 7h4l2-3h6l2 3h4v12H3zM12 9a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" size={13} /> },
    { l: 'Identité', ic: <Icon d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" size={13} /> },
    { l: 'Tél.',     ic: <Icon d="M7 4h10v16H7zM10 18h4" size={13} /> },
    { l: 'KYC',      ic: <Icon d="M4 6h16v12H4zM8 10h2M8 14h8" size={13} /> },
    { l: 'Adresse',  ic: <Icon d="M12 22s7-7 7-13a7 7 0 0 0-14 0c0 6 7 13 7 13z" size={13} /> },
  ];
  return (
    <JScreen accent={accent} scroll>
      <JTopBar back={false} title="Mon profil" action={<Icon d="M4 12h16M4 6h16M4 18h16" size={18} />} />

      {/* Hero — placeholder avatar with halo */}
      <div style={{
        position: 'relative', padding: '22px 16px 6px',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
      }}>
        {/* Halo */}
        <div style={{
          position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)',
          width: 220, height: 220, borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}33 0%, transparent 60%)`,
          filter: 'blur(20px)',
        }} />
        {/* Dashed ring */}
        <div style={{
          position: 'relative', width: 116, height: 116, borderRadius: '50%',
          border: `1.5px dashed ${accent}66`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{
            width: 96, height: 96, borderRadius: '50%',
            background: `linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))`,
            border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: EYESPAY.textMuted,
          }}>
            <Icon d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" size={36} stroke={1.4} />
          </div>
          {/* Camera button overlay */}
          <div style={{
            position: 'absolute', bottom: 0, right: 4,
            width: 32, height: 32, borderRadius: '50%',
            background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
            color: '#06231a',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 6px 14px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.30)`,
            border: `3px solid ${EYESPAY.bgDeep}`,
          }}>
            <Icon d="M3 7h4l2-3h6l2 3h4v12H3zM12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" size={12} stroke={2.2} />
          </div>
        </div>
        <div style={{ marginTop: 14, fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: -0.4 }}>
          Bienvenue, anonyme.
        </div>
        <div style={{ marginTop: 4, fontSize: 11, color: EYESPAY.textSoft, textAlign: 'center', maxWidth: 280, lineHeight: 1.4 }}>
          Complète ton profil en 2 minutes pour débloquer toutes les fonctionnalités.
        </div>
      </div>

      {/* Segmented progress 0/5 */}
      <div style={{ padding: '16px 16px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Étapes
          </span>
          <span style={{ fontSize: 11, fontWeight: 800 }}>
            <span style={{ color: '#fff' }}>0</span>
            <span style={{ color: EYESPAY.textMuted }}> / 5</span>
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 6 }}>
          {steps.map((s, i) => (
            <div key={i} style={{
              padding: '10px 4px 8px', borderRadius: 12,
              background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
              textAlign: 'center',
              borderColor: i === 0 ? `${accent}66` : 'rgba(255,255,255,0.06)',
              background: i === 0 ? `${accent}10` : 'rgba(255,255,255,0.03)',
            }}>
              <div style={{
                width: 26, height: 26, borderRadius: '50%',
                background: i === 0 ? accent : 'rgba(255,255,255,0.06)',
                color: i === 0 ? '#06231a' : EYESPAY.textMuted,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto', fontWeight: 800, fontSize: 11,
                boxShadow: i === 0 ? `0 4px 10px ${accent}55` : 'none',
              }}>{i === 0 ? s.ic : i + 1}</div>
              <div style={{ fontSize: 9, fontWeight: 700, color: i === 0 ? accent : EYESPAY.textMuted, marginTop: 5 }}>
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Big CTA */}
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{
          padding: '13px 16px', borderRadius: 16,
          background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          color: '#06231a',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          boxShadow: `0 14px 28px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.30)`,
        }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800 }}>Commencer la vérification</div>
            <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.75, marginTop: 1 }}>~ 2 min · 100% sécurisé</div>
          </div>
          <div style={{
            width: 34, height: 34, borderRadius: '50%',
            background: 'rgba(6,35,26,0.20)', color: '#06231a',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{I.chev}</div>
        </div>
      </div>

      {/* What you'll unlock — limits before/after */}
      <JSection eyebrow="Ce que tu vas débloquer" accent={accent}>
        <div style={{ display: 'flex', gap: 8 }}>
          {/* Now */}
          <div style={{
            flex: 1, padding: 12, borderRadius: 16,
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.06)',
            position: 'relative',
          }}>
            <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.6 }}>
              Maintenant
            </div>
            <div style={{ marginTop: 10, fontSize: 16, fontWeight: 800, color: EYESPAY.textSoft, letterSpacing: -0.3 }}>
              50 000 <span style={{ fontSize: 9, opacity: 0.5 }}>XOF/sem</span>
            </div>
            <div style={{
              marginTop: 8, padding: '4px 7px', borderRadius: 999, display: 'inline-block',
              background: 'rgba(255,255,255,0.06)', color: EYESPAY.textMuted,
              fontSize: 9, fontWeight: 800,
            }}>Limité</div>
          </div>
          {/* Arrow */}
          <div style={{ display: 'flex', alignItems: 'center', color: accent }}>
            <Icon d="m9 6 6 6-6 6" size={16} stroke={2.4} />
          </div>
          {/* After */}
          <div style={{
            flex: 1, padding: 12, borderRadius: 16,
            background: `linear-gradient(135deg, ${accent}22, rgba(74,222,128,0.04))`,
            border: `1px solid ${accent}66`,
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', top: -20, right: -20, width: 70, height: 70, borderRadius: '50%',
              background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
            }} />
            <div style={{ fontSize: 9, color: accent, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 0.6, position: 'relative' }}>
              Après KYC
            </div>
            <div style={{ marginTop: 10, fontSize: 16, fontWeight: 800, color: '#fff', letterSpacing: -0.3, position: 'relative' }}>
              5 M <span style={{ fontSize: 9, opacity: 0.55 }}>XOF/sem</span>
            </div>
            <div style={{
              marginTop: 8, padding: '4px 7px', borderRadius: 999, display: 'inline-block',
              background: accent, color: '#06231a',
              fontSize: 9, fontWeight: 900, position: 'relative',
            }}>×100</div>
          </div>
        </div>

        {/* Unlocked features */}
        <div style={{ marginTop: 10, padding: 12, borderRadius: 14, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
          {[
            { l: 'Transferts internationaux', ic: <Icon d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" size={12} /> },
            { l: 'Tontines & cagnottes',     ic: I.users },
            { l: 'Carte virtuelle Eyespay',  ic: I.card },
          ].map((f, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '5px 0',
              borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.04)' : 'none',
            }}>
              <div style={{
                width: 22, height: 22, borderRadius: 7,
                background: `${accent}1f`, color: accent,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>{f.ic}</div>
              <div style={{ flex: 1, fontSize: 11, fontWeight: 700, color: '#fff' }}>{f.l}</div>
              <span style={{ color: accent }}>
                <Icon d="M5 12l4 4 10-10" size={11} stroke={3} />
              </span>
            </div>
          ))}
        </div>
      </JSection>

      <div style={{ padding: '14px 16px 22px' }}>
        <div style={{
          padding: '10px 14px', borderRadius: 14,
          background: 'rgba(96,165,250,0.08)', border: '1px solid rgba(96,165,250,0.22)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={14} style={{ color: EYESPAY.blue }} />
          <div style={{ flex: 1, fontSize: 10, color: 'rgba(255,255,255,0.78)', lineHeight: 1.4 }}>
            Chiffré bout en bout · Conforme BCEAO · Suppressible à tout moment.
          </div>
        </div>
      </div>
    </JScreen>
  );
}

// ─── Profil · Partiel (J2) ───────────────────────────────────
function ProfilePartial({ accent }) {
  const kyc = [
    { l: 'Document envoyé', s: 'Reçu il y a 14h', done: true,    tone: 'green' },
    { l: 'Vérification',    s: 'En cours · IA + agent',           done: 'active', tone: 'yellow' },
    { l: 'Validation',      s: 'Estimée dans 12h',                done: false,    tone: 'muted' },
  ];
  const toneColor = (t) => t === 'green' ? accent : t === 'yellow' ? EYESPAY.yellow : EYESPAY.textMuted;

  return (
    <JScreen accent={accent} scroll>
      <JTopBar back={false} title="Mon profil" action={<Icon d="M4 12h16M4 6h16M4 18h16" size={18} />} />

      {/* Identity head with pulsing yellow ring */}
      <div style={{ padding: '14px 16px 0', display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ position: 'relative', width: 72, height: 72 }}>
          {/* Pulsing ring */}
          <div style={{
            position: 'absolute', inset: -4, borderRadius: '50%',
            border: `2px solid ${EYESPAY.yellow}66`,
            animation: 'jpm-pulsering 2s ease-out infinite',
          }} />
          <style>{`@keyframes jpm-pulsering { 0% { transform: scale(0.9); opacity: 0.9; } 100% { transform: scale(1.25); opacity: 0; } }`}</style>
          <div style={{ position: 'relative' }}>
            <Avatar name="Nick Ohmy" size={72} ring={EYESPAY.bgDeep} />
          </div>
          <div style={{
            position: 'absolute', bottom: -2, right: -2,
            width: 24, height: 24, borderRadius: '50%',
            background: EYESPAY.yellow, color: '#3a2308',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: `3px solid ${EYESPAY.bgDeep}`,
            boxShadow: '0 4px 10px rgba(250,204,21,0.50)',
          }}>
            <Icon d="M12 6v6l4 2" size={11} stroke={2.6} />
          </div>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 17, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>Nick Ohmy</div>
          <div style={{ fontSize: 11, color: EYESPAY.textSoft, marginTop: 2, fontFamily: 'JetBrains Mono, monospace' }}>
            EYP · 7842 1199 0058
          </div>
          <div style={{
            marginTop: 6,
            display: 'inline-flex', alignItems: 'center', gap: 5,
            padding: '3px 9px', borderRadius: 999,
            background: 'rgba(250,204,21,0.16)', border: '1px solid rgba(250,204,21,0.30)',
            fontSize: 10, fontWeight: 800, color: EYESPAY.yellowSoft,
          }}>
            <span style={{
              width: 5, height: 5, borderRadius: '50%', background: EYESPAY.yellow,
              boxShadow: `0 0 6px ${EYESPAY.yellow}`,
            }} />
            Vérification en cours
          </div>
        </div>
      </div>

      {/* Cinematic ID scan card */}
      <div style={{ padding: '16px 16px 0' }}>
        <div style={{
          position: 'relative', padding: 14, borderRadius: 22,
          background: 'linear-gradient(160deg, #0a1a13 0%, #050a08 100%)',
          border: '1px solid rgba(250,204,21,0.25)',
          overflow: 'hidden',
        }}>
          {/* aurora glow */}
          <div style={{
            position: 'absolute', top: -60, right: -40, width: 200, height: 200, borderRadius: '50%',
            background: `radial-gradient(circle, rgba(250,204,21,0.20) 0%, transparent 70%)`,
            filter: 'blur(20px)',
          }} />

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, position: 'relative' }}>
            <div>
              <div style={{ fontSize: 9, color: EYESPAY.yellow, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 0.8 }}>
                KYC · Étape 2/3
              </div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginTop: 2 }}>Analyse du document</div>
            </div>
            <div style={{
              padding: '5px 10px', borderRadius: 999,
              background: 'rgba(250,204,21,0.16)', color: EYESPAY.yellow,
              fontSize: 10, fontWeight: 800,
              fontFamily: 'JetBrains Mono, monospace',
            }}>~12h</div>
          </div>

          {/* ID card mock with scan beam */}
          <div style={{
            position: 'relative', padding: 12, borderRadius: 14,
            background: 'linear-gradient(135deg, oklch(0.32 0.04 150), oklch(0.18 0.04 150))',
            border: '1px solid rgba(255,255,255,0.10)',
            overflow: 'hidden',
            minHeight: 88,
          }}>
            {/* scanlines */}
            <div style={{
              position: 'absolute', inset: 0,
              backgroundImage: `repeating-linear-gradient(0deg, rgba(250,204,21,0.06) 0px, rgba(250,204,21,0.06) 1px, transparent 1px, transparent 4px)`,
              pointerEvents: 'none',
            }} />
            {/* beam */}
            <div style={{
              position: 'absolute', left: 0, right: 0, top: '40%',
              height: 2,
              background: `linear-gradient(90deg, transparent, ${EYESPAY.yellow}, transparent)`,
              boxShadow: `0 0 14px ${EYESPAY.yellow}`,
              animation: 'jpm-scan 2.2s ease-in-out infinite',
            }} />
            <style>{`@keyframes jpm-scan { 0% { top: 8%; } 50% { top: 80%; } 100% { top: 8%; } }`}</style>

            <div style={{ display: 'flex', gap: 10, position: 'relative' }}>
              {/* Photo placeholder */}
              <div style={{
                width: 42, height: 52, borderRadius: 6,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.10)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'rgba(255,255,255,0.30)',
                flexShrink: 0,
              }}>
                <Icon d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" size={20} stroke={1.2} />
              </div>
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 5, justifyContent: 'center' }}>
                <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.45)', fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }}>
                  RÉPUBLIQUE DE CÔTE D'IVOIRE
                </div>
                <div style={{ height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.10)', width: '85%' }} />
                <div style={{ height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.10)', width: '60%' }} />
                <div style={{ display: 'flex', gap: 4 }}>
                  <div style={{ height: 5, borderRadius: 999, background: 'rgba(255,255,255,0.10)', flex: 1 }} />
                  <div style={{ height: 5, borderRadius: 999, background: 'rgba(255,255,255,0.10)', flex: 1 }} />
                </div>
              </div>
            </div>
            {/* corner brackets */}
            {[
              { top: 6, left: 6, borderTop: `2px solid ${EYESPAY.yellow}`, borderLeft: `2px solid ${EYESPAY.yellow}` },
              { top: 6, right: 6, borderTop: `2px solid ${EYESPAY.yellow}`, borderRight: `2px solid ${EYESPAY.yellow}` },
              { bottom: 6, left: 6, borderBottom: `2px solid ${EYESPAY.yellow}`, borderLeft: `2px solid ${EYESPAY.yellow}` },
              { bottom: 6, right: 6, borderBottom: `2px solid ${EYESPAY.yellow}`, borderRight: `2px solid ${EYESPAY.yellow}` },
            ].map((b, i) => (
              <div key={i} style={{ position: 'absolute', width: 12, height: 12, ...b }} />
            ))}
          </div>

          {/* Mini metrics under the scan */}
          <div style={{
            marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, position: 'relative',
          }}>
            {[
              { l: 'Lisibilité', v: '98%', tone: 'green' },
              { l: 'Visage',     v: 'OK',  tone: 'green' },
              { l: 'Agent',      v: 'En revue', tone: 'yellow' },
            ].map((m, i) => (
              <div key={i} style={{
                padding: '6px 8px', borderRadius: 10,
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
              }}>
                <div style={{ fontSize: 8, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
                  {m.l}
                </div>
                <div style={{
                  fontSize: 11, fontWeight: 800, marginTop: 2,
                  color: m.tone === 'green' ? accent : EYESPAY.yellow,
                }}>{m.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* KYC timeline */}
      <JSection eyebrow="Suivi de la vérification" accent={accent}>
        <div style={{
          padding: 14, borderRadius: 18,
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
        }}>
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{
              position: 'absolute', left: 11, top: 12, bottom: 12, width: 1.5,
              background: 'rgba(255,255,255,0.08)',
            }} />
            {kyc.map((s, i) => {
              const c = toneColor(s.tone);
              const isDone = s.done === true;
              const isActive = s.done === 'active';
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, position: 'relative' }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%',
                    background: isDone ? c : isActive ? `${c}26` : 'rgba(255,255,255,0.05)',
                    border: isActive ? `1.5px solid ${c}` : 'none',
                    color: isDone ? '#06231a' : c,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 10, fontWeight: 900, flexShrink: 0, zIndex: 1,
                    boxShadow: isActive ? `0 0 12px ${c}66` : 'none',
                  }}>
                    {isDone
                      ? <Icon d="M5 12l4 4 10-10" size={11} stroke={3} />
                      : isActive
                        ? <span style={{
                          width: 7, height: 7, borderRadius: '50%', background: c,
                          animation: 'jpm-pulse 1.3s ease-in-out infinite',
                        }} />
                        : i + 1}
                    <style>{`@keyframes jpm-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }`}</style>
                  </div>
                  <div style={{ flex: 1, paddingTop: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: (isDone || isActive) ? '#fff' : EYESPAY.textMuted }}>
                      {s.l}
                    </div>
                    <div style={{ fontSize: 10, color: c, marginTop: 1, fontWeight: 700 }}>{s.s}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </JSection>

      {/* Reassurance card */}
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{
          padding: '11px 14px', borderRadius: 14,
          background: 'rgba(74,222,128,0.06)', border: '1px solid rgba(74,222,128,0.20)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 30, height: 30, borderRadius: 10,
            background: `${accent}1f`, color: accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6zM9 12l2 2 4-4" size={14} stroke={2} />
          </div>
          <div style={{ flex: 1, fontSize: 11, color: EYESPAY.textSoft, lineHeight: 1.4 }}>
            <strong style={{ color: '#fff' }}>Pas d'inquiétude.</strong> 96% des KYC sont validés en moins de 24h.
          </div>
        </div>
      </div>

      <div style={{ padding: '14px 16px 22px' }}>
        <div style={{
          padding: '11px 14px', borderRadius: 14, textAlign: 'center',
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
          color: '#fff', fontSize: 12, fontWeight: 700,
        }}>
          Contacter le support
        </div>
      </div>
    </JScreen>
  );
}

// ─── Profil · Complet (J7) ───────────────────────────────────
function ProfileComplete({ accent }) {
  const badges = [
    { l: 'Pionnier', ic: '🌟', tint: EYESPAY.yellow, sub: 'Early adopter' },
    { l: 'Vérifié',  ic: '✓',  tint: accent,         sub: 'KYC complet' },
    { l: 'Tontine',  ic: '🤝', tint: EYESPAY.blue,   sub: '1ère cagnotte' },
    { l: '100 sends', ic: '💸', tint: EYESPAY.rose,  sub: 'Power sender' },
  ];
  const sections = [
    { eyebrow: 'Compte', items: [
      { ic: I.user,    l: 'Informations',  sub: 'Nom, photo, contacts' },
      { ic: <Icon d="M9 12l2 2 4-4M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" size={16} />, l: 'Identité vérifiée', sub: 'Vérifiée le 24 mai · Score 94', tint: accent },
      { ic: I.card,    l: 'Modes de paiement', sub: '3 cartes · Orange Money' },
    ]},
    { eyebrow: 'Sécurité', items: [
      { ic: <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={16} />, l: 'PIN & biométrie', sub: 'Face ID activé', tint: EYESPAY.blue },
      { ic: <Icon d="M3 11h2l2-2 2 2 2-4 2 8 2-6 2 4 2-2h2" size={16} />, l: 'Double authentification', sub: 'Activée' },
      { ic: I.bell, l: 'Activité du compte', sub: 'Aucune alerte' },
    ]},
  ];
  return (
    <JScreen accent={accent} scroll>
      <JTopBar back={false} title="Mon profil" action={<Icon d="M4 12h16M4 6h16M4 18h16" size={18} />} />

      {/* ── Holographic ID card ── */}
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{
          position: 'relative', padding: 16, borderRadius: 24,
          background: `
            radial-gradient(120% 80% at 100% 0%, oklch(0.55 0.18 150) 0%, transparent 55%),
            radial-gradient(80% 60% at 0% 100%, oklch(0.45 0.16 280) 0%, transparent 50%),
            linear-gradient(160deg, #0d2a1d 0%, #050a08 100%)
          `,
          border: '1px solid rgba(255,255,255,0.10)',
          overflow: 'hidden',
          boxShadow: `0 20px 40px rgba(0,0,0,0.50), inset 0 1px 0 rgba(255,255,255,0.15)`,
        }}>
          {/* Iridescent sheen */}
          <div style={{
            position: 'absolute', inset: 0,
            background: `linear-gradient(125deg, transparent 40%, rgba(255,255,255,0.08) 50%, transparent 60%)`,
            pointerEvents: 'none',
          }} />
          {/* Grain texture using radial dots */}
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.08,
            backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`,
            backgroundSize: '6px 6px',
            pointerEvents: 'none',
          }} />

          {/* Logo + verified */}
          <div style={{
            position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
          }}>
            <div>
              <div style={{
                fontSize: 9, color: 'rgba(255,255,255,0.55)', fontWeight: 800,
                textTransform: 'uppercase', letterSpacing: 1.4,
              }}>Eyespay · ID</div>
              <div style={{
                marginTop: 2, fontSize: 9, color: 'rgba(255,255,255,0.40)', fontWeight: 700,
                fontFamily: 'JetBrains Mono, monospace',
              }}>v3 · 2026</div>
            </div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              padding: '4px 9px', borderRadius: 999,
              background: 'rgba(0,0,0,0.30)', backdropFilter: 'blur(10px)',
              border: `1px solid ${accent}66`,
              fontSize: 9, fontWeight: 900, color: accent,
              textTransform: 'uppercase', letterSpacing: 0.6,
            }}>
              <Icon d="M9 12l2 2 4-4M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" size={11} stroke={2.4} />
              Vérifié
            </div>
          </div>

          {/* Avatar + name */}
          <div style={{
            marginTop: 16, display: 'flex', alignItems: 'center', gap: 12, position: 'relative',
          }}>
            <div style={{ position: 'relative' }}>
              <div style={{
                padding: 2, borderRadius: '50%',
                background: `conic-gradient(from 0deg, ${accent}, ${EYESPAY.yellow}, ${EYESPAY.blue}, ${accent})`,
              }}>
                <Avatar name="Nick Ohmy" size={56} ring="#0d2a1d" />
              </div>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>Nick Ohmy</div>
              <div style={{
                fontSize: 10, color: 'rgba(255,255,255,0.65)', marginTop: 2, fontWeight: 700,
              }}>@nick.ohmy · Abidjan, CI</div>
            </div>
            {/* Mini QR */}
            <div style={{
              width: 46, height: 46, borderRadius: 8,
              background: '#fff', padding: 4,
              display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 1.5,
              boxShadow: '0 6px 14px rgba(0,0,0,0.40)',
              flexShrink: 0,
            }}>
              {[1,0,1,1,1, 0,1,0,1,0, 1,1,1,0,1, 0,1,0,1,1, 1,0,1,1,0].map((v, i) => (
                <div key={i} style={{ background: v ? '#0a1410' : 'transparent', borderRadius: 1 }} />
              ))}
            </div>
          </div>

          {/* Footer details */}
          <div style={{
            marginTop: 16, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', position: 'relative',
          }}>
            <div>
              <div style={{
                fontSize: 8, color: 'rgba(255,255,255,0.45)', fontWeight: 800,
                textTransform: 'uppercase', letterSpacing: 0.8,
              }}>EYP · ID</div>
              <div style={{
                fontSize: 12, color: '#fff', fontWeight: 800, marginTop: 1,
                fontFamily: 'JetBrains Mono, monospace', letterSpacing: 0.5,
              }}>7842 · 1199 · 0058</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{
                fontSize: 8, color: 'rgba(255,255,255,0.45)', fontWeight: 800,
                textTransform: 'uppercase', letterSpacing: 0.8,
              }}>Membre depuis</div>
              <div style={{ fontSize: 12, color: '#fff', fontWeight: 800, marginTop: 1 }}>19 · 05 · 2026</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ padding: '12px 16px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 6 }}>
          {[
            { v: '128',   l: 'Envois' },
            { v: '2.4M',  l: 'Volume', s: 'XOF' },
            { v: '42',    l: 'Amis' },
            { v: '94',    l: 'Score',  tint: accent },
          ].map((s, i) => (
            <div key={i} style={{
              padding: '10px 6px', borderRadius: 14,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: s.tint || '#fff', letterSpacing: -0.4 }}>
                {s.v}
                {s.s && <span style={{ fontSize: 8, opacity: 0.5, marginLeft: 2 }}>{s.s}</span>}
              </div>
              <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, marginTop: 2, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <JSection eyebrow="Badges débloqués" title="4 trophées" accent={accent}
        action={<span>Tout →</span>}>
        <div className="h-scroll" style={{ display: 'flex', gap: 8, overflowX: 'auto', margin: '0 -16px', padding: '0 16px 4px' }}>
          {badges.map((b, i) => (
            <div key={i} style={{
              flexShrink: 0, width: 76,
              padding: '10px 6px', borderRadius: 16,
              background: 'rgba(255,255,255,0.04)', border: `1px solid ${b.tint}33`,
              textAlign: 'center',
              position: 'relative', overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', top: -10, left: -10, right: -10, height: 40,
                background: `radial-gradient(circle, ${b.tint}33 0%, transparent 70%)`,
              }} />
              <div style={{
                width: 34, height: 34, borderRadius: '50%',
                background: `linear-gradient(135deg, ${b.tint}44, ${b.tint}11)`,
                border: `1px solid ${b.tint}66`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto', fontSize: 16, position: 'relative',
              }}>{b.ic}</div>
              <div style={{ marginTop: 5, fontSize: 10, fontWeight: 800, color: '#fff', position: 'relative' }}>{b.l}</div>
              <div style={{ marginTop: 1, fontSize: 8, color: EYESPAY.textMuted, fontWeight: 600, position: 'relative' }}>{b.sub}</div>
            </div>
          ))}
        </div>
      </JSection>

      {/* Sections */}
      {sections.map((sec, si) => (
        <JSection key={si} eyebrow={sec.eyebrow} accent={accent}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {sec.items.map((it, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '11px 12px', borderRadius: 14,
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 10,
                  background: `${(it.tint || EYESPAY.textSoft)}1f`,
                  color: it.tint || EYESPAY.textSoft,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>{it.ic}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>{it.l}</div>
                  <div style={{ fontSize: 10, color: it.tint || EYESPAY.textMuted, marginTop: 1, fontWeight: 600 }}>{it.sub}</div>
                </div>
                <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
              </div>
            ))}
          </div>
        </JSection>
      ))}

      <div style={{ padding: '16px 16px 24px' }}>
        <div style={{
          padding: '11px 14px', borderRadius: 14, textAlign: 'center',
          background: 'rgba(251,113,133,0.10)', border: '1px solid rgba(251,113,133,0.25)',
          color: EYESPAY.rose, fontSize: 12, fontWeight: 800,
        }}>
          Se déconnecter
        </div>
      </div>
    </JScreen>
  );
}

// ╔════════════════════════════════════════════════════════════╗
// ║  MESSAGES — 3 stades                                        ║
// ╚════════════════════════════════════════════════════════════╝

// ─── Messages · Vide (J0) ────────────────────────────────────
function MessagesEmpty({ accent }) {
  const suggested = [
    { n: 'Adjoua K', online: true },
    { n: 'Moussa B', online: true },
    { n: 'Awa S' },
    { n: 'Kouamé Adjoua' },
    { n: 'Bilal C', online: true },
    { n: 'Coumba D' },
  ];
  return (
    <JScreen accent={accent} scroll>
      <JTopBar
        back={false}
        title="Messages"
        action={<Icon d="M22 11.5A8.4 8.4 0 0 1 13.6 20 8.4 8.4 0 0 1 5 11.6 8.4 8.4 0 0 1 13.4 3 8.4 8.4 0 0 1 22 11.4z" size={16} />}
      />

      {/* Fanned bubble preview (Dribbble-inspired hero) */}
      <div style={{
        position: 'relative', height: 220, margin: '14px 0 0',
        display: 'flex', justifyContent: 'center', alignItems: 'center',
      }}>
        {/* radial glow */}
        <div style={{
          position: 'absolute', inset: '20% 18%', borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
          filter: 'blur(20px)',
        }} />

        {/* left bubble — payment */}
        <div style={{
          position: 'absolute', left: 24, top: 40,
          padding: '10px 12px', borderRadius: '18px 18px 18px 6px',
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          backdropFilter: 'blur(10px)',
          transform: 'rotate(-6deg)',
          boxShadow: '0 14px 28px rgba(0,0,0,0.30)',
          maxWidth: 150,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
            <div style={{
              width: 18, height: 18, borderRadius: 6,
              background: `${accent}33`, color: accent,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}><Icon d="M17 7 7 17M15 17H7v-8" size={11} stroke={2.4} /></div>
            <span style={{ fontSize: 8, fontWeight: 800, color: accent, textTransform: 'uppercase', letterSpacing: 0.6 }}>
              Reçu
            </span>
          </div>
          <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', letterSpacing: -0.4 }}>
            +15 000 <span style={{ fontSize: 9, opacity: 0.55 }}>XOF</span>
          </div>
        </div>

        {/* right bubble — text */}
        <div style={{
          position: 'absolute', right: 26, top: 26,
          padding: '9px 13px', borderRadius: '18px 18px 6px 18px',
          background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          color: '#06231a',
          transform: 'rotate(7deg)',
          boxShadow: `0 14px 28px ${accent}55`,
          fontSize: 11, fontWeight: 700, maxWidth: 130, lineHeight: 1.3,
        }}>
          Salut ! 👋
        </div>

        {/* bottom bubble — request */}
        <div style={{
          position: 'absolute', right: 60, bottom: 18,
          padding: '8px 12px', borderRadius: 14,
          background: 'rgba(250,204,21,0.10)', border: '1px solid rgba(250,204,21,0.40)',
          transform: 'rotate(-3deg)',
          boxShadow: '0 10px 24px rgba(250,204,21,0.18)',
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <div style={{
            width: 18, height: 18, borderRadius: 6,
            background: 'rgba(250,204,21,0.22)', color: EYESPAY.yellow,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 10, fontWeight: 800,
          }}>⊞</div>
          <div>
            <div style={{ fontSize: 8, fontWeight: 800, color: EYESPAY.yellow, textTransform: 'uppercase', letterSpacing: 0.4 }}>
              Demande
            </div>
            <div style={{ fontSize: 11, fontWeight: 800, color: '#fff' }}>5 000 XOF</div>
          </div>
        </div>

        {/* center — illustrated speech bubble */}
        <div style={{
          width: 92, height: 92, borderRadius: 28,
          background: `linear-gradient(135deg, ${accent}33, rgba(255,255,255,0.04))`,
          border: `1px solid ${accent}55`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 18px 40px ${accent}40, inset 0 1px 0 rgba(255,255,255,0.18)`,
          position: 'relative',
          transform: 'rotate(2deg)',
        }}>
          <Icon d="M8 12h.01M12 12h.01M16 12h.01M21 12a8 8 0 0 1-8 8H4l3-3a8 8 0 0 1 14-5z" size={38} stroke={1.6} style={{ color: accent }} />
          <div style={{
            position: 'absolute', top: -6, right: -6,
            width: 22, height: 22, borderRadius: '50%',
            background: EYESPAY.yellow, color: '#3a2308',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 10, fontWeight: 900,
            boxShadow: '0 4px 10px rgba(250,204,21,0.50)',
          }}>!</div>
        </div>
      </div>

      {/* Title + CTA */}
      <div style={{ padding: '4px 22px 0', textAlign: 'center' }}>
        <div style={{ fontSize: 10, fontWeight: 800, color: accent, textTransform: 'uppercase', letterSpacing: 0.8 }}>
          0 conversation
        </div>
        <div style={{ marginTop: 6, fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.5, textWrap: 'balance', maxWidth: 280, margin: '6px auto 0', lineHeight: 1.2 }}>
          Lance la conversation.
          <br /><span style={{ color: accent }}>Et le paiement avec.</span>
        </div>
        <div style={{ marginTop: 8, fontSize: 12, color: EYESPAY.textSoft, textWrap: 'pretty', maxWidth: 280, margin: '8px auto 0', lineHeight: 1.5 }}>
          Discute, envoie et demande de l'argent — tout dans la même bulle.
        </div>
        <div style={{
          marginTop: 16,
          padding: '13px 18px', borderRadius: 14,
          background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          color: '#06231a', fontWeight: 800, fontSize: 13,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          boxShadow: `0 14px 28px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.30)`,
          maxWidth: 280, margin: '16px auto 0',
        }}>
          <Icon d="M21 11.5A8.4 8.4 0 0 1 12.6 20 8.4 8.4 0 0 1 4 11.6 8.4 8.4 0 0 1 12.4 3 8.4 8.4 0 0 1 21 11.4zM8 12h.01M12 12h.01M16 12h.01" size={14} />
          Démarrer une discussion
        </div>
      </div>

      {/* Contacts row */}
      <JSection eyebrow="Déjà sur Eyespay" title="Tes contacts" accent={accent} mt={22}
        action={<span>Tout →</span>}>
        <div className="h-scroll" style={{ display: 'flex', gap: 12, overflowX: 'auto', margin: '0 -16px', padding: '2px 16px 4px' }}>
          {suggested.map((c, i) => (
            <div key={i} style={{ flexShrink: 0, textAlign: 'center', width: 68 }}>
              <div style={{ position: 'relative', display: 'inline-block' }}>
                <Avatar name={c.n} size={48} ring={EYESPAY.bgDeep} />
                {c.online && (
                  <div style={{
                    position: 'absolute', bottom: 0, right: 0,
                    width: 12, height: 12, borderRadius: '50%',
                    background: accent, border: `2px solid ${EYESPAY.bgDeep}`,
                    boxShadow: `0 0 6px ${accent}`,
                  }} />
                )}
                <div style={{
                  position: 'absolute', top: -4, right: -4,
                  width: 18, height: 18, borderRadius: '50%',
                  background: `${accent}33`, border: `1.5px solid ${accent}`,
                  color: accent, fontSize: 9, fontWeight: 900,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>E</div>
              </div>
              <div style={{ fontSize: 10, color: EYESPAY.textSoft, marginTop: 6, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {c.n.split(' ')[0]}
              </div>
              <div style={{ fontSize: 8, color: c.online ? accent : EYESPAY.textMuted, marginTop: 1, fontWeight: 600 }}>
                {c.online ? 'En ligne' : 'Hors ligne'}
              </div>
            </div>
          ))}
        </div>
      </JSection>

      {/* Invite reward card */}
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{
          padding: 14, borderRadius: 18, position: 'relative', overflow: 'hidden',
          background: `linear-gradient(135deg, rgba(250,204,21,0.10), rgba(255,255,255,0.02))`,
          border: '1px solid rgba(250,204,21,0.28)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            position: 'absolute', top: -30, right: -30, width: 110, height: 110, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(250,204,21,0.22) 0%, transparent 70%)',
          }} />
          {/* QR-style mini */}
          <div style={{
            width: 54, height: 54, borderRadius: 12,
            background: '#fff', flexShrink: 0,
            display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 2, padding: 5,
            boxShadow: '0 6px 16px rgba(0,0,0,0.30)',
            position: 'relative',
          }}>
            {[1,0,1,0,1, 0,1,1,1,0, 1,0,1,0,1, 0,1,0,1,1, 1,1,1,0,1].map((v, i) => (
              <div key={i} style={{ background: v ? '#0a1410' : 'transparent', borderRadius: 1 }} />
            ))}
          </div>
          <div style={{ flex: 1, minWidth: 0, position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Invite & gagne</span>
              <span style={{
                fontSize: 9, fontWeight: 900, padding: '2px 6px', borderRadius: 999,
                background: EYESPAY.yellow, color: '#3a2308',
              }}>+500 XOF</span>
            </div>
            <div style={{ fontSize: 11, color: EYESPAY.textSoft, marginTop: 2, lineHeight: 1.4 }}>
              Pour chaque ami qui rejoint Eyespay via ton code.
            </div>
          </div>
          <div style={{
            padding: '7px 12px', borderRadius: 999,
            background: '#fff', color: '#0a1410',
            fontSize: 11, fontWeight: 800, flexShrink: 0,
            boxShadow: '0 4px 10px rgba(0,0,0,0.25)',
          }}>Partager</div>
        </div>
      </div>

      <div style={{ height: 24 }} />
    </JScreen>
  );
}

// ─── Messages · Premier (J1) ─────────────────────────────────
function MessagesFirst({ accent }) {
  // Mini chat preview bubbles
  const Bubble = ({ side, children, money, request, time }) => {
    const mine = side === 'me';
    if (money) return (
      <div style={{
        alignSelf: 'flex-end', maxWidth: '78%',
        padding: 10, borderRadius: '16px 16px 6px 16px',
        background: `linear-gradient(135deg, ${accent}30, ${accent}12)`,
        border: `1px solid ${accent}55`,
        boxShadow: `0 6px 16px ${accent}1f`,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -10, right: -10, width: 50, height: 50, borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
        }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, position: 'relative' }}>
          <div style={{
            width: 18, height: 18, borderRadius: 6,
            background: `${accent}33`, color: accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}><Icon d="M7 17 17 7M9 7h8v8" size={10} stroke={2.6} /></div>
          <span style={{ fontSize: 8, fontWeight: 800, color: accent, textTransform: 'uppercase', letterSpacing: 0.6 }}>
            Envoyé
          </span>
        </div>
        <div style={{ fontSize: 17, fontWeight: 800, color: '#fff', letterSpacing: -0.4, marginTop: 4, position: 'relative' }}>
          −5 000 <span style={{ fontSize: 9, opacity: 0.55 }}>XOF</span>
        </div>
        <div style={{ fontSize: 9, color: EYESPAY.textMuted, marginTop: 3, position: 'relative' }}>
          Réf · EYP-A12F · {time}
        </div>
      </div>
    );
    return (
      <div style={{
        alignSelf: mine ? 'flex-end' : 'flex-start',
        maxWidth: '78%',
        padding: '8px 12px',
        borderRadius: mine ? '16px 16px 6px 16px' : '16px 16px 16px 6px',
        background: mine
          ? `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`
          : 'rgba(255,255,255,0.05)',
        border: mine ? 'none' : '1px solid rgba(255,255,255,0.07)',
        color: mine ? '#06231a' : '#fff',
        fontSize: 12, fontWeight: 500, lineHeight: 1.35,
        boxShadow: mine ? `0 6px 14px ${accent}40` : 'none',
      }}>
        {children}
      </div>
    );
  };

  return (
    <JScreen accent={accent} scroll>
      <JTopBar
        back={false}
        title="Messages"
        action={<Icon d="M22 11.5A8.4 8.4 0 0 1 13.6 20 8.4 8.4 0 0 1 5 11.6 8.4 8.4 0 0 1 13.4 3 8.4 8.4 0 0 1 22 11.4z" size={16} />}
      />

      {/* Celebration banner */}
      <div style={{ padding: '12px 16px 0' }}>
        <div style={{
          padding: '11px 14px', borderRadius: 16, position: 'relative', overflow: 'hidden',
          background: `linear-gradient(135deg, ${accent}26, rgba(250,204,21,0.10))`,
          border: `1px solid ${accent}55`,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          {/* sparkles */}
          {[14, 80, 230, 290].map(a => (
            <div key={a} style={{
              position: 'absolute', top: '50%', left: '50%',
              width: 3, height: 3, borderRadius: '50%',
              background: EYESPAY.yellow,
              transform: `translate(-50%,-50%) rotate(${a}deg) translateY(-28px)`,
              boxShadow: `0 0 4px ${EYESPAY.yellow}`,
            }} />
          ))}
          <div style={{
            width: 36, height: 36, borderRadius: 12, flexShrink: 0,
            background: `linear-gradient(135deg, ${EYESPAY.yellow}, #f59e0b)`,
            color: '#3a2308',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 6px 14px rgba(250,204,21,0.40)',
          }}>
            <Icon d="m6 9 6 6 6-6M12 3v12M5 21h14" size={18} stroke={2.4} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 9, fontWeight: 900, color: EYESPAY.yellow, textTransform: 'uppercase', letterSpacing: 0.8 }}>
              Trophée débloqué
            </div>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#fff', marginTop: 1 }}>
              Ta 1<sup>re</sup> discussion 🎉
            </div>
          </div>
          <div style={{
            padding: '6px 10px', borderRadius: 999,
            background: 'rgba(0,0,0,0.30)', color: '#fff',
            fontSize: 10, fontWeight: 800,
            border: `1px solid ${accent}66`,
          }}>+50 XP</div>
        </div>
      </div>

      {/* Mini conversation preview — the actual exchange */}
      <JSection eyebrow="Conversation active" title="Adjoua K" accent={accent}
        action={<span>Ouvrir →</span>}>
        <div style={{
          padding: 12, borderRadius: 20,
          background: 'rgba(255,255,255,0.025)',
          border: '1px solid rgba(255,255,255,0.06)',
          position: 'relative',
        }}>
          {/* Header strip with avatar */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 10,
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{ position: 'relative' }}>
              <Avatar name="Adjoua K" size={32} ring={EYESPAY.bgDeep} />
              <div style={{
                position: 'absolute', bottom: -1, right: -1,
                width: 10, height: 10, borderRadius: '50%',
                background: accent, border: `2px solid ${EYESPAY.bgDeep}`,
              }} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#fff', display: 'flex', alignItems: 'center', gap: 4 }}>
                Adjoua K
                <span style={{ color: accent }}>
                  <Icon d="M9 12l2 2 4-4M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" size={10} />
                </span>
              </div>
              <div style={{ fontSize: 9, color: accent, fontWeight: 600 }}>En ligne</div>
            </div>
            <div style={{
              fontSize: 8, fontWeight: 900, padding: '3px 7px', borderRadius: 999,
              background: accent, color: '#06231a', letterSpacing: 0.4,
            }}>NOUVEAU</div>
          </div>

          {/* Date pill */}
          <div style={{
            display: 'flex', justifyContent: 'center', padding: '10px 0 6px',
          }}>
            <span style={{
              fontSize: 8, color: EYESPAY.textMuted, fontWeight: 800,
              textTransform: 'uppercase', letterSpacing: 1,
              padding: '3px 8px', borderRadius: 999,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            }}>Aujourd'hui</span>
          </div>

          {/* Bubbles */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <Bubble side="them">Salut Nick, bienvenue sur Eyespay ! 👋</Bubble>
            <Bubble side="me">Merci 🙏 Je teste l'envoi&nbsp;:</Bubble>
            <Bubble side="me" money time="14:42" />
            <Bubble side="them">Reçu ! Trop pratique 💚</Bubble>
            {/* Typing */}
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, marginTop: 2 }}>
              <div style={{
                padding: '8px 12px', borderRadius: '16px 16px 16px 6px',
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)',
                display: 'flex', gap: 3,
              }}>
                {[0, 1, 2].map(i => (
                  <span key={i} style={{
                    width: 4, height: 4, borderRadius: '50%',
                    background: 'rgba(255,255,255,0.55)',
                    animation: `jpm-typing 1.2s ${i * 0.15}s infinite`,
                  }} />
                ))}
                <style>{`@keyframes jpm-typing { 0%,60%,100% { opacity: 0.3; transform: translateY(0); } 30% { opacity: 1; transform: translateY(-2px); } }`}</style>
              </div>
            </div>
          </div>
        </div>
      </JSection>

      {/* Hint card */}
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{
          padding: '11px 14px', borderRadius: 14,
          background: 'rgba(96,165,250,0.10)', border: '1px solid rgba(96,165,250,0.25)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <Icon d="m22 2-7 20-4-9-9-4 20-7z" size={16} style={{ color: EYESPAY.blue }} />
          <div style={{ flex: 1, fontSize: 11, color: '#fff', lineHeight: 1.4 }}>
            <strong>Astuce</strong> · Glisse l'icône XOF pour envoyer un montant en plein chat.
          </div>
        </div>
      </div>

      {/* Suggestions */}
      <JSection eyebrow="Continue à explorer" title="Démarre d'autres discussions" accent={accent}
        action={<span>Tout →</span>}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {[
            { n: 'Moussa B', last: 'Ajouté à tes contacts', online: true },
            { n: 'Awa S',    last: 'Sur Eyespay depuis 2 jours' },
            { n: 'Kouamé Adjoua', last: 'Vient de s\'inscrire', online: true },
          ].map((c, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 12px', borderRadius: 14,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div style={{ position: 'relative' }}>
                <Avatar name={c.n} size={36} ring={EYESPAY.bgDeep} />
                {c.online && (
                  <div style={{
                    position: 'absolute', bottom: -1, right: -1, width: 10, height: 10, borderRadius: '50%',
                    background: accent, border: `2px solid ${EYESPAY.bgDeep}`,
                  }} />
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>{c.n}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{c.last}</div>
              </div>
              <div style={{
                padding: '6px 12px', borderRadius: 999,
                background: `${accent}1f`, border: `1px solid ${accent}55`,
                color: accent, fontSize: 10, fontWeight: 800,
              }}>Écrire</div>
            </div>
          ))}
        </div>
      </JSection>

      <div style={{ height: 22 }} />
    </JScreen>
  );
}

// ─── Messages · Actif (J7) ───────────────────────────────────
function MessagesActive({ accent }) {
  const convs = [
    {
      kind: 'biz', n: 'Marché Akwaba', t: 'À l\'instant', unread: 0,
      last: { type: 'payment', dir: 'in', amount: 7500 },
      pinned: true, verified: true,
    },
    {
      n: 'Adjoua K', t: '12 min', unread: 2, online: true,
      last: { type: 'text', text: 'Merci pour les 5 000 🙏' },
      money: true,
    },
    {
      kind: 'group', n: 'Famille · Tontine', t: '1h', unread: 5,
      last: { type: 'text', who: 'Moussa', text: 'J\'ai versé la cotisation ✅' },
      members: 6,
    },
    {
      n: 'Awa S', t: '2h', unread: 1, online: true,
      last: { type: 'request', amount: 12000 },
    },
    {
      n: 'Bilal Coulibaly', t: '3h', unread: 0,
      last: { type: 'voice', dur: '0:24' },
    },
    {
      n: 'Kouamé Adjoua', t: 'Hier', unread: 0,
      last: { type: 'text', text: 'Tu: 👍', mine: true, read: true },
    },
  ];

  const totalUnread = convs.reduce((s, c) => s + (c.unread || 0), 0);
  const stories = [
    { n: 'Adjoua', online: true, unread: true },
    { n: 'Moussa', online: true, unread: true },
    { n: 'Awa', online: false, unread: true },
    { n: 'Kouamé', online: true, unread: false },
    { n: 'Bilal', online: false, unread: false },
  ];

  // Helper for last-message preview
  const lastPreview = (last) => {
    if (last.type === 'payment') return (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: accent, fontWeight: 700 }}>
        <Icon d="M7 17 17 7M9 7h8v8" size={10} stroke={2.6} />
        Reçu +{last.amount.toLocaleString('fr-FR').replace(/\u202f/g, ' ')} XOF
      </span>
    );
    if (last.type === 'request') return (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: EYESPAY.yellow, fontWeight: 700 }}>
        ⊞ Demande {last.amount.toLocaleString('fr-FR').replace(/\u202f/g, ' ')} XOF
      </span>
    );
    if (last.type === 'voice') return (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: EYESPAY.textSoft }}>
        <Icon d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" size={9} /> Vocal · {last.dur}
      </span>
    );
    return (
      <span style={{ color: EYESPAY.textSoft }}>
        {last.who && <span style={{ color: EYESPAY.textMuted, fontWeight: 600 }}>{last.who}: </span>}
        {last.mine && <span style={{ color: accent, marginRight: 3 }}>✓</span>}
        {last.text}
      </span>
    );
  };

  return (
    <JScreen accent={accent} scroll>
      {/* Sticky-feel header with title + unread chip */}
      <div style={{
        padding: '12px 16px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.4 }}>Messages</span>
          <span style={{
            padding: '2px 8px', borderRadius: 999,
            background: EYESPAY.yellow, color: '#3a2308',
            fontSize: 10, fontWeight: 900,
          }}>{totalUnread} nouv.</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{
            width: 34, height: 34, borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{I.search}</div>
          <div style={{
            width: 34, height: 34, borderRadius: '50%',
            background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`, color: '#06231a',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 6px 14px ${accent}55`,
          }}>
            <Icon d="M12 5v14M5 12h14" size={16} stroke={2.4} />
          </div>
        </div>
      </div>

      {/* Weekly digest card — Dribbble-style fintech summary */}
      <div style={{ padding: '12px 16px 0' }}>
        <div style={{
          padding: 12, borderRadius: 18, position: 'relative', overflow: 'hidden',
          background: 'linear-gradient(135deg, rgba(74,222,128,0.10), rgba(96,165,250,0.06))',
          border: '1px solid rgba(255,255,255,0.08)',
        }}>
          <div style={{
            position: 'absolute', top: -30, left: -30, width: 120, height: 120, borderRadius: '50%',
            background: `radial-gradient(circle, ${accent}22 0%, transparent 70%)`,
          }} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
            <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>
              Cette semaine
            </div>
            <div style={{ fontSize: 9, color: accent, fontWeight: 800 }}>Détail →</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 10, position: 'relative' }}>
            {[
              { icon: <Icon d="M7 17 17 7M9 7h8v8" size={13} stroke={2.4} />, label: 'Reçu', value: '+42 500', tint: accent },
              { icon: <Icon d="M17 7 7 17M15 17H7v-8" size={13} stroke={2.4} />, label: 'Envoyé', value: '−18 700', tint: EYESPAY.rose },
              { icon: <span style={{ fontSize: 12, fontWeight: 800 }}>⊞</span>, label: 'Demandes', value: '3', tint: EYESPAY.yellow },
            ].map((s, i) => (
              <div key={i} style={{
                padding: '8px 8px', borderRadius: 12,
                background: 'rgba(0,0,0,0.20)', border: '1px solid rgba(255,255,255,0.05)',
              }}>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  width: 22, height: 22, borderRadius: 7,
                  background: `${s.tint}22`, color: s.tint,
                }}>{s.icon}</div>
                <div style={{ fontSize: 9, color: EYESPAY.textMuted, marginTop: 4, fontWeight: 600 }}>{s.label}</div>
                <div style={{ fontSize: 13, color: '#fff', fontWeight: 800, letterSpacing: -0.2, marginTop: 1 }}>
                  {s.value} {s.label !== 'Demandes' && <span style={{ fontSize: 8, opacity: 0.5 }}>XOF</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stories row */}
      <div style={{
        padding: '14px 0 0', overflowX: 'auto',
        display: 'flex', gap: 12, paddingLeft: 16, paddingRight: 16,
      }} className="h-scroll">
        <div style={{ flexShrink: 0, textAlign: 'center', width: 56 }}>
          <div style={{
            width: 50, height: 50, borderRadius: '50%',
            background: 'rgba(255,255,255,0.04)', border: `1.5px dashed ${accent}88`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: accent,
          }}>{I.plus}</div>
          <div style={{ fontSize: 9, color: accent, marginTop: 4, fontWeight: 800 }}>Nouveau</div>
        </div>
        {stories.map((s, i) => (
          <div key={i} style={{ flexShrink: 0, textAlign: 'center', width: 56, position: 'relative' }}>
            <div style={{
              padding: s.unread ? 2 : 0, borderRadius: '50%',
              background: s.unread
                ? `conic-gradient(from 0deg, ${accent}, ${EYESPAY.yellow}, ${accent})`
                : 'transparent',
              display: 'inline-block',
            }}>
              <div style={{
                padding: 2, borderRadius: '50%',
                background: s.unread ? EYESPAY.bgDeep : 'transparent',
              }}>
                <Avatar name={s.n} size={44} ring={EYESPAY.bgDeep} />
              </div>
              {s.online && (
                <div style={{
                  position: 'absolute', bottom: 18, right: 6,
                  width: 11, height: 11, borderRadius: '50%',
                  background: accent, border: `2px solid ${EYESPAY.bgDeep}`,
                  boxShadow: `0 0 5px ${accent}`,
                }} />
              )}
            </div>
            <div style={{ fontSize: 9, color: EYESPAY.textSoft, marginTop: 4, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {s.n}
            </div>
          </div>
        ))}
      </div>

      {/* Category pills */}
      <div style={{ padding: '14px 16px 0', display: 'flex', gap: 6, overflowX: 'auto' }} className="h-scroll">
        {[
          { l: 'Tout', active: true },
          { l: 'Non lus', count: totalUnread },
          { l: 'Argent', count: 2 },
          { l: 'Demandes', count: 1, tint: EYESPAY.yellow },
          { l: 'Groupes', count: 1 },
        ].map((f, i) => (
          <div key={i} style={{
            display: 'inline-flex', alignItems: 'center', gap: 4,
            padding: '6px 11px', borderRadius: 999,
            background: f.active ? `${accent}26` : 'rgba(255,255,255,0.04)',
            border: f.active ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.08)',
            color: f.active ? '#fff' : EYESPAY.textSoft,
            fontSize: 11, fontWeight: 800, flexShrink: 0,
          }}>
            <span>{f.l}</span>
            {f.count != null && f.count > 0 && (
              <span style={{
                minWidth: 14, height: 14, padding: '0 4px', borderRadius: 999,
                background: f.active ? accent : (f.tint || 'rgba(255,255,255,0.10)'),
                color: f.active || f.tint ? '#06231a' : '#fff',
                fontSize: 9, fontWeight: 900,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              }}>{f.count}</span>
            )}
          </div>
        ))}
      </div>

      {/* Conversations */}
      <div style={{ padding: '14px 12px 18px', display: 'flex', flexDirection: 'column', gap: 4 }}>
        {convs.map((c, i) => {
          const unread = c.unread > 0;
          return (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '11px 10px', borderRadius: 16,
              background: c.pinned
                ? 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))'
                : (unread ? `${accent}0d` : 'transparent'),
              border: c.pinned
                ? '1px solid rgba(255,255,255,0.10)'
                : (unread ? `1px solid ${accent}22` : '1px solid transparent'),
            }}>
              <div style={{ position: 'relative', flexShrink: 0 }}>
                {c.kind === 'group' ? (
                  <div style={{
                    width: 44, height: 44, borderRadius: '50%',
                    background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#06231a',
                  }}>{I.users}</div>
                ) : c.kind === 'biz' ? (
                  <div style={{
                    width: 44, height: 44, borderRadius: 14,
                    background: `linear-gradient(135deg, oklch(0.62 0.18 30), oklch(0.32 0.20 60))`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.30)',
                  }}>{I.shop}</div>
                ) : (
                  <Avatar name={c.n} size={44} ring={unread ? `${accent}66` : EYESPAY.bgDeep} />
                )}
                {c.online && (
                  <div style={{
                    position: 'absolute', bottom: 0, right: 0,
                    width: 11, height: 11, borderRadius: '50%',
                    background: accent, border: `2px solid ${EYESPAY.bgDeep}`,
                  }} />
                )}
                {c.pinned && (
                  <div style={{
                    position: 'absolute', top: -3, right: -3,
                    width: 16, height: 16, borderRadius: '50%',
                    background: EYESPAY.yellow, color: '#3a2308',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 8, fontWeight: 900,
                    border: `2px solid ${EYESPAY.bgDeep}`,
                  }}>📌</div>
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, marginBottom: 2 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, minWidth: 0 }}>
                    <span style={{
                      fontSize: 13, fontWeight: unread ? 900 : 800, color: '#fff',
                      whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                    }}>{c.n}</span>
                    {c.verified && (
                      <span style={{ color: accent, flexShrink: 0 }}>
                        <Icon d="M9 12l2 2 4-4M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" size={10} stroke={2} />
                      </span>
                    )}
                    {c.kind === 'group' && (
                      <span style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 600 }}>· {c.members}</span>
                    )}
                  </div>
                  <span style={{
                    fontSize: 10, fontWeight: unread ? 800 : 600,
                    color: unread ? accent : EYESPAY.textMuted, flexShrink: 0,
                  }}>{c.t}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{
                    flex: 1, minWidth: 0, fontSize: 11,
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  }}>
                    {lastPreview(c.last)}
                  </div>
                  {unread > 0 && (
                    <span style={{
                      minWidth: 18, height: 18, padding: '0 5px', borderRadius: 999,
                      background: accent, color: '#06231a',
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 10, fontWeight: 900, flexShrink: 0,
                    }}>{c.unread}</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tontine bottom hint */}
      <div style={{ padding: '0 16px 22px' }}>
        <div style={{
          padding: '10px 12px', borderRadius: 14,
          background: 'rgba(255,255,255,0.03)', border: '1px dashed rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', gap: 10,
          fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600,
        }}>
          <span style={{ color: accent }}>
            <Icon d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2" size={12} />
          </span>
          Les conversations s'archivent automatiquement après 30 jours sans activité.
        </div>
      </div>
    </JScreen>
  );
}

Object.assign(window, { ProfileEmpty, ProfilePartial, ProfileComplete, MessagesEmpty, MessagesFirst, MessagesActive });
