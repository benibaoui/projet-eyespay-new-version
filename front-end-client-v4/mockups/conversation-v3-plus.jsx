// Eyespay — Conversation V3 Plus
// Standalone polished chat interface in V3+ aesthetic.
// Extends the basic chat with:
//   - Quoted/reply bubbles
//   - Image bubble (photo placeholder)
//   - Location bubble (map placeholder with pin)
//   - Tontine invitation bubble (Eyespay-specific)
//   - Reactions stacked under bubbles
//   - Pinned message banner at top
//   - Bottom sheet overlays: + menu, reaction picker, message context menu
// Sheet state switchable via tweaks: 'none' | 'attach' | 'react' | 'context'

const CI = {
  pin:    <Icon d="M12 17v5M5 9h14M9 9V3h6v6M7 9h10l-1 8H8z" />,
  reply:  <Icon d="M9 17 4 12l5-5M4 12h11a5 5 0 0 1 5 5v3" />,
  star:   <Icon d="M12 2l3 7 7 .5-5.5 4.5L18 21l-6-4-6 4 1.5-7L2 9.5 9 9z" />,
  trash:  <Icon d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />,
  forward:<Icon d="m13 7 5 5-5 5M5 12h13" />,
  copy:   <Icon d="M8 4h11a2 2 0 0 1 2 2v11M4 8v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z" />,
  image:  <Icon d="M3 5h18v14H3zM3 16l5-5 5 5M14 14l3-3 4 4" />,
  camera: <Icon d="M3 8h4l2-3h6l2 3h4v11H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />,
  gift:   <Icon d="M3 12h18v9H3zM3 7h18v5H3zM12 7v14M12 7s-2-5-5-5-3 3 0 4 5 1 5 1zM12 7s2-5 5-5 3 3 0 4-5 1-5 1z" />,
  doc:    <Icon d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 13h6M9 17h4" />,
};

// ── Pinned message banner ────────────────────────────────────
function PinnedBanner({ accent, msg }) {
  return (
    <div style={{
      margin: '8px 14px 0', padding: '8px 12px', borderRadius: 12,
      background: 'rgba(255,255,255,0.04)', border: `1px solid rgba(255,255,255,0.07)`,
      borderLeft: `3px solid ${accent}`,
      display: 'flex', alignItems: 'center', gap: 10, position: 'relative',
    }}>
      <span style={{ color: accent, flexShrink: 0 }}>{CI.pin}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 9, fontWeight: 700, color: accent, textTransform: 'uppercase', letterSpacing: 0.6 }}>
          Épinglé · {msg.who}
        </div>
        <div style={{ fontSize: 11, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginTop: 1 }}>
          {msg.text}
        </div>
      </div>
      <span style={{ color: EYESPAY.textMuted, flexShrink: 0 }}>
        <Icon d="M6 9l6 6 6-6" size={12} />
      </span>
    </div>
  );
}

// ── Reactions row (under bubble) ─────────────────────────────
function Reactions({ reactions, accent, mine }) {
  if (!reactions || !reactions.length) return null;
  return (
    <div style={{
      display: 'flex', gap: 4, marginTop: 2,
      flexDirection: mine ? 'row-reverse' : 'row',
    }}>
      {reactions.map((r, i) => (
        <div key={i} style={{
          display: 'inline-flex', alignItems: 'center', gap: 3,
          padding: '2px 7px', borderRadius: 999,
          background: r.mine ? `${accent}22` : 'rgba(255,255,255,0.06)',
          border: r.mine ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.08)',
          fontSize: 11,
        }}>
          <span>{r.emoji}</span>
          {r.count > 1 && <span style={{ fontSize: 9, fontWeight: 700, color: '#fff' }}>{r.count}</span>}
        </div>
      ))}
    </div>
  );
}

