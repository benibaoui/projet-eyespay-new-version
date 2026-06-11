// Eyespay — Transactions variations (3 takes on the history screen)

// ╔══════════════════════════════════════════════════════════════╗
// ║  V1 · CHART FIRST                                            ║
// ║  Income vs. Expenses line chart with floating tooltip,       ║
// ║  month switcher, grouped transactions below.                 ║
// ╚══════════════════════════════════════════════════════════════╝
function TxChart() {
  // Generate two smooth curves
  const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun'];
  const W = 340, H = 160;
  const incomePts = [80, 60, 90, 70, 115, 100].map((v, i) => [10 + (i / 5) * (W - 20), H - v]);
  const expensePts = [50, 75, 55, 70, 60, 85].map((v, i) => [10 + (i / 5) * (W - 20), H - v]);
  // tooltip on Apr (idx 3)
  const tooltipX = incomePts[3][0];
  const tooltipY = incomePts[3][1];

  return (
    <div style={{
      position: 'relative', width: 390, height: 844, overflow: 'hidden',
      background: EYESPAY.bgDeep, fontFamily: 'Inter, system-ui, sans-serif',
      color: EYESPAY.text,
    }}>
      {/* Aurora top */}
      <div style={{
        position: 'absolute', inset: '0 0 55% 0',
        background: EYESPAY.aurora, opacity: 0.85,
      }} />
      <div style={{
        position: 'absolute', top: -100, left: -50, width: 320, height: 320,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(74,222,128,0.45) 0%, transparent 70%)',
        filter: 'blur(40px)',
      }} />

      {/* Header */}
      <div style={{
        position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '54px 22px 0',
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{I.back}</div>
        <span style={{ fontSize: 15, fontWeight: 600 }}>Historique</span>
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{I.filter}</div>
      </div>

      {/* Balance hero */}
      <div style={{ position: 'relative', padding: '32px 26px 0' }}>
        <div style={{ fontSize: 13, opacity: 0.78, fontWeight: 500 }}>Solde total</div>
        <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1.6, lineHeight: 1, marginTop: 4 }}>
          2 540 800<span style={{ fontSize: 20, opacity: 0.7 }}> XOF</span>
        </div>
        <div style={{ marginTop: 8, fontSize: 13, color: EYESPAY.greenLime, fontWeight: 600 }}>+7,05% ce mois-ci</div>
      </div>

      {/* Legend + month dropdown */}
      <div style={{
        position: 'relative', padding: '18px 22px 0', display: 'flex', justifyContent: 'space-between',
        alignItems: 'flex-start',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: EYESPAY.yellow }} />
            <span style={{ fontSize: 12, opacity: 0.85 }}>128 500 Revenus</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: EYESPAY.blue }} />
            <span style={{ fontSize: 12, opacity: 0.85 }}>86 200 Dépenses</span>
          </div>
        </div>
        <div style={{
          padding: '6px 12px', borderRadius: 999,
          background: 'rgba(255,255,255,0.95)', color: '#0a1410', fontSize: 12, fontWeight: 600,
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          Mois {I.chevD}
        </div>
      </div>

      {/* Chart */}
      <div style={{ position: 'relative', padding: '12px 22px 0' }}>
        <svg width={W} height={H + 30} viewBox={`0 0 ${W} ${H + 30}`} style={{ display: 'block' }}>
          <defs>
            <linearGradient id="incFade" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={EYESPAY.yellow} stopOpacity="0.25" />
              <stop offset="100%" stopColor={EYESPAY.yellow} stopOpacity="0" />
            </linearGradient>
            <linearGradient id="expFade" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={EYESPAY.blue} stopOpacity="0.20" />
              <stop offset="100%" stopColor={EYESPAY.blue} stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* income area */}
          <path d={smoothPath(incomePts) + ` L ${incomePts[5][0]} ${H} L ${incomePts[0][0]} ${H} Z`}
            fill="url(#incFade)" />
          {/* expense area */}
          <path d={smoothPath(expensePts) + ` L ${expensePts[5][0]} ${H} L ${expensePts[0][0]} ${H} Z`}
            fill="url(#expFade)" />
          {/* income line */}
          <path d={smoothPath(incomePts)} fill="none" stroke={EYESPAY.yellow} strokeWidth="3" strokeLinecap="round" />
          {/* expense line */}
          <path d={smoothPath(expensePts)} fill="none" stroke={EYESPAY.blue} strokeWidth="3" strokeLinecap="round" />
          {/* highlighted point */}
          <circle cx={tooltipX} cy={tooltipY} r="6" fill={EYESPAY.yellow} stroke="#fff" strokeWidth="2" />
          {/* vertical guide */}
          <line x1={tooltipX} y1={tooltipY + 6} x2={tooltipX} y2={H + 4} stroke="rgba(255,255,255,0.18)" strokeDasharray="3 3" />
          {/* x labels */}
          {months.map((m, i) => (
            <text key={m} x={10 + (i / 5) * (W - 20)} y={H + 20} textAnchor="middle"
              fill={i === 3 ? '#fff' : 'rgba(255,255,255,0.5)'}
              fontSize="11" fontWeight={i === 3 ? '700' : '500'} fontFamily="Inter">
              {m}
            </text>
          ))}
        </svg>
        {/* tooltip bubble */}
        <div style={{
          position: 'absolute', left: 22 + tooltipX - 50, top: tooltipY - 30,
          padding: '6px 12px', borderRadius: 999,
          background: '#fff', color: '#0a1410',
          fontSize: 13, fontWeight: 700, fontFamily: 'Inter',
          boxShadow: '0 6px 20px rgba(0,0,0,0.25)',
        }}>
          127 000
          <span style={{ position: 'absolute', left: '50%', bottom: -4, transform: 'translateX(-50%) rotate(45deg)',
            width: 8, height: 8, background: '#fff' }} />
        </div>
      </div>

      {/* Transactions section */}
      <div style={{ position: 'relative', marginTop: 16 }}>
        <div style={{
          padding: '0 22px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span style={{ fontSize: 16, fontWeight: 700 }}>Transactions</span>
          <span style={{ fontSize: 12, color: EYESPAY.greenLime, fontWeight: 600 }}>Tout voir</span>
        </div>
        <div style={{ padding: '0 22px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { who: 'Vers Firmansyah A.', d: '8 Jun 2025', amt: -20000, pos: false, icon: I.arrowUR },
            { who: 'De Kouamé Adjoua', d: '7 Jun 2025', amt: 127000, pos: true, icon: I.arrowDL },
            { who: 'Boutique Akwaba', d: '6 Jun 2025', amt: -12500, pos: false, icon: I.shop },
          ].map((t, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px', borderRadius: 18,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.07)',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 12,
                background: t.pos ? 'rgba(74,222,128,0.15)' : 'rgba(255,255,255,0.08)',
                color: t.pos ? EYESPAY.greenBright : 'rgba(255,255,255,0.85)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{t.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{t.who}</div>
                <div style={{ fontSize: 11, color: EYESPAY.textMuted }}>{t.d}</div>
              </div>
              <div style={{
                fontSize: 14, fontWeight: 700,
                color: t.pos ? EYESPAY.greenBright : '#fff',
              }}>{t.pos ? '+' : '-'}{fmt(Math.abs(t.amt))}</div>
            </div>
          ))}
        </div>
      </div>

      <GlassDock active={1} />
    </div>
  );
}


// ╔══════════════════════════════════════════════════════════════╗
// ║  V2 · CATEGORY DONUT                                         ║
// ║  Big donut with category breakdown, swipeable chips select   ║
// ║  category, transactions filtered for selected category.      ║
// ╚══════════════════════════════════════════════════════════════╝
function TxDonut() {
  const cats = [
    { name: 'Transferts', amt: 55000, c: EYESPAY.greenBright, v: 0.42, icon: I.send },
    { name: 'Boutiques', amt: 28000, c: EYESPAY.yellow, v: 0.22, icon: I.shop },
    { name: 'Tontines', amt: 25000, c: EYESPAY.blue, v: 0.19, icon: I.users },
    { name: 'Recharge', amt: 15000, c: EYESPAY.rose, v: 0.12, icon: I.zap },
    { name: 'Autres', amt: 6800, c: '#a78bfa', v: 0.05, icon: I.more },
  ];
  // donut arc helper
  const R = 78, Rin = 56;
  let cum = 0;
  const arcs = cats.map((s, i) => {
    const start = cum * Math.PI * 2 - Math.PI / 2;
    cum += s.v;
    const end = cum * Math.PI * 2 - Math.PI / 2;
    const large = s.v > 0.5 ? 1 : 0;
    const x1 = 100 + R * Math.cos(start), y1 = 100 + R * Math.sin(start);
    const x2 = 100 + R * Math.cos(end), y2 = 100 + R * Math.sin(end);
    const x3 = 100 + Rin * Math.cos(end), y3 = 100 + Rin * Math.sin(end);
    const x4 = 100 + Rin * Math.cos(start), y4 = 100 + Rin * Math.sin(start);
    return { ...s, d: `M ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2} L ${x3} ${y3} A ${Rin} ${Rin} 0 ${large} 0 ${x4} ${y4} Z` };
  });

  return (
    <div style={{
      position: 'relative', width: 390, height: 844, overflow: 'hidden',
      background: EYESPAY.bgDeep, fontFamily: 'Inter, system-ui, sans-serif',
      color: EYESPAY.text,
    }}>

      {/* Header */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '54px 22px 0',
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{I.back}</div>
        <span style={{ fontSize: 15, fontWeight: 600 }}>Historique</span>
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{I.more}</div>
      </div>

      {/* Title block */}
      <div style={{ padding: '18px 26px 0' }}>
        <div style={{ fontSize: 12, color: EYESPAY.textMuted, fontWeight: 500 }}>Dépenses · Mai 2026</div>
        <div style={{ fontSize: 38, fontWeight: 800, letterSpacing: -1.4, marginTop: 2 }}>
          129 800 <span style={{ fontSize: 18, opacity: 0.6 }}>XOF</span>
        </div>
        <div style={{ fontSize: 12, color: EYESPAY.rose, fontWeight: 600, marginTop: 2 }}>↘ -8,5% vs avril</div>
      </div>

      {/* Donut */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 18 }}>
        <svg width="220" height="220" viewBox="0 0 200 200">
          <defs>
            <filter id="donutGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <g filter="url(#donutGlow)">
            {arcs.map((a, i) => <path key={i} d={a.d} fill={a.c} opacity="0.92" />)}
          </g>
          <text x="100" y="94" textAnchor="middle" fill={EYESPAY.textMuted} fontSize="11"
            fontFamily="Inter" fontWeight="500">Total mois</text>
          <text x="100" y="116" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="800"
            fontFamily="Inter" letterSpacing="-0.5">129 800</text>
        </svg>
      </div>

      {/* Category chips (horizontal scroll feel) */}
      <div style={{
        marginTop: 6, padding: '0 14px',
        display: 'flex', gap: 8, overflowX: 'auto',
      }}>
        {cats.map((c, i) => (
          <div key={c.name} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
            padding: '12px 14px', borderRadius: 18, minWidth: 88,
            background: i === 0 ? 'rgba(74,222,128,0.10)' : 'rgba(255,255,255,0.04)',
            border: i === 0 ? `1px solid ${EYESPAY.greenBright}55` : '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 12,
              background: `${c.c}25`, color: c.c,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{c.icon}</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 500 }}>{c.name}</div>
            <div style={{ fontSize: 12, fontWeight: 700 }}>{fmt(c.amt)}</div>
          </div>
        ))}
      </div>

      {/* Section header */}
      <div style={{
        padding: '20px 22px 8px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 500, textTransform: 'uppercase', letterSpacing: 1 }}>Catégorie</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: EYESPAY.greenBright }}>Transferts · 55 000</div>
        </div>
        <span style={{ fontSize: 12, color: EYESPAY.textSoft, fontWeight: 600 }}>Tout voir →</span>
      </div>

      {/* Tx list */}
      <div style={{ padding: '0 22px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[
          { who: 'Moussa Traoré', d: 'Hier · 12:30', amt: -30000 },
          { who: 'Awa Bamba', d: 'Hier · 09:00', amt: -25000 },
        ].map((t, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '12px 14px', borderRadius: 18,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          }}>
            <Avatar name={t.who} size={36} ring={EYESPAY.bgDeep} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{t.who}</div>
              <div style={{ fontSize: 11, color: EYESPAY.textMuted }}>{t.d}</div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>-{fmt(Math.abs(t.amt))}</div>
          </div>
        ))}
      </div>

      <GlassDock active={1} />
    </div>
  );
}


