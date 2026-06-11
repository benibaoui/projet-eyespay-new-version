import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { PrismaService } from '../prisma/prisma.service'; // ✅ chemin corrigé

describe('UsersService', () => {
  let service: UsersService;

  const mockPrismaService = {
    utilisateur: {
      findUnique: jest.fn(),
      create: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
    portefeuille: {
      create: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);

    // ✅ reset des mocks à chaque test
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // ✅ TEST CREATE
  it('should create a user', async () => {
    mockPrismaService.utilisateur.findUnique.mockResolvedValue(null);

    mockPrismaService.utilisateur.create.mockResolvedValue({
      id: '1',
      nom: 'Test',
      email: 'test@mail.com',
      telephone: '12345678',
      typeCompte: 'CLIENT',
      statut: 'ACTIF',
      createdAt: new Date(),
    });

    mockPrismaService.portefeuille.create.mockResolvedValue({
      id: 'w1',
      utilisateurId: '1',
      solde: 0,
      devise: 'FCFA',
      plafondEnvoi: 200000,
      plafondRetrait: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const result = await service.create({
      nom: 'Test',
      email: 'test@mail.com',
      telephone: '12345678',
      motDePasse: 'password',
    });

    expect(result).toHaveProperty('email', 'test@mail.com');
  });

  it('should create an admin without creating a portefeuille', async () => {
    mockPrismaService.utilisateur.findUnique.mockResolvedValue(null);

    mockPrismaService.utilisateur.create.mockResolvedValue({
      id: '2',
      nom: 'Admin',
      email: 'admin@mail.com',
      telephone: '98765432',
      typeCompte: 'ADMIN',
      statut: 'ACTIF',
      createdAt: new Date(),
    });

    const result = await service.create({
      nom: 'Admin',
      email: 'admin@mail.com',
      telephone: '98765432',
      motDePasse: 'adminpass',
      typeCompte: 'admin',
    });

    expect(mockPrismaService.portefeuille.create).not.toHaveBeenCalled();
    expect(result).toHaveProperty('typeCompte', 'ADMIN');
    expect(result.portefeuille).toBeNull();
  });

  // ✅ TEST FIND ALL
  it('should return all users', async () => {
    mockPrismaService.utilisateur.findMany.mockResolvedValue([]);

    const result = await service.findAll();

    expect(result).toEqual([]);
  });

  // ✅ TEST FIND ONE
  it('should return one user', async () => {
    mockPrismaService.utilisateur.findUnique.mockResolvedValue({
      id: '1',
      nom: 'Test',
      email: 'test@mail.com',
    });

    const result = await service.findOne('1');

    expect(result).toHaveProperty('id', '1');
  });

  // ❌ utilisateur non trouvé
  it('should throw if user not found', async () => {
    mockPrismaService.utilisateur.findUnique.mockResolvedValue(null);

    await expect(service.findOne('1')).rejects.toThrow();
  });

  // ✅ DELETE
  it('should delete a user', async () => {
    mockPrismaService.utilisateur.findUnique.mockResolvedValue({
      id: '1',
    });

    mockPrismaService.utilisateur.delete.mockResolvedValue({});

    const result = await service.remove('1');

    expect(result).toEqual({
      message: 'Utilisateur supprimé avec succès',
    });
  });
});
