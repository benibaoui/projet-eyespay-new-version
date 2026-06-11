const lime = '#a3e635';

interface Props { size?: 'sm' | 'md' }

export default function LogoPill({ size = 'md' }: Props) {
  const s = size === 'sm';
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: s ? 6 : 8,
      padding: s ? '5px 10px 5px 6px' : '6px 12px 6px 7px',
      background: 'rgba(4,8,6,0.7)', border: '1px solid rgba(163,230,53,0.18)',
      borderRadius: 999, backdropFilter: 'blur(8px)',
    }}>
      <div style={{
        width: s ? 18 : 22, height: s ? 18 : 22, borderRadius: '50%',
        background: `linear-gradient(135deg, ${lime}, #86efac)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: s ? 9 : 11, fontWeight: 900, color: '#06231a',
      }}>E</div>
      <span style={{
        fontSize: s ? 11 : 12, fontWeight: 700, color: '#fff',
        fontFamily: 'JetBrains Mono, monospace', letterSpacing: 0.2,
      }}>
        EyesPay{' '}
        <span style={{ color: lime, fontWeight: 800 }}>PRO</span>
      </span>
    </div>
  );
}