// ╔══════════════════════════════════════════════════════════════╗
// ║  V3 · CALENDAR HEATMAP                                       ║
// ║  Calendar grid where each day's circle intensity reflects    ║
// ║  net spending. Tap a day → transactions for that day below.  ║
// ╚══════════════════════════════════════════════════════════════╝
function TxCalendar() {
  // 35 days (5w x 7d) — generate intensities deterministically
  const days = [...Array(35)].map((_, i) => {
    const v = (Math.sin(i * 1.7) + Math.cos(i * 0.5)) * 0.5 + 0.5;
    return Math.max(0, Math.min(1, v - (i < 2 || i > 31 ? 0.5 : 0)));
  });
  const labels = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  const selected = 17; // mardi 19 mai

  return (
    <div style={{
      position: 'relative', width: 390, height: 844, overflow: 'hidden',
      background: '#f5f7f4', fontFamily: 'Inter, system-ui, sans-serif',
      color: '#0a1410',
    }}>

      {/* Header */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '54px 22px 0',
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          background: '#fff', border: '1px solid rgba(0,0,0,0.06)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#0a1410',
        }}>{I.back}</div>
        <span style={{ fontSize: 15, fontWeight: 700 }}>Mai 2026</span>
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          background: '#fff', border: '1px solid rgba(0,0,0,0.06)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{I.filter}</div>
      </div>

      {/* Stats row */}
      <div style={{ padding: '18px 22px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div style={{
          padding: 16, borderRadius: 22,
          background: '#0a1410', color: '#fff',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: -30, right: -30, width: 100, height: 100, borderRadius: '50%',
            background: `radial-gradient(circle, ${EYESPAY.greenBright} 0%, transparent 70%)`,
            opacity: 0.5,
          }} />
          <div style={{ fontSize: 11, opacity: 0.6, fontWeight: 500 }}>Reçu ce mois</div>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.8, marginTop: 4 }}>+128 500</div>
          <div style={{ fontSize: 11, color: EYESPAY.greenLime, marginTop: 4, fontWeight: 600 }}>↗ 12,7%</div>
        </div>
        <div style={{
          padding: 16, borderRadius: 22, background: '#fff', border: '1px solid rgba(0,0,0,0.06)',
        }}>
          <div style={{ fontSize: 11, color: 'rgba(0,0,0,0.55)', fontWeight: 500 }}>Dépensé</div>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.8, marginTop: 4 }}>-86 200</div>
          <div style={{ fontSize: 11, color: EYESPAY.rose, marginTop: 4, fontWeight: 600 }}>↘ -8,5%</div>
        </div>
      </div>

      {/* Calendar */}
      <div style={{
        margin: '16px 22px 0', padding: 18, borderRadius: 24,
        background: '#fff', border: '1px solid rgba(0,0,0,0.05)',
      }}>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4, marginBottom: 6,
        }}>
          {labels.map((l, i) => (
            <div key={i} style={{
              textAlign: 'center', fontSize: 10, fontWeight: 600, color: 'rgba(0,0,0,0.45)',
              textTransform: 'uppercase', letterSpacing: 1,
            }}>{l}</div>
          ))}
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4,
        }}>
          {days.map((v, i) => {
            const dayNum = i - 1; // start offset
            const isSel = i === selected;
            const inMonth = dayNum >= 1 && dayNum <= 31;
            // intensity color
            const bg = !inMonth ? 'transparent'
              : v > 0.7 ? '#0a1410'
                : v > 0.45 ? EYESPAY.greenMid
                  : v > 0.2 ? `${EYESPAY.greenBright}66`
                    : '#f0f4ef';
            const color = !inMonth ? 'rgba(0,0,0,0.25)'
              : v > 0.45 ? '#fff' : '#0a1410';
            return (
              <div key={i} style={{
                aspectRatio: '1', borderRadius: 12,
                background: bg,
                border: isSel ? `2px solid ${EYESPAY.greenBright}` : 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 600, color,
                boxShadow: isSel ? `0 0 0 4px ${EYESPAY.greenBright}33` : 'none',
                position: 'relative',
              }}>
                {inMonth ? dayNum : ''}
                {isSel && (
                  <div style={{
                    position: 'absolute', bottom: 3, width: 4, height: 4, borderRadius: 999,
                    background: '#fff',
                  }} />
                )}
              </div>
            );
          })}
        </div>
        {/* legend */}
        <div style={{
          marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(0,0,0,0.06)',
          display: 'flex', alignItems: 'center', gap: 8, fontSize: 10, color: 'rgba(0,0,0,0.55)',
        }}>
          <span>Moins</span>
          <span style={{ width: 14, height: 14, borderRadius: 4, background: '#f0f4ef' }} />
          <span style={{ width: 14, height: 14, borderRadius: 4, background: `${EYESPAY.greenBright}66` }} />
          <span style={{ width: 14, height: 14, borderRadius: 4, background: EYESPAY.greenMid }} />
          <span style={{ width: 14, height: 14, borderRadius: 4, background: '#0a1410' }} />
          <span>Plus</span>
        </div>
      </div>

      {/* Selected day */}
      <div style={{ padding: '16px 22px 0' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10,
        }}>
          <div>
            <div style={{ fontSize: 11, color: 'rgba(0,0,0,0.55)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: 1 }}>Mardi 19 mai</div>
            <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.6, marginTop: 2 }}>3 transactions · -42 500</div>
          </div>
          <span style={{ fontSize: 12, fontWeight: 600, color: EYESPAY.greenMid }}>Voir tout</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { who: 'Moussa Traoré', d: '12:30', amt: -30000, icon: I.send },
            { who: 'Boutique Akwaba', d: '09:45', amt: -7500, icon: I.shop },
            { who: 'Tontine Famille', d: '08:00', amt: -5000, icon: I.users },
          ].map((t, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px', borderRadius: 18,
              background: '#fff', border: '1px solid rgba(0,0,0,0.05)',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 12,
                background: `${EYESPAY.greenMid}18`, color: EYESPAY.greenMid,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{t.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{t.who}</div>
                <div style={{ fontSize: 11, color: 'rgba(0,0,0,0.50)' }}>{t.d}</div>
              </div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>-{fmt(Math.abs(t.amt))}</div>
            </div>
          ))}
        </div>
      </div>

      {/* light bottom nav */}
      <div style={{
        position: 'absolute', left: '50%', bottom: 18, transform: 'translateX(-50%)',
        display: 'flex', alignItems: 'center', gap: 4, padding: 6,
        background: '#fff',
        border: '1px solid rgba(0,0,0,0.06)',
        borderRadius: 999,
        boxShadow: '0 16px 40px rgba(0,0,0,0.10)',
      }}>
        {[I.home, I.chart, I.card, I.bell].map((ic, i) => (
          <div key={i} style={{
            width: 48, height: 48, borderRadius: 999,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: i === 1 ? '#0a1410' : 'transparent',
            color: i === 1 ? '#fff' : 'rgba(0,0,0,0.5)',
          }}>{ic}</div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { TxChart, TxDonut, TxCalendar });
