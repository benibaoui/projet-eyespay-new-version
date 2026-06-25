import React, { useState, useEffect, useRef } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { EYESPAY } from '../../shared/index.jsx'

const PORTS = ['5173', '5174', '3000', '8080']

const LOGO_SVG = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#06231a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" />
    <path d="M9 9h.01M15 9h.01M9 15s1 2 3 2 3-2 3-2" />
  </svg>
)

function detectNetworkIPs(onFound) {
  try {
    const pc = new RTCPeerConnection({ iceServers: [] })
    const ips = new Set()
    pc.createDataChannel('')
    pc.createOffer().then(offer => pc.setLocalDescription(offer))
    pc.onicecandidate = (e) => {
      if (!e.candidate) { pc.close(); onFound([...ips]); return }
      const m = /([0-9]{1,3}(?:\.[0-9]{1,3}){3})/.exec(e.candidate.candidate)
      if (m && !m[1].startsWith('127.') && !m[1].startsWith('169.254.') && !m[1].startsWith('172.')) ips.add(m[1])
    }
    setTimeout(() => { pc.close(); onFound([...ips]) }, 2500)
  } catch { onFound([]) }
}

function clean(raw) {
  raw = (raw || '').trim().replace(/\/$/, '')
  if (raw && !raw.startsWith('http')) raw = 'http://' + raw
  return raw
}

function getPortFromUrl(u) {
  try { return new URL(u).port } catch { return '' }
}

