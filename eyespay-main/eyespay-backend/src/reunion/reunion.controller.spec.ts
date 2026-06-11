import { Test, TestingModule } from '@nestjs/testing';
import { ReunionController } from './reunion.controller';
import { ReunionService } from './reunion.service';

describe('ReunionController', () => {
  let controller: ReunionController;

  const mockReunionService = {
    creer: jest.fn(),
    inviter: jest.fn(),
    cloturer: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ReunionController],
      providers: [
        {
          provide: ReunionService,
          useValue: mockReunionService,
        },
      ],
    }).compile();

    controller = module.get<ReunionController>(ReunionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('creer', () => {
    it('should create a reunion for a connected client', async () => {
      const createReunionDto = {
        nom: 'Tontine Mensuelle',
        montantCible: 100000,
        dateEcheance: '2026-12-31',
      };

      const mockResult = {
        id: 'reunion-uuid',
        adminId: 'client-uuid',
        ...createReunionDto,
        montantCollecte: 0,
        statut: 'INITIE',
        membres: [],
        dateEcheance: new Date(createReunionDto.dateEcheance),
      };

      mockReunionService.creer.mockResolvedValue(mockResult);

      const result = await controller.creer(createReunionDto, {
        user: {
          id: 'client-uuid',
          email: 'client@example.com',
          typeCompte: 'CLIENT',
        },
      } as any);

      expect(mockReunionService.creer).toHaveBeenCalledWith({
        adminId: 'client-uuid',
        nom: createReunionDto.nom,
        montantCible: createReunionDto.montantCible,
        dateEcheance: createReunionDto.dateEcheance,
      });
      expect(result).toEqual(mockResult);
    });

    it('should allow an admin to create a reunion for a client administrator', async () => {
      const createReunionDto = {
        nom: 'Tontine Admin',
        montantCible: 200000,
        dateEcheance: '2026-12-31',
        clientId: 'client-uuid',
      };

      const mockResult = {
        id: 'reunion-uuid',
        adminId: 'client-uuid',
        ...createReunionDto,
        montantCollecte: 0,
        statut: 'INITIE',
        membres: [],
        dateEcheance: new Date(createReunionDto.dateEcheance),
      };

      mockReunionService.creer.mockResolvedValue(mockResult);

      const result = await controller.creer(createReunionDto, {
        user: {
          id: 'admin-uuid',
          email: 'admin@example.com',
          typeCompte: 'ADMIN',
        },
      } as any);

      expect(mockReunionService.creer).toHaveBeenCalledWith({
        adminId: 'client-uuid',
        nom: createReunionDto.nom,
        montantCible: createReunionDto.montantCible,
        dateEcheance: createReunionDto.dateEcheance,
      });
      expect(result).toEqual(mockResult);
    });
  });

  describe('findAll', () => {
    it('should return all reunions', async () => {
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

      mockReunionService.findAll.mockResolvedValue(mockReunions);

      const result = await controller.findAll();

      expect(mockReunionService.findAll).toHaveBeenCalled();
      expect(result).toEqual(mockReunions);
    });
  });

  describe('findOne', () => {
    it('should return a reunion by id', async () => {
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

      mockReunionService.findOne.mockResolvedValue(mockReunion);

      const result = await controller.findOne(reunionId);

      expect(mockReunionService.findOne).toHaveBeenCalledWith(reunionId);
      expect(result).toEqual(mockReunion);
    });
  });

  describe('inviter', () => {
    it('should invite a member to a reunion', async () => {
      const reunionId = 'reunion-uuid';
      const inviteReunionDto = { membreId: 'member-uuid' };
      const mockResult = {
        id: reunionId,
        membres: ['member-uuid'],
      };

      mockReunionService.inviter.mockResolvedValue(mockResult);

      const result = await controller.inviter(reunionId, inviteReunionDto);

      expect(mockReunionService.inviter).toHaveBeenCalledWith(
        reunionId,
        inviteReunionDto.membreId,
      );
      expect(result).toEqual(mockResult);
    });
  });

  describe('cloturer', () => {
    it('should close a reunion', async () => {
      const reunionId = 'reunion-uuid';
      const mockResult = {
        id: reunionId,
        statut: 'CLOTURE',
      };

      mockReunionService.cloturer.mockResolvedValue(mockResult);

      const result = await controller.cloturer(reunionId);

      expect(mockReunionService.cloturer).toHaveBeenCalledWith(reunionId);
      expect(result).toEqual(mockResult);
    });
  });
});
