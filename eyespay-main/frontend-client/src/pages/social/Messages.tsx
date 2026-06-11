import { BadgeCheck, BookUser, Hash, MessageSquare, Phone, Plus, Search, UserPlus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '@/components/layout/AppShell';
import BottomNav from '@/components/layout/BottomNav';
import PullToRefresh from '@/components/ui/PullToRefresh';
import { api } from '@/lib/api';
import { formatXOF } from '@/lib/format';
import { useAuthStore } from '@/store/useAuthStore';

// ── Avatar coloré (initiales + gradient hsl unique) ──────────
function Avatar({ name, size = 48 }: { name: string; size?: number }) {
  const init = (name || '?').split(' ').map((w: string) => w[0]).slice(0, 2).join('').toUpperCase();
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360;
  return (
    <div
      style={{
        width: size, height: size, borderRadius: '50%',
        background: `linear-gradient(135deg, oklch(0.78 0.18 ${h}), oklch(0.55 0.20 ${(h + 30) % 360}))`,
        fontSize: size * 0.34,
      }}
      className="flex items-center justify-center font-bold text-white shrink-0 border-2 border-black shadow-md"
    >
      {init}
    </div>
  );
}

// ── Types API ─────────────────────────────────────────────────
interface Contact { id: string; nom: string; email: string; telephone: string; }
interface ApiConv {
  id: string; expediteurId: string; destinataireId: string;
  type: string; contenu: string | null; montant: string | null;
  lu: boolean; createdAt: string;
  expediteur: Contact; destinataire: Contact;
}
interface ConvDisplay {
  contactId: string; contact: Contact; lastMessage: ApiConv; unread: boolean;
}

function formatTime(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - d.getTime()) / 86400000);
  if (diffDays === 0) return d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  if (diffDays === 1) return 'Hier';
  if (diffDays < 7) return d.toLocaleDateString('fr-FR', { weekday: 'short' });
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' });
}

// ── Aperçu dernier message ────────────────────────────────────
function MsgPreview({ conv }: { conv: ConvDisplay }) {
  const m = conv.lastMessage;
  if (m.type === 'PAIEMENT_ENVOYE') {
    const amt = m.montant ? parseFloat(m.montant) : 0;
    const received = m.expediteurId === conv.contactId;
    return received
      ? <span className="text-emerald-400 font-semibold truncate">↘ Reçu +{formatXOF(amt)} XOF</span>
      : <span className="text-rose-400 font-semibold truncate">↗ Envoyé -{formatXOF(amt)} XOF</span>;
  }
  if (m.type === 'DEMANDE_ARGENT') {
    const amt = m.montant ? parseFloat(m.montant) : 0;
    return <span className="text-amber-400 font-semibold truncate">⊞ Demande {formatXOF(amt)} XOF</span>;
  }
  return <span className="text-slate-400 truncate block">{m.contenu ?? '…'}</span>;
}

// ── Modal nouvelle conversation ───────────────────────────────
type NewChatMode = 'phone' | 'id' | 'contacts';

