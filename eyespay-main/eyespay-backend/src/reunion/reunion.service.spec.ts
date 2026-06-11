import { Test, TestingModule } from '@nestjs/testing';
import { ReunionService } from './reunion.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException, BadRequestException } from '@nestjs/common';
import { Decimal } from '@prisma/client/runtime/library';

describe('ReunionService', () => {
  let service: ReunionService;

  const mockPrismaService = {
    utilisateur: {
      findUnique: jest.fn(),
    },
    reunion: {
      create: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      findMany: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReunionService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<ReunionService>(ReunionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('creer', () => {
    it('should create a reunion successfully', async () => {
      const createData = {
        adminId: 'admin-uuid',
        nom: 'Tontine Mensuelle',
        montantCible: 100000,
        dateEcheance: '2026-12-31',
      };

      const mockAdmin = { id: 'admin-uuid', nom: 'Admin User' };
      const mockReunion = {
        id: 'reunion-uuid',
        ...createData,
        montantCollecte: new Decimal(0),
        statut: 'INITIE',
        membres: [],
        dateEcheance: new Date(createData.dateEcheance),
      };

      mockPrismaService.utilisateur.findUnique.mockResolvedValue(mockAdmin);
      mockPrismaService.reunion.create.mockResolvedValue(mockReunion);

      const result = await service.creer(createData);

      expect(mockPrismaService.utilisateur.findUnique).toHaveBeenCalledWith({
        where: { id: createData.adminId },
      });
      expect(mockPrismaService.reunion.create).toHaveBeenCalledWith({
        data: {
          adminId: createData.adminId,
          nom: createData.nom,
          montantCible: new Decimal(createData.montantCible),
          montantCollecte: new Decimal(0),
          dateEcheance: new Date(createData.dateEcheance),
          statut: 'INITIE',
          membres: [],
        },
      });
      expect(result).toEqual(mockReunion);
    });

    it('should throw NotFoundException if admin not found', async () => {
      const createData = {
        adminId: 'invalid-admin-id',
        nom: 'Tontine Mensuelle',
        montantCible: 100000,
        dateEcheance: '2026-12-31',
      };

      mockPrismaService.utilisateur.findUnique.mockResolvedValue(null);

      await expect(service.creer(createData)).rejects.toThrow(
        NotFoundException,
      );
      expect(mockPrismaService.utilisateur.findUnique).toHaveBeenCalledWith({
        where: { id: createData.adminId },
      });
    });
  });

  describe('inviter', () => {
    it('should invite a member successfully', async () => {
      const reunionId = 'reunion-uuid';
      const membreId = 'member-uuid';

      const mockReunion = {
        id: reunionId,
        statut: 'INITIE',
        membres: [],
      };
      const mockMember = { id: membreId, nom: 'Member User' };
      const updatedReunion = {
        ...mockReunion,
        membres: [membreId],
      };

      mockPrismaService.reunion.findUnique.mockResolvedValue(mockReunion);
      mockPrismaService.utilisateur.findUnique.mockResolvedValue(mockMember);
      mockPrismaService.reunion.update.mockResolvedValue(updatedReunion);

      const result = await service.inviter(reunionId, membreId);

      expect(mockPrismaService.reunion.findUnique).toHaveBeenCalledWith({
        where: { id: reunionId },
      });
      expect(mockPrismaService.utilisateur.findUnique).toHaveBeenCalledWith({
        where: { id: membreId },
      });
      expect(mockPrismaService.reunion.update).toHaveBeenCalledWith({
        where: { id: reunionId },
        data: {
          membres: { push: membreId },
        },
      });
      expect(result).toEqual(updatedReunion);
    });

    it('should throw NotFoundException if reunion not found', async () => {
      const reunionId = 'invalid-reunion-id';
      const membreId = 'member-uuid';

      mockPrismaService.reunion.findUnique.mockResolvedValue(null);

      await expect(service.inviter(reunionId, membreId)).rejects.toThrow(
        NotFoundException,
      );
    });

    it('should throw BadRequestException if reunion is closed', async () => {
      const reunionId = 'reunion-uuid';
      const membreId = 'member-uuid';

      const mockReunion = {
        id: reunionId,
        statut: 'CLOTURE',
        membres: [],
      };

      mockPrismaService.reunion.findUnique.mockResolvedValue(mockReunion);

      await expect(service.inviter(reunionId, membreId)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('should throw NotFoundException if member not found', async () => {
      const reunionId = 'reunion-uuid';
      const membreId = 'invalid-member-id';

      const mockReunion = {
        id: reunionId,
        statut: 'INITIE',
        membres: [],
      };

      mockPrismaService.reunion.findUnique.mockResolvedValue(mockReunion);
      mockPrismaService.utilisateur.findUnique.mockResolvedValue(null);

      await expect(service.inviter(reunionId, membreId)).rejects.toThrow(
        NotFoundException,
      );
    });

    it('should throw BadRequestException if member already invited', async () => {
      const reunionId = 'reunion-uuid';
      const membreId = 'member-uuid';

      const mockReunion = {
        id: reunionId,
        statut: 'INITIE',
        membres: [membreId],
      };
      const mockMember = { id: membreId, nom: 'Member User' };

      mockPrismaService.reunion.findUnique.mockResolvedValue(mockReunion);
      mockPrismaService.utilisateur.findUnique.mockResolvedValue(mockMember);

      await expect(service.inviter(reunionId, membreId)).rejects.toThrow(
        BadRequestException,
      );
    });
  });

  describe('cloturer', () => {
    it('should close a reunion successfully', async () => {
      const reunionId = 'reunion-uuid';

      const mockReunion = {
        id: reunionId,
        statut: 'EN_COURS',
      };
      const updatedReunion = {
        ...mockReunion,
        statut: 'CLOTURE',
      };

      mockPrismaService.reunion.findUnique.mockResolvedValue(mockReunion);
      mockPrismaService.reunion.update.mockResolvedValue(updatedReunion);

      const result = await service.cloturer(reunionId);

      expect(mockPrismaService.reunion.findUnique).toHaveBeenCalledWith({
        where: { id: reunionId },
      });
      expect(mockPrismaService.reunion.update).toHaveBeenCalledWith({
        where: { id: reunionId },
        data: {
          statut: 'CLOTURE',
        },
      });
      expect(result).toEqual(updatedReunion);
    });

    it('should throw NotFoundException if reunion not found', async () => {
      const reunionId = 'invalid-reunion-id';

      mockPrismaService.reunion.findUnique.mockResolvedValue(null);

      await expect(service.cloturer(reunionId)).rejects.toThrow(
        NotFoundException,
      );
    });

    it('should throw BadRequestException if reunion already closed', async () => {
      const reunionId = 'reunion-uuid';

      const mockReunion = {
        id: reunionId,
        statut: 'CLOTURE',
      };

      mockPrismaService.reunion.findUnique.mockResolvedValue(mockReunion);

      await expect(service.cloturer(reunionId)).rejects.toThrow(
        BadRequestException,
      );
    });
  });

  describe('findAll', () => {
    it('should return all reunions with admin info', async () => {
      const mockReunions = [
        {
          id: 'reunion-1',
          nom: 'Tontine 1',
          admin: {
            id: 'admin-1',
            nom: 'Admin 1',
            email: 'admin1@example.com',
          },
        },
        {
          id: 'reunion-2',
          nom: 'Tontine 2',
          admin: {
            id: 'admin-2',
            nom: 'Admin 2',
            email: 'admin2@example.com',
          },
        },
      ];

      mockPrismaService.reunion.findMany.mockResolvedValue(mockReunions);

      const result = await service.findAll();

      expect(mockPrismaService.reunion.findMany).toHaveBeenCalledWith({
        include: {
          admin: {
            select: {
              id: true,
              nom: true,
              email: true,
            },
          },
        },
      });
      expect(result).toEqual(mockReunions);
    });
  });

  describe('findOne', () => {
    it('should return a reunion with admin info', async () => {
      const reunionId = 'reunion-uuid';
      const mockReunion = {
        id: reunionId,
        nom: 'Tontine Mensuelle',
        admin: {
          id: 'admin-uuid',
          nom: 'Admin User',
          email: 'admin@example.com',
        },
      };

      mockPrismaService.reunion.findUnique.mockResolvedValue(mockReunion);

      const result = await service.findOne(reunionId);

      expect(mockPrismaService.reunion.findUnique).toHaveBeenCalledWith({
        where: { id: reunionId },
        include: {
          admin: {
            select: {
              id: true,
              nom: true,
              email: true,
            },
          },
        },
      });
      expect(result).toEqual(mockReunion);
    });

    it('should throw NotFoundException if reunion not found', async () => {
      const reunionId = 'invalid-reunion-id';

      mockPrismaService.reunion.findUnique.mockResolvedValue(null);

      await expect(service.findOne(reunionId)).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
