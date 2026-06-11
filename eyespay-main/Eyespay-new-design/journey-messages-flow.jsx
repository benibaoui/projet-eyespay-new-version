// MESSAGES — Connector screens that link J0 → J1 → J7+
// The actual user flow when tapping "Démarrer une discussion".
// Designed in the same 380×780 frame as journey-profile-messages.jsx.

// ─── A. Contact Picker ──────────────────────────────────────
// Tap "Démarrer une discussion" on J0 → this screen.
// Search bar, "Sur Eyespay" verified contacts, "Inviter" tail.
function MessagesPickContact({ accent }) {
  const onEyespay = [
    { n: 'Adjoua K',        sub: 'Inscrite il y a 3 jours', online: true,  first: true,  highlight: true },
    { n: 'Moussa Bamba',    sub: '· Abidjan',                online: true,  member: '2024' },
    { n: 'Awa Sangaré',     sub: 'Dernière activité hier',                  member: '2024' },
    { n: 'Kouamé Adjoua',   sub: 'Famille',                  online: true,  member: '2025' },
    { n: 'Bilal Coulibaly', sub: 'Travail',                                 member: '2024' },
  ];
  const invitables = [
    { n: 'Coumba Diabaté', sub: '+225 07 12 88 04 11' },
    { n: 'Yao Konan',      sub: '+225 05 60 22 77 09' },
  ];

  return (
    <JScreen accent={accent} scroll>
      {/* Top bar */}
      <div style={{ padding: '14px 16px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
        }}>{I.close || I.back}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: accent, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Étape 1 / 2
          </div>
          <div style={{ fontSize: 17, fontWeight: 800, color: '#fff', letterSpacing: -0.3, marginTop: 1 }}>
            À qui tu parles&nbsp;?
          </div>
        </div>
      </div>

      {/* Search */}
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '11px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
        }}>
          <span style={{ color: EYESPAY.textMuted }}>{I.search}</span>
          <span style={{ flex: 1, fontSize: 13, color: EYESPAY.textMuted }}>
            Nom, numéro ou @eyespay
          </span>
          <span style={{
            padding: '4px 8px', borderRadius: 8,
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            fontSize: 9, color: EYESPAY.textSoft, fontWeight: 700,
            fontFamily: 'JetBrains Mono, monospace',
          }}>⌘K</span>
        </div>
      </div>

      {/* Quick actions row */}
      <div style={{ padding: '12px 16px 0', display: 'flex', gap: 8 }}>
        {[
          { l: 'Scanner',  ic: <Icon d="M3 7V3h4M21 7V3h-4M3 17v4h4M21 17v4h-4M3 12h18" size={14} stroke={2} />, tint: accent },
          { l: 'Groupe',   ic: I.users, tint: EYESPAY.blue },
          { l: 'Contacts', ic: <Icon d="M5 21a8 8 0 0 1 14 0M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" size={14} stroke={2} />, tint: EYESPAY.yellow },
        ].map((q, i) => (
          <div key={i} style={{
            flex: 1, padding: '10px 8px', borderRadius: 14,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <div style={{
              width: 28, height: 28, borderRadius: 9,
              background: `${q.tint}1f`, color: q.tint,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>{q.ic}</div>
            <span style={{ fontSize: 11, fontWeight: 800, color: '#fff' }}>{q.l}</span>
          </div>
        ))}
      </div>

      {/* "Sur Eyespay" section */}
      <JSection eyebrow="Déjà sur Eyespay" title={`${onEyespay.length} contact${onEyespay.length > 1 ? 's' : ''}`}
        accent={accent} action={<span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>A–Z {I.chev}</span>}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {onEyespay.map((c, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 12px', borderRadius: 16,
              background: c.highlight
                ? `linear-gradient(135deg, ${accent}1f, rgba(74,222,128,0.04))`
                : 'rgba(255,255,255,0.04)',
              border: c.highlight ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.06)',
              position: 'relative', overflow: 'hidden',
            }}>
              {c.highlight && (
                <div style={{
                  position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%',
                  background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
                }} />
              )}
              <div style={{ position: 'relative' }}>
                <Avatar name={c.n} size={40} ring={c.highlight ? `${accent}88` : EYESPAY.bgDeep} />
                {c.online && (
                  <div style={{
                    position: 'absolute', bottom: -1, right: -1,
                    width: 11, height: 11, borderRadius: '50%',
                    background: accent, border: `2px solid ${EYESPAY.bgDeep}`,
                    boxShadow: `0 0 5px ${accent}`,
                  }} />
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0, position: 'relative' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{c.n}</span>
                  <span style={{ color: accent }}>
                    <Icon d="M9 12l2 2 4-4M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" size={10} stroke={2} />
                  </span>
                  {c.first && (
                    <span style={{
                      fontSize: 8, fontWeight: 900, padding: '2px 6px', borderRadius: 999,
                      background: accent, color: '#06231a', letterSpacing: 0.4, marginLeft: 4,
                    }}>NOUVEAU</span>
                  )}
                </div>
                <div style={{ fontSize: 10, color: c.online ? accent : EYESPAY.textMuted, marginTop: 1, fontWeight: 600 }}>
                  {c.online ? 'En ligne' : c.sub}
                </div>
              </div>
              {c.highlight ? (
                <div style={{
                  padding: '8px 12px', borderRadius: 999,
                  background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
                  color: '#06231a', fontSize: 11, fontWeight: 800, flexShrink: 0,
                  boxShadow: `0 6px 14px ${accent}55`,
                  display: 'inline-flex', alignItems: 'center', gap: 4,
                  position: 'relative',
                }}>
                  Écrire {I.chev}
                </div>
              ) : (
                <span style={{ color: EYESPAY.textDim, flexShrink: 0 }}>{I.chev}</span>
              )}
            </div>
          ))}
        </div>
      </JSection>

      {/* Invitables */}
      <JSection eyebrow="Pas encore sur Eyespay" title="Invite-les" accent={accent}
        action={<span style={{ color: EYESPAY.yellow }}>+500 XOF / invité</span>}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {invitables.map((c, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 12px', borderRadius: 16,
              background: 'rgba(255,255,255,0.02)', border: '1px dashed rgba(255,255,255,0.12)',
            }}>
              <Avatar name={c.n} size={36} ring={EYESPAY.bgDeep} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: EYESPAY.textSoft }}>{c.n}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1, fontFamily: 'JetBrains Mono, monospace' }}>
                  {c.sub}
                </div>
              </div>
              <div style={{
                padding: '6px 12px', borderRadius: 999,
                background: 'rgba(250,204,21,0.16)', border: '1px solid rgba(250,204,21,0.30)',
                color: EYESPAY.yellow, fontSize: 10, fontWeight: 800, flexShrink: 0,
              }}>Inviter</div>
            </div>
          ))}
        </div>
      </JSection>

      <div style={{ height: 22 }} />
    </JScreen>
  );
}

