import { Test, TestingModule } from '@nestjs/testing';
import { ParticipationController } from './participation.controller';
import { ParticipationService } from './participation.service';

describe('ParticipationController', () => {
  let controller: ParticipationController;

  const mockParticipationService = {
    payer: jest.fn(),
    annuler: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ParticipationController],
      providers: [
        {
          provide: ParticipationService,
          useValue: mockParticipationService,
        },
      ],
    }).compile();

    controller = module.get<ParticipationController>(ParticipationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('payer', () => {
    it('should call participationService.payer', async () => {
      const participationId = 'participation-uuid';
      const result = { id: participationId, statut: 'PAYE' };

      mockParticipationService.payer.mockResolvedValue(result);

      expect(await controller.payer(participationId)).toEqual(result);
      expect(mockParticipationService.payer).toHaveBeenCalledWith(
        participationId,
      );
    });
  });

  describe('annuler', () => {
    it('should call participationService.annuler', async () => {
      const participationId = 'participation-uuid';
      const result = { id: participationId, statut: 'ANNULE' };

      mockParticipationService.annuler.mockResolvedValue(result);

      expect(await controller.annuler(participationId)).toEqual(result);
      expect(mockParticipationService.annuler).toHaveBeenCalledWith(
        participationId,
      );
    });
  });
});
