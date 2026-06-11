import { useNavigate } from 'react-router-dom';
import BottomNav from '../../components/BottomNav';

const lime = '#a3e635';
const ink = '#06231a';
const blue = '#60a5fa';

function fmt(n: number) {
  return n.toLocaleString('fr-FR');
}

export default function DashCashDrawer() {
  const navigate = useNavigate();

  const transactions = [
    { who: 'Fatou S.',      time: '5 min',  amt: 15000 },
    { who: 'Lien #LP-3421', time: '11:23',  amt: 42500 },
    { who: 'Adjoua K.',     time: '10:58',  amt:  8500 },
  ];

  return (
    <div className="page" style={{ background: '#040806', overflowY: 'auto', display: 'block', paddingBottom: 'calc(110px + env(safe-area-inset-bottom))' }}>

      {/* Status bar safe area */}
      <div style={{ paddingTop: 'calc(env(safe-area-inset-top) + 4px)' }} />

      {/* Brand strip — extremely quiet */}
      <div style={{
        padding: '4px 22px 16px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            width: 8, height: 8, borderRadius: 999, background: lime, display: 'inline-block',
            boxShadow: `0 0 10px ${lime}`,
          }} />
          <span style={{ fontSize: 11, fontWeight: 700, color: '#fff', letterSpacing: 0.4, textTransform: 'uppercase' }}>
            Caisse ouverte · 03:24
          </span>
        </div>
        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>Maison Diallo</span>
      </div>

      {/* Main balance — monumental */}
      <div style={{ padding: '8px 22px 0', textAlign: 'left' }}>
        <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: 1.2 }}>
          Encaissé aujourd'hui
        </div>
        <div style={{
          marginTop: 8, fontFamily: 'JetBrains Mono, monospace', fontWeight: 700,
          fontSize: 64, lineHeight: 1, color: '#fff', letterSpacing: -3,
        }}>
          142<span style={{ color: 'rgba(255,255,255,0.22)' }}>k</span>
        </div>
        <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.7)' }}>142&thinsp;850 XOF</span>
          <span style={{ fontSize: 11, fontWeight: 800, color: lime }}>↗ 15,2%</span>
        </div>
      </div>

      {/* HUGE Encaisser button */}
      <div style={{ padding: '24px 22px 0' }}>
        <div
          onClick={() => navigate('/collect')}
          style={{
            height: 168, borderRadius: 28,
            background: `linear-gradient(140deg, #bef264, ${lime})`,
            position: 'relative', overflow: 'hidden',
            color: ink, cursor: 'pointer',
            boxShadow: `0 24px 50px ${lime}55, inset 0 1px 0 rgba(255,255,255,0.5)`,
          }}
        >
          {/* Radial sheen */}
          <div style={{
            position: 'absolute', top: -50, right: -30, width: 200, height: 200,
            borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.45) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{ position: 'relative', height: '100%', padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.65, textTransform: 'uppercase', letterSpacing: 1 }}>
                  Tap pour démarrer
                </div>
                <div style={{ fontSize: 32, fontWeight: 800, marginTop: 6, letterSpacing: -1, lineHeight: 1 }}>
                  Encaisser
                </div>
              </div>
              <div style={{
                width: 56, height: 56, borderRadius: 18,
                background: 'rgba(6,35,26,0.18)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M4 17v2a1 1 0 0 0 1 1h2M17 20h2a1 1 0 0 0 1-1v-2M3 12h18"/>
                </svg>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700 }}>
              <span>Scanner</span>
              <span style={{ opacity: 0.5 }}>·</span>
              <span>Saisir montant</span>
              <span style={{ opacity: 0.5 }}>·</span>
              <span>Lien</span>
            </div>
          </div>
        </div>
      </div>

      {/* Two tiles: Solde + Retirer */}
      <div style={{ padding: '12px 22px 0', display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 10 }}>
        <div style={{
          padding: 14, borderRadius: 18,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
        }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.7 }}>
            Solde portefeuille
          </div>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono, monospace', marginTop: 4, letterSpacing: -0.5 }}>
            847&thinsp;250
          </div>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', fontWeight: 600, marginTop: 2 }}>XOF · disponible</div>
        </div>
        <div
          onClick={() => navigate('/profile')}
          style={{
            padding: 14, borderRadius: 18, cursor: 'pointer',
            background: 'rgba(96,165,250,0.10)', border: `1px solid rgba(96,165,250,0.30)`,
            color: blue,
          }}
        >
          <div style={{
            width: 30, height: 30, borderRadius: 10,
            background: 'rgba(96,165,250,0.18)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8,
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={blue} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M19 12l-7 7-7-7"/>
            </svg>
          </div>
          <div style={{ fontSize: 13, fontWeight: 800 }}>Retirer</div>
          <div style={{ fontSize: 10, color: 'rgba(96,165,250,0.7)', fontWeight: 600, marginTop: 2 }}>
            Vers Mobile Money
          </div>
        </div>
      </div>

      {/* Recent — 3 transactions, hyper minimal */}
      <div style={{ padding: '22px 22px 0' }}>
        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
          Dernières ventes
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {transactions.map((t, i) => (
            <div key={i} style={{
              padding: '14px 0',
              borderBottom: i < transactions.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{t.who}</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginTop: 1, fontWeight: 600 }}>il y a {t.time}</div>
              </div>
              <div style={{ fontSize: 15, fontWeight: 800, color: lime, fontFamily: 'JetBrains Mono, monospace' }}>
                +{fmt(t.amt)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
