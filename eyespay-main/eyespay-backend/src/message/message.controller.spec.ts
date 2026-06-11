import { Test, TestingModule } from '@nestjs/testing';
import { MessageController } from './message.controller';
import { MessageService } from './message.service';

describe('MessageController', () => {
  let controller: MessageController;

  const mockMessageService = {
    envoyer: jest.fn(),
    supprimer: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MessageController],
      providers: [
        {
          provide: MessageService,
          useValue: mockMessageService,
        },
      ],
    }).compile();

    controller = module.get<MessageController>(MessageController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('envoyer', () => {
    it('should call messageService.envoyer', async () => {
      const dto = {
        expediteurId: 'expediteur-uuid',
        destinataireId: 'destinataire-uuid',
        contenu: 'Salut',
        mediaUrl: 'https://example.com/img.png',
        lu: false,
        dateEnvoi: '2026-04-04T12:00:00.000Z',
      };
      const result = { id: 'message-uuid', ...dto };

      mockMessageService.envoyer.mockResolvedValue(result);

      expect(await controller.envoyer(dto)).toEqual(result);
      expect(mockMessageService.envoyer).toHaveBeenCalledWith(dto);
    });
  });

  describe('supprimer', () => {
    it('should call messageService.supprimer', async () => {
      const messageId = 'message-uuid';
      const result = { id: messageId };

      mockMessageService.supprimer.mockResolvedValue(result);

      expect(await controller.supprimer(messageId)).toEqual(result);
      expect(mockMessageService.supprimer).toHaveBeenCalledWith(messageId);
    });
  });
});
