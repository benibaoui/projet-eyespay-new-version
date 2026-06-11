import React from 'react';
import { EYESPAY, Icon, I, Avatar, HeroTopo, Sparkline } from '../../shared/index.jsx';

function ActionProfile({ accent = EYESPAY.greenBright, contact = { n: 'Adjoua Kouamé', phone: '+221 07 12 34 56' }, onBack = () => {} }) {
  const c = {
    n: contact.n,
    phone: contact.phone,
    handle: '@adjoua_k',
    city: 'Cocody, Abidjan',
    eyp: 'EYP · 7842 1199 0058',
    bio: 'Tontine famille · Sortie resto bi-mensuelle · ☕ accro caféine',
    verified: true,
    joined: 'Avril 2024',
    hue: 320,
  };

  const stats = [
    { l: 'Échangé', v: '+ 45k', sub: 'Ce mois', c: accent },
    { l: 'Transactions', v: '38', sub: 'Total', c: EYESPAY.yellow },
    { l: 'Tontines', v: '2', sub: 'En commun', c: '#a78bfa' },
  ];

  const tontines = [
    { name: 'Famille Kouamé', cycle: '4/8', cotis: 25000, hue: 280 },
    { name: 'Quartier Cocody', cycle: '8/12', cotis: 10000, hue: 145 },
  ];

  const media = Array.from({ length: 9 }, (_, i) => ({
    hue: (i * 47 + 80) % 360,
    type: i % 4 === 2 ? 'video' : i % 4 === 3 ? 'gift' : 'image',
  }));

  const mutuals = ['Moussa T', 'Awa B', 'Yao N', 'Fatou D'];

  return (
    <div style={{
      width: '100%', height: '100%', overflow: 'auto', position: 'relative',
      background: 'linear-gradient(180deg, #0a1a13 0%, #050a08 60%)',
    }}>
      {/* Cover / aurora */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 280,
        background: `linear-gradient(180deg, ${EYESPAY.greenMid} 0%, #0d4a2e 100%)`,
        overflow: 'hidden',
      }}>
        <HeroTopo accent={accent} style="topo" />
        <svg width="100%" height="40" viewBox="0 0 390 40" preserveAspectRatio="none" style={{ position: 'absolute', bottom: -1, left: 0 }}>
          <path d="M0 40 Q 195 0 390 40 L 390 40 L 0 40 Z" fill="#050a08" />
        </svg>
      </div>

      {/* Top bar */}
      <div style={{
        position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '54px 14px 0',
      }}>
        <div onClick={onBack} style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.15)',
          backdropFilter: 'blur(12px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', cursor: 'pointer',
        }}>{I.back}</div>
        <span style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>Profil</span>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.15)',
            backdropFilter: 'blur(12px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff',
          }}>
            <Icon d="M19 14c1.5 0 3-1.2 3-3V6a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v5c0 1.8 1.5 3 3 3M12 12v9M12 12l-3 3M12 12l3 3" size={14} />
          </div>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.15)',
            backdropFilter: 'blur(12px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff',
          }}>{I.more}</div>
        </div>
      </div>

      {/* Avatar centered */}
      <div style={{
        position: 'relative', marginTop: 22,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
      }}>
        <div style={{
          position: 'relative',
          padding: 4, borderRadius: '50%',
          background: `conic-gradient(from 0deg, ${accent}, ${EYESPAY.greenLime}, ${accent})`,
          boxShadow: `0 16px 40px rgba(0,0,0,0.40), 0 0 30px ${accent}33`,
        }}>
          <div style={{ padding: 3, borderRadius: '50%', background: '#050a08' }}>
            <Avatar name={c.n} size={120} ring="transparent" />
          </div>
          {/* Online dot */}
          <div style={{
            position: 'absolute', bottom: 8, right: 8,
            width: 18, height: 18, borderRadius: '50%',
            background: accent, border: '3px solid #050a08',
            boxShadow: `0 0 8px ${accent}`,
          }} />
        </div>

        {/* Identity */}
        <div style={{ textAlign: 'center', marginTop: 14, padding: '0 22px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.5 }}>{c.n}</span>
            {c.verified && (
              <span style={{ color: accent }}>
                <Icon d="M9 12l2 2 4-4M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" size={16} />
              </span>
            )}
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 4, color: EYESPAY.textMuted, fontSize: 14 }}>
            <span style={{ color: accent, fontWeight: 700 }}>{c.handle}</span>
            <span style={{ width: 3, height: 3, borderRadius: '50%', background: EYESPAY.textDim }} />
            <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>{c.eyp}</span>
          </div>
          <div style={{ fontSize: 14, color: EYESPAY.textSoft, marginTop: 8, lineHeight: 1.4 }}>{c.bio}</div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
            <span style={{ color: EYESPAY.textDim }}>
              <Icon d="M12 2a8 8 0 0 1 8 8c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 8-8zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" size={11} />
            </span>
            <span style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600 }}>{c.city}</span>
            <span style={{ width: 3, height: 3, borderRadius: '50%', background: EYESPAY.textDim }} />
            <span style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600 }}>Depuis {c.joined}</span>
          </div>
        </div>
      </div>

      {/* Quick actions row */}
      <div style={{
        margin: '22px 16px 18px',
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8,
      }}>
        {[
          { l: 'Envoyer', ic: I.send, c: accent, primary: true },
          { l: 'Demander', ic: <Icon d="M3 7h18v10H3zM3 11h18M8 15h4" />, c: EYESPAY.yellow },
          { l: 'Appeler', ic: <Icon d="M22 17a2 2 0 0 1-2 2c-9 0-17-8-17-17a2 2 0 0 1 2-2h3l2 5-2 1a11 11 0 0 0 6 6l1-2 5 2v5z" />, c: '#fff' },
          { l: 'Vidéo', ic: <Icon d="M23 7l-7 5 7 5V7zM2 5h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />, c: '#fff' },
        ].map((a, i) => (
          <div key={i} style={{
            padding: '14px 4px 10px', borderRadius: 18,
            background: a.primary ? `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})` : 'rgba(255,255,255,0.05)',
            border: a.primary ? 'none' : '1px solid rgba(255,255,255,0.08)',
            color: a.primary ? '#06231a' : '#fff',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
            boxShadow: a.primary ? `0 6px 16px ${accent}55` : 'none',
          }}>
            {a.ic}
            <span style={{ fontSize: 14, fontWeight: 800, whiteSpace: 'nowrap' }}>{a.l}</span>
          </div>
        ))}
      </div>

      {/* Stats grid */}
      <div style={{
        margin: '0 16px 18px',
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8,
      }}>
        {stats.map((s, i) => (
          <div key={i} style={{
            padding: 12, borderRadius: 16,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, whiteSpace: 'nowrap' }}>
              {s.l}
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: s.c, letterSpacing: -0.4, marginTop: 2, whiteSpace: 'nowrap' }}>{s.v}</div>
            <div style={{ fontSize: 9, color: EYESPAY.textDim, fontWeight: 600, marginTop: 2 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Échangé sparkline card */}
      <div style={{
        margin: '0 16px 18px', padding: 14, borderRadius: 18,
        background: `linear-gradient(135deg, ${accent}10, rgba(74,222,128,0.02))`,
        border: `1px solid ${accent}33`,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
              Échanges avec {c.n.split(' ')[0]}
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4, whiteSpace: 'nowrap' }}>
              <span style={{ fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.6 }}>
                + 45{' '}000
              </span>
              <span style={{ fontSize: 14, color: EYESPAY.textSoft, fontWeight: 700 }}>XOF</span>
            </div>
            <div style={{ fontSize: 10, color: accent, fontWeight: 700, marginTop: 2 }}>↗ +18% vs avril</div>
          </div>
          <Sparkline data={[3, 5, 4, 7, 6, 8, 7, 9, 11, 10, 12]} w={84} h={36} color={accent} />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ flex: 1, padding: '8px 10px', borderRadius: 10, background: 'rgba(255,255,255,0.04)' }}>
            <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase' }}>Reçu</div>
            <div style={{ fontSize: 14, fontWeight: 800, color: accent, whiteSpace: 'nowrap' }}>+ 78{' '}500</div>
          </div>
          <div style={{ flex: 1, padding: '8px 10px', borderRadius: 10, background: 'rgba(255,255,255,0.04)' }}>
            <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase' }}>Envoyé</div>
            <div style={{ fontSize: 14, fontWeight: 800, color: EYESPAY.rose, whiteSpace: 'nowrap' }}>- 33{' '}500</div>
          </div>
        </div>
      </div>

      {/* Tontines en commun */}
      <div style={{ padding: '0 16px 4px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10,
        }}>
          <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Tontines en commun
          </div>
          <span style={{ fontSize: 14, color: accent, fontWeight: 700 }}>Voir tout →</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {tontines.map((tn, i) => (
            <div key={i} style={{
              padding: 12, borderRadius: 14,
              background: 'rgba(167,139,250,0.06)',
              border: '1px solid rgba(167,139,250,0.20)',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 12,
                background: 'rgba(167,139,250,0.20)', color: '#c4b5fd',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>{I.users}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{tn.name}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1, whiteSpace: 'nowrap' }}>
                  Cycle {tn.cycle} · {tn.cotis.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF / mois
                </div>
              </div>
              <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Media grid */}
      <div style={{ padding: '20px 16px 4px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10,
        }}>
          <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Partagés
          </div>
          <div style={{ display: 'flex', gap: 4 }}>
            {['Médias', 'Liens', 'Fichiers'].map((tab, i) => (
              <span key={tab} style={{
                padding: '4px 9px', borderRadius: 999,
                background: i === 0 ? `${accent}22` : 'transparent',
                border: i === 0 ? `1px solid ${accent}55` : '1px solid transparent',
                fontSize: 10, fontWeight: 700,
                color: i === 0 ? '#fff' : EYESPAY.textSoft,
              }}>{tab}</span>
            ))}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4 }}>
          {media.map((m, i) => (
            <div key={i} style={{
              aspectRatio: '1', borderRadius: 10, position: 'relative', overflow: 'hidden',
              background: `linear-gradient(135deg, oklch(0.55 0.18 ${m.hue}), oklch(0.30 0.20 ${m.hue + 50}))`,
            }}>
              <div style={{
                position: 'absolute', inset: 0,
                background: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0 4px, transparent 4px 14px)',
              }} />
              {m.type === 'video' && (
                <div style={{
                  position: 'absolute', inset: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(255,255,255,0.85)',
                }}>
                  <Icon d="M5 4 18 12 5 20z" size={18} />
                </div>
              )}
              {m.type === 'gift' && (
                <div style={{
                  position: 'absolute', top: 4, right: 4,
                  width: 18, height: 18, borderRadius: '50%',
                  background: 'rgba(0,0,0,0.55)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 10,
                }}>🎁</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mutual contacts */}
      <div style={{ padding: '20px 16px 4px' }}>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
          Contacts en commun · {mutuals.length}
        </div>
        <div style={{
          padding: '12px 14px', borderRadius: 16,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{ display: 'flex' }}>
            {mutuals.map((m, i) => (
              <div key={m} style={{ marginLeft: i ? -8 : 0 }}>
                <Avatar name={m} size={28} ring="#0a1a13" />
              </div>
            ))}
          </div>
          <div style={{ flex: 1, fontSize: 14, color: EYESPAY.textSoft, fontWeight: 600 }}>
            Moussa, Awa, Yao <span style={{ color: EYESPAY.textDim }}>et 1 autre</span>
          </div>
          <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
        </div>
      </div>

      {/* Settings list */}
      <div style={{ padding: '20px 16px 4px' }}>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
          Paramètres
        </div>
        <div style={{
          borderRadius: 16, overflow: 'hidden',
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        }}>
          {[
            { ic: <Icon d="M15 17h5l-1.4-1.4A7 7 0 0 0 19 11V8a7 7 0 0 0-14 0v3a7 7 0 0 0 .4 4.6L4 17h5M9 17a3 3 0 0 0 6 0" size={15} />, l: 'Notifications', sub: 'Sons · vibrations', c: '#fff' },
            { ic: <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" size={15} />, l: 'Confidentialité', sub: 'Disparition automatique : OFF', c: '#fff' },
            { ic: <Icon d="M21 11.5a8.4 8.4 0 0 1-9 8.5 8.4 8.4 0 0 1-9-8.5 8.4 8.4 0 0 1 17.5-2.7L21 7v4.5z" size={15} />, l: 'Vérifier la sécurité', sub: 'Code de chiffrement', c: accent, badge: '✓' },
            { ic: <Icon d="M8 4h11a2 2 0 0 1 2 2v11M4 8v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z" size={15} />, l: 'Exporter la conversation', sub: 'PDF, ZIP', c: '#fff' },
          ].map((it, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px',
              borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.04)',
            }}>
              <div style={{
                width: 30, height: 30, borderRadius: 10,
                background: `${it.c === accent ? accent : '#fff'}10`,
                color: it.c,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>{it.ic}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{it.l}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{it.sub}</div>
              </div>
              {it.badge && (
                <span style={{
                  width: 20, height: 20, borderRadius: '50%',
                  background: accent, color: '#06231a',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 14, fontWeight: 800,
                }}>{it.badge}</span>
              )}
              <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Danger zone */}
      <div style={{ padding: '20px 16px 30px' }}>
        <div style={{
          borderRadius: 16, overflow: 'hidden',
          background: 'rgba(251,113,133,0.06)', border: '1px solid rgba(251,113,133,0.20)',
        }}>
          {[
            { l: 'Désactiver les notifications', c: '#fff' },
            { l: 'Bloquer ce contact', c: EYESPAY.rose },
            { l: 'Signaler', c: EYESPAY.rose },
          ].map((it, i) => (
            <div key={i} style={{
              padding: '13px 14px',
              borderTop: i === 0 ? 'none' : '1px solid rgba(251,113,133,0.12)',
              fontSize: 14, fontWeight: 700, color: it.c,
              textAlign: 'center', cursor: 'pointer',
            }}>{it.l}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

export { ActionProfile };
export default function ActionProfileWrapper() {
  return (
    <ActionProfile
      accent={EYESPAY.greenBright}
      contact={{ n: 'Adjoua Kouamé', phone: '+221 07 12 34 56' }}
      onBack={() => {}}
    />
  );
}
