import React from 'react'
import { useNavigate } from 'react-router-dom'
import { EYESPAY, Icon, I, Avatar } from '../../shared/index.jsx'
import { api, getSession } from '../../services/api.js'

// ══════════════════════════════════════════════════════════════
// ÉTAT VIDE — J0 (profil non complété)
// ══════════════════════════════════════════════════════════════
function ProfileEmpty({ accent, user, navigate }) {
  const steps = [
    { l: 'Photo',    ic: <Icon d="M3 7h4l2-3h6l2 3h4v12H3zM12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" size={13} /> },
    { l: 'Identité', ic: <Icon d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" size={13} /> },
    { l: 'Tél.',     ic: <Icon d="M7 4h10v16H7zM10 18h4" size={13} /> },
    { l: 'KYC',      ic: <Icon d="M4 6h16v12H4zM8 10h2M8 14h8" size={13} /> },
    { l: 'Adresse',  ic: <Icon d="M12 22s7-7 7-13a7 7 0 0 0-14 0c0 6 7 13 7 13z" size={13} /> },
  ]

  return (
    <>
      {/* Avatar dashed */}
      <div style={{ position: 'relative', padding: '22px 16px 6px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)', width: 220, height: 220, borderRadius: '50%', background: `radial-gradient(circle, ${accent}33 0%, transparent 60%)`, filter: 'blur(20px)' }} />
        <div style={{ position: 'relative', width: 116, height: 116, borderRadius: '50%', border: `1.5px dashed ${accent}66`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 96, height: 96, borderRadius: '50%', background: 'linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: EYESPAY.textMuted }}>
            <Icon d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" size={36} stroke={1.4} />
          </div>
          <div style={{ position: 'absolute', bottom: 0, right: 4, width: 32, height: 32, borderRadius: '50%', background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 6px 14px ${accent}55`, border: `3px solid ${EYESPAY.bgDeep}` }}>
            <Icon d="M3 7h4l2-3h6l2 3h4v12H3zM12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" size={12} stroke={2.2} />
          </div>
        </div>
        <div style={{ marginTop: 14, fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: -0.4 }}>{user.fullName || 'Mon profil'}</div>
        <div style={{ marginTop: 4, fontSize: 11, color: EYESPAY.textSoft, textAlign: 'center', maxWidth: 280, lineHeight: 1.4 }}>
          Complète ton profil en 2 minutes pour débloquer toutes les fonctionnalités.
        </div>
      </div>

      {/* Barre de progression 0/5 */}
      <div style={{ padding: '16px 16px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>Étapes</span>
          <span style={{ fontSize: 11, fontWeight: 800 }}><span style={{ color: '#fff' }}>0</span><span style={{ color: EYESPAY.textMuted }}> / 5</span></span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 6 }}>
          {steps.map((s, i) => (
            <div key={i} style={{ padding: '10px 4px 8px', borderRadius: 12, textAlign: 'center', background: i === 0 ? `${accent}10` : 'rgba(255,255,255,0.03)', border: `1px solid ${i === 0 ? accent + '66' : 'rgba(255,255,255,0.06)'}` }}>
              <div style={{ width: 26, height: 26, borderRadius: '50%', background: i === 0 ? accent : 'rgba(255,255,255,0.06)', color: i === 0 ? '#06231a' : EYESPAY.textMuted, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', fontWeight: 800, fontSize: 11, boxShadow: i === 0 ? `0 4px 10px ${accent}55` : 'none' }}>
                {i === 0 ? s.ic : i + 1}
              </div>
              <div style={{ fontSize: 9, fontWeight: 700, color: i === 0 ? accent : EYESPAY.textMuted, marginTop: 5 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA vérification */}
      <div style={{ padding: '14px 16px 0' }}>
        <div onClick={() => {}} style={{ padding: '13px 16px', borderRadius: 16, background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: `0 14px 28px ${accent}55`, cursor: 'pointer' }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800 }}>Commencer la vérification</div>
            <div style={{ fontSize: 10, fontWeight: 700, opacity: 0.75, marginTop: 1 }}>~ 2 min · 100% sécurisé</div>
          </div>
          <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'rgba(6,35,26,0.20)', color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{I.chev}</div>
        </div>
      </div>

      {/* Limites avant/après KYC */}
      <div style={{ padding: '16px 16px 0' }}>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>Ce que tu vas débloquer</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ flex: 1, padding: 12, borderRadius: 16, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.6 }}>Maintenant</div>
            <div style={{ marginTop: 10, fontSize: 16, fontWeight: 800, color: EYESPAY.textSoft, letterSpacing: -0.3 }}>50 000 <span style={{ fontSize: 9, opacity: 0.5 }}>XOF/sem</span></div>
            <div style={{ marginTop: 8, padding: '4px 7px', borderRadius: 999, display: 'inline-block', background: 'rgba(255,255,255,0.06)', color: EYESPAY.textMuted, fontSize: 9, fontWeight: 800 }}>Limité</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', color: accent }}><Icon d="m9 6 6 6-6 6" size={16} stroke={2.4} /></div>
          <div style={{ flex: 1, padding: 12, borderRadius: 16, background: `linear-gradient(135deg, ${accent}22, rgba(74,222,128,0.04))`, border: `1px solid ${accent}66`, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -20, right: -20, width: 70, height: 70, borderRadius: '50%', background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)` }} />
            <div style={{ fontSize: 9, color: accent, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 0.6, position: 'relative' }}>Après KYC</div>
            <div style={{ marginTop: 10, fontSize: 16, fontWeight: 800, color: '#fff', letterSpacing: -0.3, position: 'relative' }}>5 M <span style={{ fontSize: 9, opacity: 0.55 }}>XOF/sem</span></div>
            <div style={{ marginTop: 8, padding: '4px 7px', borderRadius: 999, display: 'inline-block', background: accent, color: '#06231a', fontSize: 9, fontWeight: 900, position: 'relative' }}>×100</div>
          </div>
        </div>
        <div style={{ marginTop: 10, padding: 12, borderRadius: 14, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
          {[
            { l: 'Transferts internationaux' },
            { l: 'Tontines & cagnottes' },
            { l: 'Carte virtuelle EyesPay' },
          ].map((f, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '5px 0', borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
              <div style={{ width: 22, height: 22, borderRadius: 7, background: `${accent}1f`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{I.chev}</div>
              <div style={{ flex: 1, fontSize: 11, fontWeight: 700, color: '#fff' }}>{f.l}</div>
              <Icon d="M5 12l4 4 10-10" size={11} stroke={3} style={{ color: accent }} />
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

// ══════════════════════════════════════════════════════════════
// KYC EN COURS — J2
// ══════════════════════════════════════════════════════════════
function ProfilePartial({ accent, user }) {
  return (
    <>
      <style>{`
        @keyframes pulsering { 0%{transform:scale(0.9);opacity:0.9} 100%{transform:scale(1.25);opacity:0} }
        @keyframes scan { 0%{top:8%} 50%{top:80%} 100%{top:8%} }
      `}</style>

      {/* Avatar avec anneau pulsant */}
      <div style={{ padding: '14px 16px 0', display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ position: 'relative', width: 72, height: 72 }}>
          <div style={{ position: 'absolute', inset: -4, borderRadius: '50%', border: `2px solid ${EYESPAY.yellow}66`, animation: 'pulsering 2s ease-out infinite' }} />
          <Avatar name={user.fullName || 'Moi'} size={72} ring={EYESPAY.bgDeep} />
          <div style={{ position: 'absolute', bottom: -2, right: -2, width: 24, height: 24, borderRadius: '50%', background: EYESPAY.yellow, color: '#3a2308', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `3px solid ${EYESPAY.bgDeep}`, boxShadow: '0 4px 10px rgba(250,204,21,0.50)' }}>
            <Icon d="M12 6v6l4 2" size={11} stroke={2.6} />
          </div>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 17, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>{user.fullName || 'Mon profil'}</div>
          <div style={{ fontSize: 11, color: EYESPAY.textSoft, marginTop: 2 }}>{user.email}</div>
          <div style={{ marginTop: 6, display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 9px', borderRadius: 999, background: 'rgba(250,204,21,0.16)', border: '1px solid rgba(250,204,21,0.30)', fontSize: 10, fontWeight: 800, color: EYESPAY.yellowSoft }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: EYESPAY.yellow, boxShadow: `0 0 6px ${EYESPAY.yellow}` }} />
            Vérification en cours
          </div>
        </div>
      </div>

      {/* Carte scan KYC */}
      <div style={{ padding: '16px 16px 0' }}>
        <div style={{ position: 'relative', padding: 14, borderRadius: 22, background: 'linear-gradient(160deg, #0a1a13 0%, #050a08 100%)', border: '1px solid rgba(250,204,21,0.25)', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -60, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(250,204,21,0.20) 0%, transparent 70%)', filter: 'blur(20px)' }} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, position: 'relative' }}>
            <div>
              <div style={{ fontSize: 9, color: EYESPAY.yellow, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 0.8 }}>KYC · Étape 2/3</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginTop: 2 }}>Analyse du document</div>
            </div>
            <div style={{ padding: '5px 10px', borderRadius: 999, background: 'rgba(250,204,21,0.16)', color: EYESPAY.yellow, fontSize: 10, fontWeight: 800 }}>~12h</div>
          </div>
          {/* ID card mock */}
          <div style={{ position: 'relative', padding: 12, borderRadius: 14, background: 'linear-gradient(135deg, oklch(0.32 0.04 150), oklch(0.18 0.04 150))', border: '1px solid rgba(255,255,255,0.10)', overflow: 'hidden', minHeight: 88 }}>
            <div style={{ position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(0deg, rgba(250,204,21,0.06) 0px, rgba(250,204,21,0.06) 1px, transparent 1px, transparent 4px)` }} />
            <div style={{ position: 'absolute', left: 0, right: 0, top: '40%', height: 2, background: `linear-gradient(90deg, transparent, ${EYESPAY.yellow}, transparent)`, boxShadow: `0 0 14px ${EYESPAY.yellow}`, animation: 'scan 2.2s ease-in-out infinite' }} />
            <div style={{ display: 'flex', gap: 10, position: 'relative' }}>
              <div style={{ width: 42, height: 52, borderRadius: 6, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.30)', flexShrink: 0 }}>
                <Icon d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" size={20} stroke={1.2} />
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 5, justifyContent: 'center' }}>
                <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.45)', fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }}>RÉPUBLIQUE DE CÔTE D'IVOIRE</div>
                <div style={{ height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.10)', width: '85%' }} />
                <div style={{ height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.10)', width: '60%' }} />
              </div>
            </div>
          </div>
          {/* Métriques */}
          <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, position: 'relative' }}>
            {[{ l: 'Lisibilité', v: '98%', ok: true }, { l: 'Visage', v: 'OK', ok: true }, { l: 'Agent', v: 'En revue', ok: false }].map((m, i) => (
              <div key={i} style={{ padding: '6px 8px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ fontSize: 8, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>{m.l}</div>
                <div style={{ fontSize: 11, fontWeight: 800, marginTop: 2, color: m.ok ? accent : EYESPAY.yellow }}>{m.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline KYC */}
      <div style={{ padding: '16px 16px 0' }}>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>Suivi de la vérification</div>
        <div style={{ padding: 14, borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
          {[
            { l: 'Document envoyé', s: 'Reçu il y a 14h', done: true },
            { l: 'Vérification',    s: 'En cours · IA + agent', active: true },
            { l: 'Validation',      s: 'Estimée dans 12h', pending: true },
          ].map((step, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, paddingBottom: i < 2 ? 14 : 0, position: 'relative' }}>
              {i < 2 && <div style={{ position: 'absolute', left: 11, top: 24, bottom: 0, width: 1.5, background: 'rgba(255,255,255,0.08)' }} />}
              <div style={{ width: 24, height: 24, borderRadius: '50%', flexShrink: 0, background: step.done ? accent : step.active ? EYESPAY.yellow : 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 1 }}>
                {step.done ? <Icon d="M5 12l4 4 10-10" size={12} stroke={3} style={{ color: '#06231a' }} /> : step.active ? <Icon d="M12 6v6l4 2" size={11} stroke={2.6} style={{ color: '#3a2308' }} /> : <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'rgba(255,255,255,0.20)' }} />}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: step.done ? EYESPAY.textSoft : '#fff' }}>{step.l}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{step.s}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

// ══════════════════════════════════════════════════════════════
// PROFIL COMPLET — J7+
// ══════════════════════════════════════════════════════════════
function ProfileComplete({ accent, user, stats }) {
  const badges = ['Compte vérifié ✓', 'KYC Validé', 'Paiement protégé', 'Membre EyesPay']

  return (
    <>
      {/* Holographic ID card */}
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{ position: 'relative', padding: 18, borderRadius: 28, background: 'linear-gradient(140deg, #0e2218 0%, #1a3a28 50%, #0e2218 100%)', border: `1px solid ${accent}55`, overflow: 'hidden', boxShadow: `0 24px 50px rgba(0,0,0,0.5), 0 0 0 1px ${accent}22, inset 0 1px 0 rgba(255,255,255,0.10)` }}>
          {/* Grain overlay */}
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.04\'/%3E%3C/svg%3E")', opacity: 0.5 }} />
          {/* Iridescent streak */}
          <div style={{ position: 'absolute', top: -40, left: -40, width: 220, height: 220, borderRadius: '50%', background: 'radial-gradient(circle, rgba(74,222,128,0.18) 0%, rgba(96,165,250,0.10) 40%, transparent 70%)', filter: 'blur(24px)', pointerEvents: 'none' }} />
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
            <div style={{ position: 'relative' }}>
              <Avatar name={user.fullName || 'Moi'} size={64} ring={accent} />
              <div style={{ position: 'absolute', bottom: -2, right: -2, width: 20, height: 20, borderRadius: '50%', background: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `2px solid #0e2218` }}>
                <Icon d="M5 12l4 4 10-10" size={10} stroke={3} style={{ color: '#06231a' }} />
              </div>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 18, fontWeight: 900, color: '#fff', letterSpacing: -0.5 }}>{user.fullName || 'Mon profil'}</div>
              <div style={{ fontSize: 10, color: EYESPAY.textSoft, marginTop: 2 }}>{user.email}</div>
              <div style={{ marginTop: 4, display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 9px', borderRadius: 999, background: `${accent}22`, border: `1px solid ${accent}55`, fontSize: 10, fontWeight: 800, color: accent }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: accent, boxShadow: `0 0 6px ${accent}` }} />
                Compte vérifié
              </div>
            </div>
          </div>
          {/* Badges */}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {badges.map((b, i) => (
              <span key={i} style={{ fontSize: 9, fontWeight: 800, padding: '3px 8px', borderRadius: 999, background: i === 0 ? `${accent}26` : 'rgba(255,255,255,0.06)', color: i === 0 ? accent : EYESPAY.textSoft, border: `1px solid ${i === 0 ? accent + '44' : 'rgba(255,255,255,0.08)'}` }}>{b}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats — calculées depuis l'historique wallet réel */}
      <div style={{ padding: '14px 16px 0', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 8 }}>
        {[
          { l: 'Envois',   v: String(stats.sendCount),                    c: '#fff' },
          { l: 'Volume',   v: stats.volumeLabel,                          c: accent },
          { l: 'Reçus',    v: String(stats.receiveCount),                 c: EYESPAY.yellow },
          { l: 'Total',    v: String(stats.sendCount + stats.receiveCount), c: EYESPAY.blue },
        ].map((s, i) => (
          <div key={i} style={{ padding: '10px 8px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
            <div style={{ fontSize: 16, fontWeight: 800, color: s.c, letterSpacing: -0.4 }}>{s.v}</div>
            <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, marginTop: 2, textTransform: 'uppercase', letterSpacing: 0.5 }}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Sections compte */}
      <div style={{ padding: '16px 16px 0' }}>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>Mon compte</div>
        {[
          { l: 'Informations personnelles', ic: I.user },
          { l: 'Sécurité & PIN',           ic: <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={20} /> },
          { l: 'Notifications',            ic: I.bell },
          { l: 'Mes portefeuilles',        ic: I.card },
        ].map((row, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 0', borderBottom: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
            <div style={{ width: 36, height: 36, borderRadius: 11, background: `${accent}1f`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{row.ic}</div>
            <div style={{ flex: 1, fontSize: 14, fontWeight: 700, color: '#fff' }}>{row.l}</div>
            <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
          </div>
        ))}
      </div>
    </>
  )
}

// ══════════════════════════════════════════════════════════════
// PAGE PRINCIPALE
// ══════════════════════════════════════════════════════════════
export default function Profile() {
  const navigate = useNavigate()
  const accent = EYESPAY.greenBright

  const storedUser = React.useMemo(() => {
    try { return JSON.parse(localStorage.getItem('eyespay_user') ?? '{}') } catch { return {} }
  }, [])
  const fullName = storedUser.fullName || [storedUser.firstName, storedUser.lastName].filter(Boolean).join(' ') || ''
  const email = storedUser.email || ''
  const picture = storedUser.picture || null
  const user = { fullName, email, picture }

  // État dérivé du KYC réel + stats calculées depuis l'historique wallet
  const [kycState, setKycState] = React.useState(null) // null = en chargement
  const [stats, setStats] = React.useState({ sendCount: 0, receiveCount: 0, volumeLabel: '0' })

  React.useEffect(() => {
    const { userId, walletId } = getSession()

    // 1. Statut KYC réel → détermine empty / partial / complete
    if (userId) {
      api.getKycStatus(userId)
        .then(kyc => {
          if (!kyc || kyc.statut === 'REJETE') setKycState('empty')
          else if (kyc.statut === 'EN_ATTENTE') setKycState('partial')
          else if (kyc.statut === 'VALIDE') setKycState('complete')
          else setKycState('empty')
        })
        .catch(() => setKycState(fullName ? 'complete' : 'empty'))
    } else {
      setKycState(fullName ? 'complete' : 'empty')
    }

    // 2. Stats réelles depuis l'historique du portefeuille
    if (walletId) {
      api.getWalletHistory(walletId)
        .then(data => {
          const list = Array.isArray(data) ? data : (data?.data ?? [])
          let sendCount = 0, receiveCount = 0, volume = 0
          for (const tx of list) {
            const isReceived = tx.recepteurId === walletId || tx.type === 'RECEPTION'
            const amount = Number(tx.montant || 0)
            volume += amount
            if (isReceived) receiveCount++
            else sendCount++
          }
          const volumeLabel = volume >= 1_000_000
            ? (volume / 1_000_000).toFixed(1) + 'M'
            : volume >= 1_000
              ? (volume / 1_000).toFixed(0) + 'K'
              : String(volume)
          setStats({ sendCount, receiveCount, volumeLabel })
        })
        .catch(() => {})
    }
  }, [fullName])

  // Tant que le KYC charge, on s'appuie sur le nom pour éviter un flash
  const profileState = kycState ?? (fullName ? 'complete' : 'empty')

  return (
    <div style={{ minHeight: '100%', background: EYESPAY.bgDeep, color: EYESPAY.text, fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Top bar */}
      <div style={{ padding: 'calc(env(safe-area-inset-top, 44px) + 14px) 16px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={() => navigate(-1)} style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }}>{I.back}</button>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>Mon profil</div>
          </div>
          <button style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }}>{I.more}</button>
        </div>
      </div>

      <div style={{ paddingBottom: 'calc(100px + env(safe-area-inset-bottom, 0px))' }}>
        {profileState === 'empty'    && <ProfileEmpty   accent={accent} user={user} navigate={navigate} />}
        {profileState === 'partial'  && <ProfilePartial accent={accent} user={user} />}
        {profileState === 'complete' && <ProfileComplete accent={accent} user={user} stats={stats} />}
      </div>
    </div>
  )
}
