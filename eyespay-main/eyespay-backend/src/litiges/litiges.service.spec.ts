import { Test, TestingModule } from '@nestjs/testing';
import { LitigesService } from './litiges.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLitigeDto } from './dto/create-litige.dto';
import { TypeDecision } from './dto/decision-litige.dto';
import { Decimal } from '@prisma/client/runtime/library';

describe('LitigesService', () => {
  let service: LitigesService;

  const mockPrismaService = {
    commande: {
      findUnique: jest.fn(),
      update: jest.fn(),
    },
    litige: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    messageLitige: {
      create: jest.fn(),
    },
    $transaction: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LitigesService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<LitigesService>(LitigesService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a litige for the buyer', async () => {
    const creationData: CreateLitigeDto = {
      commandeId: 'cmd-1',
      motif: 'PRODUIT_NON_CONFORME',
      description: 'Le produit ne correspond pas.',
      preuves: ['https://example.com/photo1.jpg'],
    };

    mockPrismaService.commande.findUnique.mockResolvedValue({
      id: 'cmd-1',
      acheteurId: 'user-1',
      vendeurId: 'seller-1',
      montantTotal: new Decimal(1500),
      statutEscrow: 'INITIE',
      dateCommande: new Date(),
      dateLivraison: new Date(),
      adresseLivraison: 'Rue',
    });
    mockPrismaService.litige.findUnique.mockResolvedValue(null);
    mockPrismaService.litige.create.mockResolvedValue({
      id: 'litige-1',
      ...creationData,
      acheteurId: 'user-1',
      vendeurId: 'seller-1',
      montant: new Decimal(1500),
      statut: 'OUVERT',
      preuves: creationData.preuves,
      dateOuverture: new Date(),
      updatedAt: new Date(),
    });

    const result = await service.create(creationData, 'user-1');

    expect(result).toHaveProperty('id', 'litige-1');
    expect(mockPrismaService.litige.create).toHaveBeenCalled();
  });

  it('should reject a non-buyer when opening a litige', async () => {
    const creationData: CreateLitigeDto = {
      commandeId: 'cmd-2',
      motif: 'PRODUIT_NON_RECU',
      description: 'Produit non reçu.',
      preuves: ['https://example.com/photo2.jpg'],
    };

    mockPrismaService.commande.findUnique.mockResolvedValue({
      id: 'cmd-2',
      acheteurId: 'user-1',
      vendeurId: 'seller-1',
      montantTotal: new Decimal(2000),
      statutEscrow: 'INITIE',
      dateCommande: new Date(),
      dateLivraison: new Date(),
      adresseLivraison: 'Rue',
    });

    await expect(service.create(creationData, 'other-user')).rejects.toThrow(
      "Seul l'acheteur peut ouvrir un litige pour cette commande",
    );
  });

  it('should resolve a litige by refunding the buyer', async () => {
    mockPrismaService.litige.findUnique.mockResolvedValue({
      id: 'litige-3',
      commandeId: 'cmd-3',
      acheteurId: 'user-1',
      vendeurId: 'seller-1',
      montant: new Decimal(2000),
      statut: 'EN_INSTRUCTION',
      decision: null,
      noteAdmin: null,
      adminId: null,
      dateOuverture: new Date(),
      updatedAt: new Date(),
    });

    mockPrismaService.$transaction.mockImplementation(async (operations) => {
      await Promise.all(operations);
      return [];
    });
    mockPrismaService.litige.findUnique.mockResolvedValueOnce({
      id: 'litige-3',
      commandeId: 'cmd-3',
      acheteurId: 'user-1',
      vendeurId: 'seller-1',
      montant: new Decimal(2000),
      statut: 'EN_INSTRUCTION',
      decision: null,
      noteAdmin: null,
      adminId: null,
      dateOuverture: new Date(),
      updatedAt: new Date(),
    });
    mockPrismaService.litige.findUnique.mockResolvedValueOnce({
      id: 'litige-3',
      commandeId: 'cmd-3',
      acheteurId: 'user-1',
      vendeurId: 'seller-1',
      montant: new Decimal(2000),
      statut: 'RESOLU_ACHETEUR',
      decision: TypeDecision.REMBOURSER_ACHETEUR,
      noteAdmin: 'Remboursement approuvé',
      adminId: 'admin-1',
      dateOuverture: new Date(),
      dateResolution: new Date(),
      updatedAt: new Date(),
    });

    const result = await service.decision(
      'litige-3',
      {
        decision: TypeDecision.REMBOURSER_ACHETEUR,
        noteAdmin: 'Remboursement approuvé',
      },
      'admin-1',
    );

    expect(result).toHaveProperty('statut', 'RESOLU_ACHETEUR');
    expect(mockPrismaService.$transaction).toHaveBeenCalled();
  });
});
