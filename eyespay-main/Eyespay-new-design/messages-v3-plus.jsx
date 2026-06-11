// Eyespay — Messages V3 Plus
// Two screens (switchable via tweak):
//   - inbox : conversation list with stories row, quick chips, unread emphasis
//   - chat  : detail view with payment & request bubbles, action grid
// Keeps Eyespay vocab: paiement envoyé/reçu, demande d'argent, escrow tags.

// ── Small icon helpers specific to messages ──────────────────
const MI = {
  edit:   <Icon d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />,
  check2: <Icon d="m6 12 4 4 12-14M2 12l4 4" />,
  check:  <Icon d="m5 12 5 5 9-12" />,
  mic:    <Icon d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM19 11a7 7 0 0 1-14 0M12 18v3M9 21h6" />,
  smile:  <Icon d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />,
  phone:  <Icon d="M22 17a2 2 0 0 1-2 2c-9 0-17-8-17-17a2 2 0 0 1 2-2h3l2 5-2 1a11 11 0 0 0 6 6l1-2 5 2v5z" />,
  video:  <Icon d="M23 7l-7 5 7 5V7zM2 5h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />,
  request:<Icon d="M3 7h18v10H3zM3 11h18M8 15h4" />,
  copy:   <Icon d="M8 4h11a2 2 0 0 1 2 2v11M4 8v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z" />,
  loc:    <Icon d="M12 2a8 8 0 0 1 8 8c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 8-8zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />,
};

// ── INBOX HEADER ─────────────────────────────────────────────
function MessagesHeader({ accent, heroStyle, unread }) {
  return (
    <div style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 220,
        background: heroStyle === 'minimal'
          ? '#0a1a13'
          : `linear-gradient(180deg, ${EYESPAY.greenMid} 0%, #0d4a2e 100%)`,
        overflow: 'hidden',
      }}>
        <HeroTopo accent={accent} style={heroStyle} />
        <svg width="390" height="40" viewBox="0 0 390 40" style={{ position: 'absolute', bottom: -1, left: 0 }}>
          <path d="M0 40 Q 195 0 390 40 L 390 40 L 0 40 Z" fill={EYESPAY.bgDeep} />
        </svg>
      </div>

      {/* Top bar */}
      <div style={{
        position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '56px 22px 0', color: '#fff',
      }}>
        <div>
          <div style={{ fontSize: 11, opacity: 0.7, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.6 }}>Bonjour</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 }}>
            <span style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.6 }}>Messages</span>
            {unread > 0 && (
              <span style={{
                padding: '3px 9px', borderRadius: 999,
                background: EYESPAY.yellow, color: '#3a2308',
                fontSize: 11, fontWeight: 800,
              }}>{unread}</span>
            )}
          </div>
        </div>
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{MI.edit}</div>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', padding: '22px 22px 0' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '12px 14px', borderRadius: 16,
          background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.15)',
          backdropFilter: 'blur(12px)',
        }}>
          <span style={{ color: 'rgba(255,255,255,0.55)' }}>{I.search}</span>
          <span style={{ flex: 1, color: 'rgba(255,255,255,0.55)', fontSize: 13 }}>
            Rechercher une conversation…
          </span>
        </div>
      </div>

      <div style={{ height: 22 }} />
    </div>
  );
}

