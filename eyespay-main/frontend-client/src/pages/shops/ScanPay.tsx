// ScanPay — vrai scanner QR avec caméra (html5-qrcode)
import { Html5Qrcode } from 'html5-qrcode';
import { Keyboard, Phone, Store, X, Zap } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const GREEN = '#4ade80';
const GREEN_MID = '#16a34a';
const BG = '#040806';

function Icon({ d, size = 20, stroke = 1.6, color = 'currentColor' }: {
  d: string; size?: number; stroke?: number; color?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0 }}>
      <path d={d} />
    </svg>
  );
}

type ScanState = 'idle' | 'scanning' | 'error' | 'success';

export default function ScanPay() {
  const navigate = useNavigate();
  const [scanState, setScanState]   = useState<ScanState>('idle');
  const [errorMsg, setErrorMsg]     = useState('');
  const [showManual, setShowManual] = useState(false);
  const [phone, setPhone]           = useState('');
  const [flashOn, setFlashOn]       = useState(false);
  const qrRef = useRef<Html5Qrcode | null>(null);
  const started = useRef(false);

  useEffect(() => {
    startScanner();
    return () => { stopScanner(); };
  }, []);

  async function startScanner() {
    if (started.current) return;
    started.current = true;
    setScanState('scanning');
    try {
      const scanner = new Html5Qrcode('qr-reader');
      qrRef.current = scanner;

      await scanner.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 240, height: 240 } },
        (decodedText) => { handleScan(decodedText); },
        () => { /* scan en cours, on ignore les erreurs passagères */ },
      );
    } catch (err: unknown) {
      started.current = false;
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.toLowerCase().includes('permission') || msg.toLowerCase().includes('denied')) {
        setErrorMsg("Accès caméra refusé. Autorisez l'accès dans les paramètres du navigateur.");
      } else if (msg.toLowerCase().includes('found') || msg.toLowerCase().includes('device')) {
        setErrorMsg("Aucune caméra détectée sur cet appareil.");
      } else {
        setErrorMsg("Impossible de démarrer la caméra.");
      }
      setScanState('error');
    }
  }

  async function stopScanner() {
    if (qrRef.current) {
      try { await qrRef.current.stop(); } catch {/* déjà arrêté */}
      qrRef.current = null;
    }
    started.current = false;
  }

  function handleScan(text: string) {
    // Format attendu : eyespay:<walletId>  ou  eyespay:pay:<walletId>
    setScanState('success');
    stopScanner();

    if (text.startsWith('eyespay:pay:')) {
      const walletId = text.replace('eyespay:pay:', '');
      navigate(`/payment-confirm?wallet=${walletId}`);
      return;
    }
    if (text.startsWith('eyespay:')) {
      const walletId = text.replace('eyespay:', '');
      navigate(`/payment-confirm?wallet=${walletId}`);
      return;
    }
    // QR inconnu — on essaie quand même de naviguer
    navigate(`/payment-confirm?raw=${encodeURIComponent(text)}`);
  }

  async function toggleFlash() {
    if (!qrRef.current) return;
    try {
      const track = (qrRef.current as unknown as { stream?: MediaStream }).stream
        ?.getVideoTracks()[0];
      if (!track) return;
      const capabilities = track.getCapabilities() as { torch?: boolean };
      if (!capabilities.torch) return;
      const newFlash = !flashOn;
      await track.applyConstraints({ advanced: [{ torch: newFlash } as MediaTrackConstraintSet] });
      setFlashOn(newFlash);
    } catch {/* flash non supporté */}
  }

  function handleManualSearch() {
    const cleaned = phone.replace(/[\s\-()+.]/g, '');
    if (cleaned.length < 8) return;
    stopScanner();
    navigate(`/send?phone=${cleaned}`);
  }

  return (
    <div style={{
      position: 'relative', display: 'flex', flexDirection: 'column',
      minHeight: '100%', background: '#000',
      fontFamily: 'Inter, system-ui, sans-serif',
    }}>

      {/* Grain overlay */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1,
        backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.015), rgba(255,255,255,0.015) 12px, transparent 12px, transparent 24px)',
      }} />

      {/* Header */}
      <div style={{
        position: 'relative', zIndex: 10,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '56px 20px 16px',
      }}>
        <button onClick={() => { stopScanner(); navigate(-1); }} style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.12)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', cursor: 'pointer',
        }}>
          <X size={16} strokeWidth={1.5} />
        </button>

        <h2 style={{ fontSize: 15, fontWeight: 700, color: '#fff', margin: 0 }}>
          Scanner pour payer
        </h2>

        <button onClick={toggleFlash} style={{
          width: 36, height: 36, borderRadius: '50%',
          background: flashOn ? 'rgba(250,204,21,0.25)' : 'rgba(0,0,0,0.55)',
          backdropFilter: 'blur(12px)',
          border: flashOn ? '1px solid rgba(250,204,21,0.50)' : '1px solid rgba(255,255,255,0.12)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: flashOn ? '#facc15' : '#fff', cursor: 'pointer',
        }}>
          <Zap size={16} strokeWidth={1.5} />
        </button>
      </div>

      {/* Zone caméra */}
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative',
      }}>

        {/* Élément caméra html5-qrcode — toujours présent dans le DOM */}
        <div id="qr-reader" style={{
          position: 'absolute', inset: 0,
          display: scanState === 'scanning' ? 'block' : 'none',
        }} />

        {/* Overlay viseur par-dessus la caméra */}
        {scanState === 'scanning' && (
          <div style={{ position: 'relative', zIndex: 5, pointerEvents: 'none' }}>
            <div style={{ width: 260, height: 260, position: 'relative' }}>
              {/* Coins */}
              {[
                { top: 0, left: 0, borderTop: `4px solid ${GREEN}`, borderLeft: `4px solid ${GREEN}`, borderRadius: '16px 0 0 0' },
                { top: 0, right: 0, borderTop: `4px solid ${GREEN}`, borderRight: `4px solid ${GREEN}`, borderRadius: '0 16px 0 0' },
                { bottom: 0, left: 0, borderBottom: `4px solid ${GREEN}`, borderLeft: `4px solid ${GREEN}`, borderRadius: '0 0 0 16px' },
                { bottom: 0, right: 0, borderBottom: `4px solid ${GREEN}`, borderRight: `4px solid ${GREEN}`, borderRadius: '0 0 16px 0' },
              ].map((s, i) => (
                <div key={i} style={{ position: 'absolute', width: 28, height: 28, ...s }} />
              ))}
              {/* Ligne scan animée */}
              <div style={{
                position: 'absolute', left: 12, right: 12, height: 2,
                background: `linear-gradient(to right, transparent, ${GREEN}, transparent)`,
                boxShadow: `0 0 16px 4px ${GREEN}66`,
                animation: 'eyp-scan 1.8s ease-in-out infinite',
                top: '10%',
              }} />
              <style>{`
                @keyframes eyp-scan {
                  0%   { top: 10%; opacity: 1; }
                  50%  { top: 88%; opacity: 1; }
                  100% { top: 10%; opacity: 1; }
                }
              `}</style>
            </div>
          </div>
        )}

        {/* Succès */}
        {scanState === 'success' && (
          <div style={{ textAlign: 'center', zIndex: 5 }}>
            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              background: `linear-gradient(135deg, ${GREEN}, ${GREEN_MID})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 16px',
              boxShadow: `0 0 32px ${GREEN}88`,
            }}>
              <Icon d="m5 12 5 5 9-12" size={32} color="#06231a" stroke={2.5} />
            </div>
            <p style={{ color: '#fff', fontSize: 16, fontWeight: 700, margin: 0 }}>QR Code détecté !</p>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12, marginTop: 6 }}>Redirection…</p>
          </div>
        )}

        {/* Erreur */}
        {scanState === 'error' && (
          <div style={{
            textAlign: 'center', zIndex: 5, padding: '0 32px',
          }}>
            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              background: 'rgba(251,113,133,0.15)', border: '1px solid rgba(251,113,133,0.30)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 16px',
            }}>
              <Icon d="M18 6 6 18M6 6l12 12" size={32} color="#fb7185" stroke={2} />
            </div>
            <p style={{ color: '#fb7185', fontSize: 14, fontWeight: 700, margin: '0 0 8px' }}>Caméra inaccessible</p>
            <p style={{ color: 'rgba(255,255,255,0.50)', fontSize: 12, margin: '0 0 20px', lineHeight: 1.5 }}>{errorMsg}</p>
            <button onClick={() => { started.current = false; setScanState('idle'); startScanner(); }} style={{
              padding: '10px 24px', borderRadius: 999,
              background: `${GREEN}22`, border: `1px solid ${GREEN}44`,
              color: GREEN, fontSize: 13, fontWeight: 700, cursor: 'pointer',
            }}>Réessayer</button>
          </div>
        )}

        {/* Idle (avant démarrage) */}
        {scanState === 'idle' && (
          <div style={{ textAlign: 'center', zIndex: 5 }}>
            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              background: 'rgba(255,255,255,0.06)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 16px',
            }}>
              <Icon d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z" size={28} color="rgba(255,255,255,0.5)" />
            </div>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, margin: 0 }}>Démarrage de la caméra…</p>
          </div>
        )}
      </div>

      {/* Bas de page */}
      <div style={{ position: 'relative', zIndex: 10, padding: '16px 20px 40px' }}>

        {/* Saisie manuelle */}
        {showManual && (
          <div style={{
            marginBottom: 12, padding: 14, borderRadius: 20,
            background: 'rgba(10,14,10,0.95)', backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.10)',
          }}>
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.50)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.6 }}>
              Numéro de téléphone EyesPay
            </p>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="07 00 00 00 00"
                inputMode="tel"
                autoFocus
                onKeyDown={(e) => { if (e.key === 'Enter') handleManualSearch(); }}
                style={{
                  flex: 1, padding: '10px 14px', borderRadius: 12,
                  background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)',
                  color: '#fff', fontSize: 14, outline: 'none',
                }}
              />
              <button
                onClick={handleManualSearch}
                disabled={phone.replace(/\D/g, '').length < 8}
                style={{
                  padding: '0 16px', borderRadius: 12,
                  background: phone.replace(/\D/g, '').length >= 8 ? `linear-gradient(135deg,${GREEN},${GREEN_MID})` : 'rgba(255,255,255,0.07)',
                  color: phone.replace(/\D/g, '').length >= 8 ? '#06231a' : 'rgba(255,255,255,0.3)',
                  fontSize: 13, fontWeight: 700, border: 'none', cursor: 'pointer',
                }}
              >OK</button>
            </div>
          </div>
        )}

        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.45)', fontSize: 13, marginBottom: 14 }}>
          Pointez votre caméra sur un QR Code EyesPay
        </p>

        {/* Alternatives */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
          {[
            { icon: <Keyboard size={20} strokeWidth={1.5} />, label: 'Manuel', action: () => setShowManual((m) => !m) },
            { icon: <Phone size={20} strokeWidth={1.5} />, label: 'Numéro', action: () => { stopScanner(); navigate('/send'); } },
            { icon: <Store size={20} strokeWidth={1.5} />, label: 'Boutiques', action: () => { stopScanner(); navigate('/shops'); } },
          ].map((btn, i) => (
            <button key={i} onClick={btn.action} style={{
              padding: '12px 0', borderRadius: 18,
              background: 'rgba(20,35,28,0.80)', backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.09)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
              color: 'rgba(255,255,255,0.75)', cursor: 'pointer',
            }}>
              {btn.icon}
              <span style={{ fontSize: 10, fontWeight: 600 }}>{btn.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
