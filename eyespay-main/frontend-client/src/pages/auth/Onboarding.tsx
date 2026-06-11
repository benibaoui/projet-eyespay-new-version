import { useState, useEffect, useRef, type CSSProperties } from 'react';
import { useNavigate } from 'react-router-dom';
import './onboarding.css';

const STORAGE_KEY = 'eyespay_onboarding_seen';

/* ═══════════════════════════════════════════════════════════════
   ILLUSTRATIONS
═══════════════════════════════════════════════════════════════ */

function PaymentScene() {
  return (
    <div style={{ position: 'relative', width: 300, height: 260 }}>
      {/* Acheteur */}
      <div style={{ position: 'absolute', left: 8, top: 30, width: 64, textAlign: 'center' }}>
        <div style={{
          width: 54, height: 54, borderRadius: '50%',
          background: 'linear-gradient(135deg, #2a1f5c, #1a1240)',
          border: '2px solid rgba(139,124,255,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 700, fontSize: 14, margin: '0 auto 8px',
          boxShadow: '0 6px 20px rgba(0,0,0,0.5)', color: '#fff',
        }}>AD</div>
        <div style={{ fontSize: 9, letterSpacing: 1, textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', fontWeight: 700 }}>Acheteur</div>
      </div>

      {/* Ligne gauche */}
      <div style={{
        position: 'absolute', top: 57, left: 72, right: 120,
        height: 2,
        background: 'linear-gradient(90deg, transparent, rgba(139,124,255,0.5))',
        overflow: 'hidden',
      }}>
        <div className="ob-pulse-r" />
      </div>

      {/* Coffre-fort (séquestre) */}
      <div style={{
        position: 'absolute', top: 6, left: '50%', transform: 'translateX(-50%)',
        width: 100, height: 100, borderRadius: 24,
        background: 'linear-gradient(135deg, rgba(139,124,255,0.28), rgba(99,84,215,0.1))',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.18)',
        boxShadow: '0 0 40px rgba(139,124,255,0.35), 0 15px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4,
      }}>
        <svg width={30} height={30} viewBox="0 0 24 24" fill="none" stroke="#b3a8ff" strokeWidth={2}>
          <path d="M12 2 4 6v6c0 5 3.5 9.5 8 10 4.5-.5 8-5 8-10V6l-8-4z" />
          <path d="m9 12 2 2 4-4" stroke="#8b7cff" />
        </svg>
        <span style={{ fontSize: 8, letterSpacing: 1.5, textTransform: 'uppercase', color: '#b3a8ff', fontWeight: 800 }}>Séquestre</span>
      </div>

      {/* Ligne droite */}
      <div style={{
        position: 'absolute', top: 57, left: 180, right: 72,
        height: 2,
        background: 'linear-gradient(90deg, rgba(74,222,128,0.6), transparent)',
        overflow: 'hidden',
      }}>
        <div className="ob-pulse-g" />
      </div>

      {/* Vendeur */}
      <div style={{ position: 'absolute', right: 8, top: 30, width: 64, textAlign: 'center' }}>
        <div style={{
          width: 54, height: 54, borderRadius: '50%',
          background: 'linear-gradient(135deg, #f59e5c, #d97706)',
          border: '2px solid #fbbf24',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 700, fontSize: 14, margin: '0 auto 8px',
          boxShadow: '0 6px 20px rgba(0,0,0,0.5)', color: '#fff',
        }}>MK</div>
        <div style={{ fontSize: 9, letterSpacing: 1, textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', fontWeight: 700 }}>Vendeur</div>
      </div>

      {/* Carte montant */}
      <div style={{
        position: 'absolute', top: 170, left: '50%', transform: 'translateX(-50%)',
        padding: '14px 22px',
        background: 'rgba(20,16,50,0.75)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: 16, textAlign: 'center',
        boxShadow: '0 12px 30px rgba(0,0,0,0.5)',
        minWidth: 180,
      }}>
        <div style={{ fontSize: 9, letterSpacing: 1.5, textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', fontWeight: 700, marginBottom: 4 }}>Transaction protégée</div>
        <div style={{ fontFamily: 'Georgia, serif', fontSize: 22, lineHeight: 1, background: 'linear-gradient(180deg, #fff, #b3a8ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>45 000 FCFA</div>
        <div style={{ marginTop: 8, fontSize: 9.5, color: '#4ade80', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, fontWeight: 600 }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 6px #4ade80', display: 'inline-block', flexShrink: 0 }} />
          Libéré après confirmation
        </div>
      </div>
    </div>
  );
}

function TontineScene() {
  const positions: CSSProperties[] = [
    { top: -2, left: '50%', transform: 'translateX(-50%)' },
    { top: 36, right: 0 },
    { bottom: 36, right: 0 },
    { bottom: -2, left: '50%', transform: 'translateX(-50%)' },
    { bottom: 36, left: 0 },
    { top: 36, left: 0 },
  ];
  const members = [
    { label: 'AD', active: true },
    { label: 'MK' },
    { label: 'FS', warm: true },
    { label: 'OB' },
    { label: 'NC' },
    { label: 'LT' },
  ];

  return (
    <div style={{ position: 'relative', width: 260, height: 260 }}>
      {/* Orbite */}
      <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '1px dashed rgba(139,124,255,0.25)' }} />

      {/* Membres */}
      {members.map((m, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: 40, height: 40, borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11, fontWeight: 700, color: '#fff',
          background: m.active
            ? 'linear-gradient(135deg, #7866ff, #4a35d6)'
            : m.warm
              ? 'linear-gradient(135deg, #f59e5c, #d97706)'
              : 'linear-gradient(135deg, #2a1f5c, #1a1240)',
          border: m.active
            ? '2px solid #8b7cff'
            : m.warm
              ? '2px solid #fbbf24'
              : '2px solid rgba(139,124,255,0.4)',
          boxShadow: m.active
            ? '0 0 18px rgba(139,124,255,0.6), 0 6px 18px rgba(0,0,0,0.4)'
            : '0 6px 18px rgba(0,0,0,0.4)',
          ...positions[i],
        }}>{m.label}</div>
      ))}

      {/* Cagnotte centrale */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 155, padding: '16px 18px',
        background: 'linear-gradient(135deg, rgba(139,124,255,0.22), rgba(99,84,215,0.08))',
        backdropFilter: 'blur(25px)',
        border: '1px solid rgba(255,255,255,0.14)',
        borderRadius: 18,
        boxShadow: '0 15px 50px rgba(0,0,0,0.5), 0 0 30px rgba(139,124,255,0.22), inset 0 1px 0 rgba(255,255,255,0.15)',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: 8.5, letterSpacing: 1.5, textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', marginBottom: 6, fontWeight: 700 }}>Cagnotte du mois</div>
        <div style={{ fontFamily: 'Georgia, serif', fontSize: 26, lineHeight: 1, background: 'linear-gradient(180deg, #fff, #b3a8ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: 2 }}>450 000</div>
        <div style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.6)', fontWeight: 700, letterSpacing: 1, marginBottom: 10 }}>FCFA</div>
        <div style={{ height: 4, background: 'rgba(255,255,255,0.08)', borderRadius: 10, overflow: 'hidden', marginBottom: 6 }}>
          <div style={{ width: '72%', height: '100%', background: 'linear-gradient(90deg, #8b7cff, #c4b8ff)', borderRadius: 10, boxShadow: '0 0 8px #8b7cff' }} />
        </div>
        <div style={{ fontSize: 8.5, color: 'rgba(255,255,255,0.55)', display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
          <span>6 membres</span>
          <span>72%</span>
        </div>
      </div>
    </div>
  );
}

function FeedScene() {
  const cardBase: CSSProperties = {
    background: 'rgba(20,16,50,0.7)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 16, padding: '12px 14px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.4)',
  };

  return (
    <div style={{ width: '100%', padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
      {/* Avis vedette */}
      <div style={{
        ...cardBase,
        background: 'linear-gradient(135deg, rgba(139,124,255,0.18), rgba(20,16,50,0.75))',
        border: '1px solid rgba(139,124,255,0.4)',
        boxShadow: '0 12px 35px rgba(0,0,0,0.5), 0 0 25px rgba(139,124,255,0.15)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg, #f59e5c, #d97706)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#fff', flexShrink: 0 }}>FS</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: 4 }}>
              Fatou Sow
              <span style={{ width: 11, height: 11, background: '#8b7cff', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width={6} height={6} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={4}><polyline points="20 6 9 17 4 12" /></svg>
              </span>
            </div>
            <div style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.45)', marginTop: 1 }}>il y a 2h · Dakar</div>
          </div>
          <div style={{ display: 'flex', gap: 1, flexShrink: 0 }}>
            {[...Array(5)].map((_, i) => (
              <svg key={i} width={10} height={10} viewBox="0 0 24 24" style={{ fill: '#fbbf24' }}><polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9" /></svg>
            ))}
          </div>
        </div>
        <div style={{ fontSize: 10.5, lineHeight: 1.45, color: 'rgba(255,255,255,0.78)', textAlign: 'left' }}>Vendeur sérieux, livraison rapide. Le paiement libéré seulement après réception m'a vraiment rassurée.</div>
      </div>

      {/* Avis 2 */}
      <div style={cardBase}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg, #7866ff, #4a35d6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#fff', flexShrink: 0 }}>MK</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: '#fff' }}>Moussa Kane</div>
            <div style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.45)', marginTop: 1 }}>il y a 5h · Abidjan</div>
          </div>
          <div style={{ display: 'flex', gap: 1, flexShrink: 0 }}>
            {[...Array(4)].map((_, i) => (
              <svg key={i} width={10} height={10} viewBox="0 0 24 24" style={{ fill: '#fbbf24' }}><polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9" /></svg>
            ))}
            <svg width={10} height={10} viewBox="0 0 24 24" style={{ fill: 'rgba(255,255,255,0.15)' }}><polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9" /></svg>
          </div>
        </div>
        <div style={{ fontSize: 10.5, lineHeight: 1.45, color: 'rgba(255,255,255,0.78)', textAlign: 'left' }}>Tontine impeccable, tirage automatique chaque mois. Bien plus simple qu'avant.</div>
      </div>

      {/* Avis 3 */}
      <div style={cardBase}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg, #4ade80, #16a34a)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#fff', flexShrink: 0 }}>NC</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: '#fff' }}>Ndèye Coly</div>
            <div style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.45)', marginTop: 1 }}>il y a 1j · Thiès</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TransferScene() {
  const cardBase: CSSProperties = {
    position: 'absolute',
    left: '50%',
    padding: '12px 16px',
    background: 'rgba(20,16,50,0.75)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 16,
    boxShadow: '0 12px 35px rgba(0,0,0,0.5)',
    display: 'flex', alignItems: 'center', gap: 11,
  };

  return (
    <div style={{ position: 'relative', width: 280, height: 240 }}>
      {/* Carte arrière-plan */}
      <div style={{ ...cardBase, width: 225, top: 10, transform: 'translateX(-50%) rotate(-3deg)', opacity: 0.5 }}>
        <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, #16a34a, #fbbf24, #dc2626)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 800, color: '#fff', flexShrink: 0 }}>ML</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Aïssata Diallo</div>
          <div style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.5)' }}>Bamako, Mali</div>
        </div>
      </div>

      {/* Carte milieu */}
      <div style={{ ...cardBase, width: 232, top: 55, transform: 'translateX(-50%) rotate(2deg)', opacity: 0.78 }}>
        <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, #f97316, #fff, #16a34a)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 800, color: '#0a0820', flexShrink: 0 }}>CI</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Yao Konan</div>
          <div style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.5)' }}>Abidjan, Côte d'Ivoire</div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 17, color: '#fff', lineHeight: 1 }}>15 000</div>
        </div>
      </div>

      {/* Carte avant-plan (active) */}
      <div style={{
        ...cardBase,
        width: 240, top: 105,
        transform: 'translateX(-50%)',
        background: 'linear-gradient(135deg, rgba(139,124,255,0.22), rgba(20,16,50,0.88))',
        border: '1px solid rgba(139,124,255,0.4)',
        boxShadow: '0 20px 50px rgba(0,0,0,0.6), 0 0 30px rgba(139,124,255,0.22)',
        zIndex: 5,
      }}>
        <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, #16a34a, #fbbf24, #dc2626)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 800, color: '#fff', flexShrink: 0 }}>SN</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Awa Diop</div>
          <div style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.5)' }}>Dakar, Sénégal</div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 17, color: '#fff', lineHeight: 1, marginBottom: 2 }}>25 000</div>
          <div style={{ fontSize: 8.5, color: '#4ade80', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 3 }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 6px #4ade80', display: 'inline-block' }} />
            Reçu
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   DONNÉES DES SLIDES
═══════════════════════════════════════════════════════════════ */

const BADGE_STYLES: Record<string, CSSProperties> = {
  purple: { background: 'rgba(139,124,255,0.12)', border: '1px solid rgba(139,124,255,0.3)', color: '#b3a8ff' },
  warm:   { background: 'rgba(252,165,100,0.1)',  border: '1px solid rgba(252,165,100,0.3)',  color: '#fcb47a' },
  cyan:   { background: 'rgba(125,211,252,0.1)',  border: '1px solid rgba(125,211,252,0.3)',  color: '#7dd3fc' },
  green:  { background: 'rgba(74,222,128,0.1)',   border: '1px solid rgba(74,222,128,0.3)',   color: '#4ade80' },
};

interface Slide {
  badgeColor: string;
  badgeText: string;
  badgeIcon: React.ReactNode;
  title: React.ReactNode;
  desc: string;
  Illustration: React.ComponentType;
}

const SLIDES: Slide[] = [
  {
    badgeColor: 'purple',
    badgeText: 'Paiement protégé',
    badgeIcon: (
      <svg width={11} height={11} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: <>Payez l'esprit<br /><em>tranquille</em></>,
    desc: "Votre argent reste sécurisé chez EyesPay. Le vendeur n'est crédité qu'après votre confirmation de réception.",
    Illustration: PaymentScene,
  },
  {
    badgeColor: 'warm',
    badgeText: 'Tradition réinventée',
    badgeIcon: (
      <svg width={11} height={11} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
        <circle cx={9} cy={7} r={4} /><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
        <circle cx={17} cy={7} r={3} /><path d="M22 21v-1a4 4 0 0 0-3-3.87" />
      </svg>
    ),
    title: <>La <em>tontine</em><br />version moderne</>,
    desc: 'Créez des cagnottes avec vos proches. Cotisations automatiques, tirage transparent, paiements instantanés.',
    Illustration: TontineScene,
  },
  {
    badgeColor: 'cyan',
    badgeText: 'Communauté vérifiée',
    badgeIcon: (
      <svg width={11} height={11} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
    title: <>Avis <em>authentiques</em><br />de la communauté</>,
    desc: "Consultez les retours d'utilisateurs vérifiés avant chaque transaction. Achetez et vendez en confiance.",
    Illustration: FeedScene,
  },
  {
    badgeColor: 'green',
    badgeText: 'Sans frontières',
    badgeIcon: (
      <svg width={11} height={11} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
        <polyline points="13 17 18 12 13 7" /><polyline points="6 17 11 12 6 7" />
      </svg>
    ),
    title: <>Envoyez en<br /><em>quelques secondes</em></>,
    desc: "Transférez de l'argent à vos proches partout en Afrique de l'Ouest. Mobile Money intégré, frais minimes.",
    Illustration: TransferScene,
  },
];

/* ═══════════════════════════════════════════════════════════════
   COMPOSANT PRINCIPAL
═══════════════════════════════════════════════════════════════ */

export default function Onboarding() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);

  // Déjà vu → login directement
  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) {
      navigate('/login', { replace: true });
    }
  }, [navigate]);

  // Support swipe tactile
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (dx < -50 && current < SLIDES.length - 1) setCurrent(c => c + 1);
    if (dx > 50 && current > 0) setCurrent(c => c - 1);
  };

  const finish = (path: string) => {
    localStorage.setItem(STORAGE_KEY, '1');
    navigate(path);
  };

  const isLast = current === SLIDES.length - 1;
  const slide = SLIDES[current];

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      style={{
        minHeight: '100%',
        background: 'linear-gradient(180deg, #040d07 0%, #040806 100%)',
        display: 'flex', flexDirection: 'column',
        position: 'relative', overflow: 'hidden',
        color: '#fff', fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Ambiance lumineuse */}
      <div style={{
        pointerEvents: 'none', position: 'absolute', inset: 0,
        background:
          'radial-gradient(ellipse 500px 350px at 50% 15%, rgba(22,163,74,0.20) 0%, transparent 60%),' +
          'radial-gradient(ellipse 400px 300px at 80% 85%, rgba(16,185,129,0.10) 0%, transparent 60%)',
      }} />

      {/* ── Illustration (hero) ── */}
      <div
        key={`ill-${current}`}
        className="ob-slide-enter"
        style={{
          flex: '0 0 320px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          paddingTop: 48, position: 'relative', zIndex: 10,
        }}
      >
        <slide.Illustration />
      </div>

      {/* ── Contenu texte ── */}
      <div
        key={`txt-${current}`}
        className="ob-slide-enter"
        style={{
          flex: 1,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end',
          padding: '0 28px 40px',
          textAlign: 'center',
          position: 'relative', zIndex: 10,
        }}
      >
        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 7,
          padding: '6px 13px', borderRadius: 100,
          fontSize: 10, fontWeight: 700, letterSpacing: 1.2, textTransform: 'uppercase',
          marginBottom: 14,
          ...BADGE_STYLES[slide.badgeColor],
        }}>
          {slide.badgeIcon}
          {slide.badgeText}
        </div>

        {/* Titre */}
        <h1
          className="ob-title"
          style={{
            fontFamily: 'Georgia, serif',
            fontWeight: 400, fontSize: 32, lineHeight: 1.1,
            letterSpacing: '-0.02em', marginBottom: 10, color: '#fff',
          }}
        >
          {slide.title}
        </h1>

        {/* Description */}
        <p style={{ fontSize: 12.5, lineHeight: 1.55, color: 'rgba(255,255,255,0.6)', marginBottom: 18, padding: '0 4px' }}>
          {slide.desc}
        </p>

        {/* Points de navigation */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 20 }}>
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                height: 6,
                width: i === current ? 22 : 6,
                borderRadius: i === current ? 3 : '50%',
                background: i === current
                  ? 'linear-gradient(90deg, #16a34a, #4ade80)'
                  : 'rgba(255,255,255,0.2)',
                border: 'none', cursor: 'pointer', padding: 0,
                transition: 'width 0.3s ease, border-radius 0.3s ease',
              }}
            />
          ))}
        </div>

        {/* Bouton principal */}
        <button
          onClick={isLast ? () => finish('/signup') : () => setCurrent(c => c + 1)}
          style={{
            display: 'block', width: '100%', padding: '15px',
            borderRadius: 100,
            background: 'linear-gradient(135deg, #16a34a 0%, #4ade80 100%)',
            color: '#fff', fontSize: 14, fontWeight: 600,
            border: 'none', cursor: 'pointer',
            boxShadow: '0 0 25px rgba(22,163,74,0.4), 0 8px 24px -5px rgba(22,163,74,0.5), inset 0 1px 0 rgba(255,255,255,0.3)',
            marginBottom: 9,
          }}
        >
          {isLast ? 'Créer mon compte' : 'Suivant'}
        </button>

        {/* Bouton secondaire */}
        <button
          onClick={() => finish('/login')}
          style={{
            display: 'block', width: '100%', padding: '14px',
            borderRadius: 100,
            background: 'rgba(255,255,255,0.04)',
            color: 'rgba(255,255,255,0.9)',
            fontSize: 13, fontWeight: 500,
            border: '1px solid rgba(255,255,255,0.08)',
            cursor: 'pointer',
          }}
        >
          {isLast ? "J'ai déjà un compte" : "Passer l'introduction"}
        </button>
      </div>

      {/* Home indicator */}
      <div style={{
        position: 'absolute', bottom: 7, left: '50%', transform: 'translateX(-50%)',
        width: 130, height: 5,
        background: 'rgba(255,255,255,0.3)', borderRadius: 3,
        zIndex: 30,
      }} />
    </div>
  );
}
