import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Image, Keyboard, QrCode, Loader2, AlertCircle } from 'lucide-react';
import jsQR from 'jsqr';

const lime = '#a3e635';

function decodeQRFromFile(file: File): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) { resolve(null); return; }
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imageData.data, imageData.width, imageData.height);
      resolve(code?.data ?? null);
    };
    img.onerror = () => resolve(null);
    img.src = URL.createObjectURL(file);
  });
}

export default function ScanQR() {
  const navigate = useNavigate();
  const cameraRef = useRef<HTMLInputElement>(null);
  const galleryRef = useRef<HTMLInputElement>(null);

  const [state, setState] = useState<'idle' | 'scanning' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';
    setState('scanning');
    const result = await decodeQRFromFile(file);
    if (result) {
      navigate('/amount', { state: { qrData: result } });
    } else {
      setErrorMsg('QR Code non détecté. Cadrez mieux le code et réessayez.');
      setState('error');
    }
  };

  const retry = () => {
    setState('idle');
    cameraRef.current?.click();
  };

  return (
    <div className="page" style={{ background: '#040806' }}>
      <input ref={cameraRef} type="file" accept="image/*" capture="environment" style={{ display: 'none' }} onChange={handleFile} />
      <input ref={galleryRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'calc(env(safe-area-inset-top) + 16px) 20px 16px' }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            width: 38, height: 38, borderRadius: '50%',
            background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
        </button>
        <h2 style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Scanner QR client</h2>
        <button style={{
          width: 38, height: 38, borderRadius: '50%',
          background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
        }}>
          <Zap size={16} color="#f5d04a" strokeWidth={1.5} />
        </button>
      </div>

      {/* Scanner area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 20px' }}>
        {state === 'scanning' ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <Loader2 size={48} color={lime} strokeWidth={1.5} style={{ animation: 'spin 1s linear infinite' }} />
            <p style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>Analyse en cours…</p>
          </div>

        ) : state === 'error' ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center', padding: '0 16px' }}>
            <div style={{
              width: 80, height: 80, borderRadius: '50%',
              background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <AlertCircle size={40} color="#f87171" strokeWidth={1.5} />
            </div>
            <p style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>{errorMsg}</p>
            <button
              onClick={retry}
              style={{
                marginTop: 8, padding: '12px 24px', borderRadius: 18,
                background: `${lime}1a`, border: `1px solid ${lime}44`,
                fontSize: 13, fontWeight: 700, color: lime, cursor: 'pointer',
              }}
            >Réessayer</button>
          </div>

        ) : (
          <button
            onClick={() => cameraRef.current?.click()}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, background: 'none', border: 'none', cursor: 'pointer' }}
          >
            {/* Scan frame */}
            <div style={{ position: 'relative', width: 256, height: 256 }}>
              {/* Corner brackets */}
              {[
                { top: 0, left: 0, borderTop: `3px solid ${lime}`, borderLeft: `3px solid ${lime}`, borderRadius: '18px 0 0 0' },
                { top: 0, right: 0, borderTop: `3px solid ${lime}`, borderRight: `3px solid ${lime}`, borderRadius: '0 18px 0 0' },
                { bottom: 0, left: 0, borderBottom: `3px solid ${lime}`, borderLeft: `3px solid ${lime}`, borderRadius: '0 0 0 18px' },
                { bottom: 0, right: 0, borderBottom: `3px solid ${lime}`, borderRight: `3px solid ${lime}`, borderRadius: '0 0 18px 0' },
              ].map((style, i) => (
                <div key={i} style={{ position: 'absolute', width: 48, height: 48, ...style }} />
              ))}

              {/* Animated scan line */}
              <div className="scan-line" />

              {/* Center icon */}
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <div style={{
                  width: 56, height: 56, borderRadius: '50%',
                  background: `${lime}1a`, border: `1px solid ${lime}33`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <QrCode size={28} color={lime} strokeWidth={1.5} />
                </div>
                <span style={{
                  fontSize: 11, fontWeight: 700, color: lime,
                  padding: '3px 12px', borderRadius: 999,
                  background: `${lime}12`, border: `1px solid ${lime}22`,
                }}>Appuyez pour scanner</span>
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Pointez vers le QR du client</p>
              <p style={{ marginTop: 4, fontSize: 12, fontWeight: 500, color: 'rgba(255,255,255,0.4)' }}>Ouvre la caméra arrière de votre appareil</p>
            </div>
          </button>
        )}
      </div>

      {/* Bottom controls */}
      <div style={{ padding: '0 20px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          {[
            { icon: Image, label: 'Galerie', action: () => galleryRef.current?.click() },
            { icon: Keyboard, label: 'Saisir code', action: () => {} },
            { icon: QrCode, label: 'Mon QR', action: () => navigate('/shop') },
          ].map(({ icon: Icon, label, action }) => (
            <button
              key={label}
              onClick={action}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                padding: '10px 6px', borderRadius: 14,
                background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.09)',
                cursor: 'pointer',
              }}
            >
              <Icon size={16} color="#fff" strokeWidth={1.5} />
              <span style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
