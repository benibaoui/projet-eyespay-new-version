// Eyespay — Create new tontine (multi-step composer)
// Monochrome green direction — minimal color noise.
// 4 steps in a vertical scroll: Identité · Cotisation · Membres · Règles.

function NewTontine({ accent, onBack }) {
  const [name, setName] = React.useState('Famille Kouamé');
  const [emoji, setEmoji] = React.useState('👨‍👩‍👧‍👦');
  const [cotis, setCotis] = React.useState('25000');
  const [freq, setFreq] = React.useState('monthly');
  const [size, setSize] = React.useState(8);
  const [order, setOrder] = React.useState('random');
  const [escrow, setEscrow] = React.useState(true);
  const [autoDebit, setAutoDebit] = React.useState(false);
  const [late, setLate] = React.useState('warning');

  const num = parseInt(cotis) || 0;
  const pot = num * size;
  const EMOJIS = ['👨‍👩‍👧‍👦', '💼', '🏘️', '🎓', '🚗', '🛒', '✈️', '🎉'];
  const QUICK_COTIS = [5000, 10000, 25000, 50000, 100000];

  return (
    <div style={{
      width: '100%', height: '100%', overflow: 'auto', position: 'relative',
      background: EYESPAY.bgDeep, color: EYESPAY.text,
    }}>
      {/* Header (compact, monochrome) */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 6,
        background: 'rgba(10, 26, 19, 0.92)',
        backdropFilter: 'blur(20px) saturate(160%)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{
          padding: '54px 14px 12px',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div onClick={onBack} style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', cursor: 'pointer',
          }}>{I.back}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
              Étape 1 sur 4
            </div>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#fff' }}>Nouvelle tontine</div>
          </div>
          <span style={{
            padding: '5px 11px', borderRadius: 999,
            background: `${accent}1a`, color: accent,
            fontSize: 10, fontWeight: 800,
          }}>Brouillon</span>
        </div>
        {/* Progress bar */}
        <div style={{
          height: 3, background: 'rgba(255,255,255,0.06)',
        }}>
          <div style={{
            width: '25%', height: '100%',
            background: `linear-gradient(90deg, ${accent}, ${EYESPAY.greenLime})`,
            boxShadow: `0 0 6px ${accent}66`,
            transition: 'width 0.3s',
          }} />
        </div>
      </div>

      {/* ── Step 1 · Identité ─────────────────────────────────────── */}
      <SectionBlock n={1} title="Identité" subtitle="Donne un nom et une identité à ta tontine" accent={accent}>
        {/* Big preview card */}
        <div style={{
          marginBottom: 14, padding: 16, borderRadius: 20,
          background: `linear-gradient(135deg, ${accent}1a, rgba(74,222,128,0.04))`,
          border: `1px solid ${accent}40`,
          display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <div style={{
            width: 60, height: 60, borderRadius: 18,
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 32, lineHeight: 1, flexShrink: 0,
          }}>{emoji}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 11, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.6 }}>
              Aperçu
            </div>
            <div style={{ fontSize: 17, fontWeight: 800, color: '#fff', letterSpacing: -0.4, marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {name || 'Sans nom'}
            </div>
          </div>
        </div>

        {/* Name field */}
        <Field label="Nom de la tontine">
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Ex. Famille, Bureau, Voyage…"
            maxLength={32}
            style={{
              width: '100%', background: 'transparent', border: 0, outline: 'none',
              color: '#fff', fontSize: 14, fontWeight: 600, fontFamily: 'Inter',
            }}
          />
        </Field>

        {/* Emoji picker */}
        <div style={{ marginTop: 14 }}>
          <Label>Symbole</Label>
          <div className="h-scroll" style={{
            display: 'flex', gap: 8, overflowX: 'auto',
            marginLeft: -16, marginRight: -16, paddingLeft: 16, paddingRight: 16,
          }}>
            {EMOJIS.map(e => (
              <div key={e}
                onClick={() => setEmoji(e)}
                style={{
                  flexShrink: 0, width: 52, height: 52, borderRadius: 16,
                  background: emoji === e ? `${accent}22` : 'rgba(255,255,255,0.04)',
                  border: emoji === e ? `1.5px solid ${accent}` : '1px solid rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 26, cursor: 'pointer',
                  boxShadow: emoji === e ? `0 4px 12px ${accent}33` : 'none',
                }}>{e}</div>
            ))}
            <div style={{
              flexShrink: 0, width: 52, height: 52, borderRadius: 16,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: EYESPAY.textMuted, cursor: 'pointer',
            }}>
              <Icon d="M12 5v14M5 12h14" size={14} />
            </div>
          </div>
        </div>
      </SectionBlock>

      {/* ── Step 2 · Cotisation ───────────────────────────────────── */}
      <SectionBlock n={2} title="Cotisation" subtitle="Combien chaque membre verse, et à quelle fréquence" accent={accent}>
        {/* Big amount input */}
        <div style={{
          padding: '18px 18px 14px', borderRadius: 20,
          background: 'rgba(255,255,255,0.04)', border: `1px solid ${accent}33`,
          textAlign: 'center', position: 'relative',
        }}>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Montant par membre
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 6, marginTop: 6, whiteSpace: 'nowrap' }}>
            <span style={{
              fontSize: 38, fontWeight: 800, color: '#fff', letterSpacing: -1.4, lineHeight: 1, whiteSpace: 'nowrap',
            }}>{num.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')}</span>
            <span style={{ fontSize: 14, color: EYESPAY.textSoft, fontWeight: 700 }}>XOF</span>
          </div>
          <div style={{
            marginTop: 8, fontSize: 11, color: accent, fontWeight: 600, whiteSpace: 'nowrap',
          }}>
            par {freq === 'monthly' ? 'mois' : freq === 'weekly' ? 'semaine' : '2 semaines'}
          </div>
        </div>

        {/* Quick chips */}
        <div className="h-scroll" style={{
          marginTop: 12, display: 'flex', gap: 6, overflowX: 'auto',
          marginLeft: -16, marginRight: -16, paddingLeft: 16, paddingRight: 16,
        }}>
          {QUICK_COTIS.map(q => (
            <div key={q}
              onClick={() => setCotis(String(q))}
              style={{
                flexShrink: 0, padding: '7px 13px', borderRadius: 999,
                background: num === q ? `${accent}22` : 'rgba(255,255,255,0.04)',
                border: num === q ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.08)',
                color: num === q ? '#fff' : EYESPAY.textSoft,
                fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap',
                cursor: 'pointer',
              }}>
              {q.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')}
            </div>
          ))}
        </div>

        {/* Frequency segmented */}
        <div style={{ marginTop: 14 }}>
          <Label>Fréquence</Label>
          <div style={{
            display: 'flex', padding: 4, borderRadius: 14,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          }}>
            {[
              { id: 'weekly', l: 'Semaine' },
              { id: 'biweekly', l: '2 sem.' },
              { id: 'monthly', l: 'Mois' },
            ].map(f => (
              <div key={f.id}
                onClick={() => setFreq(f.id)}
                style={{
                  flex: 1, padding: '8px 0', borderRadius: 10,
                  background: freq === f.id ? `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})` : 'transparent',
                  color: freq === f.id ? '#06231a' : EYESPAY.textSoft,
                  textAlign: 'center', cursor: 'pointer',
                  fontSize: 11, fontWeight: 800, whiteSpace: 'nowrap',
                  boxShadow: freq === f.id ? `0 4px 10px ${accent}44` : 'none',
                }}>{f.l}</div>
            ))}
          </div>
        </div>

        {/* Size stepper */}
        <div style={{ marginTop: 14 }}>
          <Label>Nombre de membres</Label>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 14,
            padding: '12px 14px', borderRadius: 14,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div
              onClick={() => setSize(s => Math.max(3, s - 1))}
              style={{
                width: 36, height: 36, borderRadius: '50%',
                background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', cursor: 'pointer', flexShrink: 0,
              }}>
              <Icon d="M5 12h14" size={14} stroke={2.5} />
            </div>
            <div style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: -0.5, lineHeight: 1 }}>
                {size}
              </div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 2 }}>
                {size === 1 ? 'membre' : 'membres'}
              </div>
            </div>
            <div
              onClick={() => setSize(s => Math.min(20, s + 1))}
              style={{
                width: 36, height: 36, borderRadius: '50%',
                background: accent, color: '#06231a',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', flexShrink: 0,
              }}>
              <Icon d="M12 5v14M5 12h14" size={14} stroke={2.5} />
            </div>
          </div>
        </div>

        {/* Pot recap */}
        <div style={{
          marginTop: 14, padding: '12px 14px', borderRadius: 14,
          background: `${accent}10`, border: `1px solid ${accent}33`,
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: accent, color: '#06231a',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>{I.sparkle}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
              Cagnotte par cycle
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginTop: 1, whiteSpace: 'nowrap' }}>
              {pot.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')} XOF
            </div>
          </div>
          <div style={{ fontSize: 10, color: EYESPAY.textSoft, fontWeight: 600, whiteSpace: 'nowrap', textAlign: 'right' }}>
            Durée : {size} {freq === 'monthly' ? 'mois' : freq === 'weekly' ? 'sem.' : 'quinz.'}
          </div>
        </div>
      </SectionBlock>

      {/* ── Step 3 · Membres ──────────────────────────────────────── */}
      <SectionBlock n={3} title="Membres" subtitle={`Invite ${size - 1} personnes (toi compris : ${size})`} accent={accent}>
        {/* Search bar */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '12px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: `1px solid ${accent}33`,
        }}>
          <span style={{ color: accent }}>{I.search}</span>
          <input
            placeholder="Nom, téléphone, contact Eyespay…"
            style={{
              flex: 1, background: 'transparent', border: 0, outline: 'none',
              color: '#fff', fontSize: 13, fontFamily: 'Inter',
            }}
          />
          <div style={{
            width: 28, height: 28, borderRadius: 9,
            background: `${accent}1f`, color: accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>{I.qr}</div>
        </div>

        {/* Selected members chips */}
        <div style={{ marginTop: 12 }}>
          <Label>Sélectionnés · {3}/<span style={{ color: accent }}>{size}</span></Label>
          <div className="h-scroll" style={{
            display: 'flex', gap: 8, overflowX: 'auto',
            marginLeft: -16, marginRight: -16, paddingLeft: 16, paddingRight: 16,
          }}>
            {/* You (always first) */}
            <div style={{
              flexShrink: 0, display: 'flex', alignItems: 'center', gap: 6,
              padding: '4px 10px 4px 4px', borderRadius: 999,
              background: `${accent}26`, border: `1px solid ${accent}55`,
            }}>
              <Avatar name="Nick Ohmy" size={24} ring={EYESPAY.bgDeep} />
              <span style={{ fontSize: 11, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap' }}>Toi</span>
              <span style={{
                padding: '1px 5px', borderRadius: 999,
                background: accent, color: '#06231a',
                fontSize: 8, fontWeight: 800,
              }}>ADMIN</span>
            </div>
            {['Adjoua Kouamé', 'Moussa Traoré'].map(n => (
              <div key={n} style={{
                flexShrink: 0, display: 'flex', alignItems: 'center', gap: 6,
                padding: '4px 8px 4px 4px', borderRadius: 999,
                background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
              }}>
                <Avatar name={n} size={24} ring={EYESPAY.bgDeep} />
                <span style={{ fontSize: 11, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap' }}>{n.split(' ')[0]}</span>
                <div style={{
                  width: 18, height: 18, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: EYESPAY.textSoft, cursor: 'pointer',
                }}>
                  <Icon d="M6 6 18 18M18 6 6 18" size={9} />
                </div>
              </div>
            ))}
            {/* Empty slots */}
            {Array.from({ length: size - 3 }, (_, i) => (
              <div key={`s${i}`} style={{
                flexShrink: 0, width: 64, height: 32, borderRadius: 999,
                background: 'rgba(255,255,255,0.025)',
                border: '1.5px dashed rgba(255,255,255,0.10)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: EYESPAY.textDim, fontSize: 11, fontWeight: 700,
              }}>?</div>
            ))}
          </div>
        </div>

        {/* Suggested contacts */}
        <div style={{ marginTop: 14 }}>
          <Label>Suggérés</Label>
          <div style={{
            borderRadius: 14, overflow: 'hidden',
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          }}>
            {[
              { n: 'Awa Bamba', sub: 'Eyespay · 6 paiements partagés', added: false },
              { n: 'Yao N\'Guessan', sub: 'Eyespay · +225 05 12 34 56', added: false },
              { n: 'Fatou Diallo', sub: 'Eyespay · Tontine famille', added: false },
              { n: 'Bilal Coulibaly', sub: '+225 07 99 88 77 66', added: false },
            ].map((c, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '11px 14px',
                borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.04)',
              }}>
                <Avatar name={c.n} size={32} ring={EYESPAY.bgDeep} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.n}</div>
                  <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.sub}</div>
                </div>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: `${accent}1a`, border: `1px solid ${accent}55`,
                  color: accent,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, cursor: 'pointer',
                }}>
                  <Icon d="M12 5v14M5 12h14" size={12} stroke={2.5} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order */}
        <div style={{ marginTop: 14 }}>
          <Label>Ordre des bénéficiaires</Label>
          <div style={{
            display: 'flex', padding: 4, borderRadius: 14,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          }}>
            {[
              { id: 'random', l: 'Tirage' },
              { id: 'inscription', l: 'Inscription' },
              { id: 'manual', l: 'Manuel' },
            ].map(o => (
              <div key={o.id}
                onClick={() => setOrder(o.id)}
                style={{
                  flex: 1, padding: '8px 0', borderRadius: 10,
                  background: order === o.id ? `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})` : 'transparent',
                  color: order === o.id ? '#06231a' : EYESPAY.textSoft,
                  textAlign: 'center', cursor: 'pointer',
                  fontSize: 11, fontWeight: 800,
                  boxShadow: order === o.id ? `0 4px 10px ${accent}44` : 'none',
                }}>{o.l}</div>
            ))}
          </div>
        </div>
      </SectionBlock>

      {/* ── Step 4 · Règles ──────────────────────────────────────── */}
      <SectionBlock n={4} title="Règles" subtitle="Sécurité, retards, automatismes" accent={accent}>
        <ToggleRow
          icon={<Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" size={14} />}
          label="Séquestre Eyespay"
          sub="Les fonds sont bloqués jusqu'au versement"
          value={escrow}
          onChange={setEscrow}
          accent={accent}
        />
        <ToggleRow
          icon={<Icon d="M3 12h4l3-9 4 18 3-9h4" size={14} />}
          label="Prélèvement automatique"
          sub="Débite la cotisation à la date prévue"
          value={autoDebit}
          onChange={setAutoDebit}
          accent={accent}
        />

        {/* Late penalty selector */}
        <div style={{ marginTop: 4 }}>
          <Label>En cas de retard</Label>
          <div style={{
            display: 'flex', flexDirection: 'column', gap: 6,
          }}>
            {[
              { id: 'warning', l: 'Avertissement', sub: 'Notification au membre' },
              { id: 'penalty', l: 'Pénalité 5%', sub: 'Ajoutée au pot' },
              { id: 'kick', l: 'Exclusion', sub: 'Après 2 retards' },
            ].map(o => (
              <div key={o.id}
                onClick={() => setLate(o.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '11px 14px', borderRadius: 14,
                  background: late === o.id ? `${accent}10` : 'rgba(255,255,255,0.04)',
                  border: late === o.id ? `1px solid ${accent}55` : '1px solid rgba(255,255,255,0.06)',
                  cursor: 'pointer',
                }}>
                <div style={{
                  width: 18, height: 18, borderRadius: '50%',
                  background: late === o.id ? accent : 'transparent',
                  border: late === o.id ? 'none' : '1.5px solid rgba(255,255,255,0.20)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#06231a', flexShrink: 0,
                }}>
                  {late === o.id && <Icon d="m5 12 5 5 9-12" size={9} stroke={3} />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{o.l}</div>
                  <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{o.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Convention */}
        <div style={{
          marginTop: 14, padding: '12px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: `${accent}1f`, color: accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <Icon d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 13h6M9 17h4" size={14} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>Convention de tontine</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>
              Document légal · signé par chaque membre
            </div>
          </div>
          <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
        </div>
      </SectionBlock>

      {/* Final recap */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{
          padding: '16px 18px', borderRadius: 22,
          background: `linear-gradient(135deg, ${accent}10, rgba(74,222,128,0.02))`,
          border: `1px solid ${accent}40`,
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: -40, right: -40, width: 120, height: 120, borderRadius: '50%',
            background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
          }} />
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 50, height: 50, borderRadius: 16,
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 26, lineHeight: 1, flexShrink: 0,
            }}>{emoji}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 10, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.6 }}>
                Récapitulatif
              </div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginTop: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 2, whiteSpace: 'nowrap' }}>
                {num.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')} XOF × {size} = {pot.toLocaleString('fr-FR').replace(/\u202f/g, '\u00A0')} XOF / cycle
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: '0 16px 30px', display: 'flex', gap: 8 }}>
        <div style={{
          flex: 1, padding: '14px 0', borderRadius: 999,
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
          textAlign: 'center', fontSize: 13, fontWeight: 700, color: '#fff',
          cursor: 'pointer',
        }}>Enregistrer brouillon</div>
        <div style={{
          flex: 1.4, padding: '14px 0', borderRadius: 999,
          background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          boxShadow: `0 10px 24px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.3)`,
          textAlign: 'center', fontSize: 13, fontWeight: 800, color: '#06231a',
          letterSpacing: 0.3, whiteSpace: 'nowrap', cursor: 'pointer',
        }}>Créer la tontine</div>
      </div>
    </div>
  );
}

