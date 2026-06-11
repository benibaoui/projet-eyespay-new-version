import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BadgeCheck, Delete } from 'lucide-react';

const lime = '#a3e635';
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', ',', '0', '⌫'];

export default function EnterAmount() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState('15 000');

  const press = (k: string) => {
    if (k === '⌫') setAmount(prev => prev.slice(0, -1) || '0');
    else if (k === ',') setAmount(prev => prev.includes(',') ? prev : prev + ',');
    else setAmount(prev => prev === '0' ? k : prev + k);
  };

  return (
    <div className="page" style={{ background: '#040806' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 'calc(env(safe-area-inset-top) + 8px) 22px calc(env(safe-area-inset-bottom) + 22px)' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={() => navigate(-1)} style={{
            width: 40, height: 40, borderRadius: 13,
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
          </button>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 800, color: lime, letterSpacing: 1.5, textTransform: 'uppercase' }}>
            Montant à encaisser
          </div>
          <div style={{ width: 40 }} />
        </div>

        {/* Client chip */}
        <div style={{
          marginTop: 16, padding: '10px 14px', borderRadius: 16,
          background: `${lime}10`, border: `1px solid ${lime}33`,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
            background: `${lime}26`, border: `2px solid ${lime}44`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: lime, fontWeight: 800, fontSize: 14,
          }}>F</div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 12, fontWeight: 800, color: '#fff', display: 'flex', alignItems: 'center', gap: 5 }}>
              Fatou Sow
              <BadgeCheck size={12} color={lime} strokeWidth={2.5} />
            </p>
            <p style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>+221 77 ••• •• 42 · Client EyesPay</p>
          </div>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', display: 'flex' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Amount */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: 8 }}>
          <span style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: 1.5 }}>Montant</span>
          <div style={{ marginTop: 8, display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span style={{ fontSize: 52, fontWeight: 700, color: '#fff', letterSpacing: -2, fontFamily: 'JetBrains Mono, monospace' }}>{amount}</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>XOF</span>
          </div>
          <div style={{ marginTop: 6, height: 2, width: 120, background: lime, borderRadius: 999, boxShadow: `0 0 10px ${lime}` }} />

          {/* Quick chips */}
          <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
            {['+ 1 000', '+ 5 000', '+ 10 000'].map(q => (
              <button key={q} style={{
                padding: '6px 12px', borderRadius: 999,
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.7)', cursor: 'pointer',
              }}>{q}</button>
            ))}
          </div>

          {/* Description */}
          <div style={{ marginTop: 16, width: '100%', position: 'relative' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}>
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            <input
              type="text"
              style={{
                width: '100%', padding: '12px 14px 12px 36px', borderRadius: 14,
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                fontSize: 13, fontWeight: 600, color: '#fff', outline: 'none',
                boxSizing: 'border-box',
              }}
              placeholder="Description (ex: Boubou brodé)"
              defaultValue="Boubou brodé"
            />
          </div>
        </div>

        {/* Numpad */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 8 }}>
          {KEYS.map((k) => (
            <button
              key={k}
              onClick={() => press(k)}
              style={{
                aspectRatio: '1.5/1',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: 14,
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
                fontSize: 22, fontWeight: 600, color: '#fff', cursor: 'pointer',
              }}
            >
              {k === '⌫' ? <Delete size={20} color="rgba(255,255,255,0.5)" strokeWidth={1.5} /> : k === ',' ? <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: 16 }}>,</span> : k}
            </button>
          ))}
        </div>

        <button
          onClick={() => navigate('/confirm')}
          style={{
            marginTop: 14, width: '100%', padding: '16px 0', borderRadius: 18,
            background: `linear-gradient(135deg, ${lime}, #86efac)`,
            color: '#06231a', fontWeight: 800, fontSize: 15, border: 'none', cursor: 'pointer',
            boxShadow: `0 10px 26px ${lime}55`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}
        >
          Continuer
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </button>
      </div>
    </div>
  );
}
