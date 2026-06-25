// Eyespay — Flow Dépôt · 5 écrans
// Du tap "Recharger" jusqu'au succès avec bonus. Pensé Apple Pay × Revolut :
// gros nombres, gestes propres, lumière qui suit l'action.

// ── Header sobre commun ──────────────────────────────────────
function FlowTopBar({ title, step, total, onBack, right }) {
  return (
    <div style={{ padding: '14px 16px 0', position: 'relative', zIndex: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div onClick={onBack} style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }}>
          {I.back}
        </div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>{title}</div>
          {step && <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, marginTop: 1, letterSpacing: 0.5 }}>ÉTAPE {step}/{total}</div>}
        </div>
        {right || <div style={{ width: 36 }} />}
      </div>
      {step && (
        <div style={{ marginTop: 14, display: 'flex', gap: 4 }}>
          {Array.from({ length: total }, (_, i) => (
            <div key={i} style={{ flex: 1, height: 3, borderRadius: 999, background: i < step ? EYESPAY.greenBright : 'rgba(255,255,255,0.10)', boxShadow: i < step ? `0 0 6px ${EYESPAY.greenBright}88` : 'none' }} />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Étape 1 · Choix de la source ────────────────────────────
function DepositStep1({ accent }) {
  const sources = [
    { key: 'eyespay', name: 'Eyespay → Eyespay', sub: 'Reçu d\'un proche · instantané', chip: 'E', bg: accent, fg: '#06231a' },
    { key: 'orange', name: 'Orange Money', sub: 'Mobile money', chip: 'OM', bg: '#ff7a00', fg: '#fff', selected: true },
    { key: 'wave', name: 'Wave', sub: 'Mobile money', chip: 'W', bg: '#1ec3ff', fg: '#001624' },
    { key: 'card', name: 'Carte bancaire', sub: 'Indisponible pour le moment', chip: '◈', bg: '#1e2230', fg: '#fff', disabled: true },
    { key: 'agent', name: 'Agent partenaire', sub: 'Indisponible pour le moment', chip: '◉', bg: '#a78bfa', fg: '#1a0d3a', disabled: true },
  ];
  return (
    <DashFrame>
      <FlowTopBar title="Recharger" step={1} total={3} />

      <div style={{ padding: '24px 18px 0' }}>
        <div style={{ fontSize: 11, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>D'où vient l'argent ?</div>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.5, marginTop: 4, lineHeight: 1.2, textWrap: 'pretty' }}>Choisis ta source de dépôt</div>
      </div>

      <div style={{ padding: '20px 16px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {sources.map((s) => (
          <div key={s.key} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '12px 13px', borderRadius: 16,
            background: s.selected ? `${accent}10` : 'rgba(255,255,255,0.04)',
            border: s.selected ? `1.5px solid ${accent}` : '1px solid rgba(255,255,255,0.06)',
            boxShadow: s.selected ? `0 10px 24px ${accent}22` : 'none',
            opacity: s.disabled ? 0.45 : 1,
            position: 'relative',
          }}>
            <div style={{ width: 44, height: 44, borderRadius: 13, background: s.bg, color: s.fg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, fontFamily: 'JetBrains Mono, monospace', flexShrink: 0, filter: s.disabled ? 'grayscale(0.5)' : 'none' }}>{s.chip}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>{s.name}</span>
              </div>
              <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 2 }}>{s.sub}</div>
            </div>
            {s.selected && (
              <div style={{ width: 22, height: 22, borderRadius: '50%', background: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon d="M5 12l4 4 10-10" size={12} stroke={3.4} style={{ color: '#06231a' }} />
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={{ padding: '18px 16px 30px' }}>
        <div style={{ padding: '14px 16px', borderRadius: 16, background: accent, color: '#06231a', fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: `0 16px 32px ${accent}55` }}>
          Continuer avec Orange Money <Icon d="m9 6 6 6-6 6" size={15} stroke={2.6} />
        </div>
      </div>
    </DashFrame>
  );
}

// ─── Étape 2 · Montant ──────────────────────────────────────
function DepositStep2({ accent, amount = 10000 }) {
  const presets = [5000, 10000, 25000, 50000];
  const keypad = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'];
  return (
    <DashFrame>
      <FlowTopBar title="Recharger" step={2} total={3} />

      {/* Source pill */}
      <div style={{ padding: '18px 16px 0', display: 'flex', justifyContent: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 12px 6px 6px', borderRadius: 999, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)' }}>
          <div style={{ width: 24, height: 24, borderRadius: 7, background: '#ff7a00', color: '#fff', fontSize: 10, fontWeight: 800, fontFamily: 'JetBrains Mono, monospace', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>OM</div>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>Orange Money</span>
          <Icon d="m6 9 6 6 6-6" size={14} stroke={2.2} style={{ color: EYESPAY.textMuted }} />
        </div>
      </div>

      {/* Big amount */}
      <div style={{ padding: '34px 22px 0', textAlign: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', top: -40, left: '50%', transform: 'translateX(-50%)', width: 280, height: 280, borderRadius: '50%', background: `radial-gradient(circle, ${accent}26 0%, transparent 70%)`, filter: 'blur(20px)', pointerEvents: 'none' }} />
        <div style={{ fontSize: 11, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, position: 'relative' }}>Combien ?</div>
        <div style={{ marginTop: 8, display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 8, position: 'relative' }}>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 56, fontWeight: 800, color: '#fff', letterSpacing: -2.2, lineHeight: 0.95 }}>{amount.toLocaleString('fr-FR')}</span>
          <span style={{ fontSize: 18, fontWeight: 700, color: EYESPAY.textSoft }}>F</span>
        </div>
        {amount >= 2000 && (
          <div style={{ marginTop: 14, display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 999, background: `${EYESPAY.yellow}1f`, border: `1px solid ${EYESPAY.yellow}55`, fontSize: 11, fontWeight: 800, color: EYESPAY.yellow, position: 'relative' }}>
            🎁 Bonus +5 000 débloqué
          </div>
        )}
      </div>

      {/* Presets */}
      <div style={{ padding: '24px 18px 0', display: 'flex', gap: 7, justifyContent: 'center', flexWrap: 'wrap' }}>
        {presets.map(v => (
          <span key={v} style={{ padding: '7px 13px', borderRadius: 999, fontSize: 12, fontWeight: 800, background: v === amount ? '#fff' : 'rgba(255,255,255,0.05)', color: v === amount ? '#06231a' : '#fff', border: v === amount ? 'none' : '1px solid rgba(255,255,255,0.10)' }}>
            {v.toLocaleString('fr-FR')} F
          </span>
        ))}
      </div>

      {/* Keypad */}
      <div style={{ padding: '24px 28px 0', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {keypad.map((k, i) => (
          <div key={i} style={{
            aspectRatio: '1.6 / 1', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 22, fontWeight: 700, color: '#fff', fontFamily: 'JetBrains Mono, monospace',
            borderRadius: 16,
            background: k === '⌫' ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}>
            {k === '⌫' ? <Icon d="M21 19H8l-5-7 5-7h13zM12 9l6 6M18 9l-6 6" size={20} stroke={2} /> : k}
          </div>
        ))}
      </div>

      {/* CTA */}
      <div style={{ padding: '18px 16px 30px' }}>
        <div style={{ padding: '15px 16px', borderRadius: 16, background: accent, color: '#06231a', fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: `0 16px 32px ${accent}55` }}>
          Continuer <Icon d="m9 6 6 6-6 6" size={15} stroke={2.6} />
        </div>
      </div>
    </DashFrame>
  );
}

// ─── Étape 3 · Récap & confirmation Face ID ─────────────────
function DepositStep3({ accent, biometric }) {
  return (
    <DashFrame>
      <FlowTopBar title="Confirmation" step={3} total={3} />

      <div style={{ padding: '24px 18px 0' }}>
        {/* Receipt card */}
        <div style={{
          padding: 20, borderRadius: 24,
          background: `linear-gradient(155deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)`,
          border: '1px solid rgba(255,255,255,0.10)',
          boxShadow: '0 24px 50px rgba(0,0,0,0.40)',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: -50, right: -50, width: 200, height: 200, borderRadius: '50%', background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`, filter: 'blur(20px)' }} />

          {/* From → To */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ textAlign: 'center', flex: 1 }}>
              <div style={{ width: 44, height: 44, borderRadius: 13, background: '#ff7a00', color: '#fff', fontFamily: 'JetBrains Mono, monospace', fontWeight: 800, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>OM</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#fff', marginTop: 6 }}>Orange Money</div>
              <div style={{ fontSize: 9, color: EYESPAY.textMuted, marginTop: 1 }}>Source</div>
            </div>
            <div style={{ flex: 0.6, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
              {[0, 1, 2].map(i => <span key={i} style={{ width: 3, height: 3, borderRadius: '50%', background: accent, opacity: 0.4 + i * 0.2 }} />)}
              <Icon d="m9 6 6 6-6 6" size={14} style={{ color: accent }} />
            </div>
            <div style={{ textAlign: 'center', flex: 1 }}>
              <div style={{ width: 44, height: 44, borderRadius: 13, background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', fontWeight: 800, fontSize: 18 }}>E</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#fff', marginTop: 6 }}>Eyespay</div>
              <div style={{ fontSize: 9, color: EYESPAY.textMuted, marginTop: 1 }}>Portefeuille</div>
            </div>
          </div>

          <div style={{ position: 'relative', borderTop: '1px dashed rgba(255,255,255,0.10)', margin: '20px 0' }} />

          {/* Amount */}
          <div style={{ position: 'relative', textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase' }}>Montant déposé</div>
            <div style={{ marginTop: 4, display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 6 }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 44, fontWeight: 800, color: '#fff', letterSpacing: -1.5 }}>10 000</span>
              <span style={{ fontSize: 16, fontWeight: 700, color: EYESPAY.textSoft }}>F</span>
            </div>
          </div>

          {/* Breakdown */}
          <div style={{ position: 'relative', marginTop: 16, display: 'flex', flexDirection: 'column', gap: 7, fontSize: 12.5 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: EYESPAY.textMuted }}><span>🎁 Bonus de bienvenue</span><span style={{ color: EYESPAY.yellow, fontWeight: 800, fontFamily: 'JetBrains Mono, monospace' }}>+ 5 000 F</span></div>
            <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', margin: '4px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#fff', fontWeight: 800, fontSize: 13.5 }}>Crédité dans ton portefeuille</span>
              <span style={{ color: accent, fontFamily: 'JetBrains Mono, monospace', fontWeight: 800, fontSize: 17 }}>15 000 F</span>
            </div>
          </div>
        </div>

        {/* Trust line */}
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, fontSize: 11, color: EYESPAY.textMuted }}>
          <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={13} style={{ color: accent }} />
          Transaction chiffrée · annulable 24h
        </div>
      </div>

      {/* Slide to confirm */}
      <div style={{ padding: '38px 16px 30px', position: 'relative' }}>
        <SlideToConfirm accent={accent} state={biometric === 'scanning' ? 'scanning' : 'idle'} />
        <div style={{ marginTop: 14, textAlign: 'center', fontSize: 11, color: EYESPAY.textMuted }}>
          {biometric === 'scanning' ? 'Confirmation en cours…' : 'Glisse pour confirmer le dépôt'}
        </div>
      </div>
    </DashFrame>
  );
}

// ─── Bouton « Glisser pour confirmer » ───────────────────────
function SlideToConfirm({ accent, state = 'idle' }) {
  // state: 'idle' shows handle at left with shimmer; 'scanning' shows handle at right with fill + checkmark fading in.
  const trackH = 60;
  const scanning = state === 'scanning';
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: trackH,
      borderRadius: trackH / 2,
      background: 'rgba(255,255,255,0.05)',
      border: '1px solid rgba(255,255,255,0.10)',
      overflow: 'hidden',
      boxShadow: scanning ? `0 16px 32px ${accent}55` : '0 12px 28px rgba(0,0,0,0.40)',
    }}>
      {/* Filled progress */}
      <div style={{
        position: 'absolute', top: 0, left: 0, bottom: 0,
        width: scanning ? '100%' : '0%',
        background: `linear-gradient(90deg, ${accent}, ${EYESPAY.greenMid})`,
        transition: 'width 1.2s cubic-bezier(.6,0,.2,1)',
        animation: scanning ? 'none' : 'slideFill 2.6s ease-in-out infinite',
        opacity: scanning ? 1 : 0.0,
      }} />

      {/* Center label */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 14, fontWeight: 800,
        letterSpacing: 0.6, textTransform: 'uppercase',
        color: scanning ? '#06231a' : '#fff',
        opacity: scanning ? 1 : 0.85,
        transition: 'color 0.4s, opacity 0.4s',
        paddingLeft: scanning ? 0 : trackH,
      }}>
        {scanning ? 'Confirmé' : 'Glisser pour confirmer'}
      </div>

      {/* Animated shimmer arrows when idle */}
      {!scanning && (
        <div style={{
          position: 'absolute', top: 0, bottom: 0, left: trackH + 10,
          display: 'flex', alignItems: 'center', gap: 4,
          animation: 'shimmerArrows 1.8s ease-in-out infinite',
          pointerEvents: 'none',
        }}>
          {[0, 1, 2].map(i => (
            <Icon key={i} d="m9 6 6 6-6 6" size={14} stroke={2.4} style={{ color: '#fff', opacity: 0.25 + i * 0.18 }} />
          ))}
        </div>
      )}

      {/* Handle */}
      <div style={{
        position: 'absolute', top: 4, bottom: 4,
        left: scanning ? `calc(100% - ${trackH - 4}px)` : 4,
        width: trackH - 8,
        borderRadius: '50%',
        background: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 6px 18px rgba(0,0,0,0.40), inset 0 1px 0 rgba(255,255,255,0.6)',
        transition: 'left 1.2s cubic-bezier(.6,0,.2,1)',
      }}>
        {scanning
          ? <Icon d="M5 12l4 4 10-10" size={22} stroke={3.2} style={{ color: '#06231a' }} />
          : <Icon d="m9 6 6 6-6 6" size={22} stroke={2.8} style={{ color: '#06231a' }} />}
      </div>

      <style>{`
        @keyframes slideFill { 0%, 100% { opacity: 0; width: 0%; } 60% { opacity: 0.18; width: 35%; } }
        @keyframes shimmerArrows { 0%, 100% { transform: translateX(0); opacity: 0.9; } 50% { transform: translateX(10px); opacity: 0.4; } }
      `}</style>
    </div>
  );
}

// ─── Étape 4 · Traitement ────────────────────────────────────
function DepositStep4({ accent }) {
  return (
    <DashFrame>
      <FlowTopBar title="Traitement" />

      <div style={{ padding: '80px 22px 0', textAlign: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 360, height: 360, borderRadius: '50%', background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`, filter: 'blur(40px)' }} />

        {/* Animated loader */}
        <div style={{ position: 'relative', width: 140, height: 140, margin: '0 auto' }}>
          <svg width="140" height="140" viewBox="0 0 140 140" style={{ position: 'absolute', inset: 0 }}>
            <circle cx="70" cy="70" r="62" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3" />
            <circle cx="70" cy="70" r="62" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 62 * 0.68} ${2 * Math.PI * 62}`}
              transform="rotate(-90 70 70)"
              style={{ filter: `drop-shadow(0 0 8px ${accent}88)` }}>
            </circle>
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6zM9 12l2 2 4-4" size={50} stroke={1.8} style={{ color: accent }} />
          </div>
        </div>

        <div style={{ marginTop: 28, fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.5 }}>Dépôt en cours…</div>
        <div style={{ marginTop: 6, fontSize: 12, color: EYESPAY.textSoft, lineHeight: 1.5, maxWidth: 280, margin: '6px auto 0' }}>
          On vérifie ton paiement avec Orange Money. Cela prend quelques secondes.
        </div>

        {/* Sub steps */}
        <div style={{ marginTop: 28, padding: '12px 16px', borderRadius: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { l: 'Vérification de la source', done: true },
            { l: 'Crédit du portefeuille', done: true },
            { l: 'Calcul du bonus', loading: true },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 18, height: 18, borderRadius: '50%', background: s.done ? accent : (s.loading ? 'rgba(255,255,255,0.06)' : 'transparent'), border: s.loading ? `2px solid ${accent}` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {s.done && <Icon d="M5 12l4 4 10-10" size={10} stroke={3.4} style={{ color: '#06231a' }} />}
                {s.loading && <div style={{ width: 6, height: 6, borderRadius: '50%', background: accent }} />}
              </div>
              <span style={{ fontSize: 12.5, color: s.done ? 'rgba(255,255,255,0.55)' : '#fff', fontWeight: s.loading ? 800 : 600, textDecoration: s.done ? 'line-through' : 'none' }}>{s.l}</span>
            </div>
          ))}
        </div>
      </div>
    </DashFrame>
  );
}

// ─── Étape 5 · Succès + Bonus célébration ──────────────────
function DepositStep5({ accent }) {
  return (
    <DashFrame>
      <div style={{ padding: '54px 16px 0', position: 'relative', minHeight: 850 }}>
        {/* Confetti / glow background */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 480, background: `radial-gradient(circle at 50% 30%, ${accent}33 0%, transparent 60%)`, filter: 'blur(20px)', pointerEvents: 'none' }} />
        <svg width="100%" height="500" viewBox="0 0 390 500" style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none', opacity: 0.6 }}>
          {[...Array(24)].map((_, i) => {
            const x = (i * 53 + 17) % 380;
            const y = 60 + ((i * 91) % 380);
            const c = [accent, EYESPAY.yellow, EYESPAY.rose, '#a78bfa'][i % 4];
            return <circle key={i} cx={x} cy={y} r={i % 5 === 0 ? 4 : 2} fill={c} opacity={0.5 + (i % 3) * 0.2} />;
          })}
        </svg>

        <div style={{ position: 'relative', textAlign: 'center' }}>
          {/* Big check */}
          <div style={{ width: 110, height: 110, borderRadius: '50%', margin: '0 auto', background: `radial-gradient(circle, ${accent}, ${EYESPAY.greenMid})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 22px 60px ${accent}88, inset 0 1px 0 rgba(255,255,255,0.4)` }}>
            <Icon d="M5 12l4 4 10-10" size={56} stroke={3.2} style={{ color: '#06231a' }} />
          </div>

          <div style={{ marginTop: 26, fontSize: 28, fontWeight: 800, color: '#fff', letterSpacing: -0.8 }}>Top, Nick 🎉</div>
          <div style={{ marginTop: 6, fontSize: 13, color: EYESPAY.textSoft, lineHeight: 1.5, maxWidth: 280, margin: '6px auto 0' }}>
            Ton portefeuille est activé. Le bonus de bienvenue a été crédité.
          </div>
        </div>

        {/* Big amount + bonus */}
        <div style={{ position: 'relative', marginTop: 32, padding: 20, borderRadius: 24,
          background: 'linear-gradient(155deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))',
          border: `1px solid ${accent}55`,
          boxShadow: '0 24px 50px rgba(0,0,0,0.40)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7 }}>Nouveau solde</div>
              <div style={{ marginTop: 4, display: 'flex', alignItems: 'baseline', gap: 6 }}>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 38, fontWeight: 800, color: '#fff', letterSpacing: -1.2 }}>15 000</span>
                <span style={{ fontSize: 14, color: EYESPAY.textSoft, fontWeight: 700 }}>F</span>
              </div>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 11px', borderRadius: 999, background: `${accent}26`, border: `1px solid ${accent}55`, fontSize: 11, fontWeight: 800, color: accent }}>↗ 100%</div>
          </div>
          <div style={{ marginTop: 14, padding: '11px 13px', borderRadius: 12, background: `${EYESPAY.yellow}1f`, border: `1px solid ${EYESPAY.yellow}55`, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 18 }}>🎁</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Bonus de bienvenue débloqué</div>
              <div style={{ fontSize: 10, color: EYESPAY.yellowSoft, marginTop: 1 }}>Inclus dans le solde · non retirable 30j</div>
            </div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 800, color: EYESPAY.yellow }}>+5k</div>
          </div>
        </div>

        {/* Next quests */}
        <div style={{ position: 'relative', marginTop: 22, fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 10 }}>Et maintenant ?</div>
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { ic: I.send, l: 'Envoie à un proche', s: 'Gratuit · instantané', tint: accent },
            { ic: I.users, l: 'Rejoins une tontine', s: '+2 000 XOF de bonus', tint: EYESPAY.yellow },
          ].map((a, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 13px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ width: 36, height: 36, borderRadius: 11, background: `${a.tint}1f`, color: a.tint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{a.ic}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{a.l}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{a.s}</div>
              </div>
              <Icon d="m9 6 6 6-6 6" size={16} style={{ color: EYESPAY.textDim }} />
            </div>
          ))}
        </div>

        <div style={{ position: 'relative', marginTop: 24 }}>
          <div style={{ padding: '14px', borderRadius: 16, background: '#fff', color: '#06231a', textAlign: 'center', fontWeight: 800, fontSize: 14, boxShadow: '0 16px 32px rgba(255,255,255,0.18)' }}>Voir mon dashboard</div>
        </div>
      </div>
    </DashFrame>
  );
}

Object.assign(window, { DepositStep1, DepositStep2, DepositStep3, DepositStep4, DepositStep5 });