// ─── B. Empty conversation (just opened) ────────────────────
// User picked a contact → conversation thread is empty.
// Polished icebreaker chips + amount widget + input bar.
function MessagesEmptyConv({ accent }) {
  return (
    <JScreen accent={accent}>
      {/* Conversation header */}
      <div style={{
        position: 'absolute', top: 38, left: 0, right: 0, zIndex: 20,
        padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10,
        background: `linear-gradient(180deg, ${EYESPAY.bgDeep} 60%, rgba(4,8,6,0.0))`,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>{I.back}</div>
        <div style={{ position: 'relative' }}>
          <Avatar name="Adjoua K" size={34} ring={EYESPAY.bgDeep} />
          <div style={{
            position: 'absolute', bottom: -1, right: -1,
            width: 10, height: 10, borderRadius: '50%',
            background: accent, border: `2px solid ${EYESPAY.bgDeep}`,
          }} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>Adjoua K</span>
            <span style={{ color: accent }}>
              <Icon d="M9 12l2 2 4-4M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" size={11} stroke={2} />
            </span>
          </div>
          <div style={{ fontSize: 10, color: accent, fontWeight: 600 }}>En ligne · Vérifiée</div>
        </div>
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
        }}>
          <Icon d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" size={13} />
        </div>
      </div>

      {/* Trust banner */}
      <div style={{ position: 'absolute', top: 110, left: 0, right: 0, padding: '0 16px', zIndex: 15 }}>
        <div style={{
          padding: '8px 12px', borderRadius: 999,
          background: 'rgba(74,222,128,0.10)', border: `1px solid ${accent}33`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          fontSize: 10, color: accent, fontWeight: 700,
        }}>
          <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={11} />
          Discussion chiffrée · Identité vérifiée
        </div>
      </div>

      {/* Empty thread illustration */}
      <div style={{
        position: 'absolute', top: 160, left: 0, right: 0, bottom: 240,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: '0 28px', textAlign: 'center',
      }}>
        {/* Mini illustration: stacked bubbles forming a "say hi" composition */}
        <div style={{ position: 'relative', width: 130, height: 100 }}>
          <div style={{
            position: 'absolute', inset: '15% 10%', borderRadius: '50%',
            background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
            filter: 'blur(18px)',
          }} />
          <div style={{
            position: 'absolute', left: 8, top: 16, padding: '7px 11px',
            borderRadius: '14px 14px 14px 4px',
            background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)',
            transform: 'rotate(-7deg)',
            boxShadow: '0 8px 18px rgba(0,0,0,0.30)',
            fontSize: 14,
          }}>👋</div>
          <div style={{
            position: 'absolute', right: 6, top: 6, padding: '7px 11px',
            borderRadius: '14px 14px 4px 14px',
            background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
            transform: 'rotate(6deg)', color: '#06231a',
            boxShadow: `0 8px 18px ${accent}55`,
            fontSize: 13, fontWeight: 800,
          }}>💚</div>
          <div style={{
            position: 'absolute', left: '50%', bottom: 0, transform: 'translateX(-50%) rotate(-2deg)',
            padding: '7px 11px',
            borderRadius: 12,
            background: 'rgba(250,204,21,0.12)', border: '1px solid rgba(250,204,21,0.40)',
            color: EYESPAY.yellow, fontSize: 11, fontWeight: 800,
            display: 'inline-flex', alignItems: 'center', gap: 4,
          }}>
            <span style={{ fontSize: 10 }}>⊞</span> 1 000
          </div>
        </div>

        <div style={{ marginTop: 14, fontSize: 16, fontWeight: 800, color: '#fff', letterSpacing: -0.3, lineHeight: 1.25 }}>
          Brise la glace ✨
        </div>
        <div style={{ marginTop: 6, fontSize: 11, color: EYESPAY.textSoft, lineHeight: 1.5, maxWidth: 240 }}>
          Dis bonjour, envoie de l'argent ou demande un remboursement — tout est dans le même fil.
        </div>

        {/* Icebreaker chips */}
        <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
          {[
            { l: 'Salut 👋',            tone: 'soft' },
            { l: 'Merci 🙏',            tone: 'soft' },
            { l: '+1 000 XOF ☕',       tone: 'send' },
            { l: '⊞ Demander',          tone: 'request' },
          ].map((c, i) => {
            const send = c.tone === 'send';
            const req  = c.tone === 'request';
            return (
              <div key={i} style={{
                padding: '7px 12px', borderRadius: 999,
                background: send
                  ? `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`
                  : req
                    ? 'rgba(250,204,21,0.14)'
                    : 'rgba(255,255,255,0.06)',
                border: send
                  ? 'none'
                  : req
                    ? '1px solid rgba(250,204,21,0.35)'
                    : '1px solid rgba(255,255,255,0.10)',
                color: send ? '#06231a' : req ? EYESPAY.yellow : '#fff',
                fontSize: 11, fontWeight: 800,
                boxShadow: send ? `0 6px 14px ${accent}55` : 'none',
              }}>{c.l}</div>
            );
          })}
        </div>
      </div>

      {/* Input bar — focus state */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        padding: '12px 12px 22px',
        background: 'linear-gradient(180deg, transparent, rgba(4,8,6,0.85))',
      }}>
        {/* Quick rail */}
        <div style={{
          display: 'flex', gap: 6, marginBottom: 10, padding: '0 4px',
          overflowX: 'auto',
        }} className="h-scroll">
          {[
            { l: 'Envoyer', ic: <Icon d="M17 7 7 17M15 17H7v-8" size={11} stroke={2.4} />, tint: accent, active: true },
            { l: 'Demander', ic: <span style={{ fontWeight: 900 }}>⊞</span>, tint: EYESPAY.yellow },
            { l: 'Photo', ic: <Icon d="M3 7h4l2-3h6l2 3h4v12H3zM12 9a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" size={11} /> },
            { l: 'Vocal', ic: <Icon d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" size={11} /> },
          ].map((q, i) => (
            <div key={i} style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              padding: '6px 11px', borderRadius: 999,
              background: q.active ? `${q.tint}1f` : 'rgba(255,255,255,0.04)',
              border: q.active ? `1px solid ${q.tint}66` : '1px solid rgba(255,255,255,0.08)',
              color: q.active ? q.tint : EYESPAY.textSoft,
              fontSize: 10, fontWeight: 800, flexShrink: 0,
            }}>
              <span>{q.ic}</span>
              {q.l}
            </div>
          ))}
        </div>

        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '6px 6px 6px 14px', borderRadius: 24,
          background: 'rgba(255,255,255,0.06)',
          border: `1.5px solid ${accent}55`,
          boxShadow: `0 0 0 4px ${accent}1f`,
        }}>
          <div style={{
            width: 26, height: 26, borderRadius: 9,
            background: `${accent}26`, color: accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, fontWeight: 900,
          }}>+</div>
          <div style={{ flex: 1, fontSize: 13, color: '#fff', fontWeight: 600 }}>
            Salut Adjoua{'\u00A0'}!<span style={{
              display: 'inline-block', width: 1.5, height: 14, marginLeft: 2,
              background: accent, verticalAlign: 'middle',
              animation: 'jmf-caret 1s steps(2) infinite',
            }} />
          </div>
          <style>{`@keyframes jmf-caret { 50% { opacity: 0; } }`}</style>
          <div style={{
            width: 38, height: 38, borderRadius: '50%',
            background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
            color: '#06231a',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 6px 14px ${accent}66`,
          }}>
            <Icon d="m22 2-7 20-4-9-9-4 20-7z" size={14} stroke={2.2} />
          </div>
        </div>
      </div>
    </JScreen>
  );
}

// ─── C. Send money composer (half-sheet over the conversation) ─
// User tapped "+1 000 XOF" chip OR "Envoyer" → numpad sheet.
function MessagesSendComposer({ accent }) {
  // Display the conversation underneath, with a half-sheet overlay
  const keys = ['1','2','3','4','5','6','7','8','9','.','0','⌫'];
  return (
    <JScreen accent={accent}>
      {/* Dim conversation header in background */}
      <div style={{
        position: 'absolute', top: 38, left: 0, right: 0, padding: '12px 14px',
        display: 'flex', alignItems: 'center', gap: 10, opacity: 0.55,
      }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <Avatar name="Adjoua K" size={34} ring={EYESPAY.bgDeep} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>Adjoua K</div>
          <div style={{ fontSize: 10, color: accent }}>En ligne</div>
        </div>
      </div>

      {/* Backdrop */}
      <div style={{
        position: 'absolute', inset: 38,
        background: 'radial-gradient(circle at 50% 30%, rgba(0,0,0,0.55), rgba(0,0,0,0.85))',
        backdropFilter: 'blur(2px)',
      }} />

      {/* Half sheet */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        padding: '14px 0 22px',
        borderRadius: '28px 28px 0 0',
        background: `linear-gradient(180deg, #0a1a13, ${EYESPAY.bgDeep})`,
        border: `1px solid ${accent}33`,
        borderBottom: 'none',
        boxShadow: `0 -30px 60px rgba(0,0,0,0.50), 0 -2px 0 ${accent}22 inset`,
      }}>
        {/* Grabber */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
          <div style={{ width: 40, height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.20)' }} />
        </div>

        {/* Recipient pill */}
        <div style={{ padding: '0 16px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'space-between',
            padding: '8px 10px 8px 8px', borderRadius: 999,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar name="Adjoua K" size={28} ring={EYESPAY.bgDeep} />
              <div>
                <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
                  Envoyer à
                </div>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#fff', marginTop: -1 }}>
                  Adjoua K
                  <span style={{ color: accent, marginLeft: 4 }}>
                    <Icon d="M9 12l2 2 4-4M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" size={10} stroke={2} />
                  </span>
                </div>
              </div>
            </div>
            <span style={{ color: EYESPAY.textMuted, padding: '0 8px' }}>{I.chev}</span>
          </div>
        </div>

        {/* Big amount */}
        <div style={{ padding: '20px 16px 14px', textAlign: 'center' }}>
          <div style={{
            fontSize: 9, fontWeight: 800, color: accent,
            textTransform: 'uppercase', letterSpacing: 0.8,
          }}>Montant · XOF</div>
          <div style={{
            marginTop: 4,
            fontSize: 52, fontWeight: 800, color: '#fff',
            letterSpacing: -2, lineHeight: 1,
            fontFamily: 'Inter, sans-serif',
          }}>
            5<span style={{ color: 'rgba(255,255,255,0.35)' }}>{'\u202F'}</span>000<span style={{
              display: 'inline-block', width: 3, height: 38, marginLeft: 4,
              background: accent, verticalAlign: 'middle',
              animation: 'jmf-caret2 1s steps(2) infinite',
              boxShadow: `0 0 12px ${accent}`,
            }} />
          </div>
          <style>{`@keyframes jmf-caret2 { 50% { opacity: 0; } }`}</style>
          <div style={{ marginTop: 6, fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600 }}>
            ≈ €7.62 · Frais 0 XOF
          </div>
        </div>

        {/* Quick amounts */}
        <div style={{ padding: '0 16px 14px', display: 'flex', gap: 6, justifyContent: 'center' }}>
          {['1 000', '2 000', '5 000', '10 000'].map((v, i) => (
            <div key={i} style={{
              padding: '6px 10px', borderRadius: 999,
              background: v === '5 000' ? `${accent}26` : 'rgba(255,255,255,0.04)',
              border: v === '5 000' ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.08)',
              color: v === '5 000' ? accent : EYESPAY.textSoft,
              fontSize: 11, fontWeight: 800,
            }}>{v}</div>
          ))}
        </div>

        {/* Reason input */}
        <div style={{ padding: '0 16px 12px' }}>
          <div style={{
            padding: '9px 12px', borderRadius: 12,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <span style={{ fontSize: 14 }}>☕</span>
            <span style={{ flex: 1, fontSize: 12, color: '#fff', fontWeight: 600 }}>Café d'hier</span>
            <span style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700 }}>12/40</span>
          </div>
        </div>

        {/* Numpad */}
        <div style={{
          padding: '0 16px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6,
        }}>
          {keys.map((k, i) => (
            <div key={i} style={{
              padding: '10px 0', borderRadius: 12,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
              textAlign: 'center',
              fontSize: 18, fontWeight: 700, color: k === '⌫' ? EYESPAY.textMuted : '#fff',
              fontFamily: k === '.' || k === '⌫' ? 'Inter' : 'Inter',
            }}>{k}</div>
          ))}
        </div>

        {/* Confirm CTA */}
        <div style={{ padding: '12px 16px 0' }}>
          <div style={{
            padding: '14px 16px', borderRadius: 16,
            background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
            color: '#06231a',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            boxShadow: `0 14px 28px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.30)`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Icon d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM5 10v2a7 7 0 0 0 14 0v-2M12 19v3" size={14} stroke={2.4} />
              <span style={{ fontSize: 13, fontWeight: 800 }}>Glisser pour envoyer 5 000</span>
            </div>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: 'rgba(6,35,26,0.20)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{I.chev}</div>
          </div>
        </div>
      </div>
    </JScreen>
  );
}

// ─── D. Send success — money received bubble appears ────────
// Transient celebration moment after the first send.
function MessagesSendSuccess({ accent }) {
  return (
    <JScreen accent={accent}>
      {/* Conversation header */}
      <div style={{
        position: 'absolute', top: 38, left: 0, right: 0,
        padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10,
        background: `linear-gradient(180deg, ${EYESPAY.bgDeep} 70%, transparent)`,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{I.back}</div>
        <div style={{ position: 'relative' }}>
          <Avatar name="Adjoua K" size={34} ring={EYESPAY.bgDeep} />
          <div style={{
            position: 'absolute', bottom: -1, right: -1, width: 10, height: 10, borderRadius: '50%',
            background: accent, border: `2px solid ${EYESPAY.bgDeep}`,
          }} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>Adjoua K</div>
          <div style={{ fontSize: 10, color: accent, fontWeight: 700 }}>
            <span style={{
              display: 'inline-block', width: 5, height: 5, borderRadius: '50%',
              background: accent, marginRight: 4, verticalAlign: 'middle',
              animation: 'jmf-blink 1.2s ease-in-out infinite',
            }} />
            <style>{`@keyframes jmf-blink { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }`}</style>
            Écrit…
          </div>
        </div>
      </div>

      {/* Confetti burst */}
      <div style={{
        position: 'absolute', top: 130, left: 0, right: 0, height: 220,
        pointerEvents: 'none',
      }}>
        {[
          { l: 30, t: 20, c: accent, s: 6, r: -12 },
          { l: 80, t: 80, c: EYESPAY.yellow, s: 5, r: 32 },
          { l: 140, t: 30, c: EYESPAY.blue, s: 4, r: 0 },
          { l: 250, t: 60, c: accent, s: 5, r: 45 },
          { l: 310, t: 30, c: EYESPAY.yellow, s: 4, r: -22 },
          { l: 290, t: 110, c: EYESPAY.rose, s: 5, r: 12 },
          { l: 50, t: 160, c: EYESPAY.blue, s: 4, r: 18 },
          { l: 200, t: 150, c: accent, s: 6, r: -5 },
        ].map((c, i) => (
          <div key={i} style={{
            position: 'absolute', left: c.l, top: c.t,
            width: c.s * 2, height: c.s * 0.6, borderRadius: 1,
            background: c.c, transform: `rotate(${c.r}deg)`,
            boxShadow: `0 0 6px ${c.c}66`,
            opacity: 0.85,
          }} />
        ))}
      </div>

      {/* Date pill */}
      <div style={{ position: 'absolute', top: 110, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <span style={{
          fontSize: 8, color: EYESPAY.textMuted, fontWeight: 800,
          textTransform: 'uppercase', letterSpacing: 1,
          padding: '4px 10px', borderRadius: 999,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        }}>Aujourd'hui · 14:42</span>
      </div>

      {/* Thread with payment bubble */}
      <div style={{ position: 'absolute', top: 150, left: 0, right: 0, padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {/* Mine: Salut Adjoua */}
        <div style={{
          alignSelf: 'flex-end', maxWidth: '78%',
          padding: '9px 13px', borderRadius: '16px 16px 6px 16px',
          background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          color: '#06231a', fontSize: 12, fontWeight: 700,
          boxShadow: `0 6px 14px ${accent}40`,
        }}>
          Salut Adjoua ! ☕
        </div>

        {/* Big money bubble (mine — sent) */}
        <div style={{
          alignSelf: 'flex-end', maxWidth: '82%',
          padding: 14, borderRadius: '20px 20px 6px 20px',
          background: `linear-gradient(135deg, ${accent}33, ${accent}10)`,
          border: `1px solid ${accent}66`,
          boxShadow: `0 12px 28px ${accent}33`,
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: -30, right: -30, width: 110, height: 110, borderRadius: '50%',
            background: `radial-gradient(circle, ${accent}44 0%, transparent 70%)`,
          }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, position: 'relative' }}>
            <div style={{
              width: 22, height: 22, borderRadius: 7,
              background: accent, color: '#06231a',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}><Icon d="M7 17 17 7M9 7h8v8" size={12} stroke={2.6} /></div>
            <span style={{ fontSize: 9, fontWeight: 900, color: accent, textTransform: 'uppercase', letterSpacing: 0.8 }}>
              Envoyé · Réussi
            </span>
          </div>

          <div style={{
            marginTop: 8, fontSize: 30, fontWeight: 800, color: '#fff',
            letterSpacing: -0.8, position: 'relative', lineHeight: 1,
          }}>
            −5 000 <span style={{ fontSize: 12, opacity: 0.55 }}>XOF</span>
          </div>

          <div style={{
            marginTop: 8, padding: '6px 10px', borderRadius: 10,
            background: 'rgba(0,0,0,0.30)',
            display: 'flex', alignItems: 'center', gap: 6,
            position: 'relative',
          }}>
            <span style={{ fontSize: 12 }}>☕</span>
            <span style={{ fontSize: 11, color: '#fff', fontWeight: 600 }}>Café d'hier</span>
          </div>

          <div style={{
            marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            fontSize: 9, color: EYESPAY.textMuted, position: 'relative',
            fontFamily: 'JetBrains Mono, monospace',
          }}>
            <span>EYP-A12F · 14:42</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, color: accent }}>
              <Icon d="M5 12l4 4 10-10" size={11} stroke={3} />
              <Icon d="M5 12l4 4 10-10" size={11} stroke={3} style={{ marginLeft: -8 }} />
              Vu
            </span>
          </div>
        </div>

        {/* Typing bubble from other */}
        <div style={{ alignSelf: 'flex-start' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '10px 14px', borderRadius: '16px 16px 16px 6px',
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)',
          }}>
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                width: 5, height: 5, borderRadius: '50%',
                background: 'rgba(255,255,255,0.55)',
                animation: `jmf-typ 1.2s ${i * 0.15}s infinite`,
              }} />
            ))}
            <style>{`@keyframes jmf-typ { 0%,60%,100% { opacity: 0.3; transform: translateY(0); } 30% { opacity: 1; transform: translateY(-2px); } }`}</style>
          </div>
        </div>
      </div>

      {/* Bottom toast — trophy unlock */}
      <div style={{ position: 'absolute', left: 16, right: 16, bottom: 90 }}>
        <div style={{
          padding: '11px 14px', borderRadius: 16,
          background: `linear-gradient(135deg, rgba(250,204,21,0.18), rgba(74,222,128,0.10))`,
          border: `1px solid ${EYESPAY.yellow}66`,
          display: 'flex', alignItems: 'center', gap: 10,
          boxShadow: `0 14px 28px rgba(250,204,21,0.25)`,
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 11,
            background: `linear-gradient(135deg, ${EYESPAY.yellow}, #f59e0b)`,
            color: '#3a2308',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 6px 14px rgba(250,204,21,0.40)',
            fontSize: 18,
          }}>🏆</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 9, color: EYESPAY.yellow, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 0.6 }}>
              Trophée débloqué
            </div>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#fff', marginTop: 1 }}>
              1<sup>er</sup> transfert + 50 XP
            </div>
          </div>
          <span style={{ color: EYESPAY.textMuted }}>{I.chev}</span>
        </div>
      </div>

      {/* Locked input */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        padding: '10px 12px 22px',
      }}>
        <div style={{
          padding: '10px 14px', borderRadius: 24,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
          display: 'flex', alignItems: 'center', gap: 8, color: EYESPAY.textMuted, fontSize: 12,
        }}>
          <span style={{ fontWeight: 900 }}>+</span>
          <span style={{ flex: 1 }}>Message…</span>
          <span>🎤</span>
        </div>
      </div>
    </JScreen>
  );
}