// ── Stories row (quick contacts with $ ring for unread) ──────
function StoriesRow({ accent, items }) {
  return (
    <div className="h-scroll" style={{
      padding: '0 22px 6px', display: 'flex', gap: 14, overflowX: 'auto',
      scrollSnapType: 'x mandatory',
    }}>
      {items.map((c, i) => (
        <div key={i} style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
          flexShrink: 0, position: 'relative', scrollSnapAlign: 'start',
        }}>
          {/* outer ring for unread */}
          <div style={{
            position: 'relative',
            padding: c.unread ? 2 : 0,
            background: c.unread
              ? `conic-gradient(from 0deg, ${EYESPAY.greenBright}, ${EYESPAY.yellow}, ${EYESPAY.greenBright})`
              : 'transparent',
            borderRadius: '50%',
          }}>
            <div style={{
              padding: 2, borderRadius: '50%',
              background: c.unread ? EYESPAY.bgDeep : 'transparent',
            }}>
              <Avatar name={c.n} size={48} ring={EYESPAY.bgDeep} />
            </div>
            {c.online && (
              <div style={{
                position: 'absolute', bottom: 2, right: 2,
                width: 12, height: 12, borderRadius: '50%',
                background: accent, border: `2px solid ${EYESPAY.bgDeep}`,
                boxShadow: `0 0 6px ${accent}`,
              }} />
            )}
            {c.pay && (
              <div style={{
                position: 'absolute', top: -4, right: -4,
                width: 20, height: 20, borderRadius: '50%',
                background: EYESPAY.yellow, color: '#3a2308',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 800, border: `2px solid ${EYESPAY.bgDeep}`,
              }}>$</div>
            )}
          </div>
          <span style={{ fontSize: 10, color: EYESPAY.textSoft, fontWeight: 600, maxWidth: 60, textAlign: 'center', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {c.n.split(' ')[0]}
          </span>
        </div>
      ))}
    </div>
  );
}

