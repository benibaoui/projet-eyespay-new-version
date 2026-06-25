// Eyespay — Overlay Recherche · 2 frames
// Au tap sur l'icône loupe (top bar), un overlay plein écran descend avec :
// barre de recherche en gros, suggestions, sections rapides. En tapant,
// les résultats apparaissent en direct, classés par type.

// Status bar pour les frames
function SearchStatus() {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '14px 24px 4px', display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 700, color: '#fff', zIndex: 30 }}>
      <span>9:41</span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
        <span style={{ display: 'flex', gap: 1.5, alignItems: 'flex-end' }}>
          {[3, 5, 7, 9].map((h, i) => <span key={i} style={{ width: 2.5, height: h, background: 'currentColor', borderRadius: 0.5 }} />)}
        </span>
        <svg width="22" height="11" viewBox="0 0 24 11"><rect x="0.5" y="0.5" width="20" height="10" rx="2.5" fill="none" stroke="currentColor" strokeOpacity="0.45" /><rect x="2" y="2" width="17" height="7" rx="1.5" fill="currentColor" /></svg>
      </span>
    </div>
  );
}

// FRAME 1 — focus vide (juste après tap)
function SearchFrame1({ accent }) {
  const quickPills = ['Tontine famille', 'Recharger', 'Marché Akwaba', 'Adjoua', 'Tontines voisines'];
  const recent = [
    { ic: I.users, l: 'Tontine Famille', s: 'Cycle 4/8', tint: accent },
    { ic: I.shop, l: 'Marché Akwaba', s: 'Boutique · Treichville', tint: EYESPAY.blue },
    { ic: I.send, l: 'Adjoua Kouamé', s: 'Dernier envoi : 5 000', tint: EYESPAY.yellow },
  ];
  const sections = [
    { l: 'Tontines', n: 3, ic: I.users, tint: accent },
    { l: 'Boutiques', n: 12, ic: I.shop, tint: EYESPAY.blue },
    { l: 'Contacts', n: 28, ic: I.user, tint: EYESPAY.rose },
    { l: 'Transactions', n: 87, ic: <Icon d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" size={18} />, tint: '#a78bfa' },
  ];

  return (
    <DashFrame>
      {/* deep dark background with subtle gradient */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(80% 50% at 50% 0%, rgba(74,222,128,0.07), transparent 70%), #040806' }} />
      <SearchStatus />

      {/* Search bar */}
      <div style={{ position: 'relative', padding: '50px 16px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px', height: 52, borderRadius: 16, background: 'rgba(255,255,255,0.07)', border: `1px solid ${accent}66`, boxShadow: `0 0 0 4px ${accent}14, 0 14px 30px rgba(0,0,0,0.4)` }}>
          <Icon d="M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM20 21l-3.5-3.5" size={20} stroke={2} style={{ color: accent }} />
          <div style={{ flex: 1, fontSize: 16, fontWeight: 500, color: 'rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center' }}>
            Recherche
            <span style={{ width: 2, height: 22, marginLeft: 4, background: accent, animation: 'searchCaret 1s steps(2) infinite' }} />
          </div>
          <kbd style={{ fontSize: 10, fontFamily: 'JetBrains Mono, monospace', color: EYESPAY.textDim, border: '1px solid rgba(255,255,255,0.10)', borderRadius: 6, padding: '2px 6px' }}>↵</kbd>
        </div>
        <span style={{ fontSize: 14, fontWeight: 800, color: accent, whiteSpace: 'nowrap' }}>Annuler</span>
      </div>
      <style>{`@keyframes searchCaret { 0%,50% { opacity: 1 } 51%,100% { opacity: 0 } }`}</style>

      {/* Quick pills */}
      <div style={{ position: 'relative', padding: '20px 16px 0' }}>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 9 }}>Recherches populaires</div>
        <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
          {quickPills.map(p => (
            <span key={p} style={{ padding: '7px 12px', borderRadius: 999, fontSize: 12, fontWeight: 700, background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.08)' }}>{p}</span>
          ))}
        </div>
      </div>

      {/* Recent */}
      <div style={{ position: 'relative', padding: '22px 16px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 9 }}>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7 }}>Récents</div>
          <span style={{ fontSize: 11, color: accent, fontWeight: 700 }}>Effacer</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {recent.map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '10px 12px', borderRadius: 13, background: 'rgba(255,255,255,0.03)' }}>
              <div style={{ width: 34, height: 34, borderRadius: 11, background: `${r.tint}1f`, color: r.tint, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{r.ic}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{r.l}</div>
                <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 1 }}>{r.s}</div>
              </div>
              <Icon d="m9 18-6-6 6-6" size={14} style={{ color: EYESPAY.textDim, transform: 'rotate(180deg)' }} />
            </div>
          ))}
        </div>
      </div>

      {/* Sections grid */}
      <div style={{ position: 'relative', padding: '22px 16px 0' }}>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 9 }}>Explorer</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {sections.map((s, i) => (
            <div key={i} style={{ padding: 14, borderRadius: 16, background: `linear-gradient(150deg, ${s.tint}1a, rgba(255,255,255,0.02))`, border: `1px solid ${s.tint}33`, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: -20, right: -20, width: 70, height: 70, borderRadius: '50%', background: `radial-gradient(circle, ${s.tint}33 0%, transparent 70%)` }} />
              <div style={{ position: 'relative' }}>
                <div style={{ width: 34, height: 34, borderRadius: 11, background: `${s.tint}26`, color: s.tint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.ic}</div>
                <div style={{ marginTop: 10, fontSize: 13, fontWeight: 800, color: '#fff' }}>{s.l}</div>
                <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 1 }}>{s.n} résultats</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Faux clavier */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 260, background: 'linear-gradient(0deg, #1c1f24 0%, #14171b 100%)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        {/* rows */}
        {[
          ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
          ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
          ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
        ].map((row, ri) => (
          <div key={ri} style={{ display: 'flex', gap: 5, padding: ri === 1 ? '8px 18px 0' : (ri === 2 ? '8px 30px 0' : '12px 4px 0'), justifyContent: 'center' }}>
            {row.map(k => (
              <div key={k} style={{ flex: 1, maxWidth: 36, height: 42, borderRadius: 6, background: '#3a4049', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 500, boxShadow: '0 1px 0 rgba(0,0,0,0.4)' }}>{k}</div>
            ))}
          </div>
        ))}
        <div style={{ display: 'flex', gap: 5, padding: '8px 4px 0', justifyContent: 'center' }}>
          <div style={{ width: 50, height: 42, borderRadius: 6, background: '#252830', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600 }}>123</div>
          <div style={{ width: 36, height: 42, borderRadius: 6, background: '#252830', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🌐</div>
          <div style={{ flex: 1, height: 42, borderRadius: 6, background: '#3a4049' }} />
          <div style={{ width: 64, height: 42, borderRadius: 6, background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800 }}>Aller</div>
        </div>
      </div>
    </DashFrame>
  );
}

// FRAME 2 — résultats en direct (user a tapé "ad")
function SearchFrame2({ accent }) {
  const q = 'adj';
  const tontines = [
    { l: 'Tontine Famille', s: '8 membres · 25 000 / mois', tint: accent, badge: 'active' },
  ];
  const contacts = [
    { l: 'Adjoua Kouamé', s: 'Soeur · 15 transferts', tint: EYESPAY.yellow, av: 'AK' },
    { l: 'Adja Diallo', s: '3 transferts', tint: EYESPAY.rose, av: 'AD' },
  ];
  const txs = [
    { l: 'Envoyé · Adjoua', s: 'Auj. 09:12', tint: accent, amt: -5000 },
    { l: 'Reçu · Adjoua', s: '24 mai', tint: accent, amt: 15000 },
  ];

  const hi = (text) => {
    const idx = text.toLowerCase().indexOf(q);
    if (idx < 0) return text;
    return <>{text.slice(0, idx)}<span style={{ color: accent, fontWeight: 800 }}>{text.slice(idx, idx + q.length)}</span>{text.slice(idx + q.length)}</>;
  };

  return (
    <DashFrame>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(80% 50% at 50% 0%, rgba(74,222,128,0.07), transparent 70%), #040806' }} />
      <SearchStatus />

      <div style={{ position: 'relative', padding: '50px 16px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px', height: 52, borderRadius: 16, background: 'rgba(255,255,255,0.07)', border: `1px solid ${accent}66`, boxShadow: `0 0 0 4px ${accent}14, 0 14px 30px rgba(0,0,0,0.4)` }}>
          <Icon d="M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM20 21l-3.5-3.5" size={20} stroke={2} style={{ color: accent }} />
          <div style={{ flex: 1, fontSize: 16, fontWeight: 600, color: '#fff' }}>
            {q}<span style={{ width: 2, height: 22, marginLeft: 1, background: accent, animation: 'searchCaret 1s steps(2) infinite', display: 'inline-block', verticalAlign: 'middle' }} />
          </div>
          <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'rgba(255,255,255,0.10)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon d="M18 6 6 18M6 6l12 12" size={13} stroke={2.4} />
          </div>
        </div>
        <span style={{ fontSize: 14, fontWeight: 800, color: accent, whiteSpace: 'nowrap' }}>Annuler</span>
      </div>

      <div style={{ position: 'relative', padding: '18px 16px 0', fontSize: 12, color: EYESPAY.textSoft }}>
        <b style={{ color: '#fff' }}>5</b> résultats pour « <span style={{ color: accent, fontWeight: 700 }}>{q}</span> »
      </div>

      <div className="dev-scroll" style={{ position: 'relative', padding: '12px 16px 12px', maxHeight: 480, overflowY: 'auto' }}>
        {/* TONTINES */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 7 }}>
            <Icon d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a6 6 0 0 1 12 0M16 4a4 4 0 0 1 0 8M22 21a6 6 0 0 0-4-5.66" size={11} style={{ color: accent }} /> Tontines
          </div>
          {tontines.map((t, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '10px 12px', borderRadius: 13, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ width: 36, height: 36, borderRadius: 11, background: `${t.tint}1f`, color: t.tint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{I.users}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{hi(t.l)}</div>
                <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 1 }}>{t.s}</div>
              </div>
              <span style={{ padding: '2px 8px', borderRadius: 999, background: `${accent}26`, color: accent, fontSize: 9.5, fontWeight: 900, letterSpacing: 0.5, textTransform: 'uppercase' }}>{t.badge}</span>
            </div>
          ))}
        </div>

        {/* CONTACTS */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 7 }}>
            <Icon d="M20 21a8 8 0 0 0-16 0M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" size={11} style={{ color: EYESPAY.yellow }} /> Contacts
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {contacts.map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '10px 12px', borderRadius: 13, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <Avatar name={c.l} size={36} ring="transparent" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{hi(c.l)}</div>
                  <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 1 }}>{c.s}</div>
                </div>
                <div style={{ width: 32, height: 32, borderRadius: 10, background: `${accent}1f`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon d="m22 2-7 20-4-9-9-4 20-7z" size={15} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* TRANSACTIONS */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 7 }}>
            <Icon d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" size={11} style={{ color: '#a78bfa' }} /> Transactions
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {txs.map((t, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '10px 12px', borderRadius: 13, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ width: 36, height: 36, borderRadius: 11, background: `${accent}1f`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{t.amt > 0 ? I.arrowDL : I.send}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: '#fff' }}>{hi(t.l)}</div>
                  <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 1 }}>{t.s}</div>
                </div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 800, color: t.amt > 0 ? accent : '#fff' }}>
                  {t.amt > 0 ? '+' : '-'}{fmt(Math.abs(t.amt)).replace(/\u202f/g, '\u00A0')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Faux clavier (réduit) */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 260, background: 'linear-gradient(0deg, #1c1f24 0%, #14171b 100%)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        {[
          ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
          ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
          ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
        ].map((row, ri) => (
          <div key={ri} style={{ display: 'flex', gap: 5, padding: ri === 1 ? '8px 18px 0' : (ri === 2 ? '8px 30px 0' : '12px 4px 0'), justifyContent: 'center' }}>
            {row.map(k => (
              <div key={k} style={{ flex: 1, maxWidth: 36, height: 42, borderRadius: 6, background: ['A', 'D', 'J'].includes(k) ? '#5a606a' : '#3a4049', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 500, boxShadow: '0 1px 0 rgba(0,0,0,0.4)' }}>{k}</div>
            ))}
          </div>
        ))}
        <div style={{ display: 'flex', gap: 5, padding: '8px 4px 0', justifyContent: 'center' }}>
          <div style={{ width: 50, height: 42, borderRadius: 6, background: '#252830', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600 }}>123</div>
          <div style={{ width: 36, height: 42, borderRadius: 6, background: '#252830', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🌐</div>
          <div style={{ flex: 1, height: 42, borderRadius: 6, background: '#3a4049' }} />
          <div style={{ width: 64, height: 42, borderRadius: 6, background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800 }}>Aller</div>
        </div>
      </div>
    </DashFrame>
  );
}

Object.assign(window, { SearchFrame1, SearchFrame2 });