// ── Reply preview (above bubble content) ─────────────────────
function ReplyPreview({ reply, accent }) {
  return (
    <div style={{
      display: 'flex', gap: 8,
      padding: '6px 10px', borderRadius: 10,
      background: 'rgba(0,0,0,0.22)',
      borderLeft: `3px solid ${accent}`,
      marginBottom: 6,
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 9, fontWeight: 700, color: accent, marginBottom: 1 }}>
          {reply.who}
        </div>
        <div style={{
          fontSize: 11, color: 'rgba(255,255,255,0.65)',
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>{reply.text}</div>
      </div>
      {reply.thumb && (
        <div style={{
          width: 28, height: 28, borderRadius: 6,
          background: reply.thumb,
        }} />
      )}
    </div>
  );
}

// ── Bubble wrappers ──────────────────────────────────────────
function BubbleShell({ mine, reactions, accent, who, time, read, children, padded = true, maxWidth = '78%' }) {
  return (
    <div style={{
      display: 'flex', flexDirection: mine ? 'row-reverse' : 'row',
      alignItems: 'flex-end', gap: 8, marginBottom: 5,
    }}>
      {!mine && <Avatar name={who || 'A'} size={26} ring={EYESPAY.bgDeep} />}
      <div style={{
        maxWidth,
        display: 'flex', flexDirection: 'column', alignItems: mine ? 'flex-end' : 'flex-start',
        gap: 2,
      }}>
        {children}
        <Reactions reactions={reactions} accent={accent} mine={mine} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '0 4px', marginTop: 1 }}>
          <span style={{ fontSize: 9, color: EYESPAY.textDim, fontWeight: 600 }}>{time}</span>
          {mine && (
            <span style={{ color: read ? accent : EYESPAY.textDim }}>
              <Icon d={read ? "m6 12 4 4 12-14M2 12l4 4" : "m5 12 5 5 9-12"} size={11} />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function CTextBubble({ msg, accent, isSelected, onSelect }) {
  const mine = msg.from === 'me';
  return (
    <BubbleShell mine={mine} who={msg.who} time={msg.time} read={msg.read} reactions={msg.reactions} accent={accent}>
      <div
        onClick={onSelect}
        style={{
          padding: '9px 14px',
          borderRadius: mine ? '20px 20px 6px 20px' : '20px 20px 20px 6px',
          background: mine
            ? `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`
            : 'rgba(255,255,255,0.05)',
          border: mine ? 'none' : '1px solid rgba(255,255,255,0.07)',
          color: mine ? '#06231a' : '#fff',
          fontSize: 13.5, fontWeight: 500, lineHeight: 1.4,
          boxShadow: mine ? `0 6px 14px ${accent}40` : 'none',
          outline: isSelected ? `2px solid ${accent}` : 'none',
          outlineOffset: 2,
          cursor: 'pointer',
        }}
      >
        {msg.reply && <ReplyPreview reply={msg.reply} accent={accent} />}
        {msg.text}
      </div>
    </BubbleShell>
  );
}

// Image bubble with placeholder gradient + grid pattern
function CImageBubble({ msg, accent }) {
  const mine = msg.from === 'me';
  return (
    <BubbleShell mine={mine} who={msg.who} time={msg.time} read={msg.read} reactions={msg.reactions} accent={accent} maxWidth="68%">
      <div style={{
        width: 220, borderRadius: 18, overflow: 'hidden',
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
      }}>
        {/* Image */}
        <div style={{
          height: 160,
          background: `linear-gradient(135deg, oklch(0.55 0.18 ${msg.hue || 145}), oklch(0.30 0.20 ${(msg.hue || 145) + 50}))`,
          position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            background: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0 6px, transparent 6px 18px)',
          }} />
          <span style={{ color: 'rgba(255,255,255,0.45)' }}>{CI.image}</span>
          <span style={{
            position: 'absolute', bottom: 8, left: 10, padding: '2px 8px', borderRadius: 999,
            background: 'rgba(0,0,0,0.55)', color: '#fff',
            fontSize: 10, fontWeight: 700, backdropFilter: 'blur(8px)',
          }}>📷 Photo</span>
        </div>
        {msg.caption && (
          <div style={{ padding: '8px 12px', fontSize: 12, color: '#fff' }}>{msg.caption}</div>
        )}
      </div>
    </BubbleShell>
  );
}

// Location bubble with map placeholder
function CLocationBubble({ msg, accent }) {
  const mine = msg.from === 'me';
  return (
    <BubbleShell mine={mine} who={msg.who} time={msg.time} read={msg.read} reactions={msg.reactions} accent={accent} maxWidth="68%">
      <div style={{
        width: 220, borderRadius: 18, overflow: 'hidden',
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
      }}>
        {/* Map */}
        <div style={{
          height: 130, position: 'relative',
          background: 'linear-gradient(135deg, #1a2e22 0%, #050a08 100%)',
        }}>
          {/* grid */}
          <svg width="220" height="130" viewBox="0 0 220 130" style={{ position: 'absolute', inset: 0 }}>
            <defs>
              <pattern id="mapGrid" width="22" height="22" patternUnits="userSpaceOnUse">
                <path d="M22 0H0V22" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="220" height="130" fill="url(#mapGrid)" />
            {/* Roads */}
            <path d="M0 70 Q 60 50 120 70 T 220 80" stroke="rgba(255,255,255,0.12)" strokeWidth="3" fill="none" />
            <path d="M80 0 Q 100 60 90 130" stroke="rgba(255,255,255,0.10)" strokeWidth="2" fill="none" />
          </svg>
          {/* Pin */}
          <div style={{
            position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -100%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
          }}>
            <div style={{
              padding: '4px 10px', borderRadius: 999,
              background: '#fff', color: '#0a1410',
              fontSize: 10, fontWeight: 800, whiteSpace: 'nowrap',
              boxShadow: '0 4px 12px rgba(0,0,0,0.30)',
              marginBottom: 4,
            }}>📍 {msg.place}</div>
            <div style={{
              width: 14, height: 14, borderRadius: '50%',
              background: accent, border: '3px solid #fff',
              boxShadow: `0 0 0 4px ${accent}55, 0 4px 12px rgba(0,0,0,0.30)`,
            }} />
          </div>
        </div>
        <div style={{ padding: '8px 12px' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{msg.place}</div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{msg.address}</div>
        </div>
      </div>
    </BubbleShell>
  );
}

// Gift bubble (eGift) — supports a 'sealed' state (animated wrapping)
// and an 'opened' state (full reveal w/ amount).
function CGiftBubble({ msg, accent }) {
  const mine = msg.from === 'me';
  // theme presets matching ActionGift templates
  const themes = {
    anniversaire: { from: '#f43f5e', to: '#fb7185', emoji: '🎂', label: 'Anniversaire' },
    mariage:      { from: '#a78bfa', to: '#c4b5fd', emoji: '💍', label: 'Mariage' },
    naissance:    { from: '#60a5fa', to: '#7dd3fc', emoji: '👶', label: 'Naissance' },
    bravo:        { from: '#facc15', to: '#fde68a', emoji: '🎉', label: 'Bravo' },
    merci:        { from: '#4ade80', to: '#a3e635', emoji: '🙏', label: 'Merci' },
    tabaski:      { from: '#f59e0b', to: '#fbbf24', emoji: '🌙', label: 'Tabaski' },
  };
  const tpl = themes[msg.theme || 'anniversaire'] || themes.anniversaire;
  const opened = msg.opened !== false; // default opened

  return (
    <div style={{
      display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start',
      marginBottom: 6, marginTop: 6,
    }}>
      <div style={{ maxWidth: '82%', display: 'flex', flexDirection: 'column', alignItems: mine ? 'flex-end' : 'flex-start', gap: 4 }}>
        {/* The gift card itself */}
        <div style={{
          borderRadius: 22, overflow: 'hidden',
          background: `linear-gradient(135deg, ${tpl.from} 0%, ${tpl.to} 100%)`,
          color: '#0a1410',
          boxShadow: `0 14px 36px ${tpl.from}55, inset 0 1px 0 rgba(255,255,255,0.40)`,
          position: 'relative', width: 250,
        }}>
          {/* Confetti dots overlay */}
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.30, pointerEvents: 'none',
            backgroundImage: 'radial-gradient(circle at 14% 22%, #fff 1.5px, transparent 2px), radial-gradient(circle at 78% 30%, #fff 1px, transparent 1.5px), radial-gradient(circle at 30% 72%, #fff 2px, transparent 2.5px), radial-gradient(circle at 86% 78%, #fff 1.5px, transparent 2px), radial-gradient(circle at 50% 48%, #fff 1px, transparent 1.5px)',
          }} />
          <div style={{
            position: 'absolute', top: -40, right: -40, width: 130, height: 130, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.55) 0%, transparent 70%)',
          }} />

          {/* Sealed state: ribbon + bow + "Ouvrir" CTA */}
          {!opened ? (
            <>
              {/* Vertical ribbon */}
              <div style={{
                position: 'absolute', top: 0, bottom: 0, left: '50%', width: 24, transform: 'translateX(-50%)',
                background: 'rgba(10,20,16,0.18)',
              }} />
              {/* Horizontal ribbon */}
              <div style={{
                position: 'absolute', left: 0, right: 0, top: '50%', height: 24, transform: 'translateY(-50%)',
                background: 'rgba(10,20,16,0.18)',
              }} />
              {/* Bow */}
              <div style={{
                position: 'absolute', top: 'calc(50% - 18px)', left: '50%', transform: 'translateX(-50%)',
                fontSize: 32, lineHeight: 1, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.30))',
              }}>🎀</div>
              <div style={{ padding: '20px 16px 16px', position: 'relative', minHeight: 188, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span style={{
                    padding: '3px 9px', borderRadius: 999,
                    background: 'rgba(10,20,16,0.22)', color: '#0a1410',
                    fontSize: 10, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase', whiteSpace: 'nowrap',
                  }}>● eGift Eyespay</span>
                </div>
                <div style={{ textAlign: 'center', marginTop: 30 }}>
                  <div style={{ fontSize: 12, fontWeight: 800, opacity: 0.7, textTransform: 'uppercase', letterSpacing: 1 }}>De Nick</div>
                  <div style={{ fontSize: 16, fontWeight: 800, marginTop: 4 }}>{msg.to ? `Pour ${msg.to.split(' ')[0]}` : 'Pour toi'}</div>
                </div>
                <div style={{
                  marginTop: 16, padding: '8px 14px', borderRadius: 999,
                  background: '#0a1410', color: '#fff',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6, alignSelf: 'center',
                  fontSize: 12, fontWeight: 800, whiteSpace: 'nowrap',
                }}>
                  <span>Ouvrir le cadeau</span>
                  <Icon d="m9 6 6 6-6 6" size={11} stroke={2.5} />
                </div>
              </div>
            </>
          ) : (
            <div style={{ padding: '16px 16px 14px', position: 'relative' }}>
              {/* Header row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{
                  padding: '3px 9px', borderRadius: 999,
                  background: 'rgba(10,20,16,0.20)', color: '#0a1410',
                  fontSize: 10, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase', whiteSpace: 'nowrap',
                }}>● eGift {tpl.label}</span>
                <div style={{ fontSize: 30, lineHeight: 1, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.20))' }}>
                  {tpl.emoji}
                </div>
              </div>

              {/* Amount */}
              <div style={{ marginTop: 18 }}>
                <div style={{ fontSize: 10, opacity: 0.65, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
                  {mine ? 'Tu as envoyé' : 'Tu as reçu'}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 5, marginTop: 2, whiteSpace: 'nowrap' }}>
                  <span style={{
                    fontSize: 32, fontWeight: 800, letterSpacing: -1.2, lineHeight: 1, whiteSpace: 'nowrap',
                  }}>{msg.amount.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')}</span>
                  <span style={{ fontSize: 12, opacity: 0.65, fontWeight: 700 }}>XOF</span>
                </div>
              </div>

              {/* Personal note */}
              {msg.note && (
                <div style={{
                  marginTop: 12, padding: '8px 10px', borderRadius: 12,
                  background: 'rgba(10,20,16,0.14)',
                  fontSize: 11, fontStyle: 'italic', lineHeight: 1.4,
                }}>"{msg.note}"</div>
              )}

              {/* From → To strip */}
              <div style={{
                marginTop: 12, paddingTop: 10, borderTop: '1px solid rgba(10,20,16,0.18)',
                display: 'flex', alignItems: 'center', gap: 6,
                fontSize: 10, fontWeight: 700,
              }}>
                <span style={{ opacity: 0.55 }}>De</span>
                <span>{mine ? 'Toi' : 'Nick'}</span>
                <span style={{ opacity: 0.40 }}>→</span>
                <span style={{ opacity: 0.55 }}>À</span>
                <span style={{ flex: 1 }}>{mine ? (msg.to ? msg.to.split(' ')[0] : 'Toi') : 'Toi'}</span>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', opacity: 0.55, whiteSpace: 'nowrap' }}>
                  #{msg.ref || 'EYP-G4F2'}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Below-bubble status row */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 5,
          padding: '0 4px', flexDirection: mine ? 'row-reverse' : 'row',
        }}>
          <span style={{ fontSize: 9, color: EYESPAY.textDim, fontWeight: 600 }}>{msg.time}</span>
          {mine && (
            <>
              <span style={{
                width: 4, height: 4, borderRadius: '50%',
                background: opened ? accent : EYESPAY.yellow,
                boxShadow: `0 0 6px ${opened ? accent : EYESPAY.yellow}`,
              }} />
              <span style={{
                fontSize: 9, fontWeight: 700,
                color: opened ? accent : EYESPAY.yellow,
              }}>
                {opened ? `Ouvert ${msg.openedAt || ''}` : 'En attente d\'ouverture'}
              </span>
            </>
          )}
        </div>

        {/* Reactions */}
        <Reactions reactions={msg.reactions} accent={accent} mine={mine} />
      </div>
    </div>
  );
}

// Tontine invitation bubble (Eyespay-specific)
function CTontineBubble({ msg, accent }) {
  const mine = msg.from === 'me';
  return (
    <BubbleShell mine={mine} who={msg.who} time={msg.time} read={msg.read} reactions={msg.reactions} accent={accent} maxWidth="82%">
      <div style={{
        borderRadius: 22, overflow: 'hidden',
        background: 'linear-gradient(135deg, rgba(167,139,250,0.10), rgba(167,139,250,0.02))',
        border: '1px solid rgba(167,139,250,0.35)',
        boxShadow: '0 0 22px rgba(167,139,250,0.12)',
        position: 'relative',
      }}>
        <div style={{
          position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(167,139,250,0.35) 0%, transparent 70%)',
        }} />
        <div style={{ padding: 14, position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
            <div style={{
              width: 22, height: 22, borderRadius: 7,
              background: 'rgba(167,139,250,0.22)', color: '#a78bfa',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{I.users}</div>
            <span style={{ fontSize: 10, fontWeight: 700, color: '#c4b5fd', textTransform: 'uppercase', letterSpacing: 0.8 }}>
              Invitation tontine
            </span>
          </div>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginBottom: 4 }}>{msg.name}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: EYESPAY.textMuted }}>
            <span>{msg.cotis.toLocaleString('fr-FR').replace(/\u202f/g, ' ')} XOF / mois</span>
            <span style={{ width: 3, height: 3, borderRadius: '50%', background: EYESPAY.textDim }} />
            <span>{msg.size} membres</span>
          </div>
          <div style={{ display: 'flex', marginTop: 8 }}>
            {['Adjoua', 'Moussa', 'Awa', 'Yao'].map((n, i) => (
              <div key={n} style={{ marginLeft: i ? -6 : 0, zIndex: 5 - i }}>
                <Avatar name={n} size={22} ring="#1a1230" />
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', borderTop: '1px solid rgba(167,139,250,0.20)' }}>
          <div style={{
            flex: 1, padding: '10px 0', textAlign: 'center',
            fontSize: 12, fontWeight: 700, color: EYESPAY.textSoft,
            borderRight: '1px solid rgba(167,139,250,0.20)',
          }}>Plus tard</div>
          <div style={{
            flex: 1.2, padding: '10px 0', textAlign: 'center',
            fontSize: 12, fontWeight: 800, color: '#fff',
            background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
          }}>Rejoindre</div>
        </div>
      </div>
    </BubbleShell>
  );
}

// Date separator
function CDateSep({ label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 4px 8px' }}>
      <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
      <span style={{
        fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700,
        textTransform: 'uppercase', letterSpacing: 1,
        padding: '3px 9px', borderRadius: 999,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
      }}>{label}</span>
      <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
    </div>
  );
}

// Typing indicator
function CTyping({ name }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginBottom: 6 }}>
      <Avatar name={name} size={26} ring={EYESPAY.bgDeep} />
      <div style={{
        padding: '10px 14px',
        borderRadius: '20px 20px 20px 6px',
        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)',
        display: 'flex', gap: 4,
      }}>
        {[0, 1, 2].map(i => (
          <span key={i} style={{
            width: 5, height: 5, borderRadius: '50%',
            background: 'rgba(255,255,255,0.55)',
            animation: `cv-typing 1.2s ${i * 0.15}s infinite`,
          }} />
        ))}
        <style>{`@keyframes cv-typing { 0%,60%,100% { opacity: 0.3; transform: translateY(0); } 30% { opacity: 1; transform: translateY(-3px); } }`}</style>
      </div>
    </div>
  );
}