// ─── E. Growth (J3) — 2 conversations, momentum building ────
// Between J1 (just 1 convo) and J7+ (full feed).
function MessagesGrowing({ accent }) {
  return (
    <JScreen accent={accent} scroll>
      <div style={{
        padding: '12px 16px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.4 }}>Messages</span>
          <span style={{
            padding: '2px 7px', borderRadius: 999,
            background: `${accent}26`, color: accent,
            fontSize: 9, fontWeight: 900,
          }}>3 nouv.</span>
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

      {/* Onboarding progress card — momentum hook */}
      <div style={{ padding: '12px 16px 0' }}>
        <div style={{
          padding: 12, borderRadius: 18, position: 'relative', overflow: 'hidden',
          background: `linear-gradient(135deg, ${accent}1c, rgba(96,165,250,0.06))`,
          border: `1px solid ${accent}44`,
        }}>
          <div style={{
            position: 'absolute', top: -30, right: -30, width: 130, height: 130, borderRadius: '50%',
            background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
          }} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
            <div>
              <div style={{ fontSize: 9, color: accent, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 0.8 }}>
                Démarre fort
              </div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginTop: 2, letterSpacing: -0.2 }}>
                3 amis pour débloquer la Tontine
              </div>
            </div>
            <div style={{
              padding: '6px 10px', borderRadius: 999,
              background: 'rgba(0,0,0,0.30)', color: '#fff',
              fontSize: 10, fontWeight: 800,
              border: `1px solid ${accent}66`,
            }}>2 / 3</div>
          </div>
          {/* Step pips */}
          <div style={{ display: 'flex', gap: 4, marginTop: 12, position: 'relative' }}>
            {[1, 1, 0].map((on, i) => (
              <div key={i} style={{
                flex: 1, height: 6, borderRadius: 999,
                background: on ? accent : 'rgba(255,255,255,0.08)',
                boxShadow: on ? `0 0 8px ${accent}66` : 'none',
              }} />
            ))}
          </div>
        </div>
      </div>

      {/* Active conversations row */}
      <div style={{
        padding: '14px 0 0', display: 'flex', gap: 12, paddingLeft: 16, paddingRight: 16, overflowX: 'auto',
      }} className="h-scroll">
        <div style={{ flexShrink: 0, textAlign: 'center', width: 56 }}>
          <div style={{
            width: 50, height: 50, borderRadius: '50%',
            background: 'rgba(255,255,255,0.04)', border: `1.5px dashed ${accent}88`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: accent,
          }}>{I.plus}</div>
          <div style={{ fontSize: 9, color: accent, marginTop: 4, fontWeight: 800 }}>Nouveau</div>
        </div>
        {[
          { n: 'Adjoua', online: true,  unread: true },
          { n: 'Moussa',                unread: true },
          { n: 'Awa',    online: true,  unread: false },
        ].map((s, i) => (
          <div key={i} style={{ flexShrink: 0, textAlign: 'center', width: 56, position: 'relative' }}>
            <div style={{
              padding: s.unread ? 2 : 0, borderRadius: '50%',
              background: s.unread ? `conic-gradient(from 0deg, ${accent}, ${EYESPAY.yellow}, ${accent})` : 'transparent',
              display: 'inline-block',
            }}>
              <div style={{ padding: 2, borderRadius: '50%', background: s.unread ? EYESPAY.bgDeep : 'transparent' }}>
                <Avatar name={s.n} size={44} ring={EYESPAY.bgDeep} />
              </div>
              {s.online && (
                <div style={{
                  position: 'absolute', bottom: 18, right: 6,
                  width: 11, height: 11, borderRadius: '50%',
                  background: accent, border: `2px solid ${EYESPAY.bgDeep}`,
                }} />
              )}
            </div>
            <div style={{ fontSize: 9, color: EYESPAY.textSoft, marginTop: 4, fontWeight: 700 }}>{s.n}</div>
          </div>
        ))}
      </div>

      {/* Conversations — only 3 */}
      <div style={{ padding: '14px 12px 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
        {[
          {
            n: 'Adjoua K', t: '2 min', unread: 1, online: true, verified: true,
            last: { type: 'text', text: 'Merci pour les 5 000 🙏', read: true },
          },
          {
            n: 'Moussa Bamba', t: '1h', unread: 2, online: true,
            last: { type: 'request', text: 'Demande 2 000 XOF' },
          },
          {
            n: 'Awa Sangaré', t: 'Hier', unread: 0,
            last: { type: 'text', text: 'Tu: Salut ! 👋', mine: true },
          },
        ].map((c, i) => {
          const unread = c.unread > 0;
          return (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '11px 10px', borderRadius: 16,
              background: unread ? `${accent}0d` : 'transparent',
              border: unread ? `1px solid ${accent}22` : '1px solid transparent',
            }}>
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <Avatar name={c.n} size={44} ring={unread ? `${accent}66` : EYESPAY.bgDeep} />
                {c.online && (
                  <div style={{
                    position: 'absolute', bottom: 0, right: 0,
                    width: 11, height: 11, borderRadius: '50%',
                    background: accent, border: `2px solid ${EYESPAY.bgDeep}`,
                  }} />
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, marginBottom: 2 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: unread ? 900 : 800, color: '#fff' }}>{c.n}</span>
                    {c.verified && (
                      <span style={{ color: accent }}>
                        <Icon d="M9 12l2 2 4-4M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" size={10} stroke={2} />
                      </span>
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
                    color: c.last.type === 'request' ? EYESPAY.yellow : EYESPAY.textSoft,
                    fontWeight: c.last.type === 'request' ? 700 : 500,
                  }}>
                    {c.last.type === 'request' ? `⊞ ${c.last.text}` : (
                      <>
                        {c.last.mine && <span style={{ color: accent, marginRight: 3 }}>✓</span>}
                        {c.last.text}
                      </>
                    )}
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

      {/* Suggestion hint */}
      <div style={{ padding: '4px 16px 22px' }}>
        <div style={{
          padding: '11px 14px', borderRadius: 14,
          background: 'rgba(96,165,250,0.08)', border: '1px solid rgba(96,165,250,0.22)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <Icon d="m22 2-7 20-4-9-9-4 20-7z" size={14} style={{ color: EYESPAY.blue }} />
          <div style={{ flex: 1, fontSize: 11, color: '#fff', lineHeight: 1.4 }}>
            <strong>Astuce</strong> · Invite Kouamé pour ouvrir ta première tontine.
          </div>
          <div style={{
            padding: '5px 10px', borderRadius: 999,
            background: EYESPAY.blue, color: '#0a1410',
            fontSize: 10, fontWeight: 800,
          }}>Inviter</div>
        </div>
      </div>
    </JScreen>
  );
}

Object.assign(window, {
  MessagesPickContact, MessagesEmptyConv, MessagesSendComposer,
  MessagesSendSuccess, MessagesGrowing,
});
