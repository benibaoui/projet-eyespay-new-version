import React from 'react'
import { EYESPAY, Icon, I, Avatar } from '../../shared/index.jsx'
import { PaymentBubble, RequestBubble } from '../Messages/index.jsx'
import { api, getSession } from '../../services/api.js'
import { usePresence } from '../../services/presence.js'
import { useSwipeBack } from '../../services/useSwipeBack.js'
import { useChatSocket, emitTyping, useLiveLocation } from '../../services/chat.js'
import { useLiveShare, stopLiveShare } from '../../services/liveLocation.js'

// ── Mapper message backend → format bulle ─────────────────────
function mapMsg(m, myId) {
  const isMine = m.expediteurId === myId
  const time   = new Date(m.createdAt || m.dateEnvoi).toLocaleTimeString('fr-FR', { hour:'2-digit', minute:'2-digit' })
  switch (m.type) {
    case 'PAIEMENT_ENVOYE':
      return { type: isMine ? 'payment_sent' : 'payment_received', from: isMine ? 'me' : 'other',
               who: m.expediteur?.nom, amount: Number(m.montant), ref: m.transactionRef || 'EYP-—', time, read: m.lu }
    case 'DEMANDE_ARGENT':
      return { type:'request', from: isMine ? 'me' : 'other',
               who: m.expediteur?.nom, amount: Number(m.montant), note: m.contenu, time, status:'pending', read: m.lu }
    case 'VOCAL':
      return { type:'voice', from: isMine ? 'me' : 'other', who: m.expediteur?.nom, time, read: m.lu }
    case 'LOCALISATION': {
      let loc = {}
      try { loc = JSON.parse(m.contenu || '{}') } catch { loc = {} }
      return { type:'location', from: isMine ? 'me' : 'other', who: m.expediteur?.nom,
               lat: loc.lat, lng: loc.lng, place: loc.place || 'Position', address: loc.address || '',
               live: !!loc.live, expiresAt: loc.expiresAt || null, sessionId: m.id || loc.sessionId,
               time, read: m.lu }
    }
    default:
      return { type:'text', from: isMine ? 'me' : 'other', who: m.expediteur?.nom,
               text: m.contenu || '…', time, read: m.lu }
  }
}
import { ActionSend, ActionRequest, ActionTontine, ActionQR, ActionLocation, ActionGallery, ActionGift } from './Actions.jsx'
import { ActionVoiceCall, ActionVideoCall } from './Calls.jsx'
import { ActionProfile } from './Profile.jsx'

// ── Local icon set for conversation-specific actions ─────────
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
        <div style={{ fontSize: 14, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginTop: 1 }}>
          {msg.text}
        </div>
      </div>
      <span style={{ color: EYESPAY.textMuted, flexShrink: 0 }}>
        <Icon d="M6 9l6 6 6-6" size={12} />
      </span>
    </div>
  );
}

// ── Reactions row ────────────────────────────────────────────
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
          fontSize: 14,
        }}>
          <span>{r.emoji}</span>
          {r.count > 1 && <span style={{ fontSize: 9, fontWeight: 700, color: '#fff' }}>{r.count}</span>}
        </div>
      ))}
    </div>
  );
}

// ── Reply preview ────────────────────────────────────────────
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
        <div style={{ fontSize: 9, fontWeight: 700, color: accent, marginBottom: 1 }}>{reply.who}</div>
        <div style={{
          fontSize: 14, color: 'rgba(255,255,255,0.65)',
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>{reply.text}</div>
      </div>
    </div>
  );
}

