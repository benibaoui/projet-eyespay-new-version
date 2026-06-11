import { Test, TestingModule } from '@nestjs/testing';
import { PublicationController } from './publication.controller';
import { PublicationService } from './publication.service';
import { PublicationTypeDto } from './dto/create-publication.dto';

describe('PublicationController', () => {
  let controller: PublicationController;

  const mockPublicationService = {
    publier: jest.fn(),
    aimer: jest.fn(),
    partager: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PublicationController],
      providers: [
        {
          provide: PublicationService,
          useValue: mockPublicationService,
        },
      ],
    }).compile();

    controller = module.get<PublicationController>(PublicationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('publier', () => {
    it('should call service.publier', async () => {
      const dto = {
        auteurId: 'auteur-uuid',
        avisClientId: 'avis-uuid',
        type: PublicationTypeDto.IMAGE,
        contenu: 'Contenu',
        mediaUrl: 'https://example.com/image.jpg',
        liensPreuve: true,
        datePublication: '2026-04-04T12:00:00.000Z',
      };
      const result = { id: 'publication-uuid', ...dto };

      mockPublicationService.publier.mockResolvedValue(result);

      expect(await controller.publier(dto)).toEqual(result);
      expect(mockPublicationService.publier).toHaveBeenCalledWith(dto);
    });
  });

  describe('aimer', () => {
    it('should call service.aimer', async () => {
      const id = 'publication-uuid';
      const result = { id, nbJaimes: 1 };

      mockPublicationService.aimer.mockResolvedValue(result);

      expect(await controller.aimer(id)).toEqual(result);
      expect(mockPublicationService.aimer).toHaveBeenCalledWith(id);
    });
  });

  describe('partager', () => {
    it('should call service.partager', async () => {
      const id = 'publication-uuid';
      const result = { id, nbPartages: 1 };

      mockPublicationService.partager.mockResolvedValue(result);

      expect(await controller.partager(id)).toEqual(result);
      expect(mockPublicationService.partager).toHaveBeenCalledWith(id);
    });
  });
});
