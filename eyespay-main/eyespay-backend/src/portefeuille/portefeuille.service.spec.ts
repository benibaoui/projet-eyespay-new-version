import { Test, TestingModule } from '@nestjs/testing';
import { PortefeuilleService } from './portefeuille.service';
import { PrismaService } from '../prisma/prisma.service';
import { Decimal } from '@prisma/client/runtime/library';

describe('PortefeuilleService', () => {
  let service: PortefeuilleService;

  const mockPrismaService = {
    utilisateur: {
      findUnique: jest.fn(),
    },
    portefeuille: {
      findUnique: jest.fn(),
      update: jest.fn(),
    },
    transaction: {
      findUnique: jest.fn(),
      update: jest.fn(),
      aggregate: jest.fn(),
      findMany: jest.fn(),
    },
    historiqueWallet: {
      create: jest.fn(),
    },
    ligneTransaction: {
      create: jest.fn(),
    },
    kYC: {
      create: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      findMany: jest.fn(),
    },
    boutique: {
      create: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      findMany: jest.fn(),
    },
    produit: {
      create: jest.fn(),
      findMany: jest.fn(),
    },
    $transaction: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PortefeuilleService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<PortefeuilleService>(PortefeuilleService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should confirm transaction and add historique wallet entries for ENVOI/RECEPTION', async () => {
    const envoyeur = { id: 'env1', solde: new Decimal(1000) };
    const recepteur = { id: 'rec1', solde: new Decimal(100) };
    const transaction = {
      id: 'tx1',
      statut: 'INITIE',
      envoyeurId: envoyeur.id,
      recepteurId: recepteur.id,
      montant: new Decimal(100),
      frais: new Decimal(5),
      date: new Date(),
      nouveauSolde: new Decimal(0),
    };

    mockPrismaService.transaction.findUnique
      .mockResolvedValueOnce(transaction)
      .mockResolvedValueOnce({
        ...transaction,
        statut: 'CONFIRME',
        nouveauSolde: new Decimal(895),
      });
    mockPrismaService.portefeuille.findUnique
      .mockResolvedValueOnce(envoyeur)
      .mockResolvedValueOnce(recepteur);

    const updatedTransaction = {
      ...transaction,
      statut: 'CONFIRME',
      nouveauSolde: new Decimal(895),
    };
    mockPrismaService.transaction.update.mockResolvedValue(updatedTransaction);

    mockPrismaService.$transaction.mockImplementation(async (operations) => {
      await Promise.all(operations);
      return [
        { ...envoyeur, solde: new Decimal(895) },
        { ...recepteur, solde: new Decimal(200) },
        updatedTransaction,
        {},
        {},
      ];
    });

    mockPrismaService.transaction.findUnique.mockResolvedValue(
      updatedTransaction,
    );

    const result = await service.confirmerTransaction(transaction.id);

    expect(result).toEqual(updatedTransaction);
    expect(mockPrismaService.historiqueWallet.create).toHaveBeenCalledTimes(2);
    expect(mockPrismaService.historiqueWallet.create).toHaveBeenNthCalledWith(
      1,
      {
        data: {
          walletId: envoyeur.id,
          typeOperation: 'ENVOI',
          montant: transaction.montant,
          soldeApres: expect.any(Decimal),
        },
      },
    );
    expect(mockPrismaService.historiqueWallet.create).toHaveBeenNthCalledWith(
      2,
      {
        data: {
          walletId: recepteur.id,
          typeOperation: 'RECEPTION',
          montant: transaction.montant,
          soldeApres: expect.any(Decimal),
        },
      },
    );
  });

  it('should calculate total for transaction lines', async () => {
    const transaction = {
      id: 'tx2',
      lignes: [{ sousTotal: new Decimal(10) }, { sousTotal: new Decimal(20) }],
    };

    mockPrismaService.transaction.findUnique.mockResolvedValueOnce(transaction);

    const result = await service.calculerTotal('tx2');

    expect(result).toEqual(new Decimal(30));
  });

  it('should return 0 if transaction has no lines', async () => {
    const transaction = {
      id: 'tx3',
      lignes: [],
    };

    mockPrismaService.transaction.findUnique.mockResolvedValueOnce(transaction);

    const result = await service.calculerTotal('tx3');

    expect(result).toEqual(new Decimal(0));
  });

  it('should return separate totals (sent/received) for wallet transactions by statut', async () => {
    const wallet = { id: 'wallet1' };
    mockPrismaService.portefeuille.findUnique.mockResolvedValueOnce(wallet);
    mockPrismaService.transaction.aggregate
      .mockResolvedValueOnce({ _sum: { montant: new Decimal(500) } }) // sent
      .mockResolvedValueOnce({ _sum: { montant: new Decimal(250) } }); // received

    const result = await service.getTotalTransactionsByStatut(
      'wallet1',
      'INITIE',
    );

    expect(result).toEqual({
      walletId: 'wallet1',
      statut: 'INITIE',
      totalEnvoye: new Decimal(500),
      totalRecu: new Decimal(250),
      grand_total: new Decimal(750),
    });
    expect(mockPrismaService.transaction.aggregate).toHaveBeenCalledTimes(2);
    expect(mockPrismaService.transaction.aggregate).toHaveBeenNthCalledWith(1, {
      where: { statut: 'INITIE', envoyeurId: 'wallet1' },
      _sum: { montant: true },
    });
    expect(mockPrismaService.transaction.aggregate).toHaveBeenNthCalledWith(2, {
      where: { statut: 'INITIE', recepteurId: 'wallet1' },
      _sum: { montant: true },
    });
  });

  it('should reject initierTransaction when envoyeurId and recepteurId are identical', async () => {
    const wallet = { id: 'same_wallet', solde: new Decimal(1000) };

    mockPrismaService.portefeuille.findUnique
      .mockResolvedValueOnce(wallet)
      .mockResolvedValueOnce(wallet);

    await expect(
      service.initierTransaction({
        envoyeurId: 'same_wallet',
        recepteurId: 'same_wallet',
        montant: 100,
        type: 'ENVOI',
      }),
    ).rejects.toThrow(
      "Vous ne pouvez pas vous envoyer de l'argent à vous-même",
    );
  });

  it('should list transactions by statut (INITIE)', async () => {
    const wallet = { id: 'wallet1' };
    const transactions = [
      {
        id: 'tx1',
        envoyeurId: 'wallet1',
        recepteurId: 'wallet2',
        montant: new Decimal(100),
        statut: 'INITIE',
        type: 'ENVOI',
        date: new Date(),
        envoyeur: { id: 'wallet1', utilisateurId: 'user1' },
        recepteur: { id: 'wallet2', utilisateurId: 'user2' },
      },
      {
        id: 'tx2',
        envoyeurId: 'wallet3',
        recepteurId: 'wallet1',
        montant: new Decimal(200),
        statut: 'INITIE',
        type: 'ENVOI',
        date: new Date(),
        envoyeur: { id: 'wallet3', utilisateurId: 'user3' },
        recepteur: { id: 'wallet1', utilisateurId: 'user1' },
      },
    ];

    mockPrismaService.portefeuille.findUnique.mockResolvedValueOnce(wallet);
    mockPrismaService.transaction.findMany.mockResolvedValueOnce(transactions);

    const result = await service.listTransactionsByStatut('wallet1', 'INITIE');

    expect(result).toEqual(transactions);
    expect(mockPrismaService.transaction.findMany).toHaveBeenCalledWith({
      where: {
        statut: 'INITIE',
        OR: [{ envoyeurId: 'wallet1' }, { recepteurId: 'wallet1' }],
      },
      include: {
        envoyeur: true,
        recepteur: true,
      },
      orderBy: { date: 'desc' },
    });
  });

  it('should add a line and update transaction montant', async () => {
    const transaction = {
      id: 'tx4',
      lignes: [{ sousTotal: new Decimal(50) }],
      montant: new Decimal(50),
    };

    mockPrismaService.transaction.findUnique.mockResolvedValueOnce(transaction);
    mockPrismaService.ligneTransaction = {
      create: jest.fn().mockResolvedValue({
        id: 'lt1',
        transactionId: 'tx4',
        produitId: 'prod1',
        quantite: 2,
        prixUnitaire: new Decimal(10),
        sousTotal: new Decimal(20),
      }),
    };

    mockPrismaService.transaction.update.mockResolvedValue({
      ...transaction,
      montant: new Decimal(70),
    });

    const result = await service.ajouterLigne('tx4', 'prod1', 2, 10);

    expect(result).toHaveProperty('id', 'lt1');
    expect(mockPrismaService.ligneTransaction.create).toHaveBeenCalledWith({
      data: {
        transactionId: 'tx4',
        produitId: 'prod1',
        quantite: 2,
        prixUnitaire: new Decimal(10),
        sousTotal: new Decimal(20),
      },
    });
    expect(mockPrismaService.transaction.update).toHaveBeenCalledWith({
      where: { id: 'tx4' },
      data: { montant: new Decimal(70) },
    });
  });

  it('should create and retrieve boutique + generate QR code', async () => {
    const boutiqueData = {
      id: 'b1',
      proprietaireId: 'user1',
      nomBoutique: 'MaBoutique',
      adresse: '123 rue',
      categorie: 'Mode',
      photoProfil: 'p.png',
      photoCouverture: 'c.png',
      badges: [],
      noteGlobale: 0,
      statut: 'ACTIF',
    };

    mockPrismaService.utilisateur = {
      findUnique: jest.fn().mockResolvedValue({ id: 'user1' }),
    };
    mockPrismaService.boutique.create.mockResolvedValue(boutiqueData);
    mockPrismaService.boutique.findUnique.mockResolvedValue(boutiqueData);

    const created = await service.createBoutique({
      proprietaireId: 'user1',
      nomBoutique: 'MaBoutique',
      adresse: '123 rue',
      categorie: 'Mode',
      photoProfil: 'p.png',
      photoCouverture: 'c.png',
    });

    expect(created).toEqual(boutiqueData);

    const boutique = await service.voirBoutique('b1');
    expect(boutique).toEqual(boutiqueData);

    const qr = await service.genererQRCode('b1');
    expect(qr).toHaveProperty('boutiqueId', 'b1');
    expect(qr).toHaveProperty('qrCode');
  });

  it('should update boutique badges/note/statut and list by categorie', async () => {
    const boutiqueData = {
      id: 'b1',
      proprietaireId: 'user1',
      nomBoutique: 'MaBoutique',
      adresse: '123 rue',
      categorie: 'Mode',
      photoProfil: 'p.png',
      photoCouverture: 'c.png',
      badges: ['top'],
      noteGlobale: 4.5,
      statut: 'ACTIF',
      qrCode: 'abc',
    };

    mockPrismaService.boutique.findUnique.mockResolvedValueOnce(boutiqueData);
    mockPrismaService.boutique.update.mockResolvedValue({
      ...boutiqueData,
      badges: ['top', 'new'],
    });

    const updated = await service.updateBoutique('b1', {
      badges: ['top', 'new'],
      noteGlobale: 4.8,
      statut: 'ACTIF',
    });
    expect(updated.badges).toEqual(['top', 'new']);

    mockPrismaService.boutique.findMany = jest
      .fn()
      .mockResolvedValue([boutiqueData]);
    const listed = await service.listBoutiques('Mode');
    expect(listed).toEqual([boutiqueData]);
  });

  it('should add product to boutique and get produit list', async () => {
    mockPrismaService.boutique.findUnique = jest
      .fn()
      .mockResolvedValue({ id: 'b1' });
    mockPrismaService.produit = {
      create: jest.fn().mockResolvedValue({
        id: 'p1',
        boutiqueId: 'b1',
        nom: 'Produit1',
        description: 'desc',
        prix: new Decimal(10),
        stock: 100,
        categorie: 'Mode',
      }),
      findMany: jest.fn().mockResolvedValue([{ id: 'p1' }]),
    };

    const created = await service.ajouterProduit({
      boutiqueId: 'b1',
      nom: 'Produit1',
      description: 'desc',
      prix: 10,
      stock: 100,
      categorie: 'Mode',
    });

    expect(created).toHaveProperty('id', 'p1');

    const produits = await service.getProduitsBoutique('b1');
    expect(produits).toEqual([{ id: 'p1' }]);
  });

  it('should create, validate and reject KYC', async () => {
    const user = { id: 'u1' };
    const kycRequest = {
      id: 'kyc1',
      utilisateurId: user.id,
      typeDocument: 'CNI',
      photoDocument: 'doc.jpg',
      selfieVideo: 'selfie.mp4',
      statut: 'EN_ATTENTE',
      dateVerif: new Date(),
    };

    mockPrismaService.utilisateur.findUnique.mockResolvedValueOnce(user);
    mockPrismaService.kYC.findUnique.mockResolvedValueOnce(null);
    mockPrismaService.kYC.create.mockResolvedValueOnce(kycRequest);

    const created = await service.creerKyc({
      utilisateurId: user.id,
      typeDocument: 'CNI',
      photoDocument: 'doc.jpg',
      selfieVideo: 'selfie.mp4',
    });

    expect(created).toEqual(kycRequest);

    mockPrismaService.kYC.findUnique.mockResolvedValueOnce(kycRequest);
    mockPrismaService.kYC.update.mockResolvedValueOnce({
      ...kycRequest,
      statut: 'VALIDE',
    });
    mockPrismaService.portefeuille.update.mockResolvedValueOnce({}); // Mock pour la mise à jour du plafond
    mockPrismaService.kYC.findUnique.mockResolvedValueOnce({
      ...kycRequest,
      statut: 'VALIDE',
    }); // Mock pour le find après transaction

    const validated = await service.validerKyc('kyc1');
    expect(validated).toBeDefined();
    expect(validated!.statut).toEqual('VALIDE');
    expect(mockPrismaService.portefeuille.update).toHaveBeenCalledWith({
      where: { utilisateurId: kycRequest.utilisateurId },
      data: { plafondEnvoi: new Decimal(2000000) },
    });

    mockPrismaService.kYC.findUnique.mockResolvedValueOnce(kycRequest);
    mockPrismaService.kYC.update.mockResolvedValueOnce({
      ...kycRequest,
      statut: 'REJETE',
    });

    const rejected = await service.rejeterKyc('kyc1');
    expect(rejected.statut).toEqual('REJETE');
  });

  it('should list KYC with filter and pagination', async () => {
    const items = [
      { id: 'kyc1', statut: 'EN_ATTENTE', dateVerif: new Date() },
      { id: 'kyc2', statut: 'VALIDE', dateVerif: new Date() },
    ];

    mockPrismaService.kYC.findMany.mockResolvedValueOnce([items[0]]);

    const result = await service.listKyc({
      statut: 'EN_ATTENTE',
      page: 1,
      limit: 1,
    });
    expect(result).toEqual([items[0]]);
    expect(mockPrismaService.kYC.findMany).toHaveBeenCalledWith({
      where: { statut: 'EN_ATTENTE' },
      skip: 0,
      take: 1,
      orderBy: { dateVerif: 'desc' },
    });
  });

  it('should patch KYC fields', async () => {
    const existing = {
      id: 'kyc1',
      utilisateurId: 'u1',
      typeDocument: 'CNI',
      photoDocument: 'old.jpg',
      selfieVideo: 'old.mp4',
      statut: 'EN_ATTENTE',
      dateVerif: new Date('2026-01-01T00:00:00.000Z'),
    };
    mockPrismaService.kYC.findUnique.mockResolvedValueOnce(existing);
    mockPrismaService.kYC.update.mockResolvedValueOnce({
      ...existing,
      selfieVideo: 'new.mp4',
      statut: 'VALIDE',
      dateVerif: expect.any(Date),
    });

    const result = await service.patchKyc('kyc1', {
      selfieVideo: 'new.mp4',
      statut: 'VALIDE',
    });
    expect(result.selfieVideo).toEqual('new.mp4');
    expect(result.statut).toEqual('VALIDE');
  });

  it('should verify and update monthly sending limit', async () => {
    const now = new Date();
    const wallet = {
      id: 'w1',
      plafondEnvoi: new Decimal(200000),
      totalEnvoiMois: new Decimal(50000),
      resetMoisDate: now,
    };

    mockPrismaService.portefeuille.findUnique.mockResolvedValueOnce(wallet);
    mockPrismaService.portefeuille.update.mockResolvedValueOnce({
      ...wallet,
      totalEnvoiMois: new Decimal(75000),
    });

    await service['verifierEtMettreAJourPlafondMensuel'](
      'w1',
      new Decimal(25000),
    );

    expect(mockPrismaService.portefeuille.update).toHaveBeenCalledWith({
      where: { id: 'w1' },
      data: {
        totalEnvoiMois: new Decimal(75000),
        resetMoisDate: wallet.resetMoisDate,
      },
    });
  });

  it('should reset monthly counter for new month', async () => {
    const wallet = {
      id: 'w1',
      plafondEnvoi: new Decimal(200000),
      totalEnvoiMois: new Decimal(150000),
      resetMoisDate: new Date('2026-02-15'), // Mois précédent
    };

    mockPrismaService.portefeuille.findUnique.mockResolvedValueOnce(wallet);
    mockPrismaService.portefeuille.update.mockResolvedValueOnce({
      ...wallet,
      totalEnvoiMois: new Decimal(50000),
      resetMoisDate: expect.any(Date),
    });

    await service['verifierEtMettreAJourPlafondMensuel'](
      'w1',
      new Decimal(50000),
    );

    expect(mockPrismaService.portefeuille.update).toHaveBeenCalledWith({
      where: { id: 'w1' },
      data: {
        totalEnvoiMois: new Decimal(50000),
        resetMoisDate: expect.any(Date),
      },
    });
  });

  it('should throw error when monthly limit exceeded', async () => {
    const wallet = {
      id: 'w1',
      plafondEnvoi: new Decimal(200000),
      totalEnvoiMois: new Decimal(180000),
      resetMoisDate: new Date(),
    };

    mockPrismaService.portefeuille.findUnique.mockResolvedValueOnce(wallet);

    await expect(
      service['verifierEtMettreAJourPlafondMensuel']('w1', new Decimal(25000)),
    ).rejects.toThrow("Plafond mensuel d'envoi dépassé");
  });
});