// ── Bubble shell ─────────────────────────────────────────────
// groupPos: 'only' | 'first' | 'middle' | 'last'
function BubbleShell({ mine, reactions, accent, who, time, read, children, maxWidth = '78%', groupPos = 'only' }) {
  const isLast = groupPos === 'only' || groupPos === 'last'
  const mb = isLast ? 8 : 2
  const showMeta = isLast
  return (
    <div style={{
      display: 'flex', flexDirection: mine ? 'row-reverse' : 'row',
      alignItems: 'flex-end', gap: 8, marginBottom: mb,
    }}>
      {/* Avatar only on last bubble of a group */}
      {!mine && (
        isLast
          ? <Avatar name={who || 'A'} size={26} ring={EYESPAY.bgDeep} />
          : <div style={{ width: 26, flexShrink: 0 }} />
      )}
      <div style={{
        maxWidth,
        display: 'flex', flexDirection: 'column', alignItems: mine ? 'flex-end' : 'flex-start',
        gap: 2,
      }}>
        {children}
        {showMeta && (
          <>
            <Reactions reactions={reactions} accent={accent} mine={mine} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '0 4px', marginTop: 1 }}>
              <span style={{ fontSize: 9, color: EYESPAY.textDim, fontWeight: 600 }}>{time}</span>
              {mine && (
                <span style={{ color: read ? accent : EYESPAY.textDim }}>
                  <Icon d={read ? "m6 12 4 4 12-14M2 12l4 4" : "m5 12 5 5 9-12"} size={11} />
                </span>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// corner radii based on group position
function bubbleRadius(mine, groupPos) {
  // full = 20, tip = 5
  const F = 20, T = 5
  if (mine) {
    // my bubble: right side always full, bottom-right tip on last
    if (groupPos === 'only')   return `${F}px ${F}px ${T}px ${F}px`
    if (groupPos === 'first')  return `${F}px ${F}px ${T}px ${F}px`
    if (groupPos === 'middle') return `${F}px ${T}px ${T}px ${F}px`
    if (groupPos === 'last')   return `${F}px ${T}px ${T}px ${F}px`
  } else {
    // other bubble: left side always full, bottom-left tip on last
    if (groupPos === 'only')   return `${F}px ${F}px ${F}px ${T}px`
    if (groupPos === 'first')  return `${F}px ${F}px ${F}px ${T}px`
    if (groupPos === 'middle') return `${T}px ${F}px ${F}px ${T}px`
    if (groupPos === 'last')   return `${T}px ${F}px ${F}px ${T}px`
  }
  return `${F}px`
}

// ── Text bubble ──────────────────────────────────────────────
function CTextBubble({ msg, accent, isSelected, groupPos = 'only' }) {
  const mine = msg.from === 'me';
  return (
    <BubbleShell mine={mine} who={msg.who} time={msg.time} read={msg.read} reactions={msg.reactions} accent={accent} groupPos={groupPos}>
      <div style={{
        padding: '9px 14px',
        borderRadius: bubbleRadius(mine, groupPos),
        background: mine
          ? `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`
          : 'rgba(255,255,255,0.07)',
        border: mine ? 'none' : '1px solid rgba(255,255,255,0.08)',
        color: mine ? '#06231a' : '#fff',
        fontSize: 14, fontWeight: 450, lineHeight: 1.45,
        boxShadow: mine ? `0 4px 12px ${accent}35` : 'none',
        outline: isSelected ? `2px solid ${accent}` : 'none',
        outlineOffset: 2,
        cursor: 'pointer',
        letterSpacing: 0.1,
      }}>
        {msg.reply && <ReplyPreview reply={msg.reply} accent={accent} />}
        {formatText(msg.text)}
      </div>
    </BubbleShell>
  );
}

// ── Image bubble ─────────────────────────────────────────────
function CImageBubble({ msg, accent }) {
  const mine = msg.from === 'me';
  return (
    <BubbleShell mine={mine} who={msg.who} time={msg.time} read={msg.read} reactions={msg.reactions} accent={accent} maxWidth="68%">
      <div style={{
        width: 220, borderRadius: 18, overflow: 'hidden',
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
      }}>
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
          <div style={{ padding: '8px 12px', fontSize: 14, color: '#fff' }}>{msg.caption}</div>
        )}
      </div>
    </BubbleShell>
  );
}

// ── Location bubble ──────────────────────────────────────────
function CLocationBubble({ msg, accent, liveUpdate, liveStopped, myActiveSessionId, onStopLive }) {
  const mine = msg.from === 'me';
  const [imgOk, setImgOk] = React.useState(true);
  const [now, setNow] = React.useState(Date.now());

  // En mode live, la position courante = dernière update reçue (ou initiale)
  const lat = (liveUpdate && liveUpdate.lat != null) ? liveUpdate.lat : msg.lat;
  const lng = (liveUpdate && liveUpdate.lng != null) ? liveUpdate.lng : msg.lng;
  const hasCoords = lat != null && lng != null;

  // Live actif si : message live, non expiré, non arrêté
  const expired = msg.live && msg.expiresAt && msg.expiresAt < now;
  const isMyActiveLive = mine && myActiveSessionId && myActiveSessionId === msg.sessionId;
  const liveActif = msg.live && !liveStopped && !expired && (mine ? isMyActiveLive : true);

  // Compte à rebours pour le mode live
  React.useEffect(() => {
    if (!msg.live) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [msg.live]);

  const remaining = msg.expiresAt ? Math.max(0, msg.expiresAt - now) : 0;
  const remainTxt = (() => {
    const min = Math.floor(remaining / 60000), sec = Math.floor((remaining % 60000) / 1000);
    if (min >= 60) return `${Math.floor(min / 60)} h ${min % 60} min`;
    return `${min}:${String(sec).padStart(2, '0')}`;
  })();

  // Carte statique réelle (recentrée à chaque update en live)
  const staticMap = hasCoords
    ? `https://staticmap.openstreetmap.de/staticmap.php?center=${lat},${lng}&zoom=15&size=240x140&markers=${lat},${lng},red-pushpin`
    : null;

  // Clic → ouvre l'itinéraire dans Google Maps vers la position actuelle
  const ouvrirItineraire = () => {
    if (!hasCoords) return;
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank');
  };

  return (
    <BubbleShell mine={mine} who={msg.who} time={msg.time} read={msg.read} reactions={msg.reactions} accent={accent} maxWidth="68%">
      <div onClick={ouvrirItineraire} className="clickable-action" style={{
        width: 240, borderRadius: 18, overflow: 'hidden', cursor: hasCoords ? 'pointer' : 'default',
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
      }}>
        <div style={{
          height: 140, position: 'relative',
          background: 'linear-gradient(135deg, #1a2e22 0%, #050a08 100%)',
        }}>
          {/* Badge EN DIRECT + compte à rebours */}
          {msg.live && (
            <div style={{
              position: 'absolute', top: 8, left: 8, zIndex: 3,
              display: 'inline-flex', alignItems: 'center', gap: 5,
              padding: '4px 9px', borderRadius: 999,
              background: liveActif ? 'rgba(251,113,133,0.92)' : 'rgba(0,0,0,0.65)',
              color: '#fff', fontSize: 9, fontWeight: 900, letterSpacing: 0.4,
              boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
            }}>
              {liveActif ? (
                <>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff', animation: 'eyp-live-pulse 1.2s infinite' }} />
                  EN DIRECT · {remainTxt}
                  <style>{`@keyframes eyp-live-pulse{0%,100%{opacity:1}50%{opacity:0.25}}`}</style>
                </>
              ) : 'PARTAGE TERMINÉ'}
            </div>
          )}
          {/* Carte réelle (image statique OSM) */}
          {staticMap && imgOk && (
            <img
              src={staticMap} alt="Carte" width="240" height="140"
              onError={() => setImgOk(false)}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )}
          {/* Fallback stylé si l'image ne charge pas */}
          {(!staticMap || !imgOk) && (
            <svg width="240" height="140" viewBox="0 0 240 140" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <pattern id={`mg${msg.lat || 0}`} width="22" height="22" patternUnits="userSpaceOnUse">
                  <path d="M22 0H0V22" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="240" height="140" fill={`url(#mg${msg.lat || 0})`} />
              <path d="M0 75 Q 65 55 130 75 T 240 85" stroke="rgba(255,255,255,0.12)" strokeWidth="3" fill="none" />
            </svg>
          )}
          {/* Marqueur (toujours visible, au-dessus de l'image) */}
          <div style={{
            position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -100%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', pointerEvents: 'none',
          }}>
            <div style={{
              padding: '4px 10px', borderRadius: 999,
              background: '#fff', color: '#0a1410',
              fontSize: 10, fontWeight: 800, whiteSpace: 'nowrap', maxWidth: 200,
              overflow: 'hidden', textOverflow: 'ellipsis',
              boxShadow: '0 4px 12px rgba(0,0,0,0.30)', marginBottom: 4,
            }}>📍 {msg.place}</div>
            <div style={{
              width: 14, height: 14, borderRadius: '50%',
              background: accent, border: '3px solid #fff',
              boxShadow: `0 0 0 4px ${accent}55, 0 4px 12px rgba(0,0,0,0.30)`,
            }} />
          </div>
        </div>
        <div style={{ padding: '9px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {msg.live ? (liveActif ? 'Position en direct' : 'Partage terminé') : msg.place}
            </div>
            {msg.address && <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{msg.address}</div>}
          </div>
          {/* Bouton Arrêter (mon partage live actif) sinon Y aller */}
          {isMyActiveLive && liveActif ? (
            <div
              onClick={(e) => { e.stopPropagation(); onStopLive && onStopLive(); }}
              style={{
                flexShrink: 0, display: 'inline-flex', alignItems: 'center', gap: 4,
                padding: '5px 12px', borderRadius: 999,
                background: 'rgba(251,113,133,0.18)', border: '1px solid rgba(251,113,133,0.45)',
                color: EYESPAY.rose, fontSize: 10, fontWeight: 800, cursor: 'pointer',
              }}>
              Arrêter
            </div>
          ) : hasCoords && (
            <div style={{
              flexShrink: 0, display: 'inline-flex', alignItems: 'center', gap: 4,
              padding: '5px 10px', borderRadius: 999,
              background: `${accent}1f`, border: `1px solid ${accent}55`,
              color: accent, fontSize: 10, fontWeight: 800,
            }}>
              <Icon d="m22 2-7 20-4-9-9-4 20-7z" size={11} /> Y aller
            </div>
          )}
        </div>
      </div>
    </BubbleShell>
  );
}

// ── Gift bubble ──────────────────────────────────────────────
function CGiftBubble({ msg, accent }) {
  const mine = msg.from === 'me';
  const themes = {
    anniversaire: { from: '#f43f5e', to: '#fb7185', emoji: '🎂', label: 'Anniversaire' },
    mariage:      { from: '#a78bfa', to: '#c4b5fd', emoji: '💍', label: 'Mariage' },
    naissance:    { from: '#60a5fa', to: '#7dd3fc', emoji: '👶', label: 'Naissance' },
    bravo:        { from: '#facc15', to: '#fde68a', emoji: '🎉', label: 'Bravo' },
    merci:        { from: '#4ade80', to: '#a3e635', emoji: '🙏', label: 'Merci' },
    tabaski:      { from: '#f59e0b', to: '#fbbf24', emoji: '🌙', label: 'Tabaski' },
  };
  const tpl = themes[msg.theme || 'anniversaire'] || themes.anniversaire;
  const opened = msg.opened !== false;

  return (
    <div style={{
      display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start',
      marginBottom: 6, marginTop: 6,
    }}>
      <div style={{ maxWidth: '82%', display: 'flex', flexDirection: 'column', alignItems: mine ? 'flex-end' : 'flex-start', gap: 4 }}>
        <div style={{
          borderRadius: 22, overflow: 'hidden',
          background: `linear-gradient(135deg, ${tpl.from} 0%, ${tpl.to} 100%)`,
          color: '#0a1410',
          boxShadow: `0 14px 36px ${tpl.from}55, inset 0 1px 0 rgba(255,255,255,0.40)`,
          position: 'relative', width: 250,
        }}>
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.30, pointerEvents: 'none',
            backgroundImage: 'radial-gradient(circle at 14% 22%, #fff 1.5px, transparent 2px), radial-gradient(circle at 78% 30%, #fff 1px, transparent 1.5px), radial-gradient(circle at 30% 72%, #fff 2px, transparent 2.5px)',
          }} />
          <div style={{
            position: 'absolute', top: -40, right: -40, width: 130, height: 130, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.55) 0%, transparent 70%)',
          }} />
          {opened ? (
            <div style={{ padding: '16px 16px 14px', position: 'relative' }}>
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
              <div style={{ marginTop: 18 }}>
                <div style={{ fontSize: 10, opacity: 0.65, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
                  {mine ? 'Tu as envoyé' : 'Tu as reçu'}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 5, marginTop: 2, whiteSpace: 'nowrap' }}>
                  <span style={{ fontSize: 32, fontWeight: 800, letterSpacing: -1.2, lineHeight: 1 }}>
                    {msg.amount.toLocaleString('fr-FR').replace(/ /g, ' ')}
                  </span>
                  <span style={{ fontSize: 14, opacity: 0.65, fontWeight: 700 }}>XOF</span>
                </div>
              </div>
              {msg.note && (
                <div style={{
                  marginTop: 12, padding: '8px 10px', borderRadius: 12,
                  background: 'rgba(10,20,16,0.14)',
                  fontSize: 14, fontStyle: 'italic', lineHeight: 1.4,
                }}>"{msg.note}"</div>
              )}
              <div style={{
                marginTop: 12, paddingTop: 10, borderTop: '1px solid rgba(10,20,16,0.18)',
                display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, fontWeight: 700,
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
          ) : (
            <div style={{ padding: '20px 16px 16px', position: 'relative', minHeight: 188, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ textAlign: 'center', marginTop: 30 }}>
                <div style={{ fontSize: 14, fontWeight: 800, opacity: 0.7, textTransform: 'uppercase', letterSpacing: 1 }}>De Nick</div>
                <div style={{ fontSize: 16, fontWeight: 800, marginTop: 4 }}>{msg.to ? `Pour ${msg.to.split(' ')[0]}` : 'Pour toi'}</div>
              </div>
              <div style={{
                marginTop: 16, padding: '8px 14px', borderRadius: 999,
                background: '#0a1410', color: '#fff',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6, alignSelf: 'center',
                fontSize: 14, fontWeight: 800, whiteSpace: 'nowrap',
              }}>
                <span>Ouvrir le cadeau</span>
                <Icon d="m9 6 6 6-6 6" size={11} stroke={2.5} />
              </div>
            </div>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '0 4px', flexDirection: mine ? 'row-reverse' : 'row' }}>
          <span style={{ fontSize: 9, color: EYESPAY.textDim, fontWeight: 600 }}>{msg.time}</span>
          {mine && (
            <span style={{
              fontSize: 9, fontWeight: 700,
              color: opened ? accent : EYESPAY.yellow,
            }}>{opened ? `Ouvert ${msg.openedAt || ''}` : "En attente d'ouverture"}</span>
          )}
        </div>
        <Reactions reactions={msg.reactions} accent={accent} mine={mine} />
      </div>
    </div>
  );
}

// ── Tontine invitation bubble ────────────────────────────────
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
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: EYESPAY.textMuted }}>
            <span>{msg.cotis.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF / mois</span>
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
            fontSize: 14, fontWeight: 700, color: EYESPAY.textSoft,
            borderRight: '1px solid rgba(167,139,250,0.20)',
          }}>Plus tard</div>
          <div style={{
            flex: 1.2, padding: '10px 0', textAlign: 'center',
            fontSize: 14, fontWeight: 800, color: '#fff',
            background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
          }}>Rejoindre</div>
        </div>
      </div>
    </BubbleShell>
  );
}