// ── Last-message preview (payment / request / text) ─────────
function MsgPreview({ msg, accent }) {
  if (msg.kind === 'payment_received') return (
    <span style={{ fontSize: 11, fontWeight: 600, color: accent }}>
      ↘ Reçu +{msg.amount.toLocaleString('fr-FR').replace(/\u202f/g, ' ')} XOF
    </span>
  );
  if (msg.kind === 'payment_sent') return (
    <span style={{ fontSize: 11, fontWeight: 600, color: EYESPAY.rose }}>
      ↗ Envoyé -{msg.amount.toLocaleString('fr-FR').replace(/\u202f/g, ' ')} XOF
    </span>
  );
  if (msg.kind === 'request') return (
    <span style={{ fontSize: 11, fontWeight: 600, color: EYESPAY.yellow }}>
      ⊞ Demande {msg.amount.toLocaleString('fr-FR').replace(/\u202f/g, ' ')} XOF
    </span>
  );
  if (msg.kind === 'voice') return (
    <span style={{ fontSize: 11, color: EYESPAY.textMuted, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      <Icon d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" size={10} /> Vocal · {msg.dur}
    </span>
  );
  return (
    <span style={{ fontSize: 11, color: EYESPAY.textSoft, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'block' }}>
      {msg.mine && '✓ '}{msg.text}
    </span>
  );
}

// ── Inbox conversation list ──────────────────────────────────
function ConversationList({ accent, items }) {
  return (
    <div style={{ padding: '0 14px', display: 'flex', flexDirection: 'column', gap: 4 }}>
      {items.map((c, i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '12px 12px', borderRadius: 18,
          background: c.unread ? `${accent}0d` : 'transparent',
          border: c.unread ? `1px solid ${accent}22` : '1px solid transparent',
          cursor: 'pointer',
        }}>
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <Avatar name={c.n} size={48} ring={c.unread ? `${accent}66` : EYESPAY.bgDeep} />
            {c.online && (
              <div style={{
                position: 'absolute', bottom: 1, right: 1,
                width: 12, height: 12, borderRadius: '50%',
                background: accent, border: `2px solid ${EYESPAY.bgDeep}`,
              }} />
            )}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 3 }}>
              <span style={{
                fontSize: 14, fontWeight: c.unread ? 800 : 600,
                color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>{c.n}</span>
              <span style={{
                fontSize: 10, fontWeight: c.unread ? 700 : 500,
                color: c.unread ? accent : EYESPAY.textMuted, flexShrink: 0, marginLeft: 8,
              }}>{c.time}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <MsgPreview msg={c.last} accent={accent} />
              </div>
              {c.unread > 0 && (
                <div style={{
                  minWidth: 20, height: 20, padding: '0 6px', borderRadius: 999,
                  background: accent, color: '#06231a',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 10, fontWeight: 800, flexShrink: 0,
                }}>{c.unread}</div>
              )}
              {c.pinned && !c.unread && (
                <Icon d="M12 17v5M5 9h14M9 9V3h6v6M7 9h10l-1 8H8z" size={11} style={{ color: EYESPAY.textDim }} />
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Inbox screen ─────────────────────────────────────────────
function MessagesInbox({ accent, heroStyle }) {
  const stories = [
    { n: 'Adjoua Kouamé', unread: true, online: true, pay: true },
    { n: 'Moussa Traoré', unread: true, online: true },
    { n: 'Fatou Diallo', unread: false, online: true },
    { n: 'Yao N', unread: false, online: false },
    { n: 'Awa Bamba', unread: true, online: false },
    { n: 'Tontine Famille', unread: false, online: false },
    { n: 'Marché Akwaba', unread: false, online: true, pay: true },
  ];
  const conversations = [
    { n: 'Adjoua Kouamé', time: '09:14', unread: 2, pinned: true, online: true,
      last: { kind: 'payment_received', amount: 15000 } },
    { n: 'Moussa Traoré', time: '08:42', unread: 1, online: true,
      last: { kind: 'request', amount: 30000 } },
    { n: 'Awa Bamba', time: 'Hier', unread: 3,
      last: { kind: 'text', text: 'Merci beaucoup ! Je viens dimanche 💕' } },
    { n: 'Fatou Diallo', time: 'Hier', online: true,
      last: { kind: 'voice', dur: '0:24' } },
    { n: 'Marché Akwaba', time: 'Lun', online: true,
      last: { kind: 'payment_sent', amount: 7500 } },
    { n: 'Yao N', time: 'Lun',
      last: { kind: 'text', text: 'À demain alors !', mine: true } },
    { n: 'Tontine Famille', time: '24 mai',
      last: { kind: 'text', text: 'Prochain versement dans 4 jours' } },
    { n: 'Coumba Café', time: '22 mai',
      last: { kind: 'payment_sent', amount: 4200 } },
  ];
  const totalUnread = conversations.reduce((s, c) => s + (c.unread || 0), 0);

  return (
    <div style={{
      width: 390, minHeight: 1100,
      background: EYESPAY.bgDeep, fontFamily: 'Inter, system-ui, sans-serif',
      color: EYESPAY.text,
    }}>
      <MessagesHeader accent={accent} heroStyle={heroStyle} unread={totalUnread} />

      {/* Stories row */}
      <div style={{ marginBottom: 8 }}>
        <div style={{
          padding: '0 22px 10px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Discussions actives
          </span>
          <span style={{ fontSize: 11, color: accent, fontWeight: 700 }}>Tout →</span>
        </div>
        <StoriesRow accent={accent} items={stories} />
      </div>

      {/* Filter chips */}
      <div style={{ padding: '8px 22px 14px', display: 'flex', gap: 6 }}>
        {[
          { l: 'Toutes', active: true },
          { l: 'Non lues', count: totalUnread },
          { l: 'Paiements' },
          { l: 'Demandes', count: 1 },
        ].map((f, i) => (
          <div key={i} style={{
            display: 'inline-flex', alignItems: 'center', gap: 4,
            padding: '5px 11px', borderRadius: 999,
            background: f.active ? `${accent}22` : 'rgba(255,255,255,0.04)',
            border: f.active ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.08)',
            color: f.active ? '#fff' : EYESPAY.textSoft,
            fontSize: 11, fontWeight: 700,
            cursor: 'pointer',
          }}>
            <span>{f.l}</span>
            {f.count && (
              <span style={{
                minWidth: 14, height: 14, padding: '0 4px', borderRadius: 999,
                background: f.active ? accent : EYESPAY.yellow,
                color: f.active ? '#06231a' : '#3a2308',
                fontSize: 9, fontWeight: 800,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              }}>{f.count}</span>
            )}
          </div>
        ))}
      </div>

      {/* Section label */}
      <div style={{
        padding: '0 22px 8px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <span style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
          Tes conversations
        </span>
        <span style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600 }}>{conversations.length}</span>
      </div>

      <ConversationList accent={accent} items={conversations} />

      {/* Invite banner */}
      <div style={{
        margin: '26px 22px 0',
        padding: 14, borderRadius: 18,
        background: `linear-gradient(135deg, ${accent}1f, rgba(74,222,128,0.04))`,
        border: `1px solid ${accent}40`,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: 12,
          background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          color: '#06231a',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 6px 16px ${accent}55`,
          flexShrink: 0,
        }}>{I.users}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Inviter tes proches</div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 1 }}>+ 500 XOF par ami qui s'inscrit</div>
        </div>
        <div style={{
          padding: '6px 12px', borderRadius: 999,
          background: '#fff', color: '#06231a',
          fontSize: 11, fontWeight: 800,
        }}>Inviter</div>
      </div>

      <div style={{ height: 100 }} />
    </div>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  CHAT DETAIL VIEW                                            ║
// ╚══════════════════════════════════════════════════════════════╝

// Text bubble
function TextBubble({ msg, accent }) {
  const mine = msg.from === 'me';
  return (
    <div style={{
      display: 'flex', flexDirection: mine ? 'row-reverse' : 'row',
      alignItems: 'flex-end', gap: 8, marginBottom: 4,
    }}>
      {!mine && <Avatar name={msg.who || 'A'} size={26} ring={EYESPAY.bgDeep} />}
      <div style={{
        maxWidth: '74%',
        display: 'flex', flexDirection: 'column', alignItems: mine ? 'flex-end' : 'flex-start',
        gap: 3,
      }}>
        <div style={{
          padding: '9px 14px',
          borderRadius: mine ? '20px 20px 6px 20px' : '20px 20px 20px 6px',
          background: mine
            ? `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`
            : 'rgba(255,255,255,0.05)',
          border: mine ? 'none' : '1px solid rgba(255,255,255,0.07)',
          color: mine ? '#06231a' : '#fff',
          fontSize: 13.5, fontWeight: 500, lineHeight: 1.4,
          boxShadow: mine ? `0 6px 14px ${accent}40` : 'none',
        }}>{msg.text}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '0 4px' }}>
          <span style={{ fontSize: 9, color: EYESPAY.textDim, fontWeight: 600 }}>{msg.time}</span>
          {mine && (
            <span style={{ color: msg.read ? accent : EYESPAY.textDim }}>
              {msg.read ? MI.check2 : MI.check}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// Voice bubble
function VoiceBubble({ msg, accent }) {
  const mine = msg.from === 'me';
  // Random-ish bars
  const bars = [4, 8, 12, 9, 14, 6, 10, 16, 11, 7, 13, 5, 9, 12, 8, 6];
  return (
    <div style={{
      display: 'flex', flexDirection: mine ? 'row-reverse' : 'row',
      alignItems: 'flex-end', gap: 8, marginBottom: 4,
    }}>
      {!mine && <Avatar name={msg.who || 'A'} size={26} ring={EYESPAY.bgDeep} />}
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: mine ? 'flex-end' : 'flex-start', gap: 3,
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '9px 14px',
          borderRadius: mine ? '20px 20px 6px 20px' : '20px 20px 20px 6px',
          background: mine
            ? `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`
            : 'rgba(255,255,255,0.05)',
          border: mine ? 'none' : '1px solid rgba(255,255,255,0.07)',
          color: mine ? '#06231a' : '#fff',
          minWidth: 180,
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: '50%',
            background: mine ? 'rgba(6,35,26,0.20)' : 'rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon d="M5 4 18 12 5 20z" size={11} style={{ marginLeft: 1 }} />
          </div>
          <div style={{
            flex: 1, display: 'flex', alignItems: 'center', gap: 2, height: 22,
          }}>
            {bars.map((h, i) => (
              <div key={i} style={{
                width: 2, height: h, borderRadius: 999,
                background: mine ? 'rgba(6,35,26,0.55)' : 'rgba(255,255,255,0.45)',
                opacity: i < 5 ? 1 : 0.6,
              }} />
            ))}
          </div>
          <span style={{ fontSize: 11, fontWeight: 700, opacity: 0.7 }}>{msg.dur}</span>
        </div>
        <span style={{ fontSize: 9, color: EYESPAY.textDim, fontWeight: 600, padding: '0 4px' }}>{msg.time}</span>
      </div>
    </div>
  );
}

// Payment bubble — sent or received
function PaymentBubble({ msg, accent }) {
  const mine = msg.from === 'me';
  const sent = msg.kind === 'payment_sent';
  const color = sent ? EYESPAY.rose : accent;
  return (
    <div style={{
      display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start',
      marginBottom: 6, marginTop: 6,
    }}>
      <div style={{ maxWidth: '80%', display: 'flex', flexDirection: 'column', alignItems: mine ? 'flex-end' : 'flex-start', gap: 4 }}>
        <div style={{
          padding: 14, borderRadius: 20,
          background: 'linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))',
          border: `1px solid ${color}40`,
          boxShadow: `0 0 24px ${color}1f`,
          position: 'relative', overflow: 'hidden',
        }}>
          {/* glow */}
          <div style={{
            position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%',
            background: `radial-gradient(circle, ${color}33 0%, transparent 70%)`,
          }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8, position: 'relative' }}>
            <div style={{
              width: 22, height: 22, borderRadius: 7,
              background: `${color}26`, color,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {sent ? I.arrowUR : I.arrowDL}
            </div>
            <span style={{ fontSize: 10, fontWeight: 700, color, textTransform: 'uppercase', letterSpacing: 0.8 }}>
              {sent ? 'Paiement envoyé' : 'Paiement reçu'}
            </span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#fff', letterSpacing: -0.6, lineHeight: 1, position: 'relative' }}>
            {sent ? '-' : '+'}{msg.amount.toLocaleString('fr-FR').replace(/\u202f/g, ' ')}
            <span style={{ fontSize: 11, opacity: 0.55, fontWeight: 700, marginLeft: 4 }}>XOF</span>
          </div>
          {msg.note && (
            <div style={{ fontSize: 11, color: EYESPAY.textSoft, marginTop: 6, fontStyle: 'italic', position: 'relative' }}>
              "{msg.note}"
            </div>
          )}
          <div style={{
            marginTop: 10, paddingTop: 8, borderTop: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 9, color: EYESPAY.textMuted, fontFamily: 'JetBrains Mono, monospace' }}>
              <span>Réf · {msg.ref}</span>
              <span style={{ color: EYESPAY.textDim }}>{MI.copy}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: accent, boxShadow: `0 0 6px ${accent}` }} />
              <span style={{ fontSize: 9, fontWeight: 700, color: accent }}>Confirmé</span>
            </div>
          </div>
        </div>
        <span style={{ fontSize: 9, color: EYESPAY.textDim, fontWeight: 600, padding: '0 4px' }}>{msg.time}</span>
      </div>
    </div>
  );
}

// Request bubble — accept/decline if not mine
function RequestBubble({ msg, accent }) {
  const mine = msg.from === 'me';
  return (
    <div style={{
      display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start',
      marginBottom: 6, marginTop: 6,
    }}>
      <div style={{ maxWidth: '82%', display: 'flex', flexDirection: 'column', alignItems: mine ? 'flex-end' : 'flex-start', gap: 4 }}>
        <div style={{
          borderRadius: 22, overflow: 'hidden',
          background: 'linear-gradient(135deg, rgba(250,204,21,0.10), rgba(250,204,21,0.02))',
          border: '1px solid rgba(250,204,21,0.35)',
          boxShadow: '0 0 22px rgba(250,204,21,0.10)',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute', top: -20, right: -20, width: 90, height: 90, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(250,204,21,0.30) 0%, transparent 70%)',
          }} />
          <div style={{ padding: '14px 16px 10px', position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
              <div style={{
                width: 22, height: 22, borderRadius: 7,
                background: 'rgba(250,204,21,0.20)', color: EYESPAY.yellow,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{MI.request}</div>
              <span style={{ fontSize: 10, fontWeight: 700, color: EYESPAY.yellow, textTransform: 'uppercase', letterSpacing: 0.8 }}>
                Demande d'argent
              </span>
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: -0.6, lineHeight: 1 }}>
              {msg.amount.toLocaleString('fr-FR').replace(/\u202f/g, ' ')}
              <span style={{ fontSize: 12, opacity: 0.55, fontWeight: 700, marginLeft: 4 }}>XOF</span>
            </div>
            {msg.note && (
              <div style={{ fontSize: 12, color: EYESPAY.textSoft, marginTop: 6, fontStyle: 'italic' }}>
                "{msg.note}"
              </div>
            )}
            {msg.status === 'confirmed' && (
              <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 5 }}>
                <span style={{ color: accent }}>{MI.check2}</span>
                <span style={{ fontSize: 10, fontWeight: 700, color: accent }}>Payé</span>
              </div>
            )}
          </div>
          {!mine && msg.status !== 'confirmed' && (
            <div style={{ display: 'flex', borderTop: '1px solid rgba(250,204,21,0.20)' }}>
              <div style={{
                flex: 1, padding: '10px 0', textAlign: 'center',
                fontSize: 12, fontWeight: 700, color: EYESPAY.textSoft,
                borderRight: '1px solid rgba(250,204,21,0.20)',
              }}>Refuser</div>
              <div style={{
                flex: 1.4, padding: '10px 0', textAlign: 'center',
                fontSize: 12, fontWeight: 800, color: EYESPAY.yellow,
                background: 'rgba(250,204,21,0.10)',
              }}>Payer {msg.amount.toLocaleString('fr-FR').replace(/\u202f/g, ' ')}</div>
            </div>
          )}
        </div>
        <span style={{ fontSize: 9, color: EYESPAY.textDim, fontWeight: 600, padding: '0 4px' }}>{msg.time}</span>
      </div>
    </div>
  );
}

// Date separator
function DateSep({ label }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      padding: '12px 4px 8px',
    }}>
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
function TypingIndicator({ name }) {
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
            background: 'rgba(255,255,255,0.5)',
            animation: `eyp-typing 1.2s ${i * 0.15}s infinite`,
          }} />
        ))}
        <style>{`@keyframes eyp-typing { 0%,60%,100% { opacity: 0.3; transform: translateY(0); } 30% { opacity: 1; transform: translateY(-3px); } }`}</style>
      </div>
    </div>
  );
}

// Chat header (compact — no big aurora, but tinted top)
function ChatHeader({ accent, contact }) {
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 6,
      background: 'rgba(10,26,19,0.92)',
      backdropFilter: 'blur(20px) saturate(160%)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      paddingTop: 54,
    }}>
      {/* Top row */}
      <div style={{
        padding: '6px 14px 8px', display: 'flex', alignItems: 'center', gap: 10,
      }}>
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
              background: accent, border: `2px solid #0a1a13`,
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
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
        }}>{MI.phone}</div>
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
        }}>{MI.video}</div>
      </div>

      {/* Quick action bar */}
      <div style={{
        padding: '4px 14px 10px', display: 'flex', gap: 8,
      }}>
        <div style={{
          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          padding: '8px 0', borderRadius: 12,
          background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          color: '#06231a', fontSize: 12, fontWeight: 800,
          boxShadow: `0 4px 12px ${accent}40`,
        }}>{I.send} Envoyer</div>
        <div style={{
          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          padding: '8px 0', borderRadius: 12,
          background: 'rgba(250,204,21,0.10)', border: '1px solid rgba(250,204,21,0.30)',
          color: EYESPAY.yellow, fontSize: 12, fontWeight: 800,
        }}>{MI.request} Demander</div>
      </div>
    </div>
  );
}

// Chat input bar — rendered by the host OUTSIDE the scroll container so it
// stays pinned to the bottom of the iPhone viewport regardless of scroll.
function ChatInputBar({ accent }) {
  return (
    <div style={{
      padding: '10px 14px 24px',
      background: 'rgba(10,26,19,0.92)',
      backdropFilter: 'blur(20px) saturate(160%)',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      display: 'flex', alignItems: 'center', gap: 8,
    }}>
      <div style={{
        width: 40, height: 40, borderRadius: 14,
        background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
        color: '#06231a',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: `0 4px 12px ${accent}40`,
        flexShrink: 0,
      }}>{I.plus}</div>
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', gap: 8,
        padding: '8px 14px', borderRadius: 999,
        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
      }}>
        <span style={{ flex: 1, color: EYESPAY.textMuted, fontSize: 13 }}>Message…</span>
        <span style={{ color: EYESPAY.textSoft }}>{MI.smile}</span>
      </div>
      <div style={{
        width: 40, height: 40, borderRadius: 14,
        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
        color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>{MI.mic}</div>
    </div>
  );
}

// Chat thread
function ChatThread({ accent }) {
  const contact = { n: 'Adjoua Kouamé', online: true, lastSeen: 'il y a 5 min' };
  const messages = [
    { type: 'date', label: 'Hier' },
    { type: 'text', from: 'other', who: contact.n, text: 'Salut Nick ! Tu es dispo ce soir ?', time: '18:42', read: true },
    { type: 'text', from: 'me', text: 'Yes ! Tu veux faire quoi ?', time: '18:44', read: true },
    { type: 'text', from: 'other', who: contact.n, text: 'J\'organise un petit dîner pour mon anniversaire 🎂', time: '18:45', read: true },
    { type: 'date', label: "Aujourd'hui · 09:00" },
    { type: 'request', from: 'other', who: contact.n, amount: 30000, note: 'Pour la cagnotte resto', time: '09:01', status: 'confirmed' },
    { type: 'payment_sent', from: 'me', amount: 30000, note: 'Joyeux anniv 🎉', ref: 'EYP-7F2A91D', time: '09:02' },
    { type: 'text', from: 'other', who: contact.n, text: 'Merci beaucoup ❤️ À ce soir 19h chez Coumba !', time: '09:04', read: true },
    { type: 'voice', from: 'me', dur: '0:18', time: '09:06' },
    { type: 'text', from: 'other', who: contact.n, text: 'Parfait. Hâte 🥳', time: '09:08', read: false },
    { type: 'typing', who: contact.n },
  ];

  return (
    <div style={{
      width: 390, position: 'relative',
      background: EYESPAY.bgDeep, fontFamily: 'Inter, system-ui, sans-serif',
      color: EYESPAY.text,
    }}>
      <ChatHeader accent={accent} contact={contact} />

      {/* Background pattern */}
      <div style={{
        position: 'absolute', inset: 0, top: 160,
        opacity: 0.04, pointerEvents: 'none',
        backgroundImage: `radial-gradient(${accent} 1px, transparent 1px)`,
        backgroundSize: '24px 24px',
      }} />

      {/* Thread — bottom padding leaves room for the fixed input bar (~80px) */}
      <div style={{ padding: '14px 16px 100px', position: 'relative' }}>
        {messages.map((m, i) => {
          if (m.type === 'date') return <DateSep key={i} label={m.label} />;
          if (m.type === 'text') return <TextBubble key={i} msg={m} accent={accent} />;
          if (m.type === 'voice') return <VoiceBubble key={i} msg={m} accent={accent} />;
          if (m.type === 'payment_sent' || m.type === 'payment_received') return <PaymentBubble key={i} msg={{ ...m, kind: m.type }} accent={accent} />;
          if (m.type === 'request') return <RequestBubble key={i} msg={m} accent={accent} />;
          if (m.type === 'typing') return <TypingIndicator key={i} name={m.who} />;
          return null;
        })}
      </div>
    </div>
  );
}

// ── Main composition ──────────────────────────────────────────
function MessagesV3Plus({ tweaks }) {
  const {
    accent = EYESPAY.greenBright,
    heroStyle = 'topo',
    view = 'inbox', // inbox | chat
  } = tweaks;

  return view === 'chat'
    ? <ChatThread accent={accent} />
    : <MessagesInbox accent={accent} heroStyle={heroStyle} />;
}

Object.assign(window, { MessagesV3Plus, ChatInputBar });
