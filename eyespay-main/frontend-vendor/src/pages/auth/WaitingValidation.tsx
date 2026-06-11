import { useNavigate } from 'react-router-dom';

const lime = '#a3e635';
const gold = '#f5d04a';

export default function WaitingValidation() {
  const navigate = useNavigate();

  return (
    <div className="page" style={{ background: '#040806', overflow: 'hidden' }}>
      {/* Bg gradient */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(120% 80% at 50% 0%, #1f5b3b 0%, #0e3a25 35%, #06241a 60%, #040806 95%)',
        pointerEvents: 'none',
      }} />
      {/* Glow */}
      <div style={{
        position: 'absolute', top: -80, left: '50%', transform: 'translateX(-50%)',
        width: 380, height: 380, borderRadius: '50%',
        background: `radial-gradient(circle, ${lime}44 0%, transparent 70%)`,
        filter: 'blur(12px)', pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', padding: 'calc(env(safe-area-inset-top) + 8px) 28px calc(env(safe-area-inset-bottom) + 28px)', textAlign: 'center' }}>
        {/* Wordmark */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 22, height: 22, borderRadius: 7, background: `linear-gradient(135deg, ${lime}, #86efac)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#06231a', fontWeight: 800, fontSize: 12 }}>E</div>
            <span style={{ fontSize: 16, fontWeight: 800, color: '#fff', letterSpacing: -0.5 }}>eyespay</span>
            <span style={{ fontSize: 7, fontWeight: 800, color: lime, letterSpacing: 2, textTransform: 'uppercase' }}>PRO</span>
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          {/* Pulse disc */}
          <div style={{ position: 'relative', width: 116, height: 116 }}>
            {[1, 2, 3].map(i => (
              <div key={i} style={{
                position: 'absolute', inset: -10 * i, borderRadius: '50%',
                border: `1px solid ${lime}${Math.max(10, 38 - i * 10).toString(16).padStart(2, '0')}`,
              }} />
            ))}
            <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: `radial-gradient(circle, ${lime}33 0%, transparent 70%)`, filter: 'blur(8px)' }} />
            <div style={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              background: `linear-gradient(135deg, ${lime}, #86efac)`,
              color: '#06231a',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 24px 50px ${lime}55`,
            }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2h12M6 22h12" />
                <path d="M6 2v4a6 6 0 0 0 12 0V2M6 22v-4a6 6 0 0 1 12 0v4" />
              </svg>
            </div>
          </div>

          <div style={{ marginTop: 28, fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 800, color: gold, letterSpacing: 1.5, textTransform: 'uppercase' }}>
            Demande envoyée · #EP-2K94
          </div>
          <h1 style={{ margin: '8px 0 0', fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: -0.8, lineHeight: 1.1 }}>
            On vérifie ton dossier.
          </h1>
          <p style={{ margin: '12px 0 0', fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.6)', lineHeight: 1.55, maxWidth: 280 }}>
            Notre équipe revoit tes infos et tes documents. Ça prend généralement <span style={{ color: gold, fontWeight: 800 }}>24h</span>.
          </p>

          {/* Timeline */}
          <div style={{ marginTop: 26, width: '100%', position: 'relative', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{
              position: 'absolute', left: 17, top: 14, bottom: 14, width: 2,
              background: `linear-gradient(180deg, ${lime}, ${lime}33, rgba(255,255,255,0.08))`,
            }} />
            {[
              { l: 'Dossier reçu', t: 'À l\'instant', done: true, c: lime },
              { l: 'Vérification en cours', t: 'Sous quelques heures', active: true, c: gold },
              { l: 'Boutique activée', t: 'Sous 24h', c: 'rgba(255,255,255,0.3)' },
            ].map((s, i) => (
              <div key={i} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 14, zIndex: 1, textAlign: 'left' }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 12, flexShrink: 0,
                  background: s.done ? `${s.c}26` : (s.active ? `${s.c}1a` : 'rgba(255,255,255,0.04)'),
                  border: `1px solid ${s.done ? `${s.c}66` : (s.active ? `${s.c}44` : 'rgba(255,255,255,0.08)')}`,
                  color: s.c,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {s.done
                    ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="m5 13 5 5L20 7" /></svg>
                    : s.active
                      ? <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="5" /></svg>
                      : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /></svg>
                  }
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: (s.done || s.active) ? '#fff' : 'rgba(255,255,255,0.45)' }}>{s.l}</div>
                  <div style={{ fontSize: 10, color: (s.done || s.active) ? s.c : 'rgba(255,255,255,0.35)', fontWeight: 700, marginTop: 2 }}>{s.t}</div>
                </div>
                {s.active && (
                  <span style={{ padding: '3px 9px', borderRadius: 999, background: `${s.c}22`, color: s.c, fontSize: 9, fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase' }}>En cours</span>
                )}
              </div>
            ))}
          </div>

          {/* In-meantime */}
          <div style={{
            marginTop: 20, width: '100%', padding: 14, borderRadius: 18,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
            textAlign: 'left',
          }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.45)', letterSpacing: 0.6, textTransform: 'uppercase' }}>En attendant</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginTop: 4, lineHeight: 1.5 }}>
              Tu peux déjà <span style={{ color: lime, fontWeight: 800 }}>préparer ton catalogue</span> et <span style={{ color: lime, fontWeight: 800 }}>tester l'app</span> en mode démo.
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => navigate('/shop-activated')} style={{
            flex: 1, padding: '12px 0', borderRadius: 16,
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer',
          }}>Aide</button>
          <button onClick={() => navigate('/shop-activated')} style={{
            flex: 2, padding: '14px 0', borderRadius: 18,
            background: `linear-gradient(135deg, ${lime}, #86efac)`,
            color: '#06231a', fontWeight: 800, fontSize: 14, border: 'none', cursor: 'pointer',
            boxShadow: `0 10px 26px ${lime}55`,
          }}>Aperçu de ma boutique</button>
        </div>
      </div>
    </div>
  );
}