// ── Date separator ───────────────────────────────────────────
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

// ── Typing indicator ─────────────────────────────────────────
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

// ── Header ───────────────────────────────────────────────────
function ConvHeader({ accent, contact, onBack, onVoiceCall, onVideoCall, onProfile, onSend, onRequest, echange }) {
  // Montant réel échangé ce mois (volume total des paiements). null = en cours.
  const montantMois = echange ? Number(echange.total || 0) : null
  const montantTxt = montantMois === null
    ? '…'
    : `${montantMois.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF`
  return (
    <div style={{
      background: 'rgba(6,14,10,0.96)',
      backdropFilter: 'blur(24px) saturate(180%)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      paddingTop: 'env(safe-area-inset-top, 44px)',
      flexShrink: 0,
    }}>
      <div style={{ padding: '10px 12px 10px', display: 'flex', alignItems: 'center', gap: 6 }}>

        {/* Back */}
        <div onClick={onBack} className="clickable-action" style={{
          width: 38, height: 38, borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: accent, flexShrink: 0, cursor: 'pointer',
        }}>
          <Icon d="m15 18-6-6 6-6" size={22} stroke={2.5} />
        </div>

        {/* Avatar + name — tappable for profile */}
        <div onClick={onProfile} className="clickable-action" style={{
          display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 0, cursor: 'pointer',
        }}>
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <Avatar name={contact.n} size={38} ring={EYESPAY.bgDeep} />
            {contact.online && (
              <>
                <div style={{
                  position: 'absolute', bottom: 1, right: 1,
                  width: 11, height: 11, borderRadius: '50%',
                  background: accent, border: '2px solid #06140a',
                  boxShadow: `0 0 8px ${accent}`,
                }} />
                <style>{`
                  @keyframes cv-pulse {
                    0%, 100% { box-shadow: 0 0 0 0 ${accent}66; }
                    50%       { box-shadow: 0 0 0 5px transparent; }
                  }
                `}</style>
              </>
            )}
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, minWidth: 0 }}>
              <span style={{
                fontSize: 15, fontWeight: 700, color: '#fff', letterSpacing: -0.2,
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>{contact.n}</span>
            </div>
            <div style={{ fontSize: 14, color: contact.online ? accent : EYESPAY.textMuted, fontWeight: 600, marginTop: 1 }}>
              {contact.online ? '● En ligne' : (contact.statutTexte || contact.lastSeen || 'Hors ligne')}
            </div>
          </div>
        </div>

        {/* Quick actions — voice, video, more */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div onClick={onVoiceCall} className="clickable-action" style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.09)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.8)',
            flexShrink: 0, cursor: 'pointer',
          }}><Icon d="M22 17a2 2 0 0 1-2 2c-9 0-17-8-17-17a2 2 0 0 1 2-2h3l2 5-2 1a11 11 0 0 0 6 6l1-2 5 2v5z" size={16} /></div>
          <div onClick={onVideoCall} className="clickable-action" style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.09)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.8)',
            flexShrink: 0, cursor: 'pointer',
          }}><Icon d="M23 7l-7 5 7 5V7zM2 5h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" size={16} /></div>
        </div>
      </div>

      {/* Money strip */}
      <div style={{
        margin: '0 14px 10px', padding: '8px 12px', borderRadius: 14,
        background: `linear-gradient(135deg, ${accent}1f, rgba(74,222,128,0.05))`,
        border: `1px solid ${accent}40`,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div>
          <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
            Échangé avec {contact.n.split(' ')[0]}
          </div>
          <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginTop: 1, whiteSpace: 'nowrap' }}>
            {montantTxt}
          </div>
          <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 1 }}>
            ce mois
          </div>
        </div>
        <div style={{ flex: 1 }} />
        <div
          onClick={onSend}
          style={{
            padding: '7px 12px', borderRadius: 999,
            background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
            color: '#06231a', fontSize: 14, fontWeight: 800,
            display: 'inline-flex', alignItems: 'center', gap: 4,
            boxShadow: `0 4px 12px ${accent}40`,
            cursor: 'pointer', flexShrink: 0, whiteSpace: 'nowrap',
          }}
        >{I.send} Envoyer</div>
        <div
          onClick={onRequest}
          style={{
            padding: '7px 12px', borderRadius: 999,
            background: 'rgba(250,204,21,0.12)', border: '1px solid rgba(250,204,21,0.35)',
            color: EYESPAY.yellow, fontSize: 14, fontWeight: 800,
            display: 'inline-flex', alignItems: 'center', gap: 4,
            cursor: 'pointer', flexShrink: 0, whiteSpace: 'nowrap',
          }}
        >$ Demander</div>
      </div>
    </div>
  )
}

