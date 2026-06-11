// Helpers de formatage propres au domaine EyesPay (XOF, téléphone, etc.)

export function formatXOF(amount: number | string): string {
  const n = typeof amount === 'string' ? Number(amount) : amount;
  if (Number.isNaN(n)) return '—';
  return new Intl.NumberFormat('fr-FR', {
    maximumFractionDigits: 0,
  }).format(n);
}

export function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  // 9 chiffres -> 07 12 34 56 78
  return digits
    .padEnd(9, ' ')
    .slice(0, 9)
    .replace(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{1,2})/, '$1 $2 $3 $4 $5')
    .trim();
}

export function maskEmail(email: string): string {
  const [user, domain] = email.split('@');
  if (!domain || !user) return email;
  const visible = user.slice(0, 2);
  return `${visible}${'*'.repeat(Math.max(user.length - 2, 1))}@${domain}`;
}