// ── Header ──────────────────────────────────────────────────
function ConvHeader({ accent, contact }) {
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 6,
      background: 'rgba(10,26,19,0.92)',
      backdropFilter: 'blur(20px) saturate(160%)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      paddingTop: 54,
    }}>
      <div style={{ padding: '6px 14px 8px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', flexShrink: 0,
        }}>{I.back}</div>
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <Avatar name={contact.n} size={36} ring={EYESPAY.bgDeep} />
          {contact.online && (
            <div style={{
              position: 'absolute', bottom: 0, right: 0,
              width: 11, height: 11, borderRadius: '50%',
              background: accent, border: '2px solid #0a1a13',
            }} />
          )}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, minWidth: 0 }}>
            <span style={{
              fontSize: 14, fontWeight: 800, color: '#fff',
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              minWidth: 0,
            }}>{contact.n}</span>
            <span style={{ color: accent, flexShrink: 0 }}>
              <Icon d="M9 12l2 2 4-4M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" size={12} />
            </span>
          </div>
          <div style={{ fontSize: 10, color: contact.online ? accent : EYESPAY.textMuted, fontWeight: 600 }}>
            {contact.online ? 'En ligne' : `Vu ${contact.lastSeen}`}
          </div>
        </div>
        {[
          <Icon d="M22 17a2 2 0 0 1-2 2c-9 0-17-8-17-17a2 2 0 0 1 2-2h3l2 5-2 1a11 11 0 0 0 6 6l1-2 5 2v5z" size={16} key="p" />,
          <Icon d="M23 7l-7 5 7 5V7zM2 5h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" size={16} key="v" />,
        ].map((ic, i) => (
          <div key={i} style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
            flexShrink: 0,
          }}>{ic}</div>
        ))}
      </div>

      {/* Money strip — quick send/request inline w/ balance hint */}
      <div style={{
        margin: '0 14px 10px', padding: '8px 12px', borderRadius: 14,
        background: `linear-gradient(135deg, ${accent}1f, rgba(74,222,128,0.05))`,
        border: `1px solid ${accent}40`,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div>
          <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>Échangé avec {contact.n.split(' ')[0]}</div>
          <div style={{ fontSize: 12, fontWeight: 800, color: '#fff', marginTop: 1 }}>+ 45 000 XOF · ce mois</div>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{
          padding: '7px 12px', borderRadius: 999,
          background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          color: '#06231a', fontSize: 11, fontWeight: 800,
          display: 'inline-flex', alignItems: 'center', gap: 4,
          boxShadow: `0 4px 12px ${accent}40`,
        }}>{I.send} Envoyer</div>
        <div style={{
          padding: '7px 12px', borderRadius: 999,
          background: 'rgba(250,204,21,0.12)', border: '1px solid rgba(250,204,21,0.35)',
          color: EYESPAY.yellow, fontSize: 11, fontWeight: 800,
          display: 'inline-flex', alignItems: 'center', gap: 4,
        }}>$ Demander</div>
      </div>
    </div>
  );
}