// ── Helpers ──────────────────────────────────────────────────
function SectionBlock({ n, title, subtitle, children, accent }) {
  return (
    <div style={{ padding: '22px 16px 8px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 14 }}>
        <div style={{
          width: 26, height: 26, borderRadius: '50%',
          background: 'rgba(255,255,255,0.04)', border: `1px solid ${accent}55`,
          color: accent,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11, fontWeight: 800, flexShrink: 0,
        }}>{n}</div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>{title}</div>
          {subtitle && <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 1, lineHeight: 1.4 }}>{subtitle}</div>}
        </div>
      </div>
      {children}
    </div>
  );
}

function Label({ children }) {
  return (
    <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 8 }}>
      {children}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <Label>{label}</Label>
      <div style={{
        padding: '12px 14px', borderRadius: 14,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
      }}>{children}</div>
    </div>
  );
}

function ToggleRow({ icon, label, sub, value, onChange, accent }) {
  return (
    <div
      onClick={() => onChange(!value)}
      style={{
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '12px 14px', borderRadius: 14,
        background: value ? `${accent}10` : 'rgba(255,255,255,0.04)',
        border: value ? `1px solid ${accent}40` : '1px solid rgba(255,255,255,0.06)',
        marginBottom: 8, cursor: 'pointer',
      }}>
      <div style={{
        width: 32, height: 32, borderRadius: 10,
        background: value ? `${accent}26` : 'rgba(255,255,255,0.06)',
        color: value ? accent : EYESPAY.textSoft,
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>{icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{label}</div>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{sub}</div>
      </div>
      <div style={{
        width: 38, height: 22, borderRadius: 999, position: 'relative',
        background: value ? accent : 'rgba(255,255,255,0.10)',
        transition: 'background 0.2s',
        flexShrink: 0,
      }}>
        <div style={{
          position: 'absolute', top: 2, left: value ? 18 : 2,
          width: 18, height: 18, borderRadius: '50%',
          background: '#fff',
          transition: 'left 0.2s',
          boxShadow: '0 2px 4px rgba(0,0,0,0.25)',
        }} />
      </div>
    </div>
  );
}

Object.assign(window, { NewTontine });
