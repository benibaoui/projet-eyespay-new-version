// Chat V3 Plus — design fidèle conversation-v3-plus.jsx
// Fonctionnalités: réponse ciblée, long-press menu, réactions emoji, sheet pièces jointes, notes vocales

import { X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api, ApiError } from '@/lib/api';
import { formatXOF } from '@/lib/format';
import { useAuthStore } from '@/store/useAuthStore';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useToast } from '@/store/useToast';

// ── Tokens ─────────────────────────────────────────────────────
const EY = {
  bgDeep:     '#040806',
  greenMid:   '#16a34a',
  greenBright:'#4ade80',
  yellow:     '#facc15',
  rose:       '#fb7185',
  text:       '#ffffff',
  textSoft:   'rgba(255,255,255,0.62)',
  textMuted:  'rgba(255,255,255,0.40)',
  textDim:    'rgba(255,255,255,0.28)',
};

// ── Icon ───────────────────────────────────────────────────────
function Icon({ d, size = 20, stroke = 1.6, color = 'currentColor', style: s = {} }: {
  d: string; size?: number; stroke?: number; color?: string; style?: React.CSSProperties;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0, ...s }}>
      <path d={d} />
    </svg>
  );
}

// ── Avatar ─────────────────────────────────────────────────────
function Avatar({ name, size = 36, ring = '#0a1410' }: { name: string; size?: number; ring?: string }) {
  const init = (name || '?').split(' ').map((w: string) => w[0]).slice(0, 2).join('').toUpperCase();
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360;
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: `linear-gradient(135deg, oklch(0.78 0.18 ${h}), oklch(0.55 0.20 ${(h + 30) % 360}))`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#fff', fontWeight: 700, fontSize: size * 0.34,
      border: `2px solid ${ring}`, boxShadow: '0 4px 12px rgba(0,0,0,0.35)',
      flexShrink: 0,
    }}>{init}</div>
  );
}

// ── Helpers ────────────────────────────────────────────────────
const STATIC_ORIGIN = (() => {
  const base = import.meta.env.VITE_API_BASE_URL ?? '/api';
  if (base.startsWith('http')) {
    try { return new URL(base).origin; } catch { return ''; }
  }
  return '';
})();

