import {
  PrismaClient, TypeCompte, StatutCompte, StatutBoutique, StatutKyc, TypeDocument,
  StatutTransaction, TypeTransaction, StatutEscrow, StatutLitige,
  TypeDecision, StatutReunion, StatutParticipation,
} from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

// ─── helpers ─────────────────────────────────────────────────────────────────
function daysAgo(n: number, hour = 12): Date {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(hour, 0, 0, 0);
  return d;
}

function monthsAgo(m: number, day = 15, hour = 10): Date {
  const d = new Date();
  d.setMonth(d.getMonth() - m, day);
  d.setHours(hour, 0, 0, 0);
  return d;
}

function rnd(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ─── main ─────────────────────────────────────────────────────────────────────
async function main() {
  console.log('🧹 Nettoyage base de donnees...');
  await prisma.publication.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.message.deleteMany();
  await prisma.participation.deleteMany();
  await prisma.reunion.deleteMany();
  await prisma.messageLitige.deleteMany();
  await prisma.litige.deleteMany();
  await prisma.commande.deleteMany();
  await prisma.avisClient.deleteMany();
  await prisma.ligneTransaction.deleteMany();
  await prisma.transaction.deleteMany();
  await prisma.historiqueWallet.deleteMany();
  await prisma.produit.deleteMany();
  await prisma.boutique.deleteMany();
  await prisma.kYC.deleteMany();
  await prisma.portefeuille.deleteMany();
  await prisma.utilisateur.deleteMany();

  const pwd = bcrypt.hashSync('EyesPay2026!', 10);

  // ── 1. UTILISATEURS PRINCIPAUX (dates étalées sur 12 mois) ──────────────────
  console.log('👤 Utilisateurs principaux...');
  const [aminata, oumar, khadidiatou, ibrahima, marieme, fatou, mamadou, rokhaya, seydou, admin] = await Promise.all([
    prisma.utilisateur.create({ data: { nom: 'Aminata Coulibaly',   email: 'aminata@eyespay.com',     telephone: '+221771001001', motDePasse: pwd, typeCompte: TypeCompte.VENDEUR, statut: StatutCompte.ACTIF,    createdAt: daysAgo(330) } }),
    prisma.utilisateur.create({ data: { nom: 'Oumar Diallo',        email: 'oumar@eyespay.com',       telephone: '+221771001002', motDePasse: pwd, typeCompte: TypeCompte.VENDEUR, statut: StatutCompte.ACTIF,    createdAt: daysAgo(290) } }),
    prisma.utilisateur.create({ data: { nom: 'Khadidiatou Ba',      email: 'khadidiatou@eyespay.com', telephone: '+221771001003', motDePasse: pwd, typeCompte: TypeCompte.VENDEUR, statut: StatutCompte.ACTIF,    createdAt: daysAgo(255) } }),
    prisma.utilisateur.create({ data: { nom: 'Ibrahima Sow',        email: 'ibrahima@eyespay.com',    telephone: '+221771001004', motDePasse: pwd, typeCompte: TypeCompte.VENDEUR, statut: StatutCompte.ACTIF,    createdAt: daysAgo(210) } }),
    prisma.utilisateur.create({ data: { nom: 'Marieme Ndiaye',      email: 'marieme@eyespay.com',     telephone: '+221771001005', motDePasse: pwd, typeCompte: TypeCompte.VENDEUR, statut: StatutCompte.SUSPENDU, createdAt: daysAgo(175) } }),
    prisma.utilisateur.create({ data: { nom: 'Fatou Diop',          email: 'fatou@eyespay.com',       telephone: '+221771001006', motDePasse: pwd, typeCompte: TypeCompte.CLIENT,  statut: StatutCompte.ACTIF,    createdAt: daysAgo(145) } }),
    prisma.utilisateur.create({ data: { nom: 'Mamadou Ly',          email: 'mamadou@eyespay.com',     telephone: '+221771001007', motDePasse: pwd, typeCompte: TypeCompte.CLIENT,  statut: StatutCompte.ACTIF,    createdAt: daysAgo(110) } }),
    prisma.utilisateur.create({ data: { nom: 'Rokhaya Gueye',       email: 'rokhaya@eyespay.com',     telephone: '+221771001008', motDePasse: pwd, typeCompte: TypeCompte.CLIENT,  statut: StatutCompte.ACTIF,    createdAt: daysAgo(80)  } }),
    prisma.utilisateur.create({ data: { nom: 'Seydou Traore',       email: 'seydou@eyespay.com',      telephone: '+221771001009', motDePasse: pwd, typeCompte: TypeCompte.CLIENT,  statut: StatutCompte.ACTIF,    createdAt: daysAgo(45)  } }),
    prisma.utilisateur.create({ data: { nom: 'Ahmad Admin',         email: 'admin@eyespay.com',       telephone: '+221771001000', motDePasse: pwd, typeCompte: TypeCompte.ADMIN,   statut: StatutCompte.ACTIF,    createdAt: daysAgo(365) } }),
  ]);

  // ── 2. KYC ──────────────────────────────────────────────────────────────────
  await prisma.kYC.createMany({ data: [
    { utilisateurId: aminata.id,     typeDocument: TypeDocument.CNI,       photoDocument: 'cni_aminata.jpg',   selfieVideo: 'selfie_aminata.mp4',   statut: StatutKyc.VALIDE     },
    { utilisateurId: oumar.id,       typeDocument: TypeDocument.CNI,       photoDocument: 'cni_oumar.jpg',     selfieVideo: 'selfie_oumar.mp4',     statut: StatutKyc.VALIDE     },
    { utilisateurId: khadidiatou.id, typeDocument: TypeDocument.PASSEPORT, photoDocument: 'pass_khad.jpg',     selfieVideo: 'selfie_khad.mp4',      statut: StatutKyc.VALIDE     },
    { utilisateurId: ibrahima.id,    typeDocument: TypeDocument.CNI,       photoDocument: 'cni_ibra.jpg',      selfieVideo: 'selfie_ibra.mp4',      statut: StatutKyc.EN_ATTENTE },
    { utilisateurId: marieme.id,     typeDocument: TypeDocument.PERMIS,    photoDocument: 'permis_mar.jpg',    selfieVideo: 'selfie_mar.mp4',       statut: StatutKyc.REJETE     },
    { utilisateurId: fatou.id,       typeDocument: TypeDocument.CNI,       photoDocument: 'cni_fatou.jpg',     selfieVideo: 'selfie_fatou.mp4',     statut: StatutKyc.VALIDE     },
    { utilisateurId: mamadou.id,     typeDocument: TypeDocument.CNI,       photoDocument: 'cni_mamadou.jpg',   selfieVideo: 'selfie_mamadou.mp4',   statut: StatutKyc.EN_ATTENTE },
    { utilisateurId: seydou.id,      typeDocument: TypeDocument.PASSEPORT, photoDocument: 'pass_seydou.jpg',   selfieVideo: 'selfie_seydou.mp4',    statut: StatutKyc.VALIDE     },
  ]});

  // ── 3. PORTEFEUILLES ─────────────────────────────────────────────────────────
  const [aminataW, oumarW, khadW, ibraW,, fatouW, mamadouW, rokhayaW, seydouW] = await Promise.all([
    prisma.portefeuille.create({ data: { utilisateurId: aminata.id,     solde: 2800000 } }),
    prisma.portefeuille.create({ data: { utilisateurId: oumar.id,       solde: 1650000 } }),
    prisma.portefeuille.create({ data: { utilisateurId: khadidiatou.id, solde: 1320000 } }),
    prisma.portefeuille.create({ data: { utilisateurId: ibrahima.id,    solde: 580000  } }),
    prisma.portefeuille.create({ data: { utilisateurId: marieme.id,     solde: 0       } }),
    prisma.portefeuille.create({ data: { utilisateurId: fatou.id,       solde: 320000  } }),
    prisma.portefeuille.create({ data: { utilisateurId: mamadou.id,     solde: 290000  } }),
    prisma.portefeuille.create({ data: { utilisateurId: rokhaya.id,     solde: 410000  } }),
    prisma.portefeuille.create({ data: { utilisateurId: seydou.id,      solde: 185000  } }),
    prisma.portefeuille.create({ data: { utilisateurId: admin.id,       solde: 1000000 } }),
  ]);

  // ── 4. BOUTIQUES ─────────────────────────────────────────────────────────────
  console.log('🏪 Boutiques...');
  const [b1, b2, b3, b4, b5] = await Promise.all([
    prisma.boutique.create({ data: { proprietaireId: aminata.id,     utilisateurId: aminata.id,     nomBoutique: 'Chez Aminata Mode',    adresse: 'Marche Sandaga, Dakar',       categorie: 'Mode & Vetements',        description: 'Boubous, pagnes et tenues sur-mesure cousues main.',        hue: 28,  verifie: true,  photoProfil: 'https://picsum.photos/seed/b1/200', photoCouverture: 'https://picsum.photos/seed/c1/800/400', badges: ['Certifie Incognito'], noteGlobale: 4.8, statut: StatutBoutique.ACTIF   } }),
    prisma.boutique.create({ data: { proprietaireId: oumar.id,       utilisateurId: oumar.id,       nomBoutique: 'Oumar Tech Store',     adresse: 'Av. Cheikh Anta Diop, Dakar', categorie: 'Electronique',            description: 'Smartphones, audio et accessoires garantis.',               hue: 215, verifie: true,  photoProfil: 'https://picsum.photos/seed/b2/200', photoCouverture: 'https://picsum.photos/seed/c2/800/400', badges: [],                    noteGlobale: 4.3, statut: StatutBoutique.ACTIF   } }),
    prisma.boutique.create({ data: { proprietaireId: khadidiatou.id, utilisateurId: khadidiatou.id, nomBoutique: 'Khadidiatou Beaute',   adresse: 'HLM Grand-Yoff, Dakar',       categorie: 'Beaute & Cosmetiques',   description: 'Soins visage et cosmetiques naturels au karite.',           hue: 350, verifie: true,  photoProfil: 'https://picsum.photos/seed/b3/200', photoCouverture: 'https://picsum.photos/seed/c3/800/400', badges: ['Certifie Incognito'], noteGlobale: 4.9, statut: StatutBoutique.ACTIF   } }),
    prisma.boutique.create({ data: { proprietaireId: ibrahima.id,    utilisateurId: ibrahima.id,    nomBoutique: 'Ibrahima Auto Pieces', adresse: 'Thiaroye sur Mer, Dakar',     categorie: 'Automobile & Transport', description: 'Pieces detachees et accessoires auto au meilleur prix.',     hue: 165, verifie: false, photoProfil: 'https://picsum.photos/seed/b4/200', photoCouverture: 'https://picsum.photos/seed/c4/800/400', badges: [],                    noteGlobale: 3.8, statut: StatutBoutique.ACTIF   } }),
    prisma.boutique.create({ data: { proprietaireId: marieme.id,     utilisateurId: marieme.id,     nomBoutique: 'Marieme Resto Louga',  adresse: 'Medina, Dakar',               categorie: 'Restauration',            description: 'Cuisine senegalaise maison, plats du jour et jus frais.',    hue: 45,  verifie: false, photoProfil: 'https://picsum.photos/seed/b5/200', photoCouverture: 'https://picsum.photos/seed/c5/800/400', badges: [],                    noteGlobale: 2.1, statut: StatutBoutique.INACTIF } }),
  ]);

  // ── 5. PRODUITS ──────────────────────────────────────────────────────────────
  await prisma.produit.createMany({ data: [
    { boutiqueId: b1.id, nom: 'Boubou brode bazin',          description: 'Boubou en bazin riche brode main',          prix: 35000, stock: 20,  categorie: 'Vetement',    hue: 28  },
    { boutiqueId: b1.id, nom: 'Jupe wax coloree',            description: 'Jupe en tissu wax 100% coton',               prix: 15000, stock: 35,  categorie: 'Vetement',    hue: 44  },
    { boutiqueId: b1.id, nom: 'Chemise batik homme',         description: 'Chemise batik teinture naturelle',            prix: 12000, stock: 50,  categorie: 'Vetement',    hue: 60  },
    { boutiqueId: b2.id, nom: 'Ecouteurs bluetooth',         description: 'Casque sans fil reduction de bruit',         prix: 25000, stock: 15,  categorie: 'Audio',       hue: 215 },
    { boutiqueId: b2.id, nom: 'Chargeur rapide USB-C',       description: 'Chargeur 65W compatible tous telephones',     prix: 8500,  stock: 40,  categorie: 'Accessoire',  hue: 231 },
    { boutiqueId: b2.id, nom: 'Coque antichoc universelle',  description: 'Coque protection smartphones',                prix: 3500,  stock: 100, categorie: 'Accessoire',  hue: 247 },
    { boutiqueId: b2.id, nom: 'Batterie externe 20000mAh',   description: 'Powerbank charge rapide 3 ports USB',         prix: 18000, stock: 25,  categorie: 'Accessoire',  hue: 263 },
    { boutiqueId: b3.id, nom: 'Creme karite nuit',           description: 'Creme visage au beurre de karite pur',       prix: 9500,  stock: 60,  categorie: 'Soin visage', hue: 350 },
    { boutiqueId: b3.id, nom: 'Huile de coco bio',           description: 'Huile de coco vierge non raffinee 250ml',    prix: 7500,  stock: 45,  categorie: 'Soin corps',  hue: 6   },
    { boutiqueId: b3.id, nom: 'Masque argan',                description: "Masque hydratant huile d'argan",             prix: 12000, stock: 30,  categorie: 'Soin visage', hue: 22  },
    { boutiqueId: b4.id, nom: 'Filtre a huile universel',    description: 'Filtre vehicules japonais et europeens',     prix: 5500,  stock: 80,  categorie: 'Filtration',  hue: 165 },
    { boutiqueId: b4.id, nom: 'Huile moteur 5L 5W30',        description: 'Huile synthetique pour moteurs modernes',    prix: 22000, stock: 30,  categorie: 'Lubrifiants', hue: 181 },
    { boutiqueId: b4.id, nom: 'Batterie voiture 60Ah',       description: 'Batterie AGM haute performance',              prix: 65000, stock: 10,  categorie: 'Electrique',  hue: 197 },
    { boutiqueId: b5.id, nom: 'Thieboudienne special',       description: 'Riz au poisson senegalais traditionnel',     prix: 3500,  stock: 5,   categorie: 'Plat',        hue: 45  },
    { boutiqueId: b5.id, nom: 'Yassa poulet',                description: 'Poulet marine aux oignons et citron',        prix: 4000,  stock: 5,   categorie: 'Plat',        hue: 61  },
  ]});

  // ── 6. TRANSACTIONS HISTORIQUES SUR 365 JOURS ────────────────────────────────
  // Pondération boutiques : Aminata 40%, Oumar 25%, Khadidiatou 25%, Ibrahima 10%
  // → reflète un vrai écosystème avec une boutique dominante
  console.log('💳 Generation des transactions (365 jours)...');
  const boutiqueWIds = [
    aminataW.id, aminataW.id, aminataW.id, aminataW.id, // 40%
    oumarW.id,   oumarW.id,   oumarW.id,                // 30%
    khadW.id,    khadW.id,                              // 20%
    ibraW.id,                                           // 10%
  ];
  const clientWIds = [fatouW.id, mamadouW.id, rokhayaW.id, seydouW.id];

  const bulkTxs: {
    envoyeurId: string; recepteurId: string; montant: number; frais: number;
    statut: StatutTransaction; type: TypeTransaction; date: Date; nouveauSolde: number;
  }[] = [];

  for (let d = 364; d >= 0; d--) {
    // Probabilité croissante vers aujourd'hui (croissance réaliste)
    const prob = d > 300 ? 0.12 : d > 240 ? 0.22 : d > 180 ? 0.40 : d > 90 ? 0.62 : d > 30 ? 0.82 : 0.96;
    if (Math.random() > prob) continue;

    // Nombre de tx par jour augmente dans le temps
    const count = d > 240 ? rnd(1, 2) : d > 120 ? rnd(1, 4) : d > 30 ? rnd(2, 6) : rnd(3, 10);
    const txDate = daysAgo(d, rnd(8, 21));

    for (let t = 0; t < count; t++) {
      const isBoutique = Math.random() < 0.80; // 80% paiements boutiques
      // Montants plus élevés au fil du temps (croissance de l'activité)
      const maxAmt = d > 300 ? 15000 : d > 180 ? 35000 : d > 90 ? 75000 : d > 30 ? 120000 : 200000;
      const amount  = Math.round(rnd(3000, maxAmt) / 500) * 500;

      const envoyeurIdx = rnd(0, 3);
      const recepteurId = isBoutique
        ? pick(boutiqueWIds)
        : clientWIds[(envoyeurIdx + rnd(1, 3)) % 4];

      bulkTxs.push({
        envoyeurId: clientWIds[envoyeurIdx],
        recepteurId,
        montant: amount,
        frais: Math.round(amount * 0.01),
        statut: StatutTransaction.CONFIRME,
        type: isBoutique ? TypeTransaction.PAIEMENT : TypeTransaction.ENVOI,
        date: txDate,
        nouveauSolde: 500000,
      });
    }
  }

  await prisma.transaction.createMany({ data: bulkTxs });
  console.log(`✅ ${bulkTxs.length} transactions inserees (365 jours)`);

  // ── 7. GHOST USERS — courbe d'inscriptions sur 12 mois ───────────────────────
  // Distribution croissante : 2 → 8 inscriptions/mois = tendance de croissance
  console.log('📈 Utilisateurs historiques pour graphique inscriptions...');
  type GhostRow = [string, number, number, number, TypeCompte];
  const ghosts: GhostRow[] = [
    // mois 12 (il y a 1 an) — 2 inscrits
    ['Thierno Mbaye',    12,  5,  9,  TypeCompte.CLIENT],
    ['Ndèye Sarr',       12, 22, 14,  TypeCompte.CLIENT],
    // mois 11 — 2
    ['Baye Fall',        11,  3, 10,  TypeCompte.VENDEUR],
    ['Astou Dia',        11, 19, 16,  TypeCompte.CLIENT],
    // mois 10 — 3
    ['Ibrahima Kane',    10,  7,  9,  TypeCompte.CLIENT],
    ['Mariama Niane',    10, 15, 11,  TypeCompte.CLIENT],
    ['Moussa Gassama',   10, 27, 15,  TypeCompte.VENDEUR],
    // mois 9 — 3
    ['Sokhna Toure',      9,  8, 10,  TypeCompte.CLIENT],
    ['Djiby Thiam',       9, 16, 13,  TypeCompte.CLIENT],
    ['Yacine Diouf',      9, 28,  9,  TypeCompte.CLIENT],
    // mois 8 — 3
    ['Babacar Cisse',     8,  4, 11,  TypeCompte.VENDEUR],
    ['Coumba Dieng',      8, 13, 14,  TypeCompte.CLIENT],
    ['Alioune Badara',    8, 24, 10,  TypeCompte.CLIENT],
    // mois 7 — 4
    ['Khady Ngom',        7,  3,  9,  TypeCompte.CLIENT],
    ['Samba Ndiaye',      7, 11, 12,  TypeCompte.CLIENT],
    ['Penda Seck',        7, 19, 15,  TypeCompte.VENDEUR],
    ['Modou Faye',        7, 28, 10,  TypeCompte.CLIENT],
    // mois 6 — 4
    ['Awa Balde',         6,  6,  9,  TypeCompte.CLIENT],
    ['Lamine Kouyate',    6, 14, 11,  TypeCompte.CLIENT],
    ['Binta Sylla',       6, 22, 14,  TypeCompte.CLIENT],
    ['Pape Diallo',       6, 29, 16,  TypeCompte.VENDEUR],
    // mois 5 — 5
    ['Ramatoulaye Wade',  5,  2, 10,  TypeCompte.CLIENT],
    ['Gallo Sow',         5,  9, 13,  TypeCompte.CLIENT],
    ['Maimouna Barry',    5, 16,  9,  TypeCompte.CLIENT],
    ['Tidiane Sarr',      5, 23, 11,  TypeCompte.VENDEUR],
    ['Tening Mendy',      5, 30, 15,  TypeCompte.CLIENT],
    // mois 4 — 5
    ['Amadou Diatta',     4,  4, 10,  TypeCompte.CLIENT],
    ['Birame Ndir',       4, 10, 13,  TypeCompte.CLIENT],
    ['Dior Diop',         4, 17,  9,  TypeCompte.CLIENT],
    ['Ousmane Guisse',    4, 23, 11,  TypeCompte.VENDEUR],
    ['Codou Sall',        4, 30, 14,  TypeCompte.CLIENT],
    // mois 3 — 6
    ['Demba Diallo',      3,  2,  9,  TypeCompte.CLIENT],
    ['Wore Kane',         3,  8, 12,  TypeCompte.CLIENT],
    ['Mamour Diaw',       3, 13, 15,  TypeCompte.VENDEUR],
    ['Ramata Diao',       3, 19, 10,  TypeCompte.CLIENT],
    ['Elhadji Ba',        3, 24, 13,  TypeCompte.CLIENT],
    ['Ndeye Gueye',       3, 29, 16,  TypeCompte.CLIENT],
    // mois 2 — 7
    ['Boucar Sy',         2,  3, 10,  TypeCompte.CLIENT],
    ['Diadie Camara',     2,  8, 13,  TypeCompte.CLIENT],
    ['Binta Kourouma',    2, 12,  9,  TypeCompte.VENDEUR],
    ['Aliou Mbaye',       2, 16, 11,  TypeCompte.CLIENT],
    ['Fatoumata Sall',    2, 20, 14,  TypeCompte.CLIENT],
    ['Cheikh Ndiaye',     2, 24, 10,  TypeCompte.CLIENT],
    ['Issa Diop',         2, 27, 15,  TypeCompte.CLIENT],
    // mois 1 (le plus récent) — 8
    ['Khady Fall',        1,  2,  9,  TypeCompte.CLIENT],
    ['Sene Fofana',       1,  5, 12,  TypeCompte.VENDEUR],
    ['Mbaye Diagne',      1,  9, 15,  TypeCompte.CLIENT],
    ['Rokhaya Diallo',    1, 12, 10,  TypeCompte.CLIENT],
    ['Alpha Bah',         1, 15, 13,  TypeCompte.CLIENT],
    ['Sada Coulibaly',    1, 18,  9,  TypeCompte.CLIENT],
    ['Maguette Sow',      1, 21, 11,  TypeCompte.VENDEUR],
    ['Aminata Diatta',    1, 24, 14,  TypeCompte.CLIENT],
  ];

  await prisma.utilisateur.createMany({
    data: ghosts.map(([nom, m, day, hour, tc], i) => ({
      nom,
      email:     `ghost${i + 1}@demo.eyespay.sn`,
      telephone: `+2217720${String(i + 1).padStart(5, '0')}`,
      motDePasse: pwd,
      typeCompte: tc,
      statut: StatutCompte.ACTIF,
      createdAt: monthsAgo(m, day, hour),
    })),
  });
  console.log(`✅ ${ghosts.length} utilisateurs historiques inseres`);

  // ── 8. COMMANDES ─────────────────────────────────────────────────────────────
  console.log('📦 Commandes...');
  const [cmd1, cmd2, cmd3, cmd4, cmd5, cmd6, cmd7, cmd8] = await Promise.all([
    prisma.commande.create({ data: { acheteurId: fatou.id,   vendeurId: aminata.id,     montantTotal: 35000, statutEscrow: StatutEscrow.CONFIRME,  adresseLivraison: 'Rue 10, Medina, Dakar',       dateLivraison: daysAgo(2),  dateCommande: daysAgo(5)  } }),
    prisma.commande.create({ data: { acheteurId: mamadou.id, vendeurId: ibrahima.id,    montantTotal: 65000, statutEscrow: StatutEscrow.INITIE,    adresseLivraison: 'Parcelles Assainies, Dakar',  dateLivraison: null,        dateCommande: daysAgo(12) } }),
    prisma.commande.create({ data: { acheteurId: rokhaya.id, vendeurId: khadidiatou.id, montantTotal: 12000, statutEscrow: StatutEscrow.CONFIRME,  adresseLivraison: 'Point E, Dakar',              dateLivraison: daysAgo(5),  dateCommande: daysAgo(8)  } }),
    prisma.commande.create({ data: { acheteurId: seydou.id,  vendeurId: oumar.id,       montantTotal: 25000, statutEscrow: StatutEscrow.INITIE,    adresseLivraison: 'Ngor, Dakar',                 dateLivraison: null,        dateCommande: daysAgo(7)  } }),
    prisma.commande.create({ data: { acheteurId: fatou.id,   vendeurId: oumar.id,       montantTotal: 18000, statutEscrow: StatutEscrow.REMBOURSE, adresseLivraison: 'Cite Keur Gorgui, Dakar',     dateLivraison: daysAgo(10), dateCommande: daysAgo(18) } }),
    prisma.commande.create({ data: { acheteurId: mamadou.id, vendeurId: aminata.id,     montantTotal: 48000, statutEscrow: StatutEscrow.INITIE,    adresseLivraison: 'Yoff, Dakar',                 dateLivraison: null,        dateCommande: daysAgo(20) } }),
    prisma.commande.create({ data: { acheteurId: rokhaya.id, vendeurId: oumar.id,       montantTotal: 22000, statutEscrow: StatutEscrow.CONFIRME,  adresseLivraison: 'Almadies, Dakar',             dateLivraison: daysAgo(30), dateCommande: daysAgo(45) } }),
    prisma.commande.create({ data: { acheteurId: seydou.id,  vendeurId: ibrahima.id,    montantTotal: 87000, statutEscrow: StatutEscrow.CONFIRME,  adresseLivraison: 'Thiaroye, Dakar',             dateLivraison: daysAgo(3),  dateCommande: daysAgo(60) } }),
  ]);

  // ── 9. LITIGES (motifs standardisés → graphique "Litiges par motif") ─────────
  console.log('⚖️ Litiges...');
  const [lit1, lit2] = await Promise.all([
    prisma.litige.create({ data: {
      commandeId: cmd2.id, acheteurId: mamadou.id, vendeurId: ibrahima.id,
      montant: 65000, motif: 'PRODUIT_NON_CONFORME',
      description: 'La batterie voiture recue ne correspond pas au modele commande (40Ah au lieu de 60Ah).',
      preuves: ['photo_batterie.jpg'], statut: StatutLitige.EN_INSTRUCTION, adminId: admin.id,
      dateOuverture: daysAgo(12),
    }}),
    prisma.litige.create({ data: {
      commandeId: cmd5.id, acheteurId: fatou.id, vendeurId: oumar.id,
      montant: 18000, motif: 'PRODUIT_NON_RECU',
      description: 'Les ecouteurs commandes il y a 10 jours ne sont toujours pas arrives. Vendeur injoignable.',
      preuves: ['capture_messages.jpg'], statut: StatutLitige.RESOLU_ACHETEUR, adminId: admin.id,
      decision: TypeDecision.REMBOURSER_ACHETEUR, noteAdmin: 'Vendeur injoignable, remboursement accorde.',
      dateOuverture: daysAgo(15), dateResolution: daysAgo(3),
    }}),
    prisma.litige.create({ data: {
      commandeId: cmd4.id, acheteurId: seydou.id, vendeurId: oumar.id,
      montant: 25000, motif: 'RETARD_LIVRAISON',
      description: 'Commande passee depuis 7 jours, aucune information sur la livraison.',
      preuves: [], statut: StatutLitige.OUVERT,
      dateOuverture: daysAgo(7),
    }}),
    prisma.litige.create({ data: {
      commandeId: cmd6.id, acheteurId: mamadou.id, vendeurId: aminata.id,
      montant: 48000, motif: 'ARNAQUE',
      description: 'Vendeur a disparu apres le paiement, produit jamais envoye.',
      preuves: ['screenshot_paiement.jpg'], statut: StatutLitige.EN_INSTRUCTION, adminId: admin.id,
      dateOuverture: daysAgo(20),
    }}),
    prisma.litige.create({ data: {
      commandeId: cmd7.id, acheteurId: rokhaya.id, vendeurId: oumar.id,
      montant: 22000, motif: 'PRODUIT_NON_CONFORME',
      description: 'Chargeur reconditionne vendu comme neuf, ne charge pas a 65W.',
      preuves: ['photo_chargeur.jpg'], statut: StatutLitige.RESOLU_ACHETEUR, adminId: admin.id,
      decision: TypeDecision.REMBOURSER_ACHETEUR, noteAdmin: 'Preuve de fraude etablie, remboursement.',
      dateOuverture: daysAgo(45), dateResolution: daysAgo(30),
    }}),
    prisma.litige.create({ data: {
      commandeId: cmd8.id, acheteurId: seydou.id, vendeurId: ibrahima.id,
      montant: 87000, motif: 'RETARD_LIVRAISON',
      description: 'Piece automobile urgente commandee, pas livree apres 2 semaines.',
      preuves: [], statut: StatutLitige.FERME,
      dateOuverture: daysAgo(60), dateResolution: daysAgo(40),
    }}),
    prisma.litige.create({ data: {
      commandeId: cmd3.id, acheteurId: rokhaya.id, vendeurId: khadidiatou.id,
      montant: 12000, motif: 'PRODUIT_NON_RECU',
      description: 'Creme commandee et payee, colis jamais arrive.',
      preuves: [], statut: StatutLitige.RESOLU_VENDEUR, adminId: admin.id,
      decision: TypeDecision.LIBERER_VENDEUR, noteAdmin: 'Livraison confirmee par photo du colis.',
      dateOuverture: daysAgo(8), dateResolution: daysAgo(2),
    }}),
    prisma.litige.create({ data: {
      commandeId: cmd1.id, acheteurId: fatou.id, vendeurId: aminata.id,
      montant: 35000, motif: 'ARNAQUE',
      description: 'Boubou recu completement different des photos, qualite tres inferieure.',
      preuves: ['photo_boubou_recu.jpg', 'photo_annonce.jpg'], statut: StatutLitige.OUVERT,
      dateOuverture: daysAgo(4),
    }}),
  ]);

  // Messages litiges
  await prisma.messageLitige.createMany({ data: [
    { litigeId: lit1.id, auteurId: mamadou.id,  isAdmin: false, message: 'La batterie recue est de 40Ah au lieu de 60Ah commandes.' },
    { litigeId: lit1.id, auteurId: admin.id,     isAdmin: true,  message: 'Plainte bien recue. Le vendeur a ete contacte pour explications.' },
    { litigeId: lit1.id, auteurId: ibrahima.id,  isAdmin: false, message: 'Il y a eu une confusion de stock. Je renvoie le bon article sous 48h.' },
    { litigeId: lit1.id, auteurId: admin.id,     isAdmin: true,  message: 'Mr Ibrahima, vous avez 48h pour expedier le bon produit.' },
    { litigeId: lit2.id, auteurId: fatou.id,     isAdmin: false, message: 'Toujours pas recu mes ecouteurs, le vendeur ne repond plus.' },
    { litigeId: lit2.id, auteurId: admin.id,     isAdmin: true,  message: 'Apres investigation, remboursement integral accorde.' },
  ]});

  // ── 10. AVIS CLIENTS ─────────────────────────────────────────────────────────
  const anyTx = await prisma.transaction.findFirst({ where: { statut: StatutTransaction.CONFIRME } });
  if (anyTx) {
    await prisma.avisClient.createMany({ data: [
      { utilisateurId: fatou.id,   boutiqueId: b1.id, transactionId: anyTx.id, note: 5, commentaire: 'Excellente boutique, tenues magnifiques ! Couture impeccable et vendeuse adorable.', tags: ['qualite', 'service'], photo: '', video: '', verifie: true,  dateAvis: daysAgo(1) },
      { utilisateurId: mamadou.id, boutiqueId: b1.id, transactionId: anyTx.id, note: 4, commentaire: 'Bon service, livraison rapide. Le bazin est de bonne qualite.',                  tags: ['livraison'],          photo: '', video: '', verifie: true,  dateAvis: daysAgo(3) },
      { utilisateurId: rokhaya.id, boutiqueId: b3.id, transactionId: anyTx.id, note: 5, commentaire: 'Creme karite miraculeuse, peau toute douce en une semaine !',                    tags: ['qualite'],            photo: '', video: '', verifie: true,  dateAvis: daysAgo(5) },
      { utilisateurId: seydou.id,  boutiqueId: b4.id, transactionId: anyTx.id, note: 3, commentaire: 'Pieces conformes mais delai de livraison un peu long a mon gout.',               tags: ['livraison'],          photo: '', video: '', verifie: false, dateAvis: daysAgo(8) },
      { utilisateurId: fatou.id,   boutiqueId: b2.id, transactionId: anyTx.id, note: 4, commentaire: 'Bon rapport qualite/prix pour les accessoires. Le chargeur tient ses promesses.', tags: ['prix'],               photo: '', video: '', verifie: true,  dateAvis: daysAgo(2) },
      { utilisateurId: rokhaya.id, boutiqueId: b2.id, transactionId: anyTx.id, note: 5, commentaire: 'Ecouteurs au top, le son est excellent et la reduction de bruit fait le job.',    tags: ['qualite', 'audio'],   photo: '', video: '', verifie: true,  dateAvis: daysAgo(4) },
      { utilisateurId: mamadou.id, boutiqueId: b3.id, transactionId: anyTx.id, note: 5, commentaire: 'Produits naturels efficaces, je recommande les yeux fermes.',                     tags: ['qualite'],            photo: '', video: '', verifie: true,  dateAvis: daysAgo(6) },
    ]});
  }

  // ── 11. RÉUNION TONTINE ───────────────────────────────────────────────────────
  const r1 = await prisma.reunion.create({ data: {
    adminId: fatou.id, nom: 'Tontine Famille Diop Mai 2026',
    montantCible: 300000, montantCollecte: 200000,
    dateEcheance: new Date(Date.now() + 15 * 86400000),
    statut: StatutReunion.EN_COURS,
    membres: [fatou.id, mamadou.id, rokhaya.id, seydou.id],
  }});
  await prisma.participation.createMany({ data: [
    { reunionId: r1.id, membreId: fatou.id,   montantPaye: 75000, statut: StatutParticipation.PAYE       },
    { reunionId: r1.id, membreId: mamadou.id, montantPaye: 75000, statut: StatutParticipation.PAYE       },
    { reunionId: r1.id, membreId: rokhaya.id, montantPaye: 50000, statut: StatutParticipation.PAYE       },
    { reunionId: r1.id, membreId: seydou.id,  montantPaye: 0,     statut: StatutParticipation.EN_ATTENTE },
  ]});

  // Tontine 2 — admin Mamadou, en cours (Fatou & Rokhaya membres)
  const r2 = await prisma.reunion.create({ data: {
    adminId: mamadou.id, nom: 'Tontine Bureau Octobre',
    montantCible: 500000, montantCollecte: 150000,
    dateEcheance: new Date(Date.now() + 30 * 86400000),
    statut: StatutReunion.EN_COURS,
    membres: [mamadou.id, fatou.id, rokhaya.id],
  }});
  await prisma.participation.createMany({ data: [
    { reunionId: r2.id, membreId: mamadou.id, montantPaye: 50000, statut: StatutParticipation.PAYE       },
    { reunionId: r2.id, membreId: fatou.id,   montantPaye: 50000, statut: StatutParticipation.PAYE       },
    { reunionId: r2.id, membreId: rokhaya.id, montantPaye: 50000, statut: StatutParticipation.PAYE       },
  ]});

  // Tontine 3 — admin Rokhaya, fraîchement initiée (Seydou & Mamadou membres)
  const r3 = await prisma.reunion.create({ data: {
    adminId: rokhaya.id, nom: 'Tontine Quartier Grand-Yoff',
    montantCible: 200000, montantCollecte: 0,
    dateEcheance: new Date(Date.now() + 45 * 86400000),
    statut: StatutReunion.INITIE,
    membres: [rokhaya.id, seydou.id, mamadou.id],
  }});
  await prisma.participation.createMany({ data: [
    { reunionId: r3.id, membreId: rokhaya.id, montantPaye: 0, statut: StatutParticipation.EN_ATTENTE },
    { reunionId: r3.id, membreId: seydou.id,  montantPaye: 0, statut: StatutParticipation.EN_ATTENTE },
    { reunionId: r3.id, membreId: mamadou.id, montantPaye: 0, statut: StatutParticipation.EN_ATTENTE },
  ]});

  // Tontine 4 — admin Seydou, presque complète (Fatou membre)
  const r4 = await prisma.reunion.create({ data: {
    adminId: seydou.id, nom: 'Tontine Voyage Dakar 2026',
    montantCible: 400000, montantCollecte: 350000,
    dateEcheance: new Date(Date.now() + 10 * 86400000),
    statut: StatutReunion.EN_COURS,
    membres: [seydou.id, fatou.id, mamadou.id, rokhaya.id],
  }});
  await prisma.participation.createMany({ data: [
    { reunionId: r4.id, membreId: seydou.id,  montantPaye: 100000, statut: StatutParticipation.PAYE },
    { reunionId: r4.id, membreId: fatou.id,   montantPaye: 100000, statut: StatutParticipation.PAYE },
    { reunionId: r4.id, membreId: mamadou.id, montantPaye: 100000, statut: StatutParticipation.PAYE },
    { reunionId: r4.id, membreId: rokhaya.id, montantPaye: 50000,  statut: StatutParticipation.EN_ATTENTE },
  ]});

  // ── 12. MESSAGES ─────────────────────────────────────────────────────────────
  for (const m of [
    { expediteurId: fatou.id,   destinataireId: aminata.id,    contenu: 'Bonjour, le boubou est encore disponible en taille M ?',     mediaUrl: '', lu: true,  dateEnvoi: daysAgo(0, 10) },
    { expediteurId: aminata.id, destinataireId: fatou.id,      contenu: 'Oui bien sur, nous avons du stock. Passez commande !',        mediaUrl: '', lu: true,  dateEnvoi: daysAgo(0, 11) },
    { expediteurId: mamadou.id, destinataireId: oumar.id,      contenu: 'Le chargeur USB-C est-il compatible iPhone 15 ?',             mediaUrl: '', lu: true,  dateEnvoi: daysAgo(1, 9)  },
    { expediteurId: oumar.id,   destinataireId: mamadou.id,    contenu: 'Absolument, compatible toutes marques. Livraison J+1.',       mediaUrl: '', lu: false, dateEnvoi: daysAgo(1, 10) },
    { expediteurId: seydou.id,  destinataireId: ibrahima.id,   contenu: 'Ma commande de batterie est toujours en cours ?',            mediaUrl: '', lu: false, dateEnvoi: daysAgo(0, 8)  },
  ]) { await prisma.message.create({ data: m }); }

  // ── 13. NOTIFICATIONS ────────────────────────────────────────────────────────
  await prisma.notification.createMany({ data: [
    { utilisateurId: fatou.id,    type: 'TRANSACTION', message: 'Paiement confirme vers Chez Aminata Mode.',              lue: true,  entiteId: cmd1.id,  dateEnvoi: daysAgo(5)  },
    { utilisateurId: mamadou.id,  type: 'ALERT',       message: 'Litige ouvert sur votre commande Ibrahima Auto.',        lue: false, entiteId: lit1.id,  dateEnvoi: daysAgo(12) },
    { utilisateurId: ibrahima.id, type: 'ALERT',       message: 'Un litige concerne votre boutique. Repondez sous 48h.', lue: false, entiteId: lit1.id,  dateEnvoi: daysAgo(12) },
    { utilisateurId: fatou.id,    type: 'INFO',        message: 'Votre litige est resolu. Remboursement en cours.',       lue: true,  entiteId: lit2.id,  dateEnvoi: daysAgo(3)  },
    { utilisateurId: admin.id,    type: 'ALERT',       message: 'Nouveau litige en attente de traitement.',               lue: false, entiteId: lit1.id,  dateEnvoi: daysAgo(12) },
    { utilisateurId: seydou.id,   type: 'TRANSACTION', message: 'Paiement confirme vers Ibrahima Auto Pieces.',           lue: true,  entiteId: cmd8.id,  dateEnvoi: daysAgo(60) },
  ]});

  // ── RÉSUMÉ ───────────────────────────────────────────────────────────────────
  const txCount = await prisma.transaction.count();
  const userCount = await prisma.utilisateur.count();

  console.log('\n╔══════════════════════════════════════════════════╗');
  console.log('║       SEED EYESPAY — TERMINÉ AVEC SUCCÈS         ║');
  console.log('╠══════════════════════════════════════════════════╣');
  console.log(`║  Utilisateurs total    : ${String(userCount).padEnd(22)} ║`);
  console.log(`║    dont principaux     : 10                       ║`);
  console.log(`║    dont ghost (stats)  : ${String(ghosts.length).padEnd(22)} ║`);
  console.log(`║  Boutiques             : 5                        ║`);
  console.log(`║  Produits              : 15                       ║`);
  console.log(`║  Transactions totales  : ${String(txCount).padEnd(22)} ║`);
  console.log(`║    générées sur        : 365 jours                ║`);
  console.log(`║  Commandes             : 8                        ║`);
  console.log(`║  Litiges               : 8                        ║`);
  console.log('╠══════════════════════════════════════════════════╣');
  console.log('║  Email   : admin@eyespay.com                      ║');
  console.log('║  Password: EyesPay2026!                           ║');
  console.log('╚══════════════════════════════════════════════════╝');
}

main()
  .catch(e => { console.error('❌ Erreur seed:', e); process.exit(1); })
  .finally(() => prisma.$disconnect());
