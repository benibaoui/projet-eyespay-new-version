import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StatsService {
  constructor(private prisma: PrismaService) {}

  private delta(current: number, previous: number): string {
    if (current === 0 && previous === 0) return '';
    if (previous === 0) return current > 0 ? `+${current} nouveaux` : '';
    const pct = Math.round(((current - previous) / previous) * 100);
    return `${pct >= 0 ? '+' : ''}${pct}%`;
  }

  async getDashboardStats(range: string = '7') {
    const days = range === '30' ? 30 : range === '365' ? 365 : 7;
    const now = new Date();
    const weekAgo = new Date(now);
    weekAgo.setDate(now.getDate() - 7);
    const twoWeeksAgo = new Date(now);
    twoWeeksAgo.setDate(now.getDate() - 14);

    // --- Counts globaux ---
    const [
      userCount,
      boutiqueCount,
      totalAmount,
      kycValidCount,
      totalKyc,
      totalLitiges,
      totalLitigesResolved,
      totalWalletBalance,
    ] = await Promise.all([
      this.prisma.utilisateur.count(),
      this.prisma.boutique.count(),
      this.prisma.transaction.aggregate({ _sum: { montant: true } }),
      this.prisma.kYC.count({ where: { statut: 'VALIDE' } }),
      this.prisma.kYC.count(),
      this.prisma.litige.count(),
      this.prisma.litige.count({
        where: { statut: { in: ['RESOLU_ACHETEUR', 'RESOLU_VENDEUR', 'FERME'] } },
      }),
      this.prisma.portefeuille.aggregate({ _sum: { solde: true } }),
    ]);

    // --- Comparaisons semaine (Transaction.date, Utilisateur.createdAt) ---
    const [
      usersThisWeek,
      usersPrevWeek,
      totalPaymentAmount,
      totalPaymentCount,
      paymentsThisWeek,
      paymentsPrevWeek,
      escrowCount,
    ] = await Promise.all([
      this.prisma.utilisateur.count({ where: { createdAt: { gte: weekAgo } } }),
      this.prisma.utilisateur.count({ where: { createdAt: { gte: twoWeeksAgo, lt: weekAgo } } }),
      this.prisma.transaction.aggregate({ _sum: { montant: true }, where: { type: 'PAIEMENT' } }),
      this.prisma.transaction.count({ where: { type: 'PAIEMENT' } }),
      this.prisma.transaction.count({ where: { type: 'PAIEMENT', date: { gte: weekAgo } } }),
      this.prisma.transaction.count({ where: { type: 'PAIEMENT', date: { gte: twoWeeksAgo, lt: weekAgo } } }),
      this.prisma.commande.count({ where: { statutEscrow: { not: 'INITIE' } } }),
    ]);

    // --- Satisfaction (0 si aucune boutique) ---
    const satisfactionPercent =
      boutiqueCount > 0
        ? Math.round(
            ((await this.prisma.boutique.aggregate({ _avg: { noteGlobale: true } }))._avg.noteGlobale ?? 0) * 20,
          )
        : 0;

    // --- Graphique journalier (Transaction.date) ---
    const transactionChart: { name: string; montant: number; tx: number }[] = [];
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(now.getDate() - i);
      date.setHours(0, 0, 0, 0);
      const nextDate = new Date(date);
      nextDate.setDate(date.getDate() + 1);

      const [dayTx, dayAmt] = await Promise.all([
        this.prisma.transaction.count({ where: { date: { gte: date, lt: nextDate } } }),
        this.prisma.transaction.aggregate({ _sum: { montant: true }, where: { date: { gte: date, lt: nextDate } } }),
      ]);

      transactionChart.push({
        name: date.toLocaleDateString('fr-FR', { month: 'short', day: 'numeric' }),
        montant: Number(dayAmt._sum.montant ?? 0),
        tx: dayTx,
      });
    }

    const txSpark = transactionChart.map((d) => d.tx);
    const amountSpark = transactionChart.map((d) => Number((d.montant / 1000).toFixed(0)));

    // --- Barres de progression ---
    const progressBars = [
      { label: 'KYC valides', value: totalKyc > 0 ? Math.round((kycValidCount / totalKyc) * 100) : 0 },
      { label: 'Litiges resolus', value: totalLitiges > 0 ? Math.round((totalLitigesResolved / totalLitiges) * 100) : 0 },
      { label: 'Satisfaction clients', value: satisfactionPercent },
    ];

    // --- KPI cards ---
    const totalAmountFcfa = Number(totalAmount._sum.montant ?? 0);
    const totalPaymentFcfa = Number(totalPaymentAmount._sum.montant ?? 0);
    const walletBalance = Number(totalWalletBalance._sum.solde ?? 0);

    const kpiCards = [
      {
        label: 'Utilisateurs',
        value: userCount.toString(),
        delta: this.delta(usersThisWeek, usersPrevWeek),
        spark: txSpark,
      },
      {
        label: 'FCFA total',
        value: totalAmountFcfa > 0 ? `${(totalAmountFcfa / 1000000).toFixed(1)}M` : '0',
        delta: this.delta(paymentsThisWeek, paymentsPrevWeek),
        spark: amountSpark,
      },
      {
        label: 'Litiges',
        value: totalLitiges.toString(),
        delta: totalLitigesResolved > 0 ? `${totalLitigesResolved} resolus` : '',
        spark: txSpark,
      },
      {
        label: 'Boutiques',
        value: boutiqueCount.toString(),
        delta: '',
        spark: txSpark,
      },
    ];

    // --- Asset cards ---
    const assetCards = [
      {
        title: 'Paiements mobile',
        subtitle: 'Volume total des paiements',
        rate: totalPaymentFcfa > 0 ? `${(totalPaymentFcfa / 1000000).toFixed(2)}M FCFA` : '0 FCFA',
        change: this.delta(paymentsThisWeek, paymentsPrevWeek),
        spark: amountSpark,
      },
      {
        title: 'Ventes boutiques',
        subtitle: 'Nombre de transactions',
        rate: totalPaymentCount.toString(),
        change: this.delta(paymentsThisWeek, paymentsPrevWeek),
        spark: txSpark,
      },
      {
        title: 'Escrow securise',
        subtitle: 'Commandes en escrow actives',
        rate: escrowCount.toString(),
        change: '',
        spark: txSpark,
      },
    ];

    // --- Active staking (balance portefeuilles) ---
    const activeStaking = {
      title: 'Balance portefeuilles',
      subtitle: 'Solde total des wallets',
      amount: walletBalance > 0 ? `${(walletBalance / 1000).toFixed(2)}K FCFA` : '0 FCFA',
      update: 'Temps reel',
      actions: ['Detail', 'Exporter'],
      metrics: [
        { label: 'Comptes actifs', value: userCount.toString(), delta: '', tag: 'ACTIF' },
        { label: 'Satisfaction', value: satisfactionPercent > 0 ? `${satisfactionPercent}%` : '-', delta: '', tag: 'Score' },
        { label: 'Escrow', value: escrowCount.toString(), delta: '', tag: 'Commandes' },
      ],
    };

    // --- Portfolio card ---
    const portfolioCard = {
      title: 'Liquid Portfolio EyesPay',
      description: 'Tableau de bord consolide pour vos flux transactionnels en temps reel.',
      cta: 'Acceder au portefeuille',
      note: `${boutiqueCount} boutique${boutiqueCount !== 1 ? 's' : ''} enregistree${boutiqueCount !== 1 ? 's' : ''}`,
    };

    // --- Alertes dynamiques (seulement si besoin) ---
    const alerts: { label: string; color: string }[] = [];
    const pendingKyc = totalKyc - kycValidCount;
    if (pendingKyc > 0)
      alerts.push({ label: `${pendingKyc} KYC en attente`, color: 'orange' });
    const openLitiges = await this.prisma.litige.count({ where: { statut: 'OUVERT' } });
    if (openLitiges > 0)
      alerts.push({ label: `${openLitiges} litige${openLitiges > 1 ? 's' : ''} ouvert${openLitiges > 1 ? 's' : ''}`, color: 'red' });
    if (totalPaymentCount > 0)
      alerts.push({ label: `${totalPaymentCount} paiement${totalPaymentCount > 1 ? 's' : ''} traite${totalPaymentCount > 1 ? 's' : ''}`, color: 'green' });

    return { progressBars, kpiCards, transactionChart, assetCards, portfolioCard, activeStaking, alerts };
  }

  private generateTimeBuckets(range: string, now: Date): Array<{ start: Date; end: Date; label: string }> {
    const buckets: Array<{ start: Date; end: Date; label: string }> = [];

    if (range === '7J') {
      for (let i = 6; i >= 0; i--) {
        const start = new Date(now);
        start.setDate(now.getDate() - i);
        start.setHours(0, 0, 0, 0);
        const end = new Date(start);
        end.setDate(start.getDate() + 1);
        buckets.push({ start, end, label: start.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric' }) });
      }
    } else if (range === '30J') {
      for (let i = 29; i >= 0; i--) {
        const start = new Date(now);
        start.setDate(now.getDate() - i);
        start.setHours(0, 0, 0, 0);
        const end = new Date(start);
        end.setDate(start.getDate() + 1);
        buckets.push({ start, end, label: start.toLocaleDateString('fr-FR', { month: 'short', day: 'numeric' }) });
      }
    } else if (range === '3M') {
      // 13 semaines
      for (let w = 12; w >= 0; w--) {
        const end = new Date(now);
        end.setDate(now.getDate() - w * 7);
        end.setHours(0, 0, 0, 0);
        const start = new Date(end);
        start.setDate(end.getDate() - 7);
        buckets.push({ start, end, label: start.toLocaleDateString('fr-FR', { month: 'short', day: 'numeric' }) });
      }
    } else if (range === '6M') {
      // 13 périodes de 2 semaines
      for (let w = 12; w >= 0; w--) {
        const end = new Date(now);
        end.setDate(now.getDate() - w * 14);
        end.setHours(0, 0, 0, 0);
        const start = new Date(end);
        start.setDate(end.getDate() - 14);
        buckets.push({ start, end, label: start.toLocaleDateString('fr-FR', { month: 'short', day: 'numeric' }) });
      }
    } else {
      // 1AN : 12 mois calendaires
      for (let m = 11; m >= 0; m--) {
        const start = new Date(now.getFullYear(), now.getMonth() - m, 1);
        const end = new Date(now.getFullYear(), now.getMonth() - m + 1, 1);
        buckets.push({ start, end, label: start.toLocaleDateString('fr-FR', { month: 'short', year: '2-digit' }) });
      }
    }

    return buckets;
  }

  private getRangeStart(range: string, now: Date): Date {
    const days: Record<string, number> = { '7J': 7, '30J': 30, '3M': 91, '6M': 182, '1AN': 365 };
    const d = new Date(now);
    d.setDate(now.getDate() - (days[range] ?? 30));
    d.setHours(0, 0, 0, 0);
    return d;
  }

  private formatMotif(motif: string): string {
    const map: Record<string, string> = {
      ARNAQUE: 'Arnaque',
      PRODUIT_NON_RECU: 'Non reçu',
      PRODUIT_NON_CONFORME: 'Non conforme',
      RETARD_LIVRAISON: 'Retard livraison',
      DOUBLE_PAIEMENT: 'Double paiement',
    };
    return map[motif] ?? motif.replace(/_/g, ' ');
  }

  async getAnalyticsStats(range: string = '30J') {
    const now = new Date();
    const buckets = this.generateTimeBuckets(range, now);
    const rangeStart = this.getRangeStart(range, now);

    // Graphiques temporels : transactions et inscriptions en parallèle par bucket
    const [txBuckets, inscBuckets] = await Promise.all([
      Promise.all(
        buckets.map(async ({ start, end, label }) => {
          const [tx, amt] = await Promise.all([
            this.prisma.transaction.count({ where: { date: { gte: start, lt: end } } }),
            this.prisma.transaction.aggregate({ _sum: { montant: true }, where: { date: { gte: start, lt: end } } }),
          ]);
          return { name: label, montant: Number(amt._sum.montant ?? 0), tx };
        }),
      ),
      Promise.all(
        buckets.map(async ({ start, end, label }) => {
          const count = await this.prisma.utilisateur.count({ where: { createdAt: { gte: start, lt: end } } });
          return { name: label, inscriptions: count };
        }),
      ),
    ]);

    // Top 5 boutiques par volume de paiements sur la période
    const txGrouped = await this.prisma.transaction.groupBy({
      by: ['recepteurId'],
      where: { type: 'PAIEMENT', date: { gte: rangeStart } },
      _sum: { montant: true },
      orderBy: { _sum: { montant: 'desc' } },
      take: 10,
    });

    const resolvedBoutiques = await Promise.all(
      txGrouped.map(async (g) => {
        const wallet = await this.prisma.portefeuille.findUnique({
          where: { id: g.recepteurId },
          select: { utilisateurId: true },
        });
        if (!wallet) return null;
        const boutique = await this.prisma.boutique.findFirst({
          where: { proprietaireId: wallet.utilisateurId },
          select: { nomBoutique: true },
        });
        if (!boutique) return null;
        return { nom: boutique.nomBoutique, volume: Number(g._sum.montant ?? 0) };
      }),
    );
    const topBoutiques = (resolvedBoutiques.filter(Boolean) as { nom: string; volume: number }[]).slice(0, 5);

    // Répartition des types de transactions
    const [countPaiement, countEnvoi, countEscrow] = await Promise.all([
      this.prisma.transaction.count({ where: { type: 'PAIEMENT', date: { gte: rangeStart } } }),
      this.prisma.transaction.count({ where: { type: 'ENVOI', date: { gte: rangeStart } } }),
      this.prisma.commande.count({ where: { dateCommande: { gte: rangeStart } } }),
    ]);
    const transactionTypes = [
      { name: 'Paiement', value: countPaiement },
      { name: 'Envoi', value: countEnvoi },
      { name: 'Escrow', value: countEscrow },
    ].filter((t) => t.value > 0);

    // Litiges groupés par motif
    const litigesGrouped = await this.prisma.litige.groupBy({
      by: ['motif'],
      where: { dateOuverture: { gte: rangeStart } },
      _count: { id: true },
      orderBy: { _count: { id: 'desc' } },
    });
    const litigesParMotif = litigesGrouped.map((l) => ({
      name: this.formatMotif(l.motif),
      value: l._count.id,
    }));

    return {
      transactionChart: txBuckets,
      topBoutiques,
      transactionTypes,
      inscriptionsEvolution: inscBuckets,
      litigesParMotif,
    };
  }
}