function toStaticUrl(path: string) {
  return STATIC_ORIGIN + path;
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

// ── Types API ──────────────────────────────────────────────────
interface ApiMessage {
  id: string;
  expediteurId: string;
  destinataireId: string;
  type: string;
  contenu: string | null;
  mediaUrl: string | null;
  montant: string | null;
  transactionRef: string | null;
  lu: boolean;
  createdAt: string;
  expediteur: { id: string; nom: string };
  destinataire: { id: string; nom: string };
}

interface ContactUser { id: string; nom: string; email: string; telephone: string; typeCompte: string; }

type MsgType = 'text' | 'payment_sent' | 'payment_received' | 'payment_request' | 'system' | 'voice';

interface Reaction { emoji: string; count: number; mine: boolean; }

interface Msg {
  id: string;
  from: 'me' | 'other';
  type: MsgType;
  text?: string;
  amount?: number;
  ref?: string;
  status?: 'pending' | 'confirmed' | 'declined';
  time: string;
  date: string;
  read: boolean;
  replyTo?: { id: string; who: string; text: string };
  duration?: number;
  blobUrl?: string;
}

function toMsg(a: ApiMessage, myId: string): Msg {
  const isMine = a.expediteurId === myId;
  let type: MsgType = 'text';
  if (a.type === 'PAIEMENT_ENVOYE') type = isMine ? 'payment_sent' : 'payment_received';
  if (a.type === 'DEMANDE_ARGENT')  type = 'payment_request';
  if (a.type === 'SYSTEME')         type = 'system';
  if (a.type === 'VOCAL')           type = 'voice';

  const isVoice = type === 'voice';

  return {
    id: a.id, from: isMine ? 'me' : 'other', type,
    text: isVoice ? undefined : (a.contenu ?? undefined),
    amount: !isVoice && a.montant ? parseFloat(a.montant) : undefined,
    ref: a.transactionRef ?? undefined,
    status: type === 'payment_request' ? 'pending'
          : (type === 'payment_sent' || type === 'payment_received') ? 'confirmed' : undefined,
    time: new Date(a.createdAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
    date: new Date(a.createdAt).toDateString(),
    read: a.lu,
    duration: isVoice && a.montant ? parseFloat(a.montant) : undefined,
    blobUrl:  isVoice && a.mediaUrl ? toStaticUrl(a.mediaUrl) : undefined,
  };
}

function formatDateLabel(d: string) {
  const date = new Date(d);
  const now = new Date();
  const yest = new Date(now); yest.setDate(yest.getDate() - 1);
  if (date.toDateString() === now.toDateString()) return "Aujourd'hui";
  if (date.toDateString() === yest.toDateString()) return 'Hier';
  return date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
}

function fmtSecs(s: number) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

// ── Long-press hook ────────────────────────────────────────────
function useLongPress(cb: () => void, ms = 600) {
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancel = useCallback(() => { if (t.current) { clearTimeout(t.current); t.current = null; } }, []);
  const start  = useCallback(() => { cancel(); t.current = setTimeout(cb, ms); }, [cb, ms, cancel]);
  return {
    onTouchStart: start, onTouchEnd: cancel, onTouchMove: cancel,
    onMouseDown: start, onMouseUp: cancel, onMouseLeave: cancel,
    onContextMenu: (e: React.MouseEvent) => { e.preventDefault(); },
  };
}

// ── Séparateur date ────────────────────────────────────────────
function DateSep({ label }: { label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 4px 8px' }}>
      <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
      <span style={{
        fontSize: 9, color: EY.textMuted, fontWeight: 700,
        textTransform: 'uppercase', letterSpacing: 1,
        padding: '3px 9px', borderRadius: 999,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
      }}>{label}</span>
      <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
    </div>
  );
}

function SystemMsg({ text }: { text: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', margin: '4px 0' }}>
      <span style={{ fontSize: 10, color: EY.textMuted, background: 'rgba(255,255,255,0.04)', padding: '3px 12px', borderRadius: 999 }}>{text}</span>
    </div>
  );
}

// ── Formateur texte WhatsApp (*gras* _italique_ ~barré~ `code`) ─
function formatText(raw: string): React.ReactNode {
  const parts = raw.split(/(\*[^*]+\*|_[^_]+_|~[^~]+~|`[^`]+`)/g);
  return parts.map((p, i) => {
    if (p.length > 2 && p.startsWith('*') && p.endsWith('*'))
      return <strong key={i}>{p.slice(1, -1)}</strong>;
    if (p.length > 2 && p.startsWith('_') && p.endsWith('_'))
      return <em key={i}>{p.slice(1, -1)}</em>;
    if (p.length > 2 && p.startsWith('~') && p.endsWith('~'))
      return <s key={i}>{p.slice(1, -1)}</s>;
    if (p.length > 2 && p.startsWith('`') && p.endsWith('`'))
      return <code key={i} style={{ background: 'rgba(0,0,0,0.18)', borderRadius: 4, padding: '1px 4px', fontFamily: 'monospace', fontSize: '0.9em' }}>{p.slice(1, -1)}</code>;
    return p;
  });
}

// ── Reply preview (inside bubble) ─────────────────────────────
function ReplyPreview({ reply }: { reply: { who: string; text: string } }) {
  return (
    <div style={{
      padding: '6px 10px', borderRadius: 10, marginBottom: 6,
      background: 'rgba(0,0,0,0.22)', borderLeft: `3px solid ${EY.greenBright}`,
    }}>
      <div style={{ fontSize: 9, fontWeight: 700, color: EY.greenBright, marginBottom: 1 }}>{reply.who}</div>
      <div style={{
        fontSize: 11, color: 'rgba(255,255,255,0.65)',
        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
      }}>{reply.text}</div>
    </div>
  );
}

// ── Réactions sous bulle ───────────────────────────────────────
function Reactions({ reactions, mine }: { reactions: Reaction[]; mine: boolean }) {
  if (!reactions.length) return null;
  return (
    <div style={{ display: 'flex', gap: 4, marginTop: 2, flexDirection: mine ? 'row-reverse' : 'row' }}>
      {reactions.map((r, i) => (
        <div key={i} style={{
          display: 'inline-flex', alignItems: 'center', gap: 3,
          padding: '2px 7px', borderRadius: 999,
          background: r.mine ? `${EY.greenBright}22` : 'rgba(255,255,255,0.06)',
          border: r.mine ? `1px solid ${EY.greenBright}66` : '1px solid rgba(255,255,255,0.08)',
          fontSize: 11,
        }}>
          <span>{r.emoji}</span>
          {r.count > 1 && <span style={{ fontSize: 9, fontWeight: 700, color: '#fff' }}>{r.count}</span>}
        </div>
      ))}
    </div>
  );
}

// ── Bulle texte ────────────────────────────────────────────────
function TextBubble({ msg, contactName, reactions, onLongPress }: {
  msg: Msg; contactName: string;
  reactions: Reaction[];
  onLongPress: (msgId: string, y: number) => void;
}) {
  const mine = msg.from === 'me';
  const ref = useRef<HTMLDivElement>(null);

  const lp = useLongPress(() => {
    const y = ref.current?.getBoundingClientRect().top ?? 300;
    onLongPress(msg.id, y);
  });

  return (
    <div ref={ref} style={{
      display: 'flex', flexDirection: mine ? 'row-reverse' : 'row',
      alignItems: 'flex-end', gap: 8, marginBottom: 5,
    }}>
      {!mine && <Avatar name={contactName} size={26} ring={EY.bgDeep} />}
      <div style={{
        maxWidth: '74%', display: 'flex', flexDirection: 'column',
        alignItems: mine ? 'flex-end' : 'flex-start', gap: 2,
      }}>
        <div {...lp} style={{
          padding: '9px 14px',
          borderRadius: mine ? '20px 20px 6px 20px' : '20px 20px 20px 6px',
          background: mine ? `linear-gradient(135deg, ${EY.greenBright}, ${EY.greenMid})` : 'rgba(255,255,255,0.05)',
          border: mine ? 'none' : '1px solid rgba(255,255,255,0.07)',
          color: mine ? '#06231a' : '#fff',
          fontSize: 15.5, fontWeight: 500, lineHeight: 1.45,
          boxShadow: mine ? `0 6px 14px ${EY.greenBright}40` : 'none',
          userSelect: 'none', WebkitUserSelect: 'none',
          cursor: 'pointer',
        }}>
          {msg.replyTo && <ReplyPreview reply={msg.replyTo} />}
          {msg.text ? formatText(msg.text) : null}
        </div>
        <Reactions reactions={reactions} mine={mine} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '0 4px', marginTop: 1 }}>
          <span style={{ fontSize: 9, color: EY.textDim, fontWeight: 600 }}>{msg.time}</span>
          {mine && (
            <Icon d={msg.read ? 'm6 12 4 4 12-14M2 12l4 4' : 'm5 12 5 5 9-12'}
              size={12} color={msg.read ? EY.greenBright : EY.textDim} stroke={2} />
          )}
        </div>
      </div>
    </div>
  );
}

// ── Bulle vocale ───────────────────────────────────────────────
function VoiceBubble({ msg, blobUrl, reactions, onLongPress }: {
  msg: Msg; blobUrl?: string; reactions: Reaction[];
  onLongPress: (msgId: string, y: number) => void;
}) {
  const mine = msg.from === 'me';
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const bars = [4, 8, 12, 9, 14, 6, 10, 16, 11, 7, 13, 5, 9, 12, 8, 6];

  const lp = useLongPress(() => {
    const y = ref.current?.getBoundingClientRect().top ?? 300;
    onLongPress(msg.id, y);
  });

  function togglePlay() {
    if (!blobUrl) return;
    if (playing) {
      audioRef.current?.pause();
      setPlaying(false);
    } else {
      if (!audioRef.current) {
        audioRef.current = new Audio(blobUrl);
        audioRef.current.onended = () => setPlaying(false);
      }
      audioRef.current.play().catch(() => {});
      setPlaying(true);
    }
  }

  return (
    <div ref={ref} style={{
      display: 'flex', flexDirection: mine ? 'row-reverse' : 'row',
      alignItems: 'flex-end', gap: 8, marginBottom: 5,
    }}>
      {!mine && <Avatar name="" size={26} ring={EY.bgDeep} />}
      <div style={{ maxWidth: '74%', display: 'flex', flexDirection: 'column', alignItems: mine ? 'flex-end' : 'flex-start', gap: 2 }}>
        <div {...lp} style={{
          display: 'flex', alignItems: 'center', gap: 10, padding: '9px 14px',
          borderRadius: mine ? '20px 20px 6px 20px' : '20px 20px 20px 6px',
          background: mine ? `linear-gradient(135deg, ${EY.greenBright}, ${EY.greenMid})` : 'rgba(255,255,255,0.05)',
          border: mine ? 'none' : '1px solid rgba(255,255,255,0.07)',
          color: mine ? '#06231a' : '#fff', minWidth: 180,
          userSelect: 'none', WebkitUserSelect: 'none', cursor: 'pointer',
        }}>
          <button onClick={togglePlay} style={{
            width: 28, height: 28, borderRadius: '50%',
            background: mine ? 'rgba(6,35,26,0.20)' : 'rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: 'none', cursor: 'pointer', flexShrink: 0,
          }}>
            {playing
              ? <Icon d="M6 4h4v16H6zM14 4h4v16h-4z" size={11} color={mine ? '#06231a' : '#fff'} stroke={0} style={{ fill: mine ? '#06231a' : '#fff' }} />
              : <Icon d="M5 4 18 12 5 20z" size={11} stroke={0} color={mine ? '#06231a' : '#fff'} style={{ fill: mine ? '#06231a' : '#fff' }} />
            }
          </button>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 2, height: 22 }}>
            {bars.map((h, i) => (
              <div key={i} style={{
                width: 2, height: playing ? Math.max(2, h * (1 + Math.sin(Date.now() / 200 + i) * 0.3)) : h,
                borderRadius: 999,
                background: mine ? 'rgba(6,35,26,0.55)' : 'rgba(255,255,255,0.45)',
                opacity: i < 5 ? 1 : 0.6,
                transition: playing ? 'height 0.15s ease' : 'none',
              }} />
            ))}
          </div>
          <span style={{ fontSize: 11, fontWeight: 700, opacity: 0.7 }}>
            {fmtSecs(msg.duration ?? 0)}
          </span>
        </div>
        <Reactions reactions={reactions} mine={mine} />
        <span style={{ fontSize: 9, color: EY.textDim, fontWeight: 600, padding: '0 4px' }}>{msg.time}</span>
      </div>
    </div>
  );
}

// ── Bulle paiement ─────────────────────────────────────────────
function PaymentBubble({ msg, onCopyRef }: { msg: Msg; onCopyRef?: (ref: string) => void }) {
  const mine = msg.from === 'me';
  const sent = msg.type === 'payment_sent';
  const color = sent ? EY.rose : EY.greenBright;
  return (
    <div style={{ display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start', marginBottom: 6, marginTop: 6 }}>
      <div style={{ maxWidth: '80%', display: 'flex', flexDirection: 'column', alignItems: mine ? 'flex-end' : 'flex-start', gap: 4 }}>
        <div style={{
          padding: 14, borderRadius: 20,
          background: 'linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))',
          border: `1px solid ${color}40`, boxShadow: `0 0 24px ${color}1f`,
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%', background: `radial-gradient(circle, ${color}33 0%, transparent 70%)` }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8, position: 'relative' }}>
            <div style={{ width: 22, height: 22, borderRadius: 7, background: `${color}26`, color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon d={sent ? 'M7 17 17 7M9 7h8v8' : 'M17 7 7 17M15 17H7v-8'} size={12} color={color} />
            </div>
            <span style={{ fontSize: 10, fontWeight: 700, color, textTransform: 'uppercase', letterSpacing: 0.8 }}>
              {sent ? 'Paiement envoyé' : 'Paiement reçu'}
            </span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#fff', letterSpacing: -0.6, lineHeight: 1, position: 'relative' }}>
            {sent ? '-' : '+'}{formatXOF(msg.amount!)}
            <span style={{ fontSize: 11, opacity: 0.55, fontWeight: 700, marginLeft: 4 }}>XOF</span>
          </div>
          {msg.text && <div style={{ fontSize: 11, color: EY.textSoft, marginTop: 6, fontStyle: 'italic', position: 'relative' }}>"{msg.text}"</div>}
          <div style={{ marginTop: 10, paddingTop: 8, borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 9, color: EY.textMuted, fontFamily: 'monospace' }}>
              {msg.ref && (<>
                <span>Réf · {msg.ref.slice(0, 12)}</span>
                <button onClick={() => msg.ref && onCopyRef?.(msg.ref)} style={{ background: 'none', border: 'none', color: EY.textDim, cursor: 'pointer', padding: 0 }}>
                  <Icon d="M8 4h11a2 2 0 0 1 2 2v11M4 8v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z" size={12} color={EY.textDim} />
                </button>
              </>)}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: EY.greenBright, boxShadow: `0 0 6px ${EY.greenBright}` }} />
              <span style={{ fontSize: 9, fontWeight: 700, color: EY.greenBright }}>Confirmé</span>
            </div>
          </div>
        </div>
        <span style={{ fontSize: 9, color: EY.textDim, fontWeight: 600, padding: '0 4px' }}>{msg.time}</span>
      </div>
    </div>
  );
}

// ── Bulle demande d'argent ─────────────────────────────────────
function RequestBubble({ msg, onAccept, onDecline }: {
  msg: Msg; onAccept: (id: string) => void; onDecline: (id: string) => void;
}) {
  const mine = msg.from === 'me';
  return (
    <div style={{ display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start', marginBottom: 6, marginTop: 6 }}>
      <div style={{ maxWidth: '82%', display: 'flex', flexDirection: 'column', alignItems: mine ? 'flex-end' : 'flex-start', gap: 4 }}>
        <div style={{
          borderRadius: 22, overflow: 'hidden',
          background: 'linear-gradient(135deg, rgba(250,204,21,0.10), rgba(250,204,21,0.02))',
          border: '1px solid rgba(250,204,21,0.35)', boxShadow: '0 0 22px rgba(250,204,21,0.10)',
          position: 'relative',
        }}>
          <div style={{ position: 'absolute', top: -20, right: -20, width: 90, height: 90, borderRadius: '50%', background: 'radial-gradient(circle, rgba(250,204,21,0.30) 0%, transparent 70%)' }} />
          <div style={{ padding: '14px 16px 10px', position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
              <div style={{ width: 22, height: 22, borderRadius: 7, background: 'rgba(250,204,21,0.20)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon d="M3 7h18v10H3zM3 11h18M8 15h4" size={12} color={EY.yellow} />
              </div>
              <span style={{ fontSize: 10, fontWeight: 700, color: EY.yellow, textTransform: 'uppercase', letterSpacing: 0.8 }}>Demande d'argent</span>
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: -0.6, lineHeight: 1 }}>
              {formatXOF(msg.amount!)}<span style={{ fontSize: 12, opacity: 0.55, fontWeight: 700, marginLeft: 4 }}>XOF</span>
            </div>
            {msg.text && <div style={{ fontSize: 12, color: EY.textSoft, marginTop: 6, fontStyle: 'italic' }}>"{msg.text}"</div>}
            {msg.status === 'confirmed' && (
              <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 5 }}>
                <Icon d="m6 12 4 4 12-14M2 12l4 4" size={14} color={EY.greenBright} stroke={2} />
                <span style={{ fontSize: 10, fontWeight: 700, color: EY.greenBright }}>Payé</span>
              </div>
            )}
            {msg.status === 'declined' && (
              <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 5 }}>
                <Icon d="M18 6 6 18M6 6l12 12" size={14} color={EY.rose} stroke={2} />
                <span style={{ fontSize: 10, fontWeight: 700, color: EY.rose }}>Refusé</span>
              </div>
            )}
          </div>
          {!mine && msg.status === 'pending' && (
            <div style={{ display: 'flex', borderTop: '1px solid rgba(250,204,21,0.20)' }}>
              <button onClick={() => onDecline(msg.id)} style={{
                flex: 1, padding: '10px 0', fontSize: 12, fontWeight: 700, color: EY.textSoft,
                background: 'none', border: 'none', cursor: 'pointer',
                borderRight: '1px solid rgba(250,204,21,0.20)',
              }}>Refuser</button>
              <button onClick={() => onAccept(msg.id)} style={{
                flex: 1.4, padding: '10px 0', fontSize: 12, fontWeight: 800, color: EY.yellow,
                background: 'rgba(250,204,21,0.10)', border: 'none', cursor: 'pointer',
              }}>Payer {formatXOF(msg.amount!)} XOF</button>
            </div>
          )}
        </div>
        <span style={{ fontSize: 9, color: EY.textDim, fontWeight: 600, padding: '0 4px' }}>{msg.time}</span>
      </div>
    </div>
  );
}

// ── Indicateur frappe ──────────────────────────────────────────
function TypingIndicator({ name }: { name: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginBottom: 6 }}>
      <Avatar name={name} size={26} ring={EY.bgDeep} />
      <div style={{ padding: '10px 14px', borderRadius: '20px 20px 20px 6px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', gap: 4 }}>
        {[0, 1, 2].map((i) => (
          <span key={i} style={{
            width: 5, height: 5, borderRadius: '50%', background: 'rgba(255,255,255,0.5)',
            display: 'inline-block', animation: `eyp-typing 1.2s ${i * 0.15}s infinite`,
          }} />
        ))}
      </div>
    </div>
  );
}

// ── Header ─────────────────────────────────────────────────────
function ChatHeader({ contact, onBack, onSend, onRequest }: {
  contact: ContactUser | null; onBack: () => void; onSend: () => void; onRequest: () => void;
}) {
  const name = contact?.nom ?? '…';
  return (
    <div style={{
      zIndex: 6, flexShrink: 0,
      background: 'rgba(10,26,19,0.92)', backdropFilter: 'blur(20px) saturate(160%)',
      WebkitBackdropFilter: 'blur(20px) saturate(160%)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      paddingTop: 'env(safe-area-inset-top, 8px)',
    }}>
      <div style={{ padding: '6px 14px 8px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <button onClick={onBack} style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', cursor: 'pointer', flexShrink: 0,
        }}><Icon d="m15 6-6 6 6 6" size={18} /></button>

        <div style={{ position: 'relative', flexShrink: 0 }}>
          <Avatar name={name} size={36} ring={EY.bgDeep} />
          <div style={{ position: 'absolute', bottom: 0, right: 0, width: 11, height: 11, borderRadius: '50%', background: EY.greenBright, border: '2px solid #0a1a13' }} />
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</span>
            <Icon d="M9 12l2 2 4-4M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" size={12} color={EY.greenBright} />
          </div>
          <div style={{ fontSize: 10, color: EY.greenBright, fontWeight: 600 }}>En ligne</div>
        </div>

        <button style={{ width: 34, height: 34, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }}>
          <Icon d="M22 17a2 2 0 0 1-2 2c-9 0-17-8-17-17a2 2 0 0 1 2-2h3l2 5-2 1a11 11 0 0 0 6 6l1-2 5 2v5z" size={16} />
        </button>
        <button style={{ width: 34, height: 34, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }}>
          <Icon d="M23 7l-7 5 7 5V7zM2 5h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" size={16} />
        </button>
      </div>

      <div style={{ padding: '4px 14px 10px', display: 'flex', gap: 8 }}>
        <button onClick={onSend} style={{
          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          padding: '8px 0', borderRadius: 12,
          background: `linear-gradient(135deg, ${EY.greenBright}, ${EY.greenMid})`,
          color: '#06231a', fontSize: 12, fontWeight: 800,
          boxShadow: `0 4px 12px ${EY.greenBright}40`, border: 'none', cursor: 'pointer',
        }}>
          <Icon d="m22 2-7 20-4-9-9-4 20-7z" size={14} color="#06231a" /> Envoyer
        </button>
        <button onClick={onRequest} style={{
          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          padding: '8px 0', borderRadius: 12,
          background: 'rgba(250,204,21,0.10)', border: '1px solid rgba(250,204,21,0.30)',
          color: EY.yellow, fontSize: 12, fontWeight: 800, cursor: 'pointer',
        }}>
          <Icon d="M3 7h18v10H3zM3 11h18M8 15h4" size={14} color={EY.yellow} /> Demander
        </button>
      </div>
    </div>
  );
}

// ── Sheet pièces jointes ───────────────────────────────────────
function AttachSheet({ onClose, onSend, onRequest }: { onClose: () => void; onSend: () => void; onRequest: () => void }) {
  const actions = [
    { l: 'Envoyer', sub: 'argent', ic: 'm22 2-7 20-4-9-9-4 20-7z', c: EY.greenBright, action: () => { onClose(); onSend(); } },
    { l: 'Demander', sub: 'argent', ic: 'M3 7h18v10H3zM3 11h18M8 15h4', c: EY.yellow, action: () => { onClose(); onRequest(); } },
    { l: 'QR Code', sub: 'partager', ic: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z', c: '#22d3ee', action: onClose },
    { l: 'Photo', sub: 'caméra', ic: 'M3 8h4l2-3h6l2 3h4v11H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', c: EY.rose, action: onClose },
    { l: 'Galerie', sub: 'images', ic: 'M3 5h18v14H3zM3 16l5-5 5 5M14 14l3-3 4 4', c: '#22d3ee', action: onClose },
    { l: 'Position', sub: 'partager', ic: 'M12 2a8 8 0 0 1 8 8c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 8-8zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', c: '#f97316', action: onClose },
    { l: 'Fichier', sub: 'document', ic: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 13h6M9 17h4', c: EY.textSoft, action: onClose },
    { l: 'Tontine', sub: 'inviter', ic: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75', c: '#a78bfa', action: onClose },
    { l: 'Cadeau', sub: 'eGift', ic: 'M3 12h18v9H3zM3 7h18v5H3zM12 7v14M12 7s-2-5-5-5-3 3 0 4 5 1 5 1zM12 7s2-5 5-5 3 3 0 4-5 1-5 1z', c: '#4ade80', action: onClose },
  ];
  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 40, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(2px)' }} />
      <div style={{
        position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 41,
        background: 'linear-gradient(180deg, #0a1a13 0%, #050a08 100%)',
        borderRadius: '24px 24px 0 0', border: '1px solid rgba(255,255,255,0.06)',
        borderBottom: 'none', padding: '10px 18px 34px',
        animation: 'cv-slide-up 0.28s ease-out',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
          <div style={{ width: 38, height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.18)' }} />
        </div>
        <div style={{ fontSize: 11, color: EY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 14, textAlign: 'center' }}>Actions rapides</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {actions.map((a, i) => (
            <button key={i} onClick={a.action} style={{
              padding: '14px 6px 10px', borderRadius: 18,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
              cursor: 'pointer',
            }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: `${a.c}1f`, color: a.c, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 14px ${a.c}33` }}>
                <Icon d={a.ic} size={18} color={a.c} />
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#fff' }}>{a.l}</div>
                <div style={{ fontSize: 9, color: EY.textMuted, marginTop: 1 }}>{a.sub}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

// ── Context menu (long-press) ──────────────────────────────────
function ContextSheet({ msg, msgY, contactName, onClose, onReply, onReact, onCopy, onDelete }: {
  msg: Msg; msgY: number; contactName: string;
  onClose: () => void;
  onReply: () => void;
  onReact: (emoji: string) => void;
  onCopy: () => void;
  onDelete: () => void;
}) {
  const emojis = ['❤️', '🎉', '🙏', '👏', '😂', '🔥'];
  const stripY = Math.min(Math.max(msgY - 64, 80), window.innerHeight - 280);

  const actions = [
    { l: 'Répondre', ic: 'M9 17 4 12l5-5M4 12h11a5 5 0 0 1 5 5v3', c: '#fff', fn: () => { onReply(); onClose(); } },
    { l: 'Copier le texte', ic: 'M8 4h11a2 2 0 0 1 2 2v11M4 8v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z', c: '#fff', fn: () => { onCopy(); onClose(); } },
    { l: 'Épingler', ic: 'M12 17v5M5 9h14M9 9V3h6v6M7 9h10l-1 8H8z', c: EY.greenBright, fn: onClose },
    { l: 'Renvoyer', ic: 'm13 7 5 5-5 5M5 12h13', c: '#fff', fn: onClose },
    { l: 'Marquer important', ic: 'M12 2l3 7 7 .5-5.5 4.5L18 21l-6-4-6 4 1.5-7L2 9.5 9 9z', c: EY.yellow, fn: onClose },
    { l: 'Supprimer', ic: 'M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6', c: EY.rose, fn: () => { onDelete(); onClose(); } },
  ];

  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 40, background: 'rgba(0,0,0,0.60)', backdropFilter: 'blur(3px)' }} />

      {/* Barre emoji flottante */}
      <div style={{
        position: 'fixed', left: 16, top: stripY, zIndex: 42,
        padding: '8px 10px', borderRadius: 999,
        background: 'rgba(15,26,20,0.97)', backdropFilter: 'blur(24px) saturate(160%)',
        border: '1px solid rgba(255,255,255,0.10)', boxShadow: '0 12px 30px rgba(0,0,0,0.50)',
        display: 'flex', gap: 4, animation: 'cv-pop 0.2s ease-out',
      }}>
        {emojis.map((e, i) => (
          <button key={i} onClick={() => { onReact(e); onClose(); }} style={{
            width: 38, height: 38, borderRadius: '50%', background: 'transparent',
            border: '1px solid transparent', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: 20, cursor: 'pointer',
          }}>{e}</button>
        ))}
        <button onClick={() => { }} style={{
          width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: 16, cursor: 'pointer', color: EY.textSoft,
        }}>＋</button>
      </div>

      {/* Sheet contextuel */}
      <div style={{
        position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 41,
        background: 'linear-gradient(180deg, #0a1a13 0%, #050a08 100%)',
        borderRadius: '24px 24px 0 0', border: '1px solid rgba(255,255,255,0.06)',
        borderBottom: 'none', padding: '10px 16px 34px',
        animation: 'cv-slide-up 0.28s ease-out',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
          <div style={{ width: 38, height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.18)' }} />
        </div>
        {/* Aperçu du message ciblé */}
        {msg.type === 'text' && msg.text && (
          <div style={{
            margin: '0 0 10px', padding: '8px 12px', borderRadius: 12,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
          }}>
            <div style={{ fontSize: 9, color: EY.textMuted, fontWeight: 700, marginBottom: 2 }}>
              {msg.from === 'me' ? 'Votre message' : contactName}
            </div>
            <div style={{ fontSize: 13, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{msg.text}</div>
          </div>
        )}
        {actions.map((a, i) => (
          <button key={i} onClick={a.fn} style={{
            width: '100%', display: 'flex', alignItems: 'center', gap: 14,
            padding: '12px 4px', background: 'none', border: 'none',
            borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.04)',
            cursor: 'pointer',
          }}>
            <span style={{ color: a.c, width: 18, flexShrink: 0 }}><Icon d={a.ic} size={18} color={a.c} /></span>
            <span style={{ fontSize: 14, fontWeight: 600, color: a.c, flex: 1, textAlign: 'left' }}>{a.l}</span>
            <Icon d="m9 18 6-6-6-6" size={14} color={EY.textDim} />
          </button>
        ))}
      </div>
    </>
  );
}

// ── Barre de réponse (au-dessus de l'input) ────────────────────
function ReplyBar({ replyTo, onClear }: { replyTo: { who: string; text: string }; onClear: () => void }) {
  return (
    <div style={{
      display: 'flex', gap: 10, alignItems: 'center',
      padding: '6px 10px', borderRadius: 10, marginBottom: 6,
      background: 'rgba(255,255,255,0.04)', borderLeft: `3px solid ${EY.greenBright}`,
    }}>
      <Icon d="M9 17 4 12l5-5M4 12h11a5 5 0 0 1 5 5v3" size={14} color={EY.greenBright} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 9, fontWeight: 700, color: EY.greenBright }}>Réponse à {replyTo.who}</div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{replyTo.text}</div>
      </div>
      <button onClick={onClear} style={{
        width: 22, height: 22, borderRadius: '50%', background: 'rgba(255,255,255,0.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff', border: 'none', cursor: 'pointer', flexShrink: 0,
      }}>
        <Icon d="M6 6 18 18M18 6 6 18" size={11} />
      </button>
    </div>
  );
}

// ── Barre d'enregistrement vocal ───────────────────────────────
function RecordingBar({ seconds, onCancel, onStop }: { seconds: number; onCancel: () => void; onStop: () => void }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '10px 14px 24px',
      background: 'rgba(10,26,19,0.92)', backdropFilter: 'blur(20px)',
      borderTop: '1px solid rgba(255,255,255,0.06)',
    }}>
      <button onClick={onCancel} style={{
        width: 40, height: 40, borderRadius: 14,
        background: 'rgba(251,113,133,0.12)', border: '1px solid rgba(251,113,133,0.25)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: EY.rose, cursor: 'pointer', flexShrink: 0,
      }}>
        <Icon d="M18 6 6 18M6 6l12 12" size={18} color={EY.rose} />
      </button>

      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 14px', borderRadius: 999,
        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(251,113,133,0.30)',
      }}>
        <span style={{
          width: 8, height: 8, borderRadius: '50%', background: EY.rose,
          boxShadow: `0 0 8px ${EY.rose}`, animation: 'eyp-pulse 1s ease-in-out infinite',
          flexShrink: 0,
        }} />
        <span style={{ fontSize: 13, color: '#fff', fontWeight: 600 }}>Enregistrement…</span>
        <span style={{ fontSize: 13, color: EY.rose, fontWeight: 700, fontFamily: 'monospace', marginLeft: 'auto' }}>
          {fmtSecs(seconds)}
        </span>
      </div>

      <button onClick={onStop} style={{
        width: 40, height: 40, borderRadius: 14,
        background: `linear-gradient(135deg, ${EY.greenBright}, ${EY.greenMid})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#06231a', border: 'none', cursor: 'pointer', flexShrink: 0,
        boxShadow: `0 4px 12px ${EY.greenBright}40`,
      }}>
        <Icon d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" size={18} color="#06231a" />
      </button>
    </div>
  );
}

// ── Input bar ──────────────────────────────────────────────────
function ChatInputBar({ text, onChange, onSend, onAttach, onStartRecording, replyTo, onClearReply }: {
  text: string; onChange: (v: string) => void; onSend: () => void; onAttach: () => void;
  onStartRecording: () => void;
  replyTo: { who: string; text: string } | null;
  onClearReply: () => void;
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 160) + 'px';
  }, [text]);

  return (
    <div style={{
      padding: replyTo ? '6px 14px 10px' : '10px 14px 10px',
      paddingBottom: 'max(env(safe-area-inset-bottom, 0px), 10px)',
      background: 'rgba(10,26,19,0.92)', backdropFilter: 'blur(20px) saturate(160%)',
      WebkitBackdropFilter: 'blur(20px) saturate(160%)',
      borderTop: '1px solid rgba(255,255,255,0.06)',
    }}>
      {replyTo && <ReplyBar replyTo={replyTo} onClear={onClearReply} />}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button onClick={onAttach} style={{
          width: 40, height: 40, borderRadius: 14,
          background: `linear-gradient(135deg, ${EY.greenBright}, ${EY.greenMid})`,
          color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 4px 12px ${EY.greenBright}40`, flexShrink: 0, border: 'none', cursor: 'pointer',
        }}>
          <Icon d="M12 5v14M5 12h14" size={18} color="#06231a" />
        </button>

        <div style={{
          flex: 1, display: 'flex', alignItems: 'flex-end', gap: 8, padding: '8px 14px',
          borderRadius: 22, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
        }}>
          <textarea
            ref={textareaRef}
            value={text}
            rows={1}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); onSend(); } }}
            placeholder={replyTo ? 'Tape ta réponse…' : 'Message…'}
            style={{
              flex: 1, background: 'none', border: 'none', outline: 'none',
              color: '#fff', fontSize: 17, lineHeight: 1.45, resize: 'none',
              overflow: 'hidden', fontFamily: 'inherit',
            }}
          />
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: EY.textSoft }}>
            <Icon d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" size={18} color={EY.textSoft} />
          </button>
        </div>

        {text.trim() ? (
          <button onClick={onSend} style={{
            width: 40, height: 40, borderRadius: 14,
            background: `linear-gradient(135deg, ${EY.greenBright}, ${EY.greenMid})`,
            color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: 'none', cursor: 'pointer', flexShrink: 0,
          }}>
            <Icon d="m22 2-7 20-4-9-9-4 20-7z" size={16} color="#06231a" />
          </button>
        ) : (
          <button
            onPointerDown={onStartRecording}
            style={{
              width: 40, height: 40, borderRadius: 14,
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
              color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', flexShrink: 0,
            }}>
            <Icon d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM19 11a7 7 0 0 1-14 0M12 18v3M9 21h6" size={16} />
          </button>
        )}
      </div>
    </div>
  );
}