function NewChatModal({ onSelect, onClose }: { onSelect: (id: string) => void; onClose: () => void }) {
  const [mode, setMode]           = useState<NewChatMode>('phone');
  const [phoneDigits, setPhone]   = useState('');
  const [eyespayId, setId]        = useState('');
  const [found, setFound]         = useState<Contact | null>(null);
  const [notFound, setNotFound]   = useState(false);
  const [loading, setLoading]     = useState(false);

  async function handleSearch() {
    setFound(null); setNotFound(false); setLoading(true);
    try {
      if (mode === 'phone') {
        const r = await api.get<Contact>(`/users/by-phone/${encodeURIComponent('+221' + phoneDigits.replace(/\s/g, ''))}`);
        setFound(r.data);
      } else if (mode === 'id') {
        const r = await api.get<Contact>(`/users/${eyespayId.trim()}`);
        setFound(r.data);
      }
    } catch { setNotFound(true); }
    finally { setLoading(false); }
  }

  async function handleShareContacts() {
    if (!('contacts' in navigator && 'ContactsManager' in window)) {
      alert("Votre navigateur ne supporte pas l'accès aux contacts."); return;
    }
    try {
      // @ts-ignore
      const contacts = await navigator.contacts.select(['tel'], { multiple: true });
      if (!contacts.length) return;
      const phone = contacts[0].tel?.[0]; if (!phone) return;
      const digits = phone.replace(/\D/g, '');
      const formatted = digits.startsWith('221') ? '+' + digits : '+221' + digits.slice(-9);
      setMode('phone'); setPhone(formatted.replace('+221', ''));
    } catch { alert('Accès aux contacts refusé.'); }
  }

  const tabs = [
    { key: 'phone'    as NewChatMode, label: 'Téléphone', Icon: Phone    },
    { key: 'id'       as NewChatMode, label: 'ID EyesPay', Icon: Hash    },
    { key: 'contacts' as NewChatMode, label: 'Contacts',  Icon: BookUser },
  ];

  const canSearch = mode === 'phone' ? phoneDigits.replace(/\s/g, '').length >= 9
                  : mode === 'id'    ? eyespayId.trim().length > 0 : false;

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
      <div className="relative glass-strong rounded-t-3xl border-t border-white/10 pb-8">

        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-white/15" />
        </div>

        {/* Header */}
        <div className="px-5 py-4 flex items-center justify-between">
          <h3 className="text-base font-semibold text-white">Nouvelle conversation</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full glass flex items-center justify-center text-slate-400">
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-5 flex gap-2 pb-5">
          {tabs.map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => { setMode(key); setFound(null); setNotFound(false); if (key === 'contacts') handleShareContacts(); }}
              className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-2xl border transition ${
                mode === key
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                  : 'bg-white/5 border-white/10 text-slate-500'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={1.5} />
              <span className="text-[11px] font-semibold">{label}</span>
            </button>
          ))}
        </div>

        {/* Phone input */}
        {mode === 'phone' && (
          <div className="px-5 pb-5">
            <p className="text-xs text-slate-500 mb-2.5">Entrez le numéro EyesPay du destinataire</p>
            <div className="flex items-center rounded-2xl overflow-hidden border border-white/10 bg-white/5">
              <div className="px-4 py-3.5 border-r border-white/10 text-sm font-bold text-white whitespace-nowrap">
                🇸🇳 +221
              </div>
              <input
                value={phoneDigits}
                onChange={(e) => { setPhone(e.target.value.replace(/[^\d\s]/g, '')); setFound(null); setNotFound(false); }}
                placeholder="77 000 00 00"
                autoFocus
                inputMode="tel"
                maxLength={12}
                className="flex-1 bg-transparent border-none outline-none text-white text-base px-4 py-3.5 tracking-wide placeholder:text-white/30"
              />
            </div>
          </div>
        )}

        {/* ID input */}
        {mode === 'id' && (
          <div className="px-5 pb-5">
            <p className="text-xs text-slate-500 mb-2.5">Entrez l'identifiant EyesPay du destinataire</p>
            <div className="flex items-center rounded-2xl overflow-hidden border border-white/10 bg-white/5">
              <div className="px-4 py-3.5 border-r border-white/10 text-sm font-bold text-emerald-400">#</div>
              <input
                value={eyespayId}
                onChange={(e) => { setId(e.target.value); setFound(null); setNotFound(false); }}
                placeholder="ID EyesPay…"
                autoFocus
                className="flex-1 bg-transparent border-none outline-none text-white text-sm px-4 py-3.5 placeholder:text-white/30"
              />
            </div>
          </div>
        )}

        {/* État */}
        {loading && <p className="text-center text-sm text-slate-500 pb-4">Recherche…</p>}
        {notFound && !loading && <p className="text-center text-sm text-rose-400 pb-4">Aucun compte EyesPay trouvé.</p>}
        {found && !loading && (
          <div className="px-5 pb-5">
            <button
              onClick={() => onSelect(found.id)}
              className="w-full flex items-center gap-3 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30"
            >
              <Avatar name={found.nom} size={44} />
              <div className="flex-1 text-left">
                <p className="text-sm font-semibold text-white">{found.nom}</p>
                <p className="text-xs text-slate-500 mt-0.5">{found.telephone}</p>
              </div>
              <BadgeCheck className="w-5 h-5 text-emerald-400 shrink-0" strokeWidth={1.5} />
            </button>
          </div>
        )}

        {/* Bouton rechercher */}
        {(mode === 'phone' || mode === 'id') && !found && (
          <div className="px-5">
            <button onClick={handleSearch} disabled={!canSearch || loading} className="btn-primary flex items-center justify-center gap-2">
              <Search className="w-4 h-4" strokeWidth={2} />
              Rechercher
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Composant principal ───────────────────────────────────────
export default function Messages() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const [conversations, setConversations] = useState<ConvDisplay[]>([]);
  const [search, setSearch]       = useState('');
  const [loading, setLoading]     = useState(true);
  const [activeFilter, setActiveFilter] = useState<'all' | 'unread' | 'payments' | 'requests'>('all');
  const [showNewChat, setShowNewChat] = useState(false);

  async function fetchConversations() {
    if (!user?.id) return;
    try {
      const r = await api.get<ApiConv[]>(`/message/conversations/${user.id}`);
      const convs: ConvDisplay[] = r.data.map((msg) => {
        const contact = msg.expediteurId === user.id ? msg.destinataire : msg.expediteur;
        return { contactId: contact.id, contact, lastMessage: msg, unread: !msg.lu && msg.destinataireId === user.id };
      });
      setConversations(convs);
    } finally { setLoading(false); }
  }

  useEffect(() => {
    fetchConversations();
    const i = setInterval(fetchConversations, 5000);
    return () => clearInterval(i);
  }, [user?.id]);

  const unreadCount = conversations.filter((c) => c.unread).length;

  const filterChips = [
    { key: 'all'      as const, label: 'Toutes' },
    { key: 'unread'   as const, label: 'Non lues',  count: unreadCount },
    { key: 'payments' as const, label: 'Paiements' },
    { key: 'requests' as const, label: 'Demandes',
      count: conversations.filter((c) => c.lastMessage.type === 'DEMANDE_ARGENT').length },
  ];

  const filtered = conversations.filter((c) => {
    if (!c.contact.nom.toLowerCase().includes(search.toLowerCase())) return false;
    if (activeFilter === 'unread')   return c.unread;
    if (activeFilter === 'payments') return c.lastMessage.type === 'PAIEMENT_ENVOYE';
    if (activeFilter === 'requests') return c.lastMessage.type === 'DEMANDE_ARGENT';
    return true;
  });

  return (
    <AppShell>
      <div className="relative flex h-full flex-col overflow-hidden">
        <PullToRefresh
          onRefresh={async () => { await fetchConversations(); }}
          className="flex-1 pb-24"
        >
          {/* ── Header ── */}
          <div className="px-5 pt-4 pb-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-medium text-white tracking-tight">Messages</h2>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 text-xs font-bold">
                      {unreadCount}
                    </span>
                  )}
                </div>
                <p className="text-sm font-light text-slate-500 mt-0.5">
                  {conversations.length} conversation{conversations.length !== 1 ? 's' : ''}
                </p>
              </div>
              <button
                onClick={() => setShowNewChat(true)}
                className="w-12 h-12 rounded-full bg-brand-gradient flex items-center justify-center text-white shadow-brand-soft"
              >
                <Plus className="w-6 h-6" strokeWidth={1.5} />
              </button>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" strokeWidth={1.5} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher une conversation…"
                className="input-base pl-11"
              />
            </div>
          </div>

          {/* ── Discussions actives (stories) ── */}
          {conversations.length > 0 && (
            <div className="mb-4">
              <div className="px-5 flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Actives</span>
                <span className="text-xs text-emerald-400 font-light">Tout →</span>
              </div>
              <div className="px-5 flex gap-4 overflow-x-auto scrollbar-hide pb-1">
                {conversations.slice(0, 8).map((c) => (
                  <button
                    key={c.contactId}
                    onClick={() => navigate(`/chat/${c.contactId}`)}
                    className="flex flex-col items-center gap-1.5 shrink-0 bg-transparent border-0 p-0 cursor-pointer"
                  >
                    <div className={`p-0.5 rounded-full ${c.unread ? 'bg-gradient-to-tr from-emerald-400 to-amber-400' : ''}`}>
                      <div className="p-0.5 rounded-full bg-black">
                        <Avatar name={c.contact.nom} size={44} />
                      </div>
                    </div>
                    <span className="text-[10px] text-slate-400 max-w-[52px] truncate">
                      {c.contact.nom.split(' ')[0]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── Filter chips ── */}
          <div className="px-5 flex gap-2 mb-4 overflow-x-auto scrollbar-hide">
            {filterChips.map((f) => (
              <button
                key={f.key}
                onClick={() => setActiveFilter(f.key)}
                className={`text-xs px-3 py-1.5 rounded-full border whitespace-nowrap transition inline-flex items-center gap-1.5 ${
                  activeFilter === f.key
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-slate-900/60 text-slate-400 border-slate-800'
                }`}
              >
                {f.label}
                {'count' in f && f.count != null && f.count > 0 && (
                  <span className={`min-w-[16px] h-4 px-1 rounded-full text-[9px] font-bold flex items-center justify-center ${
                    activeFilter === f.key
                      ? 'bg-emerald-400 text-emerald-950'
                      : 'bg-amber-400 text-amber-950'
                  }`}>
                    {f.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* ── Label section ── */}
          <div className="px-5 flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Conversations</span>
            <span className="text-xs text-slate-600">{filtered.length}</span>
          </div>

          {/* ── Liste ── */}
          <div className="px-4 space-y-1.5">
            {loading ? (
              <div className="flex justify-center py-12">
                <div className="w-7 h-7 rounded-full border-2 border-emerald-500/30 border-t-emerald-400 animate-spin" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center gap-4 py-12 text-center px-8">
                <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center">
                  <MessageSquare className="w-7 h-7 text-slate-600" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-sm font-medium text-white mb-1">
                    {search ? 'Aucun résultat' : 'Aucune conversation'}
                  </p>
                  <p className="text-xs font-light text-slate-500">
                    {search ? 'Essayez un autre nom' : 'Commencez à discuter avec vos contacts'}
                  </p>
                </div>
                {!search && (
                  <button
                    onClick={() => setShowNewChat(true)}
                    className="px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-sm font-medium"
                  >
                    Nouvelle conversation
                  </button>
                )}
              </div>
            ) : (
              filtered.map((c) => (
                <button
                  key={c.contactId}
                  onClick={() => navigate(`/chat/${c.contactId}`)}
                  className={`w-full flex items-center gap-3 p-3 rounded-2xl text-left transition ${
                    c.unread
                      ? 'bg-emerald-500/5 border border-emerald-500/20'
                      : 'bg-slate-900/40 border border-slate-800/60'
                  }`}
                >
                  {/* Avatar + online dot */}
                  <div className="relative shrink-0">
                    <Avatar name={c.contact.nom} size={48} />
                    <div className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-black" />
                  </div>

                  {/* Contenu */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className={`text-sm truncate ${c.unread ? 'font-semibold text-white' : 'font-normal text-slate-200'}`}>
                        {c.contact.nom}
                      </span>
                      <span className={`text-[10px] shrink-0 ml-2 ${c.unread ? 'text-emerald-400 font-medium' : 'text-slate-600'}`}>
                        {formatTime(c.lastMessage.createdAt)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex-1 min-w-0 text-[11px]">
                        <MsgPreview conv={c} />
                      </div>
                      {c.unread && (
                        <div className="shrink-0 min-w-[18px] h-[18px] px-1 rounded-full bg-emerald-400 text-emerald-950 flex items-center justify-center text-[10px] font-bold">
                          1
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>

          {/* ── Bannière Inviter ── */}
          <div className="mx-5 mt-6 p-4 rounded-2xl glass-green flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-gradient flex items-center justify-center shrink-0 shadow-brand-soft">
              <UserPlus className="w-5 h-5 text-white" strokeWidth={1.5} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white">Inviter tes proches</p>
              <p className="text-xs font-light text-slate-500 mt-0.5">+500 XOF par ami qui s'inscrit</p>
            </div>
            <button className="px-3 py-1.5 rounded-full bg-white text-slate-900 text-xs font-bold shrink-0">
              Inviter
            </button>
          </div>
        </PullToRefresh>

        <BottomNav />
      </div>

      {/* ── Modal nouvelle conversation ── */}
      {showNewChat && (
        <NewChatModal
          onSelect={(id) => { setShowNewChat(false); navigate(`/chat/${id}`); }}
          onClose={() => setShowNewChat(false)}
        />
      )}
    </AppShell>
  );
}