// ── Attach sheet ─────────────────────────────────────────────
function AttachSheet({ accent, onClose, onAction }) {
  const actions = [
    { id: 'send', l: 'Envoyer', sub: 'à Adjoua', ic: I.send, c: accent },
    { id: 'request', l: 'Demander', sub: "de l'argent", ic: <Icon d="M3 7h18v10H3zM3 11h18M8 15h4" />, c: EYESPAY.yellow },
    { id: 'tontine', l: 'Tontine', sub: 'inviter', ic: I.users, c: '#a78bfa' },
    { id: 'qr', l: 'QR Code', sub: 'partager', ic: I.qr, c: EYESPAY.blue },
    { id: 'photo', l: 'Photo', sub: 'caméra', ic: CI.camera, c: EYESPAY.rose },
    { id: 'gallery', l: 'Galerie', sub: 'images', ic: CI.image, c: '#22d3ee' },
    { id: 'location', l: 'Position', sub: 'partager', ic: <Icon d="M12 2a8 8 0 0 1 8 8c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 8-8zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />, c: '#f97316' },
    { id: 'file', l: 'Fichier', sub: 'document', ic: CI.doc, c: EYESPAY.textSoft },
    { id: 'gift', l: 'Cadeau', sub: 'eGift', ic: CI.gift, c: EYESPAY.greenLime },
  ];
  return (
    <>
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0, zIndex: 30,
        background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(2px)',
      }} />
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 31,
        background: 'linear-gradient(180deg, #0a1a13 0%, #050a08 100%)',
        borderRadius: '24px 24px 0 0',
        border: '1px solid rgba(255,255,255,0.06)', borderBottom: 'none',
        padding: '10px 18px 30px',
        animation: 'cv-slide-up 0.28s ease-out',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
          <div style={{ width: 38, height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.18)' }} />
        </div>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12, textAlign: 'center' }}>
          Actions rapides
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {actions.map((a, i) => (
            <div key={i} onClick={() => { onAction ? onAction(a.id) : onClose?.() }}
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
                <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>{a.l}</div>
                <div style={{ fontSize: 9, color: EYESPAY.textMuted, marginTop: 1 }}>{a.sub}</div>
              </div>
            </div>
          ))}
        </div>
        <style>{`
          @keyframes cv-slide-up { from { transform: translateY(100%); } to { transform: translateY(0); } }
        `}</style>
      </div>
    </>
  );
}