// ── Sheet envoi d'argent ───────────────────────────────────────
function SendMoneySheet({ contactName, balance, sending, error, onClose, onSend }: {
  contactName: string; balance: number; sending: boolean; error: string | null;
  onClose: () => void; onSend: (amount: number, note: string) => void;
}) {
  const [amount, setAmount] = useState('');
  const [note, setNote]     = useState('');
  const QUICK = [1000, 5000, 10000, 25000, 50000];
  function appendDigit(d: string) {
    if (d === '.' && amount.includes('.')) return;
    if (amount === '0' && d !== '.') { setAmount(d); return; }
    setAmount((p) => (p.length < 9 ? p + d : p));
  }
  const num = parseFloat(amount) || 0;
  const fees = num > 0 ? Math.ceil(num * 0.01) : 0;
  const soldeApres = balance - num - fees;
  const canSend = num > 0 && soldeApres >= 0 && !sending;
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.60)', backdropFilter: 'blur(6px)' }} onClick={onClose} />
      <div style={{ position: 'relative', background: EY.bgDeep, borderRadius: '24px 24px 0 0', borderTop: '1px solid rgba(255,255,255,0.08)', paddingBottom: 32, maxHeight: '92dvh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0 4px' }}>
          <div style={{ width: 40, height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.15)' }} />
        </div>
        <div style={{ padding: '0 20px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: '#fff', margin: 0 }}>Envoyer de l'argent</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: EY.textSoft }}><X size={20} strokeWidth={1.5} /></button>
        </div>
        <div style={{ margin: '0 20px 16px', padding: 12, borderRadius: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: 12 }}>
          <Avatar name={contactName} size={40} ring={EY.bgDeep} />
          <div>
            <p style={{ fontSize: 14, fontWeight: 600, color: '#fff', margin: 0 }}>{contactName}</p>
            <p style={{ fontSize: 11, color: EY.textMuted, margin: '2px 0 0' }}>Virement instantané</p>
          </div>
        </div>
        <div style={{ textAlign: 'center', padding: '0 0 16px' }}>
          <p style={{ fontSize: 11, color: EY.textMuted, marginBottom: 8 }}>Montant</p>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 6 }}>
            <span style={{ fontSize: 48, fontWeight: 800, color: '#fff', letterSpacing: -2 }}>{amount ? formatXOF(num) : '0'}</span>
            <span style={{ fontSize: 14, color: EY.textMuted }}>XOF</span>
          </div>
          {num > 0 && (
            <p style={{ fontSize: 11, color: soldeApres >= 0 ? EY.greenBright : EY.rose, marginTop: 6 }}>
              Solde après : {formatXOF(Math.max(0, soldeApres))} XOF
            </p>
          )}
        </div>
        <div style={{ display: 'flex', gap: 8, padding: '0 20px 12px', overflowX: 'auto' }}>
          {QUICK.map((q) => (
            <button key={q} onClick={() => setAmount(String(q))} style={{
              flexShrink: 0, padding: '6px 12px', borderRadius: 999,
              background: num === q ? `${EY.greenBright}22` : 'rgba(255,255,255,0.05)',
              border: `1px solid ${num === q ? EY.greenBright + '66' : 'rgba(255,255,255,0.10)'}`,
              color: num === q ? EY.greenBright : EY.textSoft, fontSize: 12, fontWeight: 700, cursor: 'pointer',
            }}>{formatXOF(q)}</button>
          ))}
        </div>
        <div style={{ padding: '0 20px 12px' }}>
          <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ajouter une note (optionnel)"
            style={{ width: '100%', padding: '10px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)', color: '#fff', fontSize: 13, outline: 'none', boxSizing: 'border-box' }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, margin: '0 20px 12px', borderRadius: 16, overflow: 'hidden', background: 'rgba(255,255,255,0.04)' }}>
          {['1','2','3','4','5','6','7','8','9','.','0','⌫'].map((k) => (
            <button key={k} onClick={() => k === '⌫' ? setAmount((p) => p.slice(0, -1)) : appendDigit(k)} style={{
              padding: '16px 0', fontSize: 20, fontWeight: 600, color: '#fff',
              background: 'rgba(255,255,255,0.03)', border: 'none', cursor: 'pointer',
            }}>{k}</button>
          ))}
        </div>
        {num > 0 && (
          <div style={{ margin: '0 20px 12px', padding: '10px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', fontSize: 12, color: EY.textMuted }}>
            <span>Frais EyesPay (1%)</span>
            <span style={{ color: '#fff', fontWeight: 600 }}>{formatXOF(fees)} XOF</span>
          </div>
        )}
        {error && (
          <div style={{ margin: '0 20px 12px', padding: '10px 14px', borderRadius: 12, background: 'rgba(251,113,133,0.10)', border: '1px solid rgba(251,113,133,0.25)', color: EY.rose, fontSize: 12 }}>{error}</div>
        )}
        <div style={{ padding: '0 20px' }}>
          <button disabled={!canSend} onClick={() => onSend(num, note)} style={{
            width: '100%', padding: '14px 0', borderRadius: 16,
            background: canSend ? `linear-gradient(135deg, ${EY.greenBright}, ${EY.greenMid})` : 'rgba(255,255,255,0.08)',
            color: canSend ? '#06231a' : EY.textDim,
            fontSize: 15, fontWeight: 800, border: 'none', cursor: canSend ? 'pointer' : 'not-allowed',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}>
            {sending && <span style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid rgba(6,35,26,0.3)', borderTopColor: '#06231a', animation: 'eyp-spin 0.7s linear infinite', display: 'inline-block' }} />}
            {sending ? 'Envoi…' : `Envoyer${num > 0 ? ` ${formatXOF(num)} XOF` : ''}`}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Sheet demande d'argent ─────────────────────────────────────
function RequestMoneySheet({ contactName, onClose, onRequest }: {
  contactName: string; onClose: () => void; onRequest: (amount: number, reason: string) => void;
}) {
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const QUICK = [1000, 2500, 5000, 10000];
  const num = parseFloat(amount) || 0;
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.60)', backdropFilter: 'blur(6px)' }} onClick={onClose} />
      <div style={{ position: 'relative', background: EY.bgDeep, borderRadius: '24px 24px 0 0', borderTop: '1px solid rgba(255,255,255,0.08)', paddingBottom: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0 4px' }}>
          <div style={{ width: 40, height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.15)' }} />
        </div>
        <div style={{ padding: '0 20px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: '#fff', margin: 0 }}>Demander de l'argent</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: EY.textSoft }}><X size={20} strokeWidth={1.5} /></button>
        </div>
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <p style={{ fontSize: 11, color: EY.textMuted, marginBottom: 8 }}>Montant demandé à {contactName.split(' ')[0]}</p>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 6 }}>
            <span style={{ fontSize: 48, fontWeight: 800, color: '#fff', letterSpacing: -2 }}>{amount ? formatXOF(num) : '0'}</span>
            <span style={{ fontSize: 14, color: EY.textMuted }}>XOF</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, padding: '0 20px 12px' }}>
          {QUICK.map((q) => (
            <button key={q} onClick={() => setAmount(String(q))} style={{
              flex: 1, padding: '8px 0', borderRadius: 999,
              background: num === q ? 'rgba(250,204,21,0.20)' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${num === q ? 'rgba(250,204,21,0.50)' : 'rgba(255,255,255,0.10)'}`,
              color: num === q ? EY.yellow : EY.textSoft, fontSize: 12, fontWeight: 700, cursor: 'pointer',
            }}>{formatXOF(q)}</button>
          ))}
        </div>
        <div style={{ padding: '0 20px 8px' }}>
          <input value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ''))} placeholder="Autre montant…" inputMode="numeric"
            style={{ width: '100%', padding: '10px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)', color: '#fff', fontSize: 13, outline: 'none', boxSizing: 'border-box', marginBottom: 10 }} />
          <textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Raison (ex : déjeuner, course…)" rows={2}
            style={{ width: '100%', padding: '10px 14px', borderRadius: 12, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)', color: '#fff', fontSize: 13, outline: 'none', resize: 'none', boxSizing: 'border-box' }} />
        </div>
        <div style={{ padding: '0 20px' }}>
          <button disabled={num <= 0} onClick={() => { onRequest(num, reason); onClose(); }} style={{
            width: '100%', padding: '14px 0', borderRadius: 16,
            background: num > 0 ? 'linear-gradient(135deg,#f59e0b,#f97316)' : 'rgba(255,255,255,0.08)',
            color: num > 0 ? '#fff' : EY.textDim,
            fontSize: 15, fontWeight: 800, border: 'none', cursor: num > 0 ? 'pointer' : 'not-allowed',
          }}>
            Envoyer la demande {num > 0 ? `· ${formatXOF(num)} XOF` : ''}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Composant principal ────────────────────────────────────────
export default function Chat() {
  const navigate   = useNavigate();
  useThemeColor('#0a1a13');
  const toast      = useToast();
  const { userId: contactId } = useParams<{ userId: string }>();
  const currentUser = useAuthStore((s) => s.user);

  const [contact,     setContact]     = useState<ContactUser | null>(null);
  const [messages,    setMessages]    = useState<Msg[]>([]);
  const [balance,     setBalance]     = useState(0);
  const [text,        setText]        = useState('');
  const [showSend,    setShowSend]    = useState(false);
  const [showRequest, setShowRequest] = useState(false);
  const [sending,     setSending]     = useState(false);
  const [sendError,   setSendError]   = useState<string | null>(null);
  const [showAttach,  setShowAttach]  = useState(false);

  // Réponse ciblée
  const [replyTo, setReplyTo] = useState<{ id: string; who: string; text: string } | null>(null);

  // Menu contextuel (long press)
  const [ctxMsg, setCtxMsg] = useState<Msg | null>(null);
  const [ctxY,   setCtxY]   = useState(300);

  // Réactions locales (emoji → liste par msgId)
  const [localReactions, setLocalReactions] = useState<Record<string, Reaction[]>>({});

  // Enregistrement vocal
  const [isRecording, setIsRecording]  = useState(false);
  const [recSeconds,  setRecSeconds]   = useState(0);
  const [voiceBlobs,  setVoiceBlobs]   = useState<Record<string, string>>({});
  const mediaRecRef   = useRef<MediaRecorder | null>(null);
  const audioChunks   = useRef<Blob[]>([]);
  const recTimerRef   = useRef<ReturnType<typeof setInterval> | null>(null);
  const bottomRef     = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contactId) return;
    api.get<ContactUser>(`/users/${contactId}`).then((r) => setContact(r.data)).catch(() => {});
  }, [contactId]);

  useEffect(() => {
    if (!currentUser?.portefeuille?.id) return;
    api.get<{ solde: string }>(`/portefeuilles/${currentUser.portefeuille.id}/summary`)
      .then((r) => setBalance(parseFloat(r.data.solde))).catch(() => {});
  }, [currentUser?.portefeuille?.id]);

  async function loadMessages() {
    if (!currentUser?.id || !contactId) return;
    try {
      const r = await api.get<ApiMessage[]>(`/message/${currentUser.id}/${contactId}`);
      setMessages((prev) => {
        const apiMsgs = r.data.map((m) => toMsg(m, currentUser.id));
        // Conserver les messages vocaux locaux
        const localVoice = prev.filter((m) => m.type === 'voice');
        const apiIds = new Set(apiMsgs.map((m) => m.id));
        const keepVoice = localVoice.filter((m) => !apiIds.has(m.id));
        return [...apiMsgs, ...keepVoice].sort((a, b) => a.time.localeCompare(b.time));
      });
    } catch {/* silent */}
  }

  useEffect(() => {
    loadMessages();
    const i = setInterval(loadMessages, 3000);
    return () => clearInterval(i);
  }, [contactId, currentUser?.id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  // Cleanup recording on unmount
  useEffect(() => {
    return () => {
      if (recTimerRef.current) clearInterval(recTimerRef.current);
      if (mediaRecRef.current?.state !== 'inactive') {
        try { mediaRecRef.current?.stop(); } catch {/* ok */}
      }
    };
  }, []);

  async function sendText() {
    if (!text.trim() || !contactId || !currentUser?.id) return;
    const draft = text.trim();
    const reply = replyTo;
    setText('');
    setReplyTo(null);
    try {
      await api.post('/message', {
        expediteurId: currentUser.id, destinataireId: contactId,
        type: 'TEXTE', contenu: draft,
      });
      // Injecter le replyTo localement sur le dernier message renvoyé
      if (reply) {
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (!last) return prev;
          return prev.slice(0, -1).concat({ ...last, replyTo: reply });
        });
      }
      loadMessages();
    } catch { setText(draft); setReplyTo(reply); toast.error("Échec de l'envoi"); }
  }

  async function handleSendMoney(amount: number, note: string) {
    if (!currentUser?.portefeuille?.id || !contactId) return;
    setSending(true); setSendError(null);
    try {
      const recipientRes = await api.get<{ id: string }>(`/portefeuilles/utilisateur/${contactId}`);
      const txRes = await api.post<{ id: string }>('/portefeuilles/transactions', {
        envoyeurId: currentUser.portefeuille.id, recepteurId: recipientRes.data.id, montant: amount, type: 'ENVOI',
      });
      await api.post(`/portefeuilles/transactions/${txRes.data.id}/confirmer`);
      const walletRes = await api.get<{ solde: string }>(`/portefeuilles/${currentUser.portefeuille.id}/summary`);
      setBalance(parseFloat(walletRes.data.solde));
      await api.post('/message', {
        expediteurId: currentUser.id, destinataireId: contactId,
        type: 'PAIEMENT_ENVOYE', montant: String(amount), transactionRef: txRes.data.id, contenu: note || null,
      });
      loadMessages(); setShowSend(false);
    } catch (err) {
      setSendError((err as ApiError).message ?? 'Erreur lors du paiement');
    } finally { setSending(false); }
  }

  async function handleRequestMoney(amount: number, reason: string) {
    if (!currentUser?.id || !contactId) return;
    try {
      await api.post('/message', { expediteurId: currentUser.id, destinataireId: contactId, type: 'DEMANDE_ARGENT', montant: String(amount), contenu: reason || null });
      loadMessages();
    } catch { toast.error('Échec de la demande'); }
  }

  function handleAcceptRequest(msgId: string) {
    const req = messages.find((m) => m.id === msgId);
    if (!req?.amount) return;
    setMessages((prev) => prev.map((m) => m.id === msgId ? { ...m, status: 'confirmed' as const } : m));
    handleSendMoney(req.amount, req.text ?? '');
  }

  function handleDeclineRequest(msgId: string) {
    setMessages((prev) => prev.map((m) => m.id === msgId ? { ...m, status: 'declined' as const } : m));
  }

  function handleCopyRef(ref: string) {
    navigator.clipboard.writeText(ref);
    toast.success('Référence copiée');
  }

  // ── Long press ─────────────────────────────────────────────
  function openContext(msgId: string, y: number) {
    const msg = messages.find((m) => m.id === msgId);
    if (!msg) return;
    setCtxMsg(msg);
    setCtxY(y);
  }

  function handleReply() {
    if (!ctxMsg) return;
    const who = ctxMsg.from === 'me' ? (currentUser?.nom ?? 'Moi') : (contact?.nom ?? '…');
    setReplyTo({ id: ctxMsg.id, who, text: ctxMsg.text ?? '🎤 Note vocale' });
  }

  function handleReact(emoji: string) {
    if (!ctxMsg) return;
    setLocalReactions((prev) => {
      const existing = prev[ctxMsg.id] ?? [];
      const idx = existing.findIndex((r) => r.emoji === emoji);
      if (idx >= 0) {
        const updated = [...existing];
        if (updated[idx].mine) {
          // déjà réagi → retirer
          updated.splice(idx, 1);
        } else {
          updated[idx] = { ...updated[idx], count: updated[idx].count + 1, mine: true };
        }
        return { ...prev, [ctxMsg.id]: updated };
      }
      return { ...prev, [ctxMsg.id]: [...existing, { emoji, count: 1, mine: true }] };
    });
  }

  function handleCopyText() {
    if (ctxMsg?.text) {
      navigator.clipboard.writeText(ctxMsg.text);
      toast.success('Texte copié');
    }
  }

  function handleDeleteMsg() {
    if (!ctxMsg) return;
    setMessages((prev) => prev.filter((m) => m.id !== ctxMsg.id));
  }

  // ── Enregistrement vocal ───────────────────────────────────
  async function startRecording() {
    // Contexte non-sécurisé (HTTP sur réseau local) : mediaDevices absent sur iOS Safari
    if (!navigator.mediaDevices?.getUserMedia) {
      toast.error('Le micro nécessite HTTPS. Accède via localhost ou active HTTPS.');
      return;
    }

    // iOS Safari ne supporte pas audio/webm — détecter le MIME supporté
    const candidates = [
      'audio/mp4',               // iOS Safari 14.3+
      'audio/aac',
      'audio/webm;codecs=opus',  // Chrome / Android
      'audio/webm',
      'audio/ogg;codecs=opus',
      '',                        // fallback navigateur
    ];
    const mime = candidates.find((t) => !t || MediaRecorder.isTypeSupported(t)) ?? '';

    let stream: MediaStream | undefined;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      const name = (err as Error).name;
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        toast.error('Micro refusé. Va dans Réglages › Safari › Microphone et autorise l\'accès.');
      } else if (name === 'NotFoundError') {
        toast.error('Aucun microphone détecté sur cet appareil.');
      } else {
        toast.error('Impossible d\'accéder au microphone.');
      }
      return;
    }

    try {
      const mr = new MediaRecorder(stream, mime ? { mimeType: mime } : {});
      mediaRecRef.current = mr;
      audioChunks.current = [];
      const finalMime = mr.mimeType || 'audio/webm';

      mr.ondataavailable = (e) => { if (e.data.size > 0) audioChunks.current.push(e.data); };

      mr.onstop = () => {
        const blob = new Blob(audioChunks.current, { type: finalMime });
        const url  = URL.createObjectURL(blob);
        const optId   = `voice-opt-${Date.now()}`;
        const duration = recSeconds;
        const now = new Date();
        const voiceMsg: Msg = {
          id: optId, from: 'me', type: 'voice',
          time: now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
          date: now.toDateString(),
          read: false, duration, blobUrl: url,
        };
        setMessages((prev) => [...prev, voiceMsg]);
        setVoiceBlobs((prev) => ({ ...prev, [optId]: url }));
        stream!.getTracks().forEach((t) => t.stop());

        // Upload to backend
        if (currentUser?.id && contactId) {
          blobToBase64(blob).then((audioBase64) =>
            api.post<ApiMessage>('/message/vocal', {
              expediteurId:   currentUser.id,
              destinataireId: contactId,
              audioBase64,
              duration,
            })
          ).then((res) => {
            const real = toMsg(res.data, currentUser.id!);
            setMessages((prev) =>
              prev.map((m) => (m.id === optId ? real : m))
            );
            setVoiceBlobs((prev) => {
              const next = { ...prev };
              delete next[optId];
              if (real.blobUrl) next[real.id] = real.blobUrl;
              return next;
            });
          }).catch(() => {
            toast.error('Erreur envoi note vocale');
          });
        }
      };

      mr.start(100);
      setIsRecording(true);
      setRecSeconds(0);
      recTimerRef.current = setInterval(() => setRecSeconds((s) => s + 1), 1000);
    } catch {
      stream.getTracks().forEach((t) => t.stop());
      toast.error('Format audio non supporté par ce navigateur.');
    }
  }

  function stopRecording() {
    if (recTimerRef.current) { clearInterval(recTimerRef.current); recTimerRef.current = null; }
    if (mediaRecRef.current && mediaRecRef.current.state !== 'inactive') mediaRecRef.current.stop();
    setIsRecording(false);
  }

  function cancelRecording() {
    if (recTimerRef.current) { clearInterval(recTimerRef.current); recTimerRef.current = null; }
    const mr = mediaRecRef.current;
    if (mr) {
      mr.onstop = null; // ne pas traiter
      if (mr.state !== 'inactive') { try { mr.stop(); } catch {/* ok */} }
    }
    setIsRecording(false);
    setRecSeconds(0);
  }

  const contactName = contact?.nom ?? '…';

  return (
    <div style={{
      background: EY.bgDeep, height: '100%',
      fontFamily: 'Inter, system-ui, sans-serif', color: EY.text,
      display: 'flex', flexDirection: 'column', overflow: 'hidden',
    }}>
      <ChatHeader
        contact={contact}
        onBack={() => navigate('/messages')}
        onSend={() => { setSendError(null); setShowSend(true); }}
        onRequest={() => setShowRequest(true)}
      />

      {/* Motif fond */}
      <div style={{
        position: 'absolute', inset: 0, top: 160, opacity: 0.04, pointerEvents: 'none',
        backgroundImage: `radial-gradient(${EY.greenBright} 1px, transparent 1px)`,
        backgroundSize: '24px 24px',
      }} />

      {/* Messages */}
      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '14px 16px 0', position: 'relative' }}>
        {messages.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 16, textAlign: 'center' }}>
            <div style={{ width: 60, height: 60, borderRadius: 18, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" size={28} color={EY.textDim} />
            </div>
            <div>
              <p style={{ fontSize: 14, fontWeight: 600, color: '#fff', margin: '0 0 4px' }}>Commencez la conversation</p>
              <p style={{ fontSize: 12, color: EY.textMuted, margin: 0 }}>Envoyez un message ou de l'argent</p>
            </div>
          </div>
        ) : (() => {
          let lastDate = '';
          return messages.map((msg) => {
            const showDate = msg.date !== lastDate;
            if (showDate) lastDate = msg.date;
            const rxs = localReactions[msg.id] ?? [];
            return (
              <div key={msg.id}>
                {showDate && <DateSep label={formatDateLabel(msg.date)} />}
                {msg.type === 'system' && <SystemMsg text={msg.text!} />}
                {msg.type === 'text' && (
                  <TextBubble
                    msg={msg} contactName={contactName} reactions={rxs}
                    onLongPress={openContext}
                  />
                )}
                {msg.type === 'voice' && (
                  <VoiceBubble
                    msg={msg}
                    blobUrl={voiceBlobs[msg.id] ?? msg.blobUrl}
                    reactions={rxs}
                    onLongPress={openContext}
                  />
                )}
                {(msg.type === 'payment_sent' || msg.type === 'payment_received') && (
                  <PaymentBubble msg={msg} onCopyRef={handleCopyRef} />
                )}
                {msg.type === 'payment_request' && (
                  <RequestBubble msg={msg} onAccept={handleAcceptRequest} onDecline={handleDeclineRequest} />
                )}
              </div>
            );
          });
        })()}
        {contact && <TypingIndicator name={contactName} />}
        <div ref={bottomRef} style={{ height: 8 }} />
      </div>

      {/* Input / Recording bar */}
      {isRecording ? (
        <RecordingBar seconds={recSeconds} onCancel={cancelRecording} onStop={stopRecording} />
      ) : (
        <ChatInputBar
          text={text} onChange={setText} onSend={sendText}
          onAttach={() => setShowAttach(true)}
          onStartRecording={startRecording}
          replyTo={replyTo ? { who: replyTo.who, text: replyTo.text } : null}
          onClearReply={() => setReplyTo(null)}
        />
      )}

      {/* CSS global */}
      <style>{`
        @keyframes eyp-typing  { 0%,60%,100%{ opacity:.3; transform:translateY(0); } 30%{ opacity:1; transform:translateY(-3px); } }
        @keyframes eyp-spin    { to { transform: rotate(360deg); } }
        @keyframes eyp-pulse   { 0%,100%{ opacity:1; transform:scale(1); } 50%{ opacity:.5; transform:scale(0.85); } }
        @keyframes cv-slide-up { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @keyframes cv-pop      { from { transform: scale(0.6); opacity: 0; } to { transform: scale(1); opacity: 1; } }
      `}</style>

      {/* Sheet pièces jointes */}
      {showAttach && (
        <AttachSheet
          onClose={() => setShowAttach(false)}
          onSend={() => { setSendError(null); setShowSend(true); }}
          onRequest={() => setShowRequest(true)}
        />
      )}

      {/* Menu contextuel */}
      {ctxMsg && (
        <ContextSheet
          msg={ctxMsg} msgY={ctxY} contactName={contactName}
          onClose={() => setCtxMsg(null)}
          onReply={handleReply}
          onReact={handleReact}
          onCopy={handleCopyText}
          onDelete={handleDeleteMsg}
        />
      )}

      {/* Sheet envoi */}
      {showSend && (
        <SendMoneySheet
          contactName={contactName} balance={balance} sending={sending} error={sendError}
          onClose={() => { setShowSend(false); setSendError(null); }}
          onSend={handleSendMoney}
        />
      )}

      {/* Sheet demande */}
      {showRequest && (
        <RequestMoneySheet
          contactName={contactName}
          onClose={() => setShowRequest(false)}
          onRequest={handleRequestMoney}
        />
      )}
    </div>
  );
}
