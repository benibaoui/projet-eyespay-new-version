import { Test, TestingModule } from '@nestjs/testing';
import { ParticipationService } from './participation.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException, BadRequestException } from '@nestjs/common';

describe('ParticipationService', () => {
  let service: ParticipationService;

  const mockPrismaService = {
    participation: {
      findUnique: jest.fn(),
      update: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ParticipationService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<ParticipationService>(ParticipationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('payer', () => {
    it('should mark participation as paid', async () => {
      const participationId = 'participation-uuid';
      const mockParticipation = { id: participationId, statut: 'EN_ATTENTE' };
      const updatedParticipation = { id: participationId, statut: 'PAYE' };

      mockPrismaService.participation.findUnique.mockResolvedValue(
        mockParticipation,
      );
      mockPrismaService.participation.update.mockResolvedValue(
        updatedParticipation,
      );

      const result = await service.payer(participationId);

      expect(mockPrismaService.participation.findUnique).toHaveBeenCalledWith({
        where: { id: participationId },
      });
      expect(mockPrismaService.participation.update).toHaveBeenCalledWith({
        where: { id: participationId },
        data: { statut: 'PAYE' },
      });
      expect(result).toEqual(updatedParticipation);
    });

    it('should throw NotFoundException if participation not found', async () => {
      mockPrismaService.participation.findUnique.mockResolvedValue(null);

      await expect(service.payer('invalid-id')).rejects.toThrow(
        NotFoundException,
      );
    });

    it('should throw BadRequestException if participation already paid', async () => {
      const participationId = 'participation-uuid';
      const mockParticipation = { id: participationId, statut: 'PAYE' };

      mockPrismaService.participation.findUnique.mockResolvedValue(
        mockParticipation,
      );

      await expect(service.payer(participationId)).rejects.toThrow(
        BadRequestException,
      );
    });
  });

  describe('annuler', () => {
    it('should cancel a participation', async () => {
      const participationId = 'participation-uuid';
      const mockParticipation = { id: participationId, statut: 'EN_ATTENTE' };
      const updatedParticipation = { id: participationId, statut: 'ANNULE' };

      mockPrismaService.participation.findUnique.mockResolvedValue(
        mockParticipation,
      );
      mockPrismaService.participation.update.mockResolvedValue(
        updatedParticipation,
      );

      const result = await service.annuler(participationId);

      expect(mockPrismaService.participation.findUnique).toHaveBeenCalledWith({
        where: { id: participationId },
      });
      expect(mockPrismaService.participation.update).toHaveBeenCalledWith({
        where: { id: participationId },
        data: { statut: 'ANNULE' },
      });
      expect(result).toEqual(updatedParticipation);
    });

    it('should throw NotFoundException if participation not found', async () => {
      mockPrismaService.participation.findUnique.mockResolvedValue(null);

      await expect(service.annuler('invalid-id')).rejects.toThrow(
        NotFoundException,
      );
    });

    it('should throw BadRequestException if participation already cancelled', async () => {
      const participationId = 'participation-uuid';
      const mockParticipation = { id: participationId, statut: 'ANNULE' };

      mockPrismaService.participation.findUnique.mockResolvedValue(
        mockParticipation,
      );

      await expect(service.annuler(participationId)).rejects.toThrow(
        BadRequestException,
      );
    });
  });
});