// ── WhatsApp-style text formatter ───────────────────────────
function formatText(raw) {
  // Découpe d'abord par URL pour rendre les liens cliquables (ex: position partagée)
  const segments = String(raw).split(/(https?:\/\/[^\s]+)/g);
  const isUrl = (s) => /^https?:\/\/[^\s]+$/.test(s);
  return segments.map((seg, si) => {
    if (isUrl(seg)) {
      return (
        <a key={`u${si}`} href={seg} target="_blank" rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          style={{ color: 'inherit', textDecoration: 'underline', fontWeight: 700, wordBreak: 'break-all' }}>
          {seg.length > 40 ? seg.slice(0, 40) + '…' : seg}
        </a>
      );
    }
    // Formatage style WhatsApp sur le texte hors-URL
    const parts = seg.split(/(\*[^*\n]+\*|_[^_\n]+_|~[^~\n]+~|`[^`\n]+`)/g);
    return parts.map((p, i) => {
      const key = `${si}-${i}`;
      if (p.length > 2 && p.startsWith('*') && p.endsWith('*'))
        return <strong key={key} style={{ fontWeight: 800 }}>{p.slice(1, -1)}</strong>;
      if (p.length > 2 && p.startsWith('_') && p.endsWith('_'))
        return <em key={key}>{p.slice(1, -1)}</em>;
      if (p.length > 2 && p.startsWith('~') && p.endsWith('~'))
        return <s key={key}>{p.slice(1, -1)}</s>;
      if (p.length > 2 && p.startsWith('`') && p.endsWith('`'))
        return <code key={key} style={{ fontFamily: 'monospace', background: 'rgba(255,255,255,0.14)', padding: '1px 5px', borderRadius: 4, fontSize: '0.88em' }}>{p.slice(1, -1)}</code>;
      return p;
    });
  });
}

// ── Input bar ────────────────────────────────────────────────
function ConvInputBar({ accent, onAttach, onSend, onType, showSheet }) {
  const [text, setText] = React.useState('')
  const taRef = React.useRef(null)

  const resize = () => {
    const el = taRef.current
    if (!el) return
    el.style.height = '22px'
    el.style.height = Math.min(el.scrollHeight, 100) + 'px'
  }

  const send = () => {
    const t = text.trim()
    if (!t) return
    onSend?.(t)
    setText('')
    if (taRef.current) taRef.current.style.height = '22px'
  }

  const hasText = text.trim().length > 0

  return (
    <div style={{
      background: 'rgba(6,12,9,0.97)',
      backdropFilter: 'blur(20px)',
      borderTop: '1px solid rgba(255,255,255,0.07)',
      flexShrink: 0,
    }}>
      <div style={{
        display: 'flex', alignItems: 'flex-end', gap: 8,
        padding: '10px 12px',
        paddingBottom: 'max(env(safe-area-inset-bottom, 10px), 10px)',
      }}>

        {/* + / × attach button */}
        <button
          onPointerDown={e => { e.preventDefault(); onAttach?.() }}
          style={{
            width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
            background: showSheet ? `${accent}20` : 'rgba(255,255,255,0.08)',
            border: showSheet ? `1.5px solid ${accent}55` : '1.5px solid rgba(255,255,255,0.10)',
            color: showSheet ? accent : 'rgba(255,255,255,0.65)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
            transition: 'transform 0.22s cubic-bezier(0.4,0,0.2,1), background 0.18s, color 0.18s',
            transform: showSheet ? 'rotate(45deg)' : 'rotate(0deg)',
          }}
        >
          <Icon d="M12 5v14M5 12h14" size={18} stroke={2.2} />
        </button>

        {/* Text input pill */}
        <div style={{
          flex: 1, display: 'flex', alignItems: 'flex-end', gap: 6,
          background: 'rgba(255,255,255,0.07)',
          border: '1.5px solid rgba(255,255,255,0.10)',
          borderRadius: 24, padding: '9px 10px 9px 16px',
          minHeight: 40,
        }}>
          <textarea
            ref={taRef}
            rows={1}
            value={text}
            onChange={e => { setText(e.target.value); resize(); onType?.() }}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
            placeholder="Message…"
            style={{
              flex: 1, background: 'none', border: 'none', outline: 'none',
              WebkitAppearance: 'none', appearance: 'none',
              color: '#fff', fontSize: 15, lineHeight: '22px',
              resize: 'none', overflow: 'hidden',
              fontFamily: 'inherit', padding: 0, margin: 0,
              height: '22px', minWidth: 0,
            }}
          />
          <span style={{
            fontSize: 19, lineHeight: 1, cursor: 'pointer', flexShrink: 0,
            alignSelf: 'flex-end', marginBottom: 1, opacity: 0.45,
            userSelect: 'none',
          }}>😊</span>
        </div>

        {/* Send / Mic */}
        {hasText ? (
          <button
            onPointerDown={e => { e.preventDefault(); send() }}
            style={{
              width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
              background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
              color: '#06231a', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 4px 14px ${accent}55`,
              animation: 'cv-sendbtn 0.18s cubic-bezier(0.34,1.56,0.64,1)',
            }}
          >
            <Icon d="m22 2-7 20-4-9-9-4 20-7z" size={16} />
            <style>{`@keyframes cv-sendbtn { from { transform: scale(0.6); opacity: 0; } to { transform: scale(1); opacity: 1; } }`}</style>
          </button>
        ) : (
          <button style={{
            width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
            background: 'rgba(255,255,255,0.08)',
            border: '1.5px solid rgba(255,255,255,0.10)',
            color: 'rgba(255,255,255,0.7)', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM19 11a7 7 0 0 1-14 0M12 18v3M9 21h6" size={18} />
          </button>
        )}
      </div>
    </div>
  )
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  MAIN CONVERSATION                                           ║
// ╚══════════════════════════════════════════════════════════════╝
const nowTime = () => new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

const AUTO_REPLIES = [
  '👍', 'Ok !', 'Reçu 😊', 'D\'accord !', '✅', 'Super !', 'Bien noté 🙏', 'Merci !', '😄'
];

// ── Group position helper ─────────────────────────────────────
// Returns 'only'|'first'|'middle'|'last' for bubble styling
function getGroupPos(msgs, idx) {
  const m = msgs[idx]
  if (!m || m.type !== 'text') return 'only'
  const prev = idx > 0 ? msgs[idx - 1] : null
  const next = idx < msgs.length - 1 ? msgs[idx + 1] : null
  const samePrev = prev && prev.type === 'text' && prev.from === m.from
  const sameNext = next && next.type === 'text' && next.from === m.from
  if (!samePrev && !sameNext) return 'only'
  if (!samePrev && sameNext)  return 'first'
  if (samePrev && sameNext)   return 'middle'
  return 'last'
}

function ConversationV3Plus({ contact: contactProp, onBack, tweaks = {} }) {
  const { accent = EYESPAY.greenBright } = tweaks
  const baseContact = contactProp || { n: 'Adjoua Kouamé', online: true }
  // Présence temps réel : statut en ligne + "Vu à HH:MM" du correspondant
  const { isOnline, statutOf } = usePresence()
  const enLigne = isOnline(baseContact.contactId)
  const contact = {
    ...baseContact,
    online: enLigne,
    statutTexte: statutOf(baseContact.contactId, baseContact.derniereConnexion),
  }

  const [showSheet, setShowSheet] = React.useState(false)
  const [overlay, setOverlay]     = React.useState(null)
  const { userId } = getSession()

  // Balayage gauche → droite = retour (sauf si un overlay est ouvert,
  // auquel cas il gère son propre retour)
  useSwipeBack(() => { if (!overlay && !showSheet) onBack && onBack() })

  const [messages, setMessages] = React.useState([
    { type: 'date', label: "Aujourd'hui" },
    { type: 'text', from: 'other', who: contact.n,
      text: `Démarrez une conversation avec ${contact.n.split(' ')[0]} !`,
      time: new Date().toLocaleTimeString('fr-FR', { hour:'2-digit', minute:'2-digit' }), read: true },
  ])

  // Load real messages
  React.useEffect(() => {
    if (!contact.contactId || !userId) return
    api.getConversation(userId, contact.contactId)
      .then(data => {
        if (!data || data.length === 0) return
        setMessages(data.map(m => mapMsg(m, userId)))
      })
      .catch(() => {})
  }, [contact.contactId, userId])

  // Montant RÉEL échangé avec ce contact ce mois-ci
  const [echange, setEchange] = React.useState(null)
  React.useEffect(() => {
    if (!contact.contactId || !userId) return
    api.getEchangeMois(userId, contact.contactId)
      .then(d => setEchange(d))
      .catch(() => setEchange({ total: 0, recu: 0, envoye: 0 }))
  }, [contact.contactId, userId])

  // ── Position en direct : positions reçues (sessionId → {lat,lng}) ──
  const [livePos, setLivePos] = React.useState({})       // updates reçus du contact
  const [stoppedLive, setStoppedLive] = React.useState({}) // sessions arrêtées
  const myLiveShare = useLiveShare()                       // ma session active (ou null)
  useLiveLocation({
    onUpdate: ({ sessionId, lat, lng }) => {
      setLivePos(prev => ({ ...prev, [sessionId]: { lat, lng } }))
    },
    onStop: ({ sessionId }) => {
      setStoppedLive(prev => ({ ...prev, [sessionId]: true }))
    },
  })

  // ── Temps réel : réception live des messages + indicateur de frappe ──
  const [otherTyping, setOtherTyping] = React.useState(false)
  const typingTimer = React.useRef(null)
  useChatSocket({
    contactId: contact.contactId,
    onNewMessage: (m) => {
      // On n'ajoute que les messages REÇUS (les miens sont déjà affichés)
      if (m.expediteurId !== contact.contactId) return
      setOtherTyping(false)
      setMessages(prev => {
        const mapped = mapMsg(m, userId)
        // anti-doublon par id
        if (m.id && prev.some(x => x._id === m.id)) return prev
        return [...prev.filter(x => x.type !== 'typing'), { ...mapped, _id: m.id }]
      })
      // Je suis dans la conversation → je marque ce message comme lu tout de
      // suite (l'expéditeur verra ✓✓ en temps réel).
      if (userId && contact.contactId) {
        api.markRead(userId, contact.contactId).catch(() => {})
      }
    },
    onTyping: ({ typing }) => {
      setOtherTyping(!!typing)
      if (typingTimer.current) clearTimeout(typingTimer.current)
      if (typing) typingTimer.current = setTimeout(() => setOtherTyping(false), 4000)
    },
    onRead: () => {
      // Le contact a lu : tous MES messages passent en ✓✓ (lu)
      setMessages(prev => prev.map(m => (m.from === 'me' ? { ...m, read: true } : m)))
    },
  })

  const scrollRef    = React.useRef(null)
  const containerRef = React.useRef(null)

  // ── Keyboard handling via visualViewport ─────────────────────
  // CAUSE du bug précédent : on figeait `el.style.height = vv.height+'px'`,
  // ce qui bloquait la hauteur à la limite du clavier (et laissait une zone
  // noire si le resize de fermeture ne refirait pas).
  //
  // Correction : le conteneur reste TOUJOURS plein écran (top:0 + bottom:0).
  // On ne touche JAMAIS à `height`. On remonte seulement le bas du conteneur
  // au-dessus du clavier en ajustant `bottom = hauteur du clavier`.
  // Un reset garanti au `focusout` ramène bottom:0 quand le clavier se ferme,
  // même si le resort visualViewport ne se redéclenche pas.
  React.useLayoutEffect(() => {
    const vv = window.visualViewport
    if (!vv) return

    const isField = (el) =>
      el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)

    const adjust = () => {
      const el = containerRef.current
      if (!el) return
      // Hauteur masquée par le clavier en bas de l'écran.
      const keyboard = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop))
      el.style.bottom = keyboard + 'px'
      if (keyboard > 0) {
        const s = scrollRef.current
        if (s) requestAnimationFrame(() => { s.scrollTop = s.scrollHeight })
      }
    }

    // Retour plein écran garanti à la fermeture du clavier.
    const reset = () => {
      const el = containerRef.current
      if (el) el.style.bottom = '0px'
    }
    const onFocusOut = () => {
      setTimeout(() => { if (!isField(document.activeElement)) reset() }, 50)
    }

    vv.addEventListener('resize', adjust)
    vv.addEventListener('scroll', adjust)
    document.addEventListener('focusout', onFocusOut)
    adjust()
    return () => {
      vv.removeEventListener('resize', adjust)
      vv.removeEventListener('scroll', adjust)
      document.removeEventListener('focusout', onFocusOut)
    }
  }, [])

  // Scroll to bottom on new messages
  React.useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages.length])

  const sendMessage = async (text) => {
    const mine = { type: 'text', from: 'me', text, time: nowTime(), read: false }
    setMessages(prev => [...prev.filter(m => m.type !== 'typing'), mine])
    if (contact.contactId && userId) {
      emitTyping(contact.contactId, false) // on a fini de taper
      try {
        await api.sendMessage({
          expediteurId:   userId,
          destinataireId: contact.contactId,
          type:           'TEXTE',
          contenu:        text,
        })
      } catch (e) { /* swallow — message is already shown */ }
    }
  }

  // Émet "en train d'écrire" (throttle : au plus une fois toutes les 2s)
  const lastTypingSent = React.useRef(0)
  const notifyTyping = React.useCallback(() => {
    if (!contact.contactId) return
    const now = Date.now()
    if (now - lastTypingSent.current > 2000) {
      lastTypingSent.current = now
      emitTyping(contact.contactId, true)
    }
  }, [contact.contactId])

  const handleAction = (id) => { setShowSheet(false); setOverlay(id) }
  const closeOverlay = () => setOverlay(null)

  // Après envoi depuis un overlay : bulle optimist (texte ou position)
  const onTexteEnvoye = ({ contenu, location }) => {
    const base = { from: 'me', time: nowTime(), read: false }
    const bulle = location
      ? { type: 'location', ...base, lat: location.lat, lng: location.lng, place: location.place, address: location.address }
      : { type: 'text', ...base, text: contenu }
    setMessages(prev => [...prev.filter(m => m.type !== 'typing'), bulle])
  }

  // Après un paiement réel : bulle optimist + on rafraîchit le total échangé
  const onPaiementEnvoye = ({ montant, note }) => {
    setMessages(prev => [...prev.filter(m => m.type !== 'typing'), {
      type: 'payment_sent', from: 'me', amount: Number(montant),
      note: note || null, ref: 'EYP-•••', time: nowTime(), read: false,
    }])
    if (userId && contact.contactId) {
      api.getEchangeMois(userId, contact.contactId).then(setEchange).catch(() => {})
    }
  }

  const OVERLAYS = {
    voice:    <ActionVoiceCall  accent={accent} contact={contact} onBack={closeOverlay} />,
    video:    <ActionVideoCall  accent={accent} contact={contact} onBack={closeOverlay} />,
    profile:  <ActionProfile    accent={accent} contact={contact} onBack={closeOverlay} />,
    send:     <ActionSend       accent={accent} contact={contact} onBack={closeOverlay} onSent={onPaiementEnvoye} />,
    request:  <ActionRequest    accent={accent} contact={contact} onBack={closeOverlay} />,
    tontine:  <ActionTontine    accent={accent} contact={contact} onBack={closeOverlay} />,
    qr:       <ActionQR         accent={accent} contact={contact} onBack={closeOverlay} />,
    gallery:  <ActionGallery    accent={accent} contact={contact} onBack={closeOverlay} />,
    location: <ActionLocation   accent={accent} contact={contact} onBack={closeOverlay} onSent={onTexteEnvoye} />,
    gift:     <ActionGift       accent={accent} contact={contact} onBack={closeOverlay} />,
  }

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        // `bottom` est ajusté par le listener visualViewport pour remonter
        // le conteneur au-dessus du clavier. JAMAIS de `height` figée.
        zIndex: 200,
        display: 'flex', flexDirection: 'column',
        background: EYESPAY.bgDeep, fontFamily: 'Inter, system-ui, sans-serif',
        color: EYESPAY.text,
        overflow: 'hidden',
      }}
    >
      <ConvHeader
        accent={accent} contact={contact} onBack={onBack} echange={echange}
        onVoiceCall={() => setOverlay('voice')}
        onVideoCall={() => setOverlay('video')}
        onProfile={() => setOverlay('profile')}
        onSend={() => handleAction('send')}
        onRequest={() => handleAction('request')}
      />

      {/* Subtle chat background */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none', opacity: 0.03,
        backgroundImage: 'radial-gradient(circle at 20% 30%, #4ade80 1px, transparent 1px), radial-gradient(circle at 80% 70%, #4ade80 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }} />

      {/* Messages scroll zone */}
      <div
        ref={scrollRef}
        style={{
          flex: 1, minHeight: 0,
          overflowY: 'auto', overflowX: 'hidden',
          WebkitOverflowScrolling: 'touch',
          position: 'relative', zIndex: 1,
        }}
      >
        <div style={{ padding: '12px 12px 4px' }}>
          {messages.map((m, i) => {
            const gp = getGroupPos(messages, i)
            if (m.type === 'date')    return <CDateSep key={i} label={m.label} />
            if (m.type === 'text')    return <CTextBubble key={i} msg={m} accent={accent} groupPos={gp} />
            if (m.type === 'image')   return <CImageBubble key={i} msg={m} accent={accent} />
            if (m.type === 'location') return (
              <CLocationBubble key={i} accent={accent}
                msg={m}
                liveUpdate={m.sessionId ? livePos[m.sessionId] : null}
                liveStopped={m.sessionId ? !!stoppedLive[m.sessionId] : false}
                myActiveSessionId={myLiveShare?.sessionId}
                onStopLive={stopLiveShare}
              />
            )
            if (m.type === 'tontine') return <CTontineBubble key={i} msg={m} accent={accent} />
            if (m.type === 'gift')    return <CGiftBubble key={i} msg={m} accent={accent} />
            if (m.type === 'payment_sent' || m.type === 'payment_received')
              return <PaymentBubble key={i} msg={{ ...m, kind: m.type }} accent={accent} />
            if (m.type === 'request') return <RequestBubble key={i} msg={m} accent={accent} />
            if (m.type === 'typing')  return <CTyping key={i} name={m.who} />
            return null
          })}
          {/* Indicateur de frappe temps réel */}
          {otherTyping && <CTyping name={contact.n} />}
          <div style={{ height: 8 }} />
        </div>
      </div>

      {/* Attach sheet — absolute overlay inside fixed container */}
      {showSheet && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 50 }}>
          <AttachSheet accent={accent} onClose={() => setShowSheet(false)} onAction={handleAction} />
        </div>
      )}

      <ConvInputBar
        accent={accent}
        showSheet={showSheet}
        onAttach={() => setShowSheet(s => !s)}
        onSend={sendMessage}
        onType={notifyTyping}
      />

      {/* Full-screen overlays (calls, profile, actions) */}
      {overlay && OVERLAYS[overlay] && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 60 }}>
          {OVERLAYS[overlay]}
        </div>
      )}
    </div>
  )
}

export { ConversationV3Plus };

export default function ConversationWrapper() {
  return <ConversationV3Plus tweaks={{}} />;
}
