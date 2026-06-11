import React, { useMemo, useState, useEffect, useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';
import { Eye, Users, Store, CreditCard, MessageSquareQuote, Scale, ShieldCheck, BarChart2, Settings, ChevronRight, Search, Bell, Save, Plus, Trash2, RefreshCcw, Key, MoreHorizontal, LogOut, RotateCcw, Calendar, Loader2, Lock, CheckCircle, XCircle, AlertTriangle, Star, Award, TrendingUp, TrendingDown, Minus, LayoutDashboard, GitBranch } from 'lucide-react';

const navItems = [
  { key: 'dashboard', label: 'Dashboard', icon: '🏠' },
  { key: 'users', label: 'Utilisateurs', icon: '👤' },
  { key: 'shops', label: 'Boutiques', icon: '🏪' },
  { key: 'transactions', label: 'Transactions', icon: '💳' },
  { key: 'reviews', label: 'Avis', icon: '⭐' },
  { key: 'litiges', label: 'Litiges', icon: '⚖️' },
  { key: 'kyc', label: 'KYC', icon: '🛡️' },
  { key: 'stats', label: 'Statistiques', icon: '📊' },
  { key: 'settings', label: 'Paramètres', icon: '⚙️' }
];

const mockUsers = [
  { id: 1, nom: 'Ahmad Gouse', username: '@ahmad_g', avatar: 'https://i.pravatar.cc/40?img=8', type: 'CLIENT', score: 4.9, transactions: 124, kyc: 'VALIDE', statut: 'ACTIF', date: '12/01/2026' },
  { id: 2, nom: 'Boutique Confiance', username: '@boutique_cf', avatar: 'https://i.pravatar.cc/40?img=12', type: 'VENDEUR', score: 4.7, transactions: 856, kyc: 'VALIDE', statut: 'ACTIF', date: '03/11/2025' },
  { id: 3, nom: 'Mamadou Diallo', username: '@mamadou_d', avatar: 'https://i.pravatar.cc/40?img=33', type: 'CLIENT', score: 2.1, transactions: 8, kyc: 'EN_ATTENTE', statut: 'SUSPENDU', date: '18/03/2026' },
  { id: 4, nom: 'Tech Store HLM', username: '@techstore', avatar: 'https://i.pravatar.cc/40?img=44', type: 'VENDEUR', score: 4.2, transactions: 342, kyc: 'VALIDE', statut: 'ACTIF', date: '05/09/2025' },
  { id: 5, nom: 'Fatou Sall', username: '@fatou_s', avatar: 'https://i.pravatar.cc/40?img=25', type: 'CLIENT', score: 4.5, transactions: 67, kyc: 'REJETE', statut: 'ACTIF', date: '22/02/2026' },
  { id: 6, nom: 'Mécano Pro', username: '@mecano_pro', avatar: 'https://i.pravatar.cc/40?img=15', type: 'VENDEUR', score: 4.3, transactions: 189, kyc: 'VALIDE', statut: 'ACTIF', date: '14/10/2025' }
];

const mockBoutiques = [
  { nom: 'Boutique Confiance', proprio: '@boutique_cf', categorie: 'Mode & Vêtements', noteClients: 4.6, noteIncognito: 4.9, noteGlobale: 4.8, avis: 234, volume: 2340000, badge: true, statut: 'ACTIF' },
  { nom: 'Mécano Pro Dakar', proprio: '@mecano_pro', categorie: 'Automobile', noteClients: 4.2, noteIncognito: null, noteGlobale: 4.2, avis: 89, volume: 890000, badge: false, statut: 'ACTIF' },
  { nom: 'Resto Chez Aminata', proprio: '@aminata_c', categorie: 'Restauration', noteClients: 4.9, noteIncognito: 4.7, noteGlobale: 4.8, avis: 456, volume: 1230000, badge: true, statut: 'ACTIF' },
  { nom: 'Boutique Douteuse', proprio: '@douteux', categorie: 'Électronique', noteClients: 1.8, noteIncognito: null, noteGlobale: 1.8, avis: 12, volume: 45000, badge: false, statut: 'SUSPENDU' }
];

const mockTransactions = [
  { id: 'TX-2026-001', envoyeur: '@ahmad_g', receveur: '@boutique_cf', montant: 15000, frais: 150, type: 'PAIEMENT_MARCHAND', statut: 'REUSSIE', date: '05/03/2026 14:23' },
  { id: 'TX-2026-002', envoyeur: '@fatou_s', receveur: '@mamadou_d', montant: 25000, frais: 250, type: 'ENVOI', statut: 'REUSSIE', date: '04/03/2026 09:15' },
  { id: 'TX-2026-003', envoyeur: '@client_3', receveur: 'ESCROW', montant: 75000, frais: 750, type: 'ESCROW', statut: 'EN_COURS', date: '03/03/2026 16:40' },
  { id: 'TX-2026-004', envoyeur: 'WAVE', receveur: '@ahmad_g', montant: 50000, frais: 0, type: 'DEPOT', statut: 'REUSSIE', date: '02/03/2026 08:00' },
  { id: 'TX-2026-005', envoyeur: '@suspect_x', receveur: '@douteux', montant: 500000, frais: 5000, type: 'ENVOI', statut: 'SUSPECTE', date: '01/03/2026 03:17' }
];

const mockLitiges = [
  { id: 'LIT-001', acheteur: '@ahmad_g', vendeur: '@boutique_cf', montant: 15000, motif: 'PRODUIT_NON_CONFORME', statut: 'OUVERT', age: '2h', messages: [{ auteur: '@ahmad_g', texte: "J'ai reçu du taille 39 au lieu de 42", time: '14:23', isAdmin: false }, { auteur: '@boutique_cf', texte: 'Voici le bon de livraison prouvant le taille 42', time: '15:01', isAdmin: false }] },
  { id: 'LIT-002', acheteur: '@fatou_s', vendeur: '@techstore', montant: 75000, motif: 'PRODUIT_NON_RECU', statut: 'EN_INSTRUCTION', age: '36h', messages: [] },
  { id: 'LIT-003', acheteur: '@client_3', vendeur: '@douteux', montant: 8000, motif: 'ARNAQUE', statut: 'OUVERT', age: '61h', messages: [] }
];

const defaultProgressBars = [
  { label: 'KYC validés', value: 72 },
  { label: 'Litiges résolus', value: 89 },
  { label: 'Uptime', value: 99 },
  { label: 'Satisfaction', value: 94 }
];

const defaultKpiCards = [
  { label: 'Utilis.', value: '12,847', delta: '+234 ↑', spark: [12, 15, 16, 18, 17, 21, 26] },
  { label: 'FCFA', value: '47.2M', delta: '+18% ↑', spark: [28, 32, 30, 36, 42, 48, 47] },
  { label: 'Litiges', value: '23', delta: '3 urgents', spark: [5, 4, 6, 7, 5, 6, 8] },
  { label: 'Boutiques', value: '1,204', delta: '+56 ↑', spark: [98, 104, 112, 118, 122, 128, 135] }
];

const defaultTransactionChart = [
  { name: '1 mars', montant: 11000, tx: 84 },
  { name: '5 mars', montant: 17000, tx: 112 },
  { name: '10 mars', montant: 30000, tx: 162 },
  { name: '15 mars', montant: 28000, tx: 149 },
  { name: '20 mars', montant: 34000, tx: 172 },
  { name: '25 mars', montant: 38000, tx: 184 },
  { name: '30 mars', montant: 42000, tx: 208 }
];

const defaultAssetCards = [
  { title: "Paiements mobile", subtitle: "Volume de paiements", rate: "-", change: "-", spark: [0] as number[] },
  { title: "Ventes boutiques", subtitle: "Transactions boutique", rate: "-", change: "-", spark: [0] as number[] },
  { title: "Escrow securise", subtitle: "Commandes en escrow", rate: "-", change: "-", spark: [0] as number[] }
];

const defaultPortfolioCard = {
  title: "Liquid Portfolio EyesPay",
  description: "Tableau de bord consolide pour vos flux transactionnels.",
  cta: "Acceder au portefeuille",
  note: "Chargement..."
};

const defaultActiveStaking = {
  title: "Balance portefeuilles",
  subtitle: "Solde total des wallets",
  amount: "-",
  update: "Chargement...",
  actions: ["Upgrade", "Unstake"],
  metrics: [
    { label: "Total Wallets", value: "-", delta: "", tag: "ACTIF" },
    { label: "Performance", value: "-", delta: "", tag: "Score" },
    { label: "Escrow", value: "-", delta: "", tag: "Commandes" }
  ],
  period: ["4 Month", "6 Month"]
};

const defaultAlerts: { label: string; color: string }[] = [];

const userFilters = ['Tous', 'CLIENT', 'VENDEUR', 'ADMIN', 'Suspendus', 'KYC en attente'];
const shopFilters = ['Toutes', 'Actives', 'Suspendues', 'Badge incognito ⭐'];
const txFilters = ['Toutes', 'REUSSIE', 'ECHOUEE', 'EN_COURS', 'SUSPECTE'];
const litigeFilters = ['Tous', 'OUVERT', 'EN_INSTRUCTION', 'EN_ATTENTE', 'RESOLU'];
const kycFilters = ['Tous', 'EN_ATTENTE', 'VALIDÉ', 'REJETÉ'];
const statFilters = ['7J', '30J', '3M', '6M', '1AN'];

const statusBadge = (status: string) => {
  const map: Record<string, { text: string; className: string }> = {
    ACTIF: { text: 'ACTIF', className: 'badge-green' },
    SUSPENDU: { text: 'SUSPENDU', className: 'badge-red' },
    INACTIF: { text: 'INACTIF', className: 'badge-red' },
    VALIDE: { text: 'VALIDE', className: 'badge-green' },
    REJETÉ: { text: 'REJETÉ', className: 'badge-red' },
    EN_ATTENTE: { text: 'EN ATTENTE', className: 'badge-amber' },
    OUVERT: { text: 'OUVERT', className: 'badge-amber' },
    EN_INSTRUCTION: { text: 'EN INSTRUCTION', className: 'badge-blue' },
    RESOLU: { text: 'RESOLU', className: 'badge-green' },
    SUSPECTE: { text: 'SUSPECTE', className: 'badge-red-faded' }
  };
  return map[status] || { text: status, className: 'badge-gray' };
};

const badgeType = (type: string) => {
  const map: Record<string, string> = {
    CLIENT: 'badge-green',
    VENDEUR: 'badge-blue',
    ADMIN: 'badge-amber'
  };
  return map[type] || 'badge-gray';
};

const sparkPath = (values: number[]) => {
  const max = Math.max(...values);
  const step = 100 / Math.max(values.length - 1, 1);
  return values.map((v, i) => `${i * step},${100 - (v / max) * 100}`).join(' ');
};

function App() {
  const [page, setPage] = useState('dashboard');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [query, setQuery] = useState('');
  const [userFilter, setUserFilter] = useState('Tous');
  const [shopFilter, setShopFilter] = useState('Toutes');
  const [txFilter, setTxFilter] = useState('Toutes');
  const [litigeFilter, setLitigeFilter] = useState('Tous');
  const [kycFilter, setKycFilter] = useState('Tous');
  const [statsFilter, setStatsFilter] = useState('30J');
  const [openUser, setOpenUser] = useState<string | null>(null);
  const [openShop, setOpenShop] = useState<number | null>(null);
  const [openLitige, setOpenLitige] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error' | 'warning'; message: string } | null>(null);
  const [users, setUsers] = useState(mockUsers);
  const [litiges, setLitiges] = useState(mockLitiges);
  const [shops, setShops] = useState<any[]>(mockBoutiques);
  const [transactions, setTransactions] = useState(mockTransactions);
  const [shopScore, setShopScore] = useState(4.5);
  const [shopBadge, setShopBadge] = useState(true);
  const [shopComment, setShopComment] = useState('');
  const [shopEditNom, setShopEditNom] = useState('');
  const [shopEditAdresse, setShopEditAdresse] = useState('');
  const [shopEditCategorie, setShopEditCategorie] = useState('');
  const [shopSaving, setShopSaving] = useState(false);
  const [shopModalTab, setShopModalTab] = useState<'info' | 'produits'>('info');
  const [shopProduits, setShopProduits] = useState<any[]>([]);
  const [produitEdits, setProduitEdits] = useState<Record<string, any>>({});
  const [newProduitForm, setNewProduitForm] = useState({ nom: '', description: '', prix: '', stock: '', categorie: '' });
  const [produitSaving, setProduitSaving] = useState<string | null>(null);
  const [progressBars, setProgressBars] = useState(defaultProgressBars);
  const [kpiCards, setKpiCards] = useState(defaultKpiCards);
  const [transactionChart, setTransactionChart] = useState(defaultTransactionChart);
  const [assetCards, setAssetCards] = useState(defaultAssetCards);
  const [portfolioCard, setPortfolioCard] = useState(defaultPortfolioCard);
  const [activeStaking, setActiveStaking] = useState(defaultActiveStaking);
  const [dashAlerts, setDashAlerts] = useState(defaultAlerts);
  const [shopStats, setShopStats] = useState({ total: 0, actives: 0, inactives: 0, noteGlobale: 0 });
  const [analyticsChart, setAnalyticsChart] = useState<{ name: string; montant: number; tx: number }[]>([]);
  const [topBoutiquesChart, setTopBoutiquesChart] = useState<{ nom: string; volume: number }[]>([]);
  const [txTypesChart, setTxTypesChart] = useState<{ name: string; value: number }[]>([]);
  const [inscriptionsChart, setInscriptionsChart] = useState<{ name: string; inscriptions: number }[]>([]);
  const [litigesMotifChart, setLitigesMotifChart] = useState<{ name: string; value: number }[]>([]);
  const [statsLoading, setStatsLoading] = useState(false);
  const [analyticsError, setAnalyticsError] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const [openUserMenu, setOpenUserMenu] = useState<string | number | null>(null);
  const [editUserModal, setEditUserModal] = useState<any>(null);
  const [userEditMode, setUserEditMode] = useState(false);
  const [userEditNom, setUserEditNom] = useState('');
  const [userEditEmail, setUserEditEmail] = useState('');
  const [userEditTelephone, setUserEditTelephone] = useState('');
  const [userEditType, setUserEditType] = useState('');
  const [userSaving, setUserSaving] = useState(false);
  const [userLoading, setUserLoading] = useState(false);
  const [showNewUserModal, setShowNewUserModal] = useState(false);
  const [newUserForm, setNewUserForm] = useState({ nom: '', email: '', telephone: '', motDePasse: '', typeCompte: 'client' });

  const filteredUsers = useMemo(() => users.filter((user) => {
    const search = query.toLowerCase();
    const matchesQuery = user.nom.toLowerCase().includes(search) || user.username.toLowerCase().includes(search);
    const matchesFilter = userFilter === 'Tous' || (userFilter === 'Suspendus' && user.statut === 'SUSPENDU') || (userFilter === 'KYC en attente' && user.kyc === 'EN_ATTENTE') || user.type === userFilter;
    return matchesQuery && matchesFilter;
  }), [query, userFilter, users]);

  const filteredShops = useMemo(() => shops.filter((shop) => {
    if (shopFilter === 'Toutes') return true;
    if (shopFilter === 'Actives') return shop.statut === 'ACTIF';
    if (shopFilter === 'Suspendues') return shop.statut === 'SUSPENDU' || shop.statut === 'INACTIF';
    if (shopFilter === 'Badge incognito ⭐') return shop.badge;
    return true;
  }), [shopFilter, shops]);

  const filteredLitiges = useMemo(() => litiges.filter((item) => {
    if (litigeFilter === 'Tous') return true;
    return item.statut === litigeFilter;
  }), [litigeFilter, litiges]);

  const showToast = (type: 'success' | 'error' | 'warning', message: string) => {
    setToast({ type, message });
    window.setTimeout(() => setToast(null), 3000);
  };

  const suspendUser = (id: number | string) => {
    setUsers((prev) => {
      const next = prev.map((user) => {
        if (user.id == id) {
          const newStatut = user.statut === 'SUSPENDU' ? 'ACTIF' : 'SUSPENDU';
          return { ...user, statut: newStatut };
        }
        return user;
      });
      const updated = next.find(u => u.id == id);
      if (updated && selectedUser && selectedUser.id == id) {
        setSelectedUser(updated);
      }
      return next;
    });
    showToast('success', 'Statut du compte mis à jour');
  };

  const refreshUsers = () => {
    setUserLoading(true);
    fetch('http://localhost:3000/users')
      .then(res => res.json())
      .then(data => {
        const mapped = data.map((user: any, index: number) => ({
          id: user.id,
          nom: user.nom,
          email: user.email,
          telephone: user.telephone,
          username: '@' + user.email.split('@')[0],
          avatar: `https://i.pravatar.cc/40?img=${(index % 70) + 1}`,
          type: user.typeCompte,
          score: 4.5,
          transactions: 0,
          kyc: 'VALIDE',
          statut: user.statut,
          date: new Date(user.createdAt).toLocaleDateString('fr-FR'),
          portefeuille: user.portefeuille,
        }));
        setUsers(mapped);
        if (mapped.length > 0) setSelectedUser((prev: any) => prev ? mapped.find((u: any) => u.id === prev.id) || mapped[0] : mapped[0]);
      })
      .catch(() => showToast('error', 'Erreur de chargement des utilisateurs'))
      .finally(() => setUserLoading(false));
  };

  const saveUser = async () => {
    if (!selectedUser) return;
    setUserSaving(true);
    try {
      const body: any = {};
      if (userEditNom.trim()) body.nom = userEditNom.trim();
      if (userEditEmail.trim()) body.email = userEditEmail.trim();
      if (userEditTelephone.trim()) body.telephone = userEditTelephone.trim();
      if (userEditType) body.typeCompte = userEditType;
      const res = await fetch(`http://localhost:3000/users/${selectedUser.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error();
      const updated = await res.json();
      const mapped = {
        ...selectedUser,
        nom: updated.nom,
        email: updated.email,
        telephone: updated.telephone,
        type: updated.typeCompte,
        username: '@' + updated.email.split('@')[0],
      };
      setUsers(prev => prev.map(u => u.id === selectedUser.id ? mapped : u));
      setSelectedUser(mapped);
      setUserEditMode(false);
      showToast('success', 'Utilisateur mis à jour avec succès');
    } catch {
      showToast('error', 'Erreur lors de la mise à jour');
    } finally {
      setUserSaving(false);
    }
  };

  const deleteUser = async (id: string | number) => {
    if (!window.confirm('Supprimer définitivement cet utilisateur ?')) return;
    try {
      const res = await fetch(`http://localhost:3000/users/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      // eslint-disable-next-line eqeqeq
      setUsers(prev => prev.filter(u => u.id != id));
      // eslint-disable-next-line eqeqeq
      setSelectedUser((prev: any) => (prev && prev.id == id ? null : prev));
      showToast('success', 'Utilisateur supprimé');
    } catch {
      showToast('error', 'Erreur lors de la suppression');
    }
  };

  const createUser = async () => {
    if (!newUserForm.nom || !newUserForm.email || !newUserForm.telephone || !newUserForm.motDePasse) {
      showToast('error', 'Tous les champs sont requis');
      return;
    }
    try {
      const res = await fetch('http://localhost:3000/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUserForm),
      });
      if (!res.ok) throw new Error();
      showToast('success', 'Utilisateur créé avec succès');
      setShowNewUserModal(false);
      setNewUserForm({ nom: '', email: '', telephone: '', motDePasse: '', typeCompte: 'client' });
      refreshUsers();
    } catch {
      showToast('error', 'Erreur lors de la création');
    }
  };

  const validateKyc = (id: number | string) => {
    setUsers((prev) => prev.map((user) => user.id == id ? { ...user, kyc: 'VALIDE' } : user));
    showToast('success', 'KYC validé');
  };

  const resolveLitige = (id: string, statut: string) => {
    setLitiges((prev) => prev.map((litige) => litige.id === id ? { ...litige, statut } : litige));
    showToast('success', `Litige ${id} mis à jour`);
  };

  const updateShopRating = async () => {
    if (openShop === null || !shops[openShop]) return;
    const shop = shops[openShop];
    const newNote = Number(((shop.noteClients + shopScore) / 2).toFixed(1));
    const newBadges = shopBadge ? ['Certifie Incognito'] : [];
    const body: any = { noteGlobale: newNote, badges: newBadges };
    if (shopEditNom.trim()) body.nomBoutique = shopEditNom.trim();
    if (shopEditAdresse.trim()) body.adresse = shopEditAdresse.trim();
    if (shopEditCategorie.trim()) body.categorie = shopEditCategorie.trim();
    setShopSaving(true);
    try {
      const res = await fetch(`http://localhost:3000/boutiques/${shop.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error('Erreur serveur');
      const updated = await res.json();
      const inventaire = (updated.produits || []).reduce((s: number, p: any) => s + Number(p.prix) * p.stock, 0);
      setShops((prev: any[]) => prev.map((s, i) => i === openShop ? {
        ...s,
        nom: updated.nomBoutique,
        adresse: updated.adresse,
        categorie: updated.categorie,
        noteGlobale: updated.noteGlobale,
        noteClients: updated.noteGlobale,
        badge: updated.badges && updated.badges.length > 0,
        badges: updated.badges,
        volume: inventaire,
      } : s));
      setOpenShop(null);
      setShopEditNom(''); setShopEditAdresse(''); setShopEditCategorie('');
      showToast('success', 'Boutique mise a jour en base de donnees');
      refreshShops();
    } catch {
      showToast('error', 'Erreur lors de la mise a jour');
    } finally {
      setShopSaving(false);
    }
  };

  const toggleShopStatus = async (shopIndex: number) => {
    const shop = shops[shopIndex];
    if (!shop) return;
    const newStatut = shop.statut === 'ACTIF' ? 'INACTIF' : 'ACTIF';
    try {
      const res = await fetch(`http://localhost:3000/boutiques/${shop.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ statut: newStatut }),
      });
      if (!res.ok) throw new Error();
      setShops((prev: any[]) => prev.map((s, i) => i === shopIndex ? { ...s, statut: newStatut } : s));
      showToast('success', `Boutique ${newStatut === 'ACTIF' ? 'activee' : 'suspendue'}`);
      if (openShop === shopIndex) setOpenShop(null);
      refreshShops();
    } catch {
      showToast('error', 'Erreur lors du changement de statut');
    }
  };

  const refreshShops = () => {
    Promise.all([
      fetch('http://localhost:3000/boutiques').then(r => r.json()),
      fetch('http://localhost:3000/boutiques/stats').then(r => r.json()),
    ]).then(([boutiquesData, statsData]) => {
      const mapped = boutiquesData.map((b: any) => {
        const inventaire = (b.produits || []).reduce((sum: number, p: any) => sum + Number(p.prix) * p.stock, 0);
        return {
          id: b.id, nom: b.nomBoutique, proprio: b.proprietaire ? b.proprietaire.nom : '-',
          email: b.proprietaire ? b.proprietaire.email : '', adresse: b.adresse, categorie: b.categorie,
          noteGlobale: b.noteGlobale ?? 0, noteClients: b.noteGlobale ?? 0, noteIncognito: null as number | null,
          avis: b._count?.avisClients ?? 0, nbProduits: b._count?.produits ?? 0, volume: inventaire,
          badge: Array.isArray(b.badges) && b.badges.length > 0, badges: b.badges ?? [],
          statut: b.statut, produits: b.produits || [],
        };
      });
      setShops(mapped);
      if (statsData && typeof statsData.total === 'number') setShopStats(statsData);
    }).catch(() => {});
  };

  useEffect(() => {
    if (page !== 'dashboard') return;
    const fetchDashboard = () => {
      fetch('http://localhost:3000/stats/dashboard')
        .then(res => res.json())
        .then(data => {
          if (data.progressBars) setProgressBars(data.progressBars);
          if (data.kpiCards) setKpiCards(data.kpiCards);
          if (data.transactionChart) setTransactionChart(data.transactionChart);
          if (data.assetCards) setAssetCards(data.assetCards);
          if (data.portfolioCard) setPortfolioCard(data.portfolioCard);
          if (data.activeStaking) setActiveStaking(data.activeStaking);
          if (data.alerts) setDashAlerts(data.alerts);
        })
        .catch(err => console.error('Dashboard fetch error:', err));
    };
    fetchDashboard();
    const interval = setInterval(fetchDashboard, 30000);
    return () => clearInterval(interval);
  }, [page]);

  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;
    const onScroll = () => setShowScrollTop(el.scrollTop > 300);
    el.addEventListener('scroll', onScroll);
    return () => el.removeEventListener('scroll', onScroll);
  });

  useEffect(() => {
    if (selectedUser) {
      setUserEditNom(selectedUser.nom || '');
      setUserEditEmail(selectedUser.email || '');
      setUserEditTelephone(selectedUser.telephone || '');
      setUserEditType((selectedUser.type || 'CLIENT').toLowerCase());
      setUserEditMode(false);
    }
  }, [selectedUser?.id]);

  useEffect(() => {
    if (openShop !== null && shops[openShop]) {
      const s = shops[openShop];
      setShopScore(s.noteClients || 4.5);
      setShopBadge(s.badge || false);
      setShopComment('');
      setShopEditNom(s.nom || '');
      setShopEditAdresse(s.adresse || '');
      setShopEditCategorie(s.categorie || '');
      setShopModalTab('info');
      setShopProduits(s.produits || []);
      setProduitEdits({});
      setNewProduitForm({ nom: '', description: '', prix: '', stock: '', categorie: '' });
    }
  }, [openShop]);

  useEffect(() => {
    if (page === 'users') {
      setUserLoading(true);
      fetch('http://localhost:3000/users')
        .then(res => res.json())
        .then(data => {
          const mapped = data.map((user: any, index: number) => ({
            id: user.id,
            nom: user.nom,
            email: user.email,
            telephone: user.telephone,
            username: '@' + user.email.split('@')[0],
            avatar: `https://i.pravatar.cc/40?img=${(index % 70) + 1}`,
            type: user.typeCompte,
            score: 4.5,
            transactions: 0,
            kyc: 'VALIDE',
            statut: user.statut,
            date: new Date(user.createdAt).toLocaleDateString('fr-FR'),
            portefeuille: user.portefeuille,
          }));
          setUsers(mapped);
          if (mapped.length > 0) setSelectedUser(mapped[0]);
        })
        .catch(() => showToast('error', 'Impossible de charger les utilisateurs'))
        .finally(() => setUserLoading(false));
    }
  }, [page]);

  useEffect(() => {
    if (page === 'shops') {
      Promise.all([
        fetch('http://localhost:3000/boutiques').then(r => r.json()),
        fetch('http://localhost:3000/boutiques/stats').then(r => r.json()),
      ])
        .then(([boutiquesData, statsData]) => {
          const mapped = boutiquesData.map((b: any) => {
            const inventaire = (b.produits || []).reduce(
              (sum: number, p: any) => sum + Number(p.prix) * p.stock,
              0
            );
            return {
              id: b.id,
              nom: b.nomBoutique,
              proprio: b.proprietaire ? b.proprietaire.nom : '-',
              email: b.proprietaire ? b.proprietaire.email : '',
              adresse: b.adresse,
              categorie: b.categorie,
              noteGlobale: b.noteGlobale ?? 0,
              noteClients: b.noteGlobale ?? 0,
              noteIncognito: null as number | null,
              avis: b._count?.avisClients ?? 0,
              nbProduits: b._count?.produits ?? 0,
              volume: inventaire,
              badge: Array.isArray(b.badges) && b.badges.length > 0,
              badges: b.badges ?? [],
              statut: b.statut,
            };
          });
          setShops(mapped);
          if (statsData && typeof statsData.total === 'number') {
            setShopStats(statsData);
          }
        })
        .catch(err => console.error('Error fetching boutiques:', err));
    }
  }, [page]);

  useEffect(() => {
    if (page !== 'stats') return;
    setStatsLoading(true);
    setAnalyticsError(null);
    fetch(`http://localhost:3000/stats/analytics?range=${statsFilter}`)
      .then(r => {
        if (!r.ok) throw new Error(`Endpoint inaccessible (HTTP ${r.status}) — redémarre le backend`);
        return r.json();
      })
      .then(data => {
        if (!data || typeof data !== 'object') throw new Error('Réponse API invalide');
        setAnalyticsChart(data.transactionChart ?? []);
        setTopBoutiquesChart(data.topBoutiques ?? []);
        setTxTypesChart(data.transactionTypes ?? []);
        setInscriptionsChart(data.inscriptionsEvolution ?? []);
        setLitigesMotifChart(data.litigesParMotif ?? []);
      })
      .catch(e => setAnalyticsError(e instanceof TypeError
        ? 'Backend non joignable — vérifie que le serveur tourne sur le port 3000'
        : (e.message || 'Erreur inconnue')
      ))
      .finally(() => setStatsLoading(false));
  }, [statsFilter, page]);

  useEffect(() => {
    if (page === 'transactions') {
      fetch('http://localhost:3000/transactions')
        .then(res => res.json())
        .then(data => {
          const mapped = data.map((tx: any) => ({
            id: tx.id,
            envoyeur: '@' + tx.envoyeur.utilisateur.email.split('@')[0],
            receveur: tx.recepteur.utilisateur ? '@' + tx.recepteur.utilisateur.email.split('@')[0] : 'ESCROW',
            montant: parseFloat(tx.montant),
            frais: parseFloat(tx.frais),
            type: tx.type,
            statut: tx.statut,
            date: new Date(tx.date).toLocaleString('fr-FR')
          }));
          setTransactions(mapped);
        })
        .catch(err => console.error('Error fetching transactions:', err));
    }
  }, [page]);

  useEffect(() => {
    if (page === 'litiges') {
      fetch('http://localhost:3000/litiges')
        .then(res => res.json())
        .then(data => {
          const mapped = data.map((litige: any) => ({
            id: litige.id,
            acheteur: '@' + litige.acheteur.email.split('@')[0],
            vendeur: '@' + litige.vendeur.email.split('@')[0],
            montant: parseFloat(litige.montant),
            motif: litige.motif,
            statut: litige.statut,
            age: '2h',
            messages: []
          }));
          setLitiges(mapped);
        })
        .catch(err => console.error('Error fetching litiges:', err));
    }
  }, [page]);

  const renderTopBar = () => (
    <header className="topbar">
      <div className="topbar-left">
        <div className="breadcrumb">
          <span className="breadcrumb-item">EyesPay</span>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{navItems.find((item) => item.key === page)?.label}</span>
        </div>
      </div>
      <div className="topbar-center">
        <div className="search-bar">
          <span>🔍</span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher un utilisateur, boutique..." />
        </div>
      </div>
      <div className="topbar-right">
        <button className="icon-btn" style={{ position: 'relative' }}>
          🔔
          <span className="badge-dot" />
        </button>
        <button className="profile-btn">
          <img src="https://i.pravatar.cc/40?img=8" alt="admin" />
          <span>Ahmad</span>
        </button>
      </div>
    </header>
  );

  const renderSidebar = () => (
    <aside className="sidebar">
      <div className="brand-block">
        <div className="brand-logo">👁</div>
        <div>
          <div className="brand-title">EyesPay</div>
          <div className="brand-subtitle">Admin</div>
        </div>
      </div>
      <div className="admin-card">
        <div className="admin-avatar">👤</div>
        <div>
          <div className="admin-name">Ahmad Gouse</div>
          <div className="admin-role">Super Admin</div>
        </div>
      </div>
      <nav className="nav-list">
        {navItems.map((item) => (
          <button
            key={item.key}
            onClick={() => setPage(item.key)}
            className={`nav-item${page === item.key ? ' active' : ''}`}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </span>
            {item.key === 'litiges' && <span className="nav-badge" style={{ background: 'rgba(255,59,59,0.15)', color: '#FF3B3B' }}>3</span>}
            {item.key === 'kyc' && <span className="nav-badge" style={{ background: 'rgba(255,179,0,0.15)', color: '#FFB300' }}>12</span>}
          </button>
        ))}
      </nav>
      <button className="logout-btn">🚪 Déconnexion</button>
    </aside>
  );

  const renderProgressBars = () => (
    <section className="progress-row">
      {progressBars.map((item) => (
        <div key={item.label} className="progress-card">
          <div className="progress-title">{item.label}</div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${item.value}%` }} />
          </div>
          <div className="progress-value">{item.value}%</div>
        </div>
      ))}
    </section>
  );

  const renderKpiCards = () => (
    <section className="kpi-grid">
      {kpiCards.map((card) => (
        <div key={card.label} className="kpi-card">
          <div className="kpi-value">{card.value}</div>
          <div className="kpi-label">{card.label}</div>
          <div className={`kpi-delta ${card.delta.startsWith('+') ? 'positive' : 'negative'}`}>{card.delta}</div>
          <svg viewBox="0 0 100 100" className="sparkline">
            <polyline points={sparkPath(card.spark)} fill="none" stroke="#00E676" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </section>
  );

  const renderDashboard = () => (
    <div className="page-content">
      <div className="page-hero">
        <div className="hero-header">
          <div>
            <div className="hero-eyebrow">Bienvenue, Ahmad 👋</div>
            <div className="hero-title">Voici l'état de la plateforme EyesPay</div>
            <div className="hero-subheading">Surveillez les performances, l’activité et les alertes en un seul écran.</div>
          </div>
          <div className="hero-pill-row">
            <span className="hero-pill">📈 Performance stable</span>
            <span className="hero-pill">🔔 3 alertes urgentes</span>
            <span className="hero-pill">⚡ 98.2% uptime</span>
          </div>
        </div>
      </div>
      <div className="dashboard-asset-grid">
        <div className="asset-stack">
          {assetCards.map((asset) => (
            <div key={asset.title} className="asset-card">
              <div className="asset-label">{asset.title}</div>
              <div className="asset-title">{asset.subtitle}</div>
              <div className="asset-metric">
                <span>{asset.rate}</span>
                <span className={`asset-change ${asset.change.startsWith('+') ? 'positive' : 'negative'}`}>{asset.change}</span>
              </div>
              <svg viewBox="0 0 100 40" className="sparkline-small">
                <polyline points={sparkPath(asset.spark)} fill="none" stroke={asset.change.startsWith('+') ? '#00E676' : '#FF3B3B'} strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
          ))}
        </div>
        <div className="portfolio-card">
          <div className="portfolio-header">
            <div className="portfolio-flag">EyesPay</div>
            <div className="portfolio-title">Liquid Portfolio</div>
          </div>
          <div className="portfolio-copy">{portfolioCard.description}</div>
          <button className="primary-button">{portfolioCard.cta}</button>
          <div className="portfolio-note">{portfolioCard.note}</div>
        </div>
      </div>
      <div className="active-staking-card">
        <div className="active-staking-header">
          <div>
            <div className="asset-label">{activeStaking.update}</div>
            <div className="section-title">{activeStaking.title}</div>
            <div className="section-subtitle">{activeStaking.subtitle}</div>
          </div>
          <div className="staking-actions">
            {(activeStaking.actions || []).map((action) => (
              <button key={action} className={`pill ${action === 'Upgrade' ? 'pill-active' : ''}`}>{action}</button>
            ))}
          </div>
        </div>
        <div className="active-staking-body">
          <div className="stake-left">
            <div className="stake-value">{activeStaking.amount}</div>
            <div className="stake-note">Balance actuelle disponible pour le retrait</div>
          </div>
          <div className="stake-right">
            <div className="investment-panel">
              <div className="investment-label">Investment Period</div>
              <div className="investment-sub">Contribution Period (Month)</div>
              <div className="investment-slider">
                {(activeStaking.period || []).map((period) => (
                  <span key={period} className={`period-pill ${period === '6 Month' ? 'period-active' : ''}`}>{period}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="active-staking-trend">
          {activeStaking.metrics.map((stat) => (
            <div key={stat.label} className="trend-box">
              <div className="trend-label">{stat.label}</div>
              <div className="trend-value">{stat.value}</div>
              {stat.delta && <span className="trend-delta">{stat.delta}</span>}
              <div className="trend-tag">{stat.tag}</div>
            </div>
          ))}
        </div>
      </div>
      {renderProgressBars()}
      {renderKpiCards()}
      <div className="chart-card">
        <div className="chart-header">
          <div>
            <div className="section-title">Volume des transactions</div>
            <div className="section-subtitle">Comparaison montant total et nombre de transactions</div>
          </div>
          <div className="chart-toggles">
            {['12 mois', '30 jours', '7 jours'].map((label) => (
              <button key={label} className="toggle-pill">{label}</button>
            ))}
          </div>
        </div>
        <div className="chart-area">
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={transactionChart} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="rgba(0,230,118,0.4)" />
                  <stop offset="95%" stopColor="rgba(0,230,118,0.04)" />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" axisLine={false} tickLine={false} stroke="#CCCCCC" />
              <YAxis axisLine={false} tickLine={false} stroke="#AAAAAA" />
              <Tooltip contentStyle={{ background: '#111111', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12 }} />
              <Area type="monotone" dataKey="montant" stroke="#00E676" fill="url(#greenGradient)" strokeWidth={3} />
              <Area type="monotone" dataKey="tx" stroke="#BBBBBB" fill="none" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="bottom-grid">
        <div className="incident-card">
          <div className="section-title">Incidents actifs</div>
          <div className="incident-list">
            <div><span className="incident-dot amber" /> KYC en attente <strong>12</strong></div>
            <div><span className="incident-dot red" /> Litiges urgents <strong>3</strong></div>
            <div><span className="incident-dot red" /> Signalements <strong>8</strong></div>
            <div><span className="incident-dot orange" /> Boutiques suspectes <strong>2</strong></div>
          </div>
          <div className="incident-note">Les litiges dépassant 48h sont prioritaires</div>
        </div>
        <div className="transactions-card">
          <div className="section-title">Dernières transactions</div>
          <div className="mini-table">
            {transactions.slice(0, 5).map((tx) => (
              <div key={tx.id} className="mini-row">
                <div className="mini-user"><span className="mini-avatar">{tx.envoyeur.slice(1, 2)}</span>{tx.envoyeur}</div>
                <div className="mini-amount">{tx.montant.toLocaleString()} FCFA</div>
                <div className={`status-pill ${statusBadge(tx.statut).className}`}>{tx.statut}</div>
                <div className="mini-time">Il y a {Math.floor(Math.random() * 45) + 5} min</div>
              </div>
            ))}
          </div>
          <button className="link-button">Voir toutes les transactions →</button>
        </div>
        <div className="alerts-card blue-card">
          <div className="section-title">⚡ Alertes prioritaires</div>
          <div className="alerts-list">
            {dashAlerts.map((alert) => (
              <div key={alert.label} className={`alert-row alert-${alert.color}`}><span>{alert.label}</span></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const exportCSV = () => {
    const header = ['Nom', 'Email', 'Téléphone', 'Type', 'Statut', 'KYC', 'Inscrit le'];
    const rows = filteredUsers.map(u => [u.nom, u.email || '', u.telephone || '', u.type, u.statut, u.kyc, u.date]);
    const csv = [header, ...rows].map(r => r.map(v => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'utilisateurs.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  const renderUsers = () => {
    const totalUsers = users.length;
    const actifsCount = users.filter((u: any) => u.statut === 'ACTIF').length;
    const suspendusCount = users.filter((u: any) => u.statut === 'SUSPENDU').length;
    const kycAttenteCount = users.filter((u: any) => u.kyc === 'EN_ATTENTE').length;
    return (
    <div className="page-content" onClick={() => setOpenUserMenu(null)}>

      {/* EN-TÊTE */}
      <div className="section-header">
        <div>
          <div className="section-title">Gestion des Utilisateurs</div>
          <div className="section-subtitle">{filteredUsers.length} utilisateur{filteredUsers.length !== 1 ? 's' : ''} au total</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="secondary-button" style={{ fontSize: 13, padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 6 }} onClick={exportCSV}>↓ Exporter CSV</button>
          <button className="primary-button" style={{ fontSize: 13, padding: '8px 16px' }} onClick={() => setShowNewUserModal(true)}>+ Nouvel utilisateur</button>
        </div>
      </div>

      {/* KPI CARDS */}
      <div className="kpi-grid small-grid">
        <div className="kpi-card small">
          <div className="kpi-value">{totalUsers || '-'}</div>
          <div className="kpi-label">Total utilisateurs</div>
        </div>
        <div className="kpi-card small">
          <div className="kpi-value" style={{ color: 'var(--green)' }}>{actifsCount}</div>
          <div className="kpi-label">Actifs</div>
        </div>
        <div className="kpi-card small">
          <div className="kpi-value" style={{ color: 'var(--red)' }}>{suspendusCount}</div>
          <div className="kpi-label">Suspendus</div>
        </div>
        <div className="kpi-card small">
          <div className="kpi-value" style={{ color: 'var(--amber)' }}>{kycAttenteCount}</div>
          <div className="kpi-label">KYC en attente</div>
        </div>
      </div>

      {/* ===== FILTRES ===== */}
      <div className="filters-row">
        {userFilters.map(f => (
          <button key={f} className={`pill ${userFilter === f ? 'pill-active' : ''}`} onClick={() => setUserFilter(f)}>{f}</button>
        ))}
      </div>

      {/* ===== TABLEAU ===== */}
      <div className="table-card overflow-table">
        {userLoading ? (
          <div style={{ textAlign: 'center', padding: 40, color: '#666', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <Loader2 className="w-5 h-5 animate-spin" /> Chargement...
          </div>
        ) : filteredUsers.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 40, color: '#666' }}>Aucun utilisateur trouvé</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th style={{ width: 36 }}><input type="checkbox" style={{ accentColor: '#6366f1' }} /></th>
                <th>UTILISATEUR</th>
                <th>USERNAME</th>
                <th>TYPE</th>
                <th>SCORE</th>
                <th>TX</th>
                <th>KYC</th>
                <th>STATUT</th>
                <th>DATE</th>
                <th style={{ width: 40 }} />
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user.id}>
                  <td onClick={e => e.stopPropagation()}><input type="checkbox" style={{ accentColor: '#6366f1' }} /></td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <img src={user.avatar} alt={user.nom} style={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.08)', flexShrink: 0 }} />
                      <div>
                        <div style={{ fontWeight: 500, color: '#fff', fontSize: 14 }}>{user.nom}</div>
                        <div style={{ fontSize: 12, color: '#555' }}>{user.email ? user.email : user.username + '@eyespay.com'}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ color: '#aaa', fontSize: 13 }}>{user.username}</td>
                  <td><span className={`badge-pill ${badgeType(user.type)}`}>{user.type}</span></td>
                  <td style={{ color: '#fff', fontSize: 13 }}>{user.score} ★</td>
                  <td style={{ color: '#aaa', fontSize: 13 }}>{user.transactions}</td>
                  <td><span className={`badge-pill ${statusBadge(user.kyc).className}`}>{statusBadge(user.kyc).text}</span></td>
                  <td><span className={`badge-pill ${statusBadge(user.statut).className}`}>{statusBadge(user.statut).text}</span></td>
                  <td style={{ color: '#aaa', fontSize: 13 }}>{user.date}</td>
                  <td onClick={e => e.stopPropagation()} style={{ position: 'relative' }}>
                    <button className="icon-btn small" onClick={() => setOpenUserMenu(openUserMenu === user.id ? null : user.id)} style={{ fontSize: 18, fontWeight: 700 }}>⋮</button>
                    {openUserMenu === user.id && (
                      <div style={{ position: 'absolute', right: 8, top: '100%', zIndex: 50, background: '#12121f', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 10, padding: '4px 0', minWidth: 160, boxShadow: '0 8px 24px rgba(0,0,0,0.6)' }}>
                        <button onClick={() => { setEditUserModal({ ...user }); setUserEditNom(user.nom); setUserEditEmail(user.email || ''); setUserEditTelephone(user.telephone || ''); setUserEditType((user.type || 'CLIENT').toLowerCase()); setOpenUserMenu(null); }} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '8px 14px', background: 'none', border: 'none', color: '#ccc', cursor: 'pointer', fontSize: 13 }}>✏️ Modifier</button>
                        <button onClick={() => { suspendUser(user.id); setOpenUserMenu(null); }} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '8px 14px', background: 'none', border: 'none', color: user.statut === 'ACTIF' ? '#f59e0b' : '#10b981', cursor: 'pointer', fontSize: 13 }}>
                          {user.statut === 'ACTIF' ? '⏸ Suspendre' : '▶ Activer'}
                        </button>
                        <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', margin: '4px 0' }} />
                        <button onClick={() => { deleteUser(user.id); setOpenUserMenu(null); }} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '8px 14px', background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: 13 }}>🗑 Supprimer</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* PAGINATION */}
      <div className="pagination" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, padding: '16px 0', fontSize: 14 }}>
        <span style={{ cursor: 'pointer' }}>←</span>
        {[1,2,3].map(n => (
          <span key={n} style={{ width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 6, background: n === 1 ? 'rgba(0,230,118,0.15)' : 'transparent', color: n === 1 ? 'var(--green)' : 'var(--white-soft)', cursor: 'pointer', fontSize: 13 }}>{n}</span>
        ))}
        <span>...</span>
        <span style={{ cursor: 'pointer' }}>8</span>
        <span style={{ cursor: 'pointer' }}>→</span>
      </div>

      {/* MODALE MODIFICATION */}
      {editUserModal && (
        <div className="modal-backdrop" onClick={() => setEditUserModal(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="modal-title">Modifier l'utilisateur</div>
                <div className="section-subtitle">{editUserModal.email}</div>
              </div>
              <button className="close-btn" onClick={() => setEditUserModal(null)}>×</button>
            </div>
            <div className="modal-section" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {([
                { label: 'Nom complet', value: userEditNom, set: setUserEditNom, type: 'text' },
                { label: 'Email', value: userEditEmail, set: setUserEditEmail, type: 'email' },
                { label: 'Téléphone', value: userEditTelephone, set: setUserEditTelephone, type: 'tel' },
              ] as { label: string; value: string; set: (v: string) => void; type: string }[]).map(({ label, value, set, type }) => (
                <div key={label}>
                  <div style={{ fontSize: 12, color: 'var(--white-soft)', marginBottom: 6 }}>{label}</div>
                  <input type={type} style={{ width: '100%', padding: '10px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--sep)', borderRadius: 12, color: '#fff', fontSize: 14, boxSizing: 'border-box' }} value={value} onChange={e => set(e.target.value)} />
                </div>
              ))}
              <div>
                <div style={{ fontSize: 12, color: 'var(--white-soft)', marginBottom: 6 }}>Type de compte</div>
                <select style={{ width: '100%', padding: '10px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--sep)', borderRadius: 12, color: '#fff', fontSize: 14 }} value={userEditType} onChange={e => setUserEditType(e.target.value)}>
                  <option value="client">CLIENT</option><option value="vendeur">VENDEUR</option><option value="admin">ADMIN</option>
                </select>
              </div>
            </div>
            <div className="modal-actions">
              <button className="secondary-button" onClick={() => setEditUserModal(null)}>Annuler</button>
              <button className="primary-button" disabled={userSaving} onClick={async () => {
                if (!editUserModal) return;
                setUserSaving(true);
                try {
                  const body: any = {};
                  if (userEditNom.trim()) body.nom = userEditNom.trim();
                  if (userEditEmail.trim()) body.email = userEditEmail.trim();
                  if (userEditTelephone.trim()) body.telephone = userEditTelephone.trim();
                  if (userEditType) body.typeCompte = userEditType;
                  const res = await fetch(`http://localhost:3000/users/${editUserModal.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
                  if (!res.ok) throw new Error();
                  const updated = await res.json();
                  setUsers((prev: any[]) => prev.map(u => u.id === editUserModal.id ? { ...u, nom: updated.nom, email: updated.email, telephone: updated.telephone, type: updated.typeCompte, username: '@' + updated.email.split('@')[0] } : u));
                  setEditUserModal(null);
                  showToast('success', 'Utilisateur mis à jour');
                } catch { showToast('error', 'Erreur lors de la mise à jour'); }
                finally { setUserSaving(false); }
              }}>
                {userSaving ? 'Sauvegarde...' : 'Sauvegarder'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODALE CRÉATION */}
      {showNewUserModal && (
        <div className="modal-backdrop" onClick={() => setShowNewUserModal(false)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Nouvel utilisateur</div>
              <button className="close-btn" onClick={() => setShowNewUserModal(false)}>×</button>
            </div>
            <div className="modal-section" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {([
                { label: 'Nom complet', field: 'nom', type: 'text', placeholder: 'Ahmed Diallo' },
                { label: 'Email', field: 'email', type: 'email', placeholder: 'ahmed@exemple.com' },
                { label: 'Téléphone', field: 'telephone', type: 'tel', placeholder: '+221 77 000 0000' },
                { label: 'Mot de passe', field: 'motDePasse', type: 'password', placeholder: '••••••••' },
              ] as { label: string; field: keyof typeof newUserForm; type: string; placeholder: string }[]).map(({ label, field, type, placeholder }) => (
                <div key={field}>
                  <div style={{ fontSize: 12, color: 'var(--white-soft)', marginBottom: 6 }}>{label}</div>
                  <input
                    type={type}
                    style={{ width: '100%', padding: '10px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--sep)', borderRadius: 12, color: '#fff', fontSize: 14, boxSizing: 'border-box' }}
                    placeholder={placeholder}
                    value={newUserForm[field]}
                    onChange={e => setNewUserForm(prev => ({ ...prev, [field]: e.target.value }))}
                  />
                </div>
              ))}
              <div>
                <div style={{ fontSize: 12, color: 'var(--white-soft)', marginBottom: 6 }}>Type de compte</div>
                <select
                  style={{ width: '100%', padding: '10px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--sep)', borderRadius: 12, color: '#fff', fontSize: 14 }}
                  value={newUserForm.typeCompte}
                  onChange={e => setNewUserForm(prev => ({ ...prev, typeCompte: e.target.value }))}
                >
                  <option value="client">CLIENT</option>
                  <option value="vendeur">VENDEUR</option>
                  <option value="admin">ADMIN</option>
                </select>
              </div>
            </div>
            <div className="modal-actions">
              <button className="secondary-button" onClick={() => setShowNewUserModal(false)}>Annuler</button>
              <button className="primary-button" onClick={createUser}>Créer l'utilisateur</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: 'none' }}>
      {selectedUser ? (
          <div className="p-4 md:p-6 lg:p-8 w-full max-w-5xl mx-auto flex flex-col min-h-full">

            {/* Barre d'actions */}
            <div className="flex flex-wrap items-center gap-1 mb-6 p-1 bg-slate-900/50 rounded-xl border border-slate-800/60 shadow-sm w-fit">
              {userEditMode ? (
                <>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10 rounded-lg transition-colors" onClick={saveUser} disabled={userSaving}>
                    {userSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                    {userSaving ? 'Sauvegarde...' : 'Sauvegarder'}
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 rounded-lg transition-colors" onClick={() => setUserEditMode(false)}>
                    Annuler
                  </button>
                </>
              ) : (
                <>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-300 hover:text-white hover:bg-slate-800/80 rounded-lg transition-colors" onClick={() => setUserEditMode(true)}>
                    <Save className="w-3.5 h-3.5" />
                    Modifier
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-300 hover:text-white hover:bg-slate-800/80 rounded-lg transition-colors" onClick={() => setShowNewUserModal(true)}>
                    <Plus className="w-3.5 h-3.5" />
                    Nouveau
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors" onClick={() => deleteUser(selectedUser.id)}>
                    <Trash2 className="w-3.5 h-3.5" />
                    Supprimer
                  </button>
                  <div className="w-px h-4 bg-slate-700 mx-1" />
                  <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-300 hover:text-white hover:bg-slate-800/80 rounded-lg transition-colors" onClick={refreshUsers}>
                    <RefreshCcw className={`w-3.5 h-3.5 ${userLoading ? 'animate-spin' : ''}`} />
                    Rafraîchir
                  </button>
                  <button className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg transition-colors ${selectedUser.statut === 'ACTIF' ? 'text-amber-400 hover:bg-amber-500/10' : 'text-emerald-400 hover:bg-emerald-500/10'}`} onClick={() => suspendUser(selectedUser.id)}>
                    <Key className="w-3.5 h-3.5" />
                    {selectedUser.statut === 'ACTIF' ? 'Suspendre' : 'Activer'}
                  </button>
                </>
              )}
            </div>

            {/* Header utilisateur */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-500/10 via-slate-900/50 to-slate-900/20 border border-slate-800 p-5 md:p-6 mb-6">
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                <div className="flex items-center gap-5">
                  <div className="relative">
                    <img src={selectedUser.avatar} alt={selectedUser.nom} className="w-16 h-16 rounded-full border-2 border-indigo-500/20 shadow-lg object-cover" />
                    <div className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-slate-950 ${selectedUser.statut === 'ACTIF' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                  </div>
                  <div>
                    {userEditMode ? (
                      <input
                        className="text-xl font-medium text-white bg-slate-800 border border-slate-700 rounded-lg px-3 py-1 mb-2 w-full max-w-xs"
                        value={userEditNom}
                        onChange={e => setUserEditNom(e.target.value)}
                        placeholder="Nom complet"
                      />
                    ) : (
                      <h1 className="text-2xl font-medium tracking-tight text-white mb-1.5">{selectedUser.nom}</h1>
                    )}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-slate-900 text-slate-300 border border-slate-800 text-xs">{selectedUser.type}</span>
                      <span className="px-2 py-0.5 rounded-md bg-slate-900 text-slate-300 border border-slate-800 text-xs">{selectedUser.kyc}</span>
                      <span className={`px-2 py-0.5 rounded-md text-xs border ${selectedUser.statut === 'ACTIF' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>{selectedUser.statut}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-6 text-sm bg-slate-950/30 p-3 rounded-xl border border-slate-800/50 w-full md:w-auto">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-slate-500">Solde portefeuille</span>
                    <span className="font-medium text-emerald-400">
                      {selectedUser.portefeuille ? Number(selectedUser.portefeuille.solde).toLocaleString('fr-FR') + ' FCFA' : 'N/A'}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-slate-500">Type compte</span>
                    {userEditMode ? (
                      <select className="text-xs bg-slate-800 border border-slate-700 rounded-md px-2 py-1 text-slate-200" value={userEditType} onChange={e => setUserEditType(e.target.value)}>
                        <option value="client">CLIENT</option>
                        <option value="vendeur">VENDEUR</option>
                        <option value="admin">ADMIN</option>
                      </select>
                    ) : (
                      <span className="font-normal text-slate-200">{selectedUser.type}</span>
                    )}
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-slate-500">Inscrit le</span>
                    <span className="font-normal text-slate-200">{selectedUser.date}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Grille de détails */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-10">

              {/* Colonne 1 : Contact */}
              <div className="flex flex-col gap-6">
                <div className="bg-slate-900/30 border border-slate-800/80 rounded-2xl p-5 flex flex-col gap-4">
                  <h3 className="text-base font-medium text-white tracking-tight">Contact</h3>
                  <div className="space-y-4 text-sm">
                    <div className="flex flex-col gap-1">
                      <span className="text-slate-500 text-xs">Nom complet</span>
                      {userEditMode ? (
                        <input className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 text-sm" value={userEditNom} onChange={e => setUserEditNom(e.target.value)} />
                      ) : (
                        <span className="text-slate-200">{selectedUser.nom}</span>
                      )}
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-slate-500 text-xs">Email</span>
                      {userEditMode ? (
                        <input type="email" className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 text-sm" value={userEditEmail} onChange={e => setUserEditEmail(e.target.value)} />
                      ) : (
                        <span className="text-slate-200">{selectedUser.email}</span>
                      )}
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-slate-500 text-xs">Téléphone</span>
                      {userEditMode ? (
                        <input className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 text-sm" value={userEditTelephone} onChange={e => setUserEditTelephone(e.target.value)} placeholder="+221 77 000 0000" />
                      ) : (
                        <span className="text-slate-200">{selectedUser.telephone || 'Non renseigné'}</span>
                      )}
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Inscription:</span>
                      <span className="text-slate-200">{selectedUser.date}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Statut:</span>
                      <span className={selectedUser.statut === 'ACTIF' ? 'text-emerald-400 font-medium' : 'text-red-400 font-medium'}>{selectedUser.statut}</span>
                    </div>
                  </div>
                </div>

                {/* Portefeuille */}
                {selectedUser.portefeuille && (
                  <div className="bg-slate-900/30 border border-slate-800/80 rounded-2xl p-5 flex flex-col gap-4">
                    <h3 className="text-base font-medium text-white tracking-tight">Portefeuille</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Solde:</span>
                        <span className="text-emerald-400 font-medium">{Number(selectedUser.portefeuille.solde).toLocaleString('fr-FR')} FCFA</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Devise:</span>
                        <span className="text-slate-200">{selectedUser.portefeuille.devise}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Plafond envoi:</span>
                        <span className="text-slate-200">{Number(selectedUser.portefeuille.plafondEnvoi).toLocaleString('fr-FR')} FCFA</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Colonne 2 : Actions & Timeline */}
              <div className="flex flex-col gap-6">
                <div className="bg-slate-900/30 border border-slate-800/80 rounded-2xl p-5 flex flex-col gap-3">
                  <h3 className="text-base font-medium text-white tracking-tight">Actions rapides</h3>
                  <button
                    className={`w-full py-2.5 rounded-xl text-sm font-medium transition-colors border ${selectedUser.statut === 'ACTIF' ? 'bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'}`}
                    onClick={() => suspendUser(selectedUser.id)}
                  >
                    {selectedUser.statut === 'ACTIF' ? '⏸ Suspendre le compte' : '▶ Réactiver le compte'}
                  </button>
                  <button
                    className="w-full py-2.5 rounded-xl text-sm font-medium transition-colors border bg-indigo-500/10 border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/20"
                    onClick={() => setUserEditMode(true)}
                  >
                    ✏️ Modifier les informations
                  </button>
                  <button
                    className="w-full py-2.5 rounded-xl text-sm font-medium transition-colors border bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20"
                    onClick={() => deleteUser(selectedUser.id)}
                  >
                    🗑 Supprimer le compte
                  </button>
                </div>

                <div className="bg-slate-900/30 border border-slate-800/80 rounded-2xl p-5 flex flex-col gap-4">
                  <h3 className="text-base font-medium text-white tracking-tight">Timeline</h3>
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-white">Inscription</p>
                        <p className="text-xs text-slate-400">{selectedUser.date}</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${selectedUser.statut === 'ACTIF' ? 'bg-emerald-400' : 'bg-red-400'}`} />
                      <div>
                        <p className="text-sm font-medium text-white">Statut actuel</p>
                        <p className={`text-xs ${selectedUser.statut === 'ACTIF' ? 'text-emerald-400' : 'text-red-400'}`}>{selectedUser.statut}</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-white">KYC</p>
                        <p className="text-xs text-slate-400">{selectedUser.kyc}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Colonne 3 : Score */}
              <div className="flex flex-col gap-6">
                <div className="bg-slate-900/30 border border-slate-800/80 rounded-2xl p-5 flex flex-col gap-4 relative overflow-hidden">
                  <h3 className="text-base font-medium text-white tracking-tight relative z-10">Score Global</h3>
                  <div className="flex items-center justify-between mt-2 relative z-10">
                    <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                      <svg className="absolute w-full h-full" viewBox="0 0 100 100" style={{ transform: 'rotate(135deg)' }}>
                        <circle cx="50" cy="50" r="42" fill="none" stroke="#1e293b" strokeWidth="10" strokeDasharray="197" strokeDashoffset="0" strokeLinecap="round" />
                      </svg>
                      <svg className="absolute w-full h-full" viewBox="0 0 100 100" style={{ transform: 'rotate(135deg)' }}>
                        <circle cx="50" cy="50" r="42" fill="none" stroke="#10b981" strokeWidth="10" strokeDasharray="197" strokeDashoffset={197 - (selectedUser.score / 5) * 197 * 0.9} strokeLinecap="round" />
                      </svg>
                      <span className="text-3xl font-medium text-white tracking-tighter">{Math.round(selectedUser.score * 10)}</span>
                    </div>
                    <div className="flex flex-col items-start gap-1.5 pl-4">
                      <span className="text-sm text-slate-200">Niveau {selectedUser.score >= 4.5 ? 'A' : selectedUser.score >= 3 ? 'B' : 'C'}</span>
                      <div className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 text-xs border border-emerald-500/20">Stable</div>
                    </div>
                  </div>
                  <div className="space-y-3 pt-4 border-t border-slate-800/60 relative z-10">
                    {[
                      { label: 'Type de compte', value: selectedUser.type },
                      { label: 'Statut KYC', value: selectedUser.kyc },
                      { label: 'Solde', value: selectedUser.portefeuille ? Number(selectedUser.portefeuille.solde).toLocaleString('fr-FR') + ' FCFA' : 'N/A', green: true },
                      { label: 'Membre depuis', value: selectedUser.date },
                    ].map(item => (
                      <div key={item.label} className="flex items-start gap-2.5">
                        <div className="mt-0.5 w-4 h-4 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        </div>
                        <p className="text-xs text-slate-300">{item.label}: <span className={item.green ? 'text-emerald-400' : 'text-white'}>{item.value}</span></p>
                      </div>
                    ))}
                  </div>
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/5 blur-3xl rounded-full pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center h-full text-slate-500">
            <div className="text-center py-20">
              <div className="text-5xl mb-4 opacity-20">👤</div>
              <p className="text-sm">Sélectionnez un utilisateur dans la liste</p>
            </div>
          </div>
        )}
      </div>

    </div>
  );
  };

  const renderShops = () => (
    <div className="page-content">
      <div className="section-header">
        <div>
          <div className="section-title">Boutiques</div>
          <div className="section-subtitle">
            {shopStats.total > 0
              ? `${shopStats.total} boutique${shopStats.total > 1 ? 's' : ''} enregistree${shopStats.total > 1 ? 's' : ''}`
              : 'Chargement...'}
          </div>
        </div>
      </div>
      <div className="kpi-grid small-grid">
        <div className="kpi-card small">
          <div className="kpi-value">{shopStats.total || '-'}</div>
          <div className="kpi-label">Total boutiques</div>
        </div>
        <div className="kpi-card small">
          <div className="kpi-value" style={{ color: '#00E676' }}>{shopStats.actives || '-'}</div>
          <div className="kpi-label">Actives</div>
        </div>
        <div className="kpi-card small">
          <div className="kpi-value" style={{ color: '#FF3B3B' }}>{shopStats.inactives || '-'}</div>
          <div className="kpi-label">Inactives</div>
        </div>
        <div className="kpi-card small">
          <div className="kpi-value">{shopStats.noteGlobale > 0 ? shopStats.noteGlobale.toFixed(1) + ' ⭐' : '-'}</div>
          <div className="kpi-label">Note moyenne</div>
        </div>
      </div>
      <div className="filters-row">
        {shopFilters.map((label) => (
          <button key={label} className={`pill ${shopFilter === label ? 'pill-active' : ''}`} onClick={() => setShopFilter(label)}>{label}</button>
        ))}
      </div>
      {shops.length === 0 ? (
        <div className="table-card" style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
          Chargement des boutiques...
        </div>
      ) : (
        <>
          <div className="shop-card-row">
            {filteredShops.slice(0, 3).map((shop, index) => (
              <div key={shop.nom} className="shop-card">
                <div className="shop-card-head">
                  <div className="shop-icon">🏬</div>
                  <div>
                    <div className="shop-name">{shop.nom}</div>
                    <div className="shop-category">{shop.categorie}</div>
                  </div>
                </div>
                <div className="shop-score">{shop.noteGlobale.toFixed(1)} ⭐</div>
                {shop.badge && <div className="badge-pill badge-green">Certifie Incognito</div>}
                <div style={{ fontSize: 12, color: '#888', marginTop: 8 }}>
                  {shop.avis} avis · {shop.nbProduits} produit{shop.nbProduits !== 1 ? 's' : ''}
                </div>
                {shop.volume > 0 && (
                  <div className="shop-footer">
                    Inventaire: <strong>{shop.volume.toLocaleString()} FCFA</strong>
                  </div>
                )}
                <div style={{ fontSize: 12, color: '#aaa', marginTop: 4 }}>{shop.adresse}</div>
                <button className="link-button" onClick={() => setOpenShop(index)}>Voir details ↗</button>
              </div>
            ))}
          </div>
          <div className="table-card overflow-table">
            <table>
              <thead>
                <tr><th>Logo</th><th>Nom</th><th>Proprietaire</th><th>Categorie</th><th>Note</th><th>Avis</th><th>Produits</th><th>Badge</th><th>Statut</th><th /></tr>
              </thead>
              <tbody>
                {filteredShops.map((shop, idx) => (
                  <tr key={shop.nom + idx}>
                    <td>🏬</td>
                    <td>{shop.nom}</td>
                    <td>{shop.proprio}</td>
                    <td>{shop.categorie}</td>
                    <td>{shop.noteGlobale.toFixed(1)} ⭐</td>
                    <td>{shop.avis}</td>
                    <td>{shop.nbProduits}</td>
                    <td>{shop.badge ? <span className="badge-pill badge-green">OUI</span> : <span className="badge-pill badge-gray">NON</span>}</td>
                    <td><span className={`badge-pill ${statusBadge(shop.statut).className}`}>{statusBadge(shop.statut).text}</span></td>
                    <td><button className="icon-btn small" onClick={() => setOpenShop(shops.indexOf(shop))}>⋮</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
      {openShop !== null && shops[openShop] && (
        <div className="modal-backdrop" onClick={() => setOpenShop(null)}>
          <div className="modal-card" style={{ maxWidth: 640, width: '95%' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="modal-title">{shops[openShop].nom}</div>
                <div className="section-subtitle">
                  Proprietaire : {shops[openShop].proprio} &nbsp;·&nbsp;
                  <span className={`badge-pill ${shops[openShop].statut === 'ACTIF' ? 'badge-green' : 'badge-red'}`} style={{ fontSize: 11 }}>
                    {shops[openShop].statut}
                  </span>
                </div>
              </div>
              <button className="close-btn" onClick={() => setOpenShop(null)}>×</button>
            </div>

            <div className="modal-grid">
              {/* Nom */}
              <div className="full-col">
                <div className="section-title">Nom de la boutique</div>
                <input
                  style={{ width: '100%', padding: '8px 12px', background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, color: '#fff', fontSize: 14 }}
                  value={shopEditNom}
                  onChange={(e) => setShopEditNom(e.target.value)}
                  placeholder="Nom de la boutique"
                />
              </div>

              {/* Adresse */}
              <div>
                <div className="section-title">Adresse</div>
                <input
                  style={{ width: '100%', padding: '8px 12px', background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, color: '#fff', fontSize: 14 }}
                  value={shopEditAdresse}
                  onChange={(e) => setShopEditAdresse(e.target.value)}
                  placeholder="Adresse"
                />
              </div>

              {/* Categorie */}
              <div>
                <div className="section-title">Categorie</div>
                <input
                  style={{ width: '100%', padding: '8px 12px', background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, color: '#fff', fontSize: 14 }}
                  value={shopEditCategorie}
                  onChange={(e) => setShopEditCategorie(e.target.value)}
                  placeholder="Categorie"
                />
              </div>

              {/* Note actuelle */}
              <div>
                <div className="section-title">Note actuelle (DB)</div>
                <div className="modal-value">{shops[openShop].noteClients.toFixed(1)} ⭐</div>
                <div style={{ fontSize: 12, color: '#888' }}>{shops[openShop].avis} avis &nbsp;·&nbsp; {shops[openShop].nbProduits} produits</div>
              </div>

              {/* Note incognito */}
              <div>
                <div className="section-title">Note incognito admin</div>
                <input type="range" min="0" max="5" step="0.5" value={shopScore} onChange={(e) => setShopScore(Number(e.target.value))} style={{ width: '100%' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#aaa', marginTop: 4 }}>
                  <span>0</span>
                  <span style={{ color: '#00E676', fontWeight: 600 }}>{shopScore.toFixed(1)} ⭐</span>
                  <span>5</span>
                </div>
              </div>

              {/* Note resultante */}
              <div>
                <div className="section-title">Note globale resultante</div>
                <div className="modal-value" style={{ color: '#00E676' }}>
                  {(((shops[openShop].noteClients + shopScore) / 2).toFixed(1))} ⭐
                </div>
                <div style={{ fontSize: 11, color: '#666' }}>= (note clients + note admin) / 2</div>
              </div>

              {/* Badge */}
              <div>
                <div className="section-title">Badge Certifie Incognito</div>
                <label className="toggle-row" style={{ cursor: 'pointer', gap: 10 }}>
                  <input type="checkbox" checked={shopBadge} onChange={(e) => setShopBadge(e.target.checked)} />
                  <span style={{ color: shopBadge ? '#00E676' : '#888' }}>
                    {shopBadge ? 'Badge accorde' : 'Pas de badge'}
                  </span>
                </label>
              </div>

              {/* Commentaire */}
              <div className="full-col">
                <div className="section-title">Commentaire admin (interne)</div>
                <textarea
                  value={shopComment}
                  onChange={(e) => setShopComment(e.target.value)}
                  placeholder="Note interne pour cette boutique..."
                  style={{ resize: 'vertical', minHeight: 64 }}
                />
              </div>
            </div>

            <div className="modal-actions" style={{ flexWrap: 'wrap', gap: 8 }}>
              <button
                className="danger-button"
                onClick={() => toggleShopStatus(openShop)}
                style={{ marginRight: 'auto' }}
              >
                {shops[openShop].statut === 'ACTIF' ? 'Suspendre la boutique' : 'Reactiver la boutique'}
              </button>
              <button className="secondary-button" onClick={() => setOpenShop(null)}>Annuler</button>
              <button className="primary-button" onClick={updateShopRating} disabled={shopSaving}>
                {shopSaving ? 'Enregistrement...' : 'Enregistrer dans la DB'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderTransactions = () => (
    <div className="page-content">
      <div className="section-header">
        <div>
          <div className="section-title">Transactions</div>
          <div className="section-subtitle">Synthèse et suivi des paiements</div>
        </div>
      </div>
      <div className="kpi-grid small-grid">
        <div className="kpi-card small"><div className="kpi-value">643M</div><div className="kpi-label">Volume total</div></div>
        <div className="kpi-card small"><div className="kpi-value">1,248</div><div className="kpi-label">Nb transactions</div></div>
        <div className="kpi-card small"><div className="kpi-value">98.2%</div><div className="kpi-label">Taux succès</div></div>
        <div className="kpi-card small"><div className="kpi-value">12,985</div><div className="kpi-label">Montant moyen</div></div>
      </div>
      <div className="filters-row">
        {txFilters.map((label) => (
          <button key={label} className={`pill ${txFilter === label ? 'pill-active' : ''}`} onClick={() => setTxFilter(label)}>{label}</button>
        ))}
      </div>
      <div className="table-card overflow-table">
        <table>
          <thead>
            <tr><th>ID</th><th>Envoyeur</th><th>→</th><th>Receveur</th><th>Montant</th><th>Type</th><th>Statut</th><th>Date</th><th /></tr>
          </thead>
          <tbody>
            {transactions.filter((tx) => txFilter === 'Toutes' || tx.statut === txFilter).map((tx) => (
              <tr key={tx.id}>
                <td>{tx.id}</td>
                <td>{tx.envoyeur}</td>
                <td className="arrow-cell">→</td>
                <td>{tx.receveur}</td>
                <td className={`amount-cell ${tx.montant > 0 ? 'green-text' : 'red-text'}`}>{tx.montant.toLocaleString()} FCFA</td>
                <td>{tx.type}</td>
                <td><span className={`badge-pill ${statusBadge(tx.statut).className}`}>{tx.statut}</span></td>
                <td>{tx.date}</td>
                <td><button className="icon-btn small">⋮</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderLitiges = () => (
    <div className="page-content">
      <div className="section-header">
        <div>
          <div className="section-title">Litiges</div>
          <div className="section-subtitle">Suivi des cas en cours</div>
        </div>
      </div>
      <div className="kpi-grid small-grid">
        <div className="kpi-card small"><div className="kpi-value">23</div><div className="kpi-label">OUVERT</div></div>
        <div className="kpi-card small"><div className="kpi-value">8</div><div className="kpi-label">EN INSTRUCTION</div></div>
        <div className="kpi-card small"><div className="kpi-value">45</div><div className="kpi-label">RÉSOLUS</div></div>
        <div className="kpi-card small"><div className="kpi-value">62%</div><div className="kpi-label">TAUX ACHETEUR</div></div>
      </div>
      <div className="filters-row">
        {litigeFilters.map((label) => (
          <button key={label} className={`pill ${litigeFilter === label ? 'pill-active' : ''}`} onClick={() => setLitigeFilter(label)}>{label}</button>
        ))}
      </div>
      <div className="table-card overflow-table">
        <table>
          <thead>
            <tr><th>ID</th><th>Acheteur</th><th>Vendeur</th><th>Montant</th><th>Motif</th><th>Statut</th><th>Âge</th><th /></tr>
          </thead>
          <tbody>
            {filteredLitiges.map((litige) => {
              const ageValue = Number(litige.age.replace('h', ''));
              let ageClass = 'age-gray';
              if (ageValue >= 24 && ageValue <= 48) ageClass = 'age-amber';
              if (ageValue > 48) ageClass = 'age-red';
              return (
                <tr key={litige.id} onClick={() => setOpenLitige(litige.id)}>
                  <td>{litige.id}</td>
                  <td>{litige.acheteur}</td>
                  <td>{litige.vendeur}</td>
                  <td>{litige.montant.toLocaleString()} FCFA</td>
                  <td>{litige.motif.replace(/_/g, ' ')}</td>
                  <td><span className={`badge-pill ${statusBadge(litige.statut).className}`}>{litige.statut}</span></td>
                  <td className={ageClass}>{litige.age}</td>
                  <td><button className="icon-btn small">⋮</button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {openLitige && (
        <div className="modal-backdrop" onClick={() => setOpenLitige(null)}>
          <div className="modal-large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="modal-title">{openLitige}</div>
                <div className="section-subtitle">Montant et suivi du dossier</div>
              </div>
              <button className="close-btn" onClick={() => setOpenLitige(null)}>×</button>
            </div>
            <div className="litige-grid">
              <div>
                <div className="section-title">Informations</div>
                <div>Produit: Chaussures de sport</div>
                <div>Acheteur: @ahmad_g</div>
                <div>Vendeur: @boutique_cf</div>
                <div className="badge-pill badge-amber">{litiges.find((litige) => litige.id === openLitige)?.motif.replace(/_/g, ' ')}</div>
                <div className="section-title" style={{ marginTop: 16 }}>Conversation</div>
                <div className="chat-box">
                  {litiges.find((litige) => litige.id === openLitige)?.messages.map((message, index) => (
                    <div key={index} className={`chat-message ${message.isAdmin ? 'chat-admin' : 'chat-user'}`}><strong>{message.auteur}</strong><span>{message.texte}</span><small>{message.time}</small></div>
                  ))}
                </div>
                <textarea className="message-input" placeholder="Répondre au dossier..." />
              </div>
              <div>
                <div className="section-title">Statut actuel</div>
                <span className="badge-pill badge-blue">EN INSTRUCTION</span>
                <div className="section-title" style={{ marginTop: 16 }}>Preuves soumises</div>
                <div className="proof-grid">
                  {['CNI Recto', 'CNI Verso', 'Selfie vidéo'].map((label) => (
                    <div key={label} className="proof-box"><span>{label}</span><div className="proof-icon">📄</div></div>
                  ))}
                </div>
                <div className="section-title" style={{ marginTop: 16 }}>Note admin</div>
                <textarea className="message-input" placeholder="Ajouter votre note..." />
              </div>
            </div>
            <div className="modal-actions">
              <button className="danger-button" onClick={() => resolveLitige(openLitige, 'RESOLU')}>🔴 Rembourser l'acheteur</button>
              <button className="primary-button" onClick={() => resolveLitige(openLitige, 'RESOLU')}>🟢 Libérer au vendeur</button>
              <button className="secondary-button">⏳ Demander des preuves</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderKyc = () => (
    <div className="page-content">
      <div className="section-header">
        <div>
          <div className="section-title">KYC & Vérifications</div>
          <div className="section-subtitle">Suivi des dossiers de vérification</div>
        </div>
      </div>
      <div className="kpi-grid small-grid">
        <div className="kpi-card small"><div className="kpi-value">12</div><div className="kpi-label">En attente</div></div>
        <div className="kpi-card small"><div className="kpi-value">89</div><div className="kpi-label">Validés ce mois</div></div>
        <div className="kpi-card small"><div className="kpi-value">7</div><div className="kpi-label">Rejetés</div></div>
        <div className="kpi-card small"><div className="kpi-value">93%</div><div className="kpi-label">Taux</div></div>
      </div>
      <div className="filters-row">
        {kycFilters.map((label) => (
          <button key={label} className={`pill ${kycFilter === label ? 'pill-active' : ''}`} onClick={() => setKycFilter(label)}>{label}</button>
        ))}
      </div>
      <div className="table-card overflow-table">
        <table>
          <thead>
            <tr><th>Utilisateur</th><th>Type doc</th><th>Date soumission</th><th>Âge dossier</th><th>Statut</th><th /></tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} onClick={() => setToast({ type: 'warning', message: 'Ouvrir modal KYC (mock)' })}>
                <td>{user.nom}</td>
                <td>CNI</td>
                <td>{user.date}</td>
                <td>18h</td>
                <td><span className={`badge-pill ${statusBadge(user.kyc).className}`}>{user.kyc}</span></td>
                <td><button className="icon-btn small">⋮</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="modal-backdrop" style={{ display: 'none' }} />
    </div>
  );

  const statsTitleMap: Record<string, string> = {
    '7J': 'Transactions — 7 derniers jours',
    '30J': 'Transactions — 30 derniers jours',
    '3M': 'Transactions — 3 derniers mois',
    '6M': 'Transactions — 6 derniers mois',
    '1AN': 'Transactions — 12 mois',
  };
  const tooltipStyle = { background: '#111', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12 };

  const renderStats = () => (
    <div className="page-content">
      <div className="section-header">
        <div>
          <div className="section-title">Statistiques</div>
          <div className="section-subtitle">Données réelles — base de données live</div>
        </div>
        <div className="chart-toggles">
          {statFilters.map((label) => (
            <button key={label} className={`toggle-pill ${statsFilter === label ? 'active-toggle' : ''}`} onClick={() => setStatsFilter(label)}>{label}</button>
          ))}
        </div>
      </div>
      {statsLoading && (
        <div style={{ color: '#888', marginBottom: 12, fontSize: 13 }}>Chargement des statistiques...</div>
      )}
      {analyticsError && (
        <div style={{ background: 'rgba(255,59,59,0.08)', border: '1px solid #FF3B3B', borderRadius: 12, padding: '14px 18px', marginBottom: 16, color: '#FF6B6B', fontSize: 13 }}>
          <strong>Erreur chargement données :</strong> {analyticsError}
          <div style={{ marginTop: 6, color: '#aaa', fontSize: 12 }}>
            → Lance le backend : <code style={{ background: 'rgba(255,255,255,0.07)', padding: '1px 6px', borderRadius: 4 }}>npm run start:dev</code>&nbsp;
            puis le seed : <code style={{ background: 'rgba(255,255,255,0.07)', padding: '1px 6px', borderRadius: 4 }}>npx prisma db seed</code>
          </div>
        </div>
      )}
      <div className="stats-grid">
        <div className="chart-card compact">
          <div className="section-title">{statsTitleMap[statsFilter] ?? 'Transactions'}</div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={analyticsChart} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="statsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00E676" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#00E676" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" axisLine={false} tickLine={false} stroke="#888" tick={{ fontSize: 11 }} />
              <YAxis axisLine={false} tickLine={false} stroke="#888" tick={{ fontSize: 11 }} tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [`${Number(v).toLocaleString('fr-FR')} FCFA`, 'Montant']} />
              <Area type="monotone" dataKey="montant" stroke="#00E676" fill="url(#statsGradient)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-card compact">
          <div className="section-title">Top boutiques par volume ({statsFilter})</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={topBoutiquesChart} margin={{ top: 0, right: 8, left: 0, bottom: 0 }}>
              <XAxis dataKey="nom" axisLine={false} tickLine={false} stroke="#888" tick={{ fontSize: 11 }} />
              <YAxis axisLine={false} tickLine={false} stroke="#888" tick={{ fontSize: 11 }} tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [`${Number(v).toLocaleString('fr-FR')} FCFA`, 'Volume']} />
              <Bar dataKey="volume" fill="#00E676" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-card compact">
          <div className="section-title">Types de transactions ({statsFilter})</div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={txTypesChart.length > 0 ? txTypesChart : [{ name: 'Aucune', value: 1 }]}
                dataKey="value"
                innerRadius={50}
                outerRadius={80}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {['#00E676', '#3B82F6', '#FFB300'].map((color, index) => <Cell key={index} fill={color} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} formatter={(v: any, name: any) => [`${v} transactions`, name]} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-card compact">
          <div className="section-title">Évolution des inscriptions ({statsFilter})</div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={inscriptionsChart} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} stroke="#888" tick={{ fontSize: 11 }} />
              <YAxis axisLine={false} tickLine={false} stroke="#888" tick={{ fontSize: 11 }} allowDecimals={false} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [`${v} inscription${Number(v) > 1 ? 's' : ''}`, '']} />
              <Line type="monotone" dataKey="inscriptions" stroke="#3B82F6" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-card compact">
          <div className="section-title">Litiges par motif ({statsFilter})</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={litigesMotifChart.length > 0 ? litigesMotifChart : [{ name: 'Aucun', value: 0 }]}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} stroke="#888" tick={{ fontSize: 11 }} />
              <YAxis axisLine={false} tickLine={false} stroke="#888" tick={{ fontSize: 11 }} allowDecimals={false} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [`${v} litige${Number(v) > 1 ? 's' : ''}`, '']} />
              <Bar dataKey="value" fill="#FFB300" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  return (
    <div className="app-shell">
      {renderSidebar()}
      <div className="main-shell">
        {renderTopBar()}
        <main ref={mainRef} className="main-content">
          {page === 'dashboard' && renderDashboard()}
          {page === 'users' && renderUsers()}
          {page === 'shops' && renderShops()}
          {page === 'transactions' && renderTransactions()}
          {page === 'litiges' && renderLitiges()}
          {page === 'kyc' && renderKyc()}
          {page === 'stats' && renderStats()}
          {page === 'settings' && <div className="page-content"><div className="section-title">Paramètres</div><div className="section-subtitle">Fonctionnalités à venir</div></div>}
          {page === 'reviews' && <div className="page-content"><div className="section-title">Avis & Publications</div><div className="section-subtitle">Fonctionnalités à venir</div></div>}
        </main>
      </div>
      {toast && <div className={`toast ${toast.type}`}>{toast.message}</div>}
      {showScrollTop && (
        <button
          className="scroll-top-btn"
          onClick={() => mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Retour en haut"
        >
          ↑
        </button>
      )}
    </div>
  );
}

export default App;