// ── Bottom sheet overlays ───────────────────────────────────
function SheetBackdrop({ onClose, children }) {
  return (
    <>
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0, zIndex: 30,
        background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(2px)',
        animation: 'cv-fade 0.2s ease-out',
      }} />
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        zIndex: 31, animation: 'cv-slide-up 0.28s ease-out',
      }}>
        {children}
      </div>
      <style>{`
        @keyframes cv-fade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes cv-slide-up { from { transform: translateY(100%); } to { transform: translateY(0); } }
      `}</style>
    </>
  );
}

function AttachSheet({ accent, onClose, onPick }) {
  const actions = [
    { id: 'send', l: 'Envoyer', sub: 'à Adjoua', ic: I.send, c: accent },
    { id: 'request', l: 'Demander', sub: 'de l\'argent', ic: <Icon d="M3 7h18v10H3zM3 11h18M8 15h4" />, c: EYESPAY.yellow },
    { id: 'tontine', l: 'Tontine', sub: 'inviter', ic: I.users, c: '#a78bfa' },
    { id: 'qr', l: 'QR Code', sub: 'partager', ic: I.qr, c: EYESPAY.blue },
    { id: 'photo', l: 'Photo', sub: 'caméra', ic: CI.camera, c: EYESPAY.rose },
    { id: 'gallery', l: 'Galerie', sub: 'images', ic: CI.image, c: '#22d3ee' },
    { id: 'location', l: 'Position', sub: 'partager', ic: <Icon d="M12 2a8 8 0 0 1 8 8c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 8-8zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />, c: '#f97316' },
    { id: 'file', l: 'Fichier', sub: 'document', ic: CI.doc, c: EYESPAY.textSoft },
    { id: 'gift', l: 'Cadeau', sub: 'eGift', ic: CI.gift, c: EYESPAY.greenLime },
  ];
  return (
    <SheetBackdrop onClose={onClose}>
      <div style={{
        background: 'linear-gradient(180deg, #0a1a13 0%, #050a08 100%)',
        borderRadius: '24px 24px 0 0',
        border: '1px solid rgba(255,255,255,0.06)', borderBottom: 'none',
        padding: '10px 18px 30px',
      }}>
        {/* handle */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
          <div style={{ width: 38, height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.18)' }} />
        </div>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12, textAlign: 'center' }}>
          Actions rapides
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {actions.map((a, i) => (
            <div key={i}
              onClick={() => { onPick && onPick(a.id); onClose && onClose(); }}
              style={{
              padding: '14px 6px 10px', borderRadius: 18,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
              cursor: 'pointer',
            }}>
              <div style={{
                width: 38, height: 38, borderRadius: 12,
                background: `${a.c}1f`, color: a.c,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: `0 0 14px ${a.c}33`,
              }}>{a.ic}</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#fff' }}>{a.l}</div>
                <div style={{ fontSize: 9, color: EYESPAY.textMuted, marginTop: 1 }}>{a.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SheetBackdrop>
  );
}

function ReactionPicker({ accent, onClose, anchor }) {
  // Floating reaction strip + bottom contextual menu
  const emojis = ['❤️', '🎉', '🙏', '👏', '😂', '🔥', '➕'];
  return (
    <>
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0, zIndex: 30,
        background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(2px)',
      }} />
      {/* Floating strip near tapped message (approx top:380) */}
      <div style={{
        position: 'absolute', left: 16, top: 360, zIndex: 32,
        padding: '8px 10px', borderRadius: 999,
        background: 'rgba(15, 26, 20, 0.95)',
        backdropFilter: 'blur(24px) saturate(160%)',
        border: '1px solid rgba(255,255,255,0.10)',
        boxShadow: '0 12px 30px rgba(0,0,0,0.45)',
        display: 'flex', gap: 6,
        animation: 'cv-pop 0.2s ease-out',
      }}>
        {emojis.map((e, i) => (
          <div key={i} style={{
            width: 34, height: 34, borderRadius: '50%',
            background: i === 1 ? `${accent}26` : 'transparent',
            border: i === 1 ? `1px solid ${accent}66` : '1px solid transparent',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, cursor: 'pointer',
          }}>{e === '➕' ? <span style={{ color: EYESPAY.textSoft, fontSize: 16 }}>＋</span> : e}</div>
        ))}
        <style>{`@keyframes cv-pop { from { transform: scale(0.6); opacity: 0; } to { transform: scale(1); opacity: 1; } }`}</style>
      </div>

      {/* Bottom contextual menu */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 31,
        animation: 'cv-slide-up 0.28s ease-out',
      }}>
        <div style={{
          background: 'linear-gradient(180deg, #0a1a13 0%, #050a08 100%)',
          borderRadius: '24px 24px 0 0',
          border: '1px solid rgba(255,255,255,0.06)', borderBottom: 'none',
          padding: '10px 16px 30px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
            <div style={{ width: 38, height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.18)' }} />
          </div>
          {[
            { l: 'Répondre', ic: CI.reply, c: '#fff' },
            { l: 'Renvoyer', ic: CI.forward, c: '#fff' },
            { l: 'Épingler', ic: CI.pin, c: accent },
            { l: 'Copier le texte', ic: CI.copy, c: '#fff' },
            { l: 'Marquer comme important', ic: CI.star, c: EYESPAY.yellow },
            { l: 'Supprimer', ic: CI.trash, c: EYESPAY.rose },
          ].map((it, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '11px 4px',
              borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.04)',
              cursor: 'pointer',
            }}>
              <span style={{ color: it.c, width: 18 }}>{it.ic}</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: it.c }}>{it.l}</span>
              <div style={{ flex: 1 }} />
              <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ── Input bar ────────────────────────────────────────────────
function ConvInputBar({ accent, onAttach, replyTo, onClearReply }) {
  return (
    <div style={{
      padding: replyTo ? '6px 14px 24px' : '10px 14px 24px',
      background: 'rgba(10,26,19,0.92)',
      backdropFilter: 'blur(20px) saturate(160%)',
      borderTop: '1px solid rgba(255,255,255,0.06)',
    }}>
      {/* Reply preview */}
      {replyTo && (
        <div style={{
          display: 'flex', gap: 10, alignItems: 'center',
          padding: '6px 10px', borderRadius: 10, marginBottom: 6,
          background: 'rgba(255,255,255,0.04)',
          borderLeft: `3px solid ${accent}`,
        }}>
          <span style={{ color: accent, flexShrink: 0 }}>{CI.reply}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: accent }}>Réponse à {replyTo.who}</div>
            <div style={{
              fontSize: 11, color: 'rgba(255,255,255,0.65)',
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>{replyTo.text}</div>
          </div>
          <div onClick={onClearReply} style={{
            width: 22, height: 22, borderRadius: '50%',
            background: 'rgba(255,255,255,0.08)', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', flexShrink: 0,
          }}>
            <Icon d="M6 6 18 18M18 6 6 18" size={11} />
          </div>
        </div>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div onClick={onAttach} style={{
          width: 40, height: 40, borderRadius: 14,
          background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          color: '#06231a',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 4px 12px ${accent}40`,
          flexShrink: 0, cursor: 'pointer',
        }}>{I.plus}</div>
        <div style={{
          flex: 1, display: 'flex', alignItems: 'center', gap: 8,
          padding: '8px 14px', borderRadius: 999,
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
        }}>
          <span style={{ flex: 1, color: EYESPAY.textMuted, fontSize: 13 }}>
            {replyTo ? 'Tape ta réponse…' : 'Message…'}
          </span>
          <span style={{ color: EYESPAY.textSoft }}>
            <Icon d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" size={18} />
          </span>
        </div>
        <div style={{
          width: 40, height: 40, borderRadius: 14,
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
          color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <Icon d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM19 11a7 7 0 0 1-14 0M12 18v3M9 21h6" size={16} />
        </div>
      </div>
    </div>
  );
}

// ── Main conversation ───────────────────────────────────────
function ConversationV3Plus({ tweaks }) {
  const {
    accent = EYESPAY.greenBright,
    sheet = 'none', // none | attach | react
    showPinned = true,
    showReply = false,
  } = tweaks;

  const contact = { n: 'Adjoua Kouamé', online: true, lastSeen: 'il y a 5 min' };
  const pinned = { who: contact.n, text: "On se voit à 19h chez Coumba Café — apporte le cadeau 🎁" };

  const messages = [
    { type: 'date', label: 'Hier' },
    { type: 'text', from: 'other', who: contact.n, text: 'Salut Nick ! Tu es dispo ce soir pour mon anniversaire ?', time: '18:42', read: true,
      reactions: [{ emoji: '🎉', count: 1, mine: true }] },
    { type: 'text', from: 'me', text: 'Yes ! Tu veux faire quoi ?', time: '18:44', read: true },
    { type: 'image', from: 'other', who: contact.n, caption: 'Coumba Café — la déco est prête', time: '18:50', read: true, hue: 30 },
    { type: 'location', from: 'other', who: contact.n,
      place: 'Coumba Café', address: 'Plateau, Abidjan · 0.8 km', time: '18:51', read: true },
    { type: 'text', from: 'me', text: 'Trop bien 🥳 J\'arrive à 19h', time: '18:52', read: true,
      reply: { who: contact.n, text: 'Coumba Café — Plateau' } },

    { type: 'date', label: "Aujourd'hui · 09:00" },
    { type: 'request', from: 'other', who: contact.n, amount: 30000, note: 'Pour la cagnotte resto', time: '09:01', status: 'confirmed' },
    { type: 'payment_sent', from: 'me', amount: 30000, note: 'Joyeux anniv 🎉', ref: 'EYP-7F2A91D', time: '09:02',
      reactions: [{ emoji: '❤️', count: 2 }, { emoji: '🎉', count: 1, mine: true }] },
    { type: 'gift', from: 'me', theme: 'anniversaire', amount: 10000,
      note: 'Joyeux anniv ma sœur ! Profite bien 🎉', ref: 'EYP-G4F2A19', to: contact.n,
      opened: true, openedAt: '09:08', time: '09:05',
      reactions: [{ emoji: '😍', count: 1 }, { emoji: '🎁', count: 1, mine: true }] },
    { type: 'gift', from: 'me', theme: 'merci', amount: 5000,
      to: contact.n, opened: false, time: '09:14' },
    { type: 'tontine', from: 'me', name: 'Sortie de fin d\'année', cotis: 5000, size: 6, time: '09:18' },
    { type: 'text', from: 'other', who: contact.n, text: 'Merci beaucoup ❤️ À ce soir !', time: '09:12', read: false,
      reactions: [{ emoji: '🙏', count: 1, mine: true }] },
    { type: 'typing', who: contact.n },
  ];

  return (
    <div style={{
      width: 390, position: 'relative',
      background: EYESPAY.bgDeep, fontFamily: 'Inter, system-ui, sans-serif',
      color: EYESPAY.text,
    }}>
      <ConvHeader accent={accent} contact={contact} />

      {showPinned && <PinnedBanner accent={accent} msg={pinned} />}

      {/* Background dot pattern */}
      <div style={{
        position: 'absolute', inset: 0, top: 180,
        opacity: 0.04, pointerEvents: 'none',
        backgroundImage: `radial-gradient(${accent} 1px, transparent 1px)`,
        backgroundSize: '24px 24px',
      }} />

      {/* Thread */}
      <div style={{ padding: '14px 16px 100px', position: 'relative' }}>
        {messages.map((m, i) => {
          if (m.type === 'date') return <CDateSep key={i} label={m.label} />;
          if (m.type === 'text') return <CTextBubble key={i} msg={m} accent={accent} isSelected={sheet === 'react' && i === 8} />;
          if (m.type === 'image') return <CImageBubble key={i} msg={m} accent={accent} />;
          if (m.type === 'location') return <CLocationBubble key={i} msg={m} accent={accent} />;
          if (m.type === 'tontine') return <CTontineBubble key={i} msg={m} accent={accent} />;
          if (m.type === 'gift') return <CGiftBubble key={i} msg={m} accent={accent} />;
          if (m.type === 'payment_sent' || m.type === 'payment_received') return <PaymentBubble key={i} msg={{ ...m, kind: m.type }} accent={accent} />;
          if (m.type === 'request') return <RequestBubble key={i} msg={m} accent={accent} />;
          if (m.type === 'typing') return <CTyping key={i} name={m.who} />;
          return null;
        })}
      </div>
    </div>
  );
}

Object.assign(window, {
  ConversationV3Plus, AttachSheet, ReactionPicker, ConvInputBar,
});