export default function QrPreview() {
  const [port, setPort]       = useState(() => localStorage.getItem('eyespay_preview_port') || '5173')
  const [url, setUrl]         = useState('')
  const [inputVal, setInput]  = useState('')
  const [detectedIPs, setIPs] = useState([])
  const autoApplied           = useRef(false)

  function applyUrl(raw) {
    const u = clean(raw)
    if (!u) return
    setUrl(u)
    setInput(u)
    localStorage.setItem('eyespay_preview_url', u)
    try {
      const parsed = new URL(u)
      if (parsed.port && PORTS.includes(parsed.port)) {
        setPort(parsed.port)
        localStorage.setItem('eyespay_preview_port', parsed.port)
      }
    } catch {}
  }

  function changePort(p) {
    setPort(p)
    localStorage.setItem('eyespay_preview_port', p)
    setUrl(prev => {
      try {
        const u = new URL(prev)
        u.port = p
        const next = u.toString().replace(/\/$/, '')
        setInput(next)
        localStorage.setItem('eyespay_preview_url', next)
        return next
      } catch {
        const fallback = `http://192.168.1.1:${p}`
        setInput(fallback)
        localStorage.setItem('eyespay_preview_url', fallback)
        return fallback
      }
    })
  }

  useEffect(() => {
    const savedPort = localStorage.getItem('eyespay_preview_port') || '5173'

    detectNetworkIPs(ips => {
      setIPs(ips)
      if (autoApplied.current) return
      autoApplied.current = true

      // Préférer les IPs LAN réelles (exclure VirtualBox 192.168.56.x, WSL 172.x.x.x, VMware 192.168.x.x >50)
      const realIPs = ips.filter(ip =>
        !ip.startsWith('172.') &&
        !ip.startsWith('192.168.56.') &&
        !ip.startsWith('192.168.99.')
      )
      const bestIP = realIPs[0] || ips[0]

      if (bestIP) {
        // IP détectée — ignorer localStorage périmé, toujours utiliser l'IP réelle
        applyUrl(`http://${bestIP}:${savedPort}`)
      } else {
        // Aucune IP détectée — utiliser localStorage ou window.location
        const saved = localStorage.getItem('eyespay_preview_url') || ''
        if (saved) {
          applyUrl(saved)
        } else {
          const { hostname, protocol } = window.location
          if (hostname && hostname !== 'localhost' && hostname !== '127.0.0.1') {
            applyUrl(`${protocol}//${hostname}:${savedPort}`)
          }
        }
      }
    })
  }, []) // eslint-disable-line

  const copy = () => { try { navigator.clipboard.writeText(url) } catch {} }

  return (
    <div style={{
      minHeight: '100%',
      background: `
        radial-gradient(60% 50% at 30% 0%, rgba(74,222,128,0.14) 0%, transparent 70%),
        radial-gradient(50% 40% at 80% 100%, rgba(22,163,74,0.10) 0%, transparent 70%),
        ${EYESPAY.bgDeep}
      `,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '24px 16px',
      fontFamily: 'Inter, system-ui, sans-serif', color: '#fff',
    }}>
      <div style={{
        width: '100%', maxWidth: 360,
        background: 'rgba(10,20,16,0.80)',
        border: '1px solid rgba(255,255,255,0.09)',
        borderRadius: 28, padding: '32px 16px 28px',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 32px 80px rgba(0,0,0,0.70), 0 0 0 1px rgba(255,255,255,0.04) inset, 0 1px 0 rgba(255,255,255,0.09) inset',
      }}>

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 6 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: `linear-gradient(135deg, ${EYESPAY.greenBright}, ${EYESPAY.greenMid})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 6px 18px rgba(74,222,128,0.40)',
          }}>{LOGO_SVG}</div>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.6 }}>
            Eyes<span style={{ color: EYESPAY.greenBright }}>Pay</span>
          </div>
        </div>
        <div style={{
          textAlign: 'center', fontSize: 14, color: EYESPAY.textMuted,
          marginBottom: 28, fontWeight: 500, textTransform: 'uppercase', letterSpacing: 0.8,
        }}>
          Preview mobile — même Wi-Fi requis
        </div>

        {/* QR */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
          <div style={{
            position: 'relative', background: '#fff', padding: 18, borderRadius: 24,
            boxShadow: '0 0 0 1px rgba(255,255,255,0.10), 0 20px 48px rgba(0,0,0,0.60), 0 0 40px rgba(74,222,128,0.20)',
          }}>
            <Corner pos="tl" /><Corner pos="tr" /><Corner pos="bl" /><Corner pos="br" />

            {url
              ? <QRCodeSVG value={url} size={220} fgColor={EYESPAY.bgDeep} bgColor="#ffffff" level="H" />
              : <div style={{ width: 220, height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Spinner /></div>
            }

            {/* Logo centré */}
            <div style={{
              position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
              width: 40, height: 40, borderRadius: 10,
              background: `linear-gradient(135deg, ${EYESPAY.greenBright}, ${EYESPAY.greenMid})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '3px solid #fff', boxShadow: '0 4px 12px rgba(74,222,128,0.55)',
              pointerEvents: 'none',
            }}>{LOGO_SVG}</div>

            <ScanLine />
          </div>
        </div>

        {/* URL affichée */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '10px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
          marginBottom: 8, cursor: 'pointer',
        }} onClick={copy}>
          <PulseDot />
          <span style={{
            flex: 1, fontFamily: 'JetBrains Mono, monospace',
            fontSize: 14, fontWeight: 500, color: EYESPAY.greenBright, wordBreak: 'break-all',
          }}>{url || 'Détection…'}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
        </div>
        <div style={{ fontSize: 10, color: EYESPAY.textDim, textAlign: 'center', marginBottom: 16 }}>
          Appuie pour copier
        </div>

        <Divider />

        {/* IPs LAN détectées */}
        {detectedIPs.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <SectionLabel>Adresses réseau disponibles</SectionLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {detectedIPs.map(ip => {
                const ipUrl = `http://${ip}:${port}`
                const active = url.includes(ip)
                return (
                  <button key={ip} onClick={() => applyUrl(ipUrl)} style={{
                    padding: '8px 12px', borderRadius: 10,
                    background: active ? 'rgba(74,222,128,0.12)' : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${active ? 'rgba(74,222,128,0.40)' : 'rgba(255,255,255,0.07)'}`,
                    color: active ? EYESPAY.greenBright : EYESPAY.textSoft,
                    fontFamily: 'JetBrains Mono, monospace', fontSize: 14,
                    cursor: 'pointer', textAlign: 'left',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8,
                  }}>
                    <span>{ipUrl}</span>
                    <span style={{
                      fontSize: 9, padding: '2px 6px', borderRadius: 999,
                      background: 'rgba(74,222,128,0.15)', color: EYESPAY.greenBright,
                      fontWeight: 700, fontFamily: 'Inter, sans-serif',
                    }}>LAN</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Port */}
        <SectionLabel>Port du serveur</SectionLabel>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
          {PORTS.map(p => (
            <button key={p} onClick={() => changePort(p)} style={{
              padding: '4px 10px', borderRadius: 999,
              fontSize: 14, fontWeight: 700, cursor: 'pointer',
              border: `1px solid ${p === port ? 'rgba(74,222,128,0.60)' : 'rgba(255,255,255,0.10)'}`,
              background: p === port ? 'rgba(74,222,128,0.14)' : 'rgba(255,255,255,0.04)',
              color: p === port ? EYESPAY.greenBright : EYESPAY.textSoft,
              fontFamily: 'JetBrains Mono, monospace',
            }}>:{p}</button>
          ))}
        </div>

        {/* URL manuelle */}
        <SectionLabel>URL personnalisée</SectionLabel>
        <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
          <input
            value={inputVal}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && applyUrl(inputVal)}
            placeholder="http://192.168.x.x:5173"
            spellCheck={false} autoComplete="off"
            style={{
              flex: 1, padding: '9px 12px', borderRadius: 12,
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
              color: '#fff', fontFamily: 'JetBrains Mono, monospace', fontSize: 14, outline: 'none',
            }}
          />
          <button onClick={() => applyUrl(inputVal)} style={{
            padding: '0 14px', borderRadius: 12,
            background: `linear-gradient(135deg, ${EYESPAY.greenBright}, ${EYESPAY.greenMid})`,
            color: '#06231a', fontSize: 14, fontWeight: 800, border: 'none', cursor: 'pointer',
          }}>OK</button>
        </div>

        <Divider />

        {/* Hint */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '10px 12px', borderRadius: 12,
          background: 'rgba(74,222,128,0.06)', border: '1px solid rgba(74,222,128,0.15)',
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: 8, background: 'rgba(74,222,128,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={EYESPAY.greenBright} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01" />
            </svg>
          </div>
          <div style={{ fontSize: 14, color: EYESPAY.textSoft, lineHeight: 1.5 }}>
            Ton téléphone et ce PC doivent être sur <strong style={{ color: '#fff' }}>le même Wi-Fi</strong>.<br />
            Scanne le QR avec l'appareil photo ou l'app EyesPay.
          </div>
        </div>

        <div style={{ height: 'calc(100px + env(safe-area-inset-bottom, 0px))' }} />
      </div>
    </div>
  )
}

// ── Sous-composants ────────────────────────────────────────────

function Corner({ pos }) {
  const top  = pos[0] === 't'
  const left = pos[1] === 'l'
  return (
    <div style={{
      position: 'absolute', width: 22, height: 22,
      top:    top  ? 7 : undefined, bottom: !top  ? 7 : undefined,
      left:   left ? 7 : undefined, right:  !left ? 7 : undefined,
      borderTop:    top  ? `3px solid ${EYESPAY.greenBright}` : undefined,
      borderBottom: !top ? `3px solid ${EYESPAY.greenBright}` : undefined,
      borderLeft:   left ? `3px solid ${EYESPAY.greenBright}` : undefined,
      borderRight:  !left ? `3px solid ${EYESPAY.greenBright}` : undefined,
      borderRadius: top
        ? (left ? '10px 0 0 0' : '0 10px 0 0')
        : (left ? '0 0 0 10px' : '0 0 10px 0'),
    }} />
  )
}

function ScanLine() {
  return (
    <>
      <style>{`
        @keyframes eyp-scan {
          0%   { top: 18px; opacity: 0; }
          5%   { opacity: 1; }
          50%  { top: calc(100% - 20px); opacity: 1; }
          95%  { opacity: 1; }
          100% { top: 18px; opacity: 0; }
        }
      `}</style>
      <div style={{
        position: 'absolute', left: 18, right: 18, height: 2, top: 18,
        background: `linear-gradient(to right, transparent, ${EYESPAY.greenBright}, transparent)`,
        boxShadow: '0 0 10px 3px rgba(74,222,128,0.55)',
        borderRadius: 999, pointerEvents: 'none',
        animation: 'eyp-scan 2.4s ease-in-out infinite',
      }} />
    </>
  )
}

function PulseDot() {
  return (
    <>
      <style>{`@keyframes eyp-pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
      <div style={{
        width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
        background: EYESPAY.greenBright, boxShadow: `0 0 8px ${EYESPAY.greenBright}`,
        animation: 'eyp-pulse 2s ease-in-out infinite',
      }} />
    </>
  )
}

function Spinner() {
  return (
    <>
      <style>{`@keyframes eyp-spin { to{transform:rotate(360deg)} }`}</style>
      <div style={{
        width: 32, height: 32, borderRadius: '50%',
        border: '2px solid rgba(74,222,128,0.20)', borderTopColor: EYESPAY.greenBright,
        animation: 'eyp-spin 0.7s linear infinite',
      }} />
    </>
  )
}

function Divider() {
  return <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', margin: '18px 0' }} />
}

function SectionLabel({ children }) {
  return (
    <div style={{
      fontSize: 10, color: EYESPAY.textDim, fontWeight: 700,
      textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6,
    }}>{children}</div>
  )
}
