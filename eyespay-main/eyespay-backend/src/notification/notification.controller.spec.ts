import { Test, TestingModule } from '@nestjs/testing';
import { NotificationController } from './notification.controller';
import { NotificationService } from './notification.service';
import { NotificationTypeDto } from './dto/create-notification.dto';

describe('NotificationController', () => {
  let controller: NotificationController;

  const mockNotificationService = {
    envoyer: jest.fn(),
    marquerLue: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotificationController],
      providers: [
        {
          provide: NotificationService,
          useValue: mockNotificationService,
        },
      ],
    }).compile();

    controller = module.get<NotificationController>(NotificationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('envoyer', () => {
    it('should call notificationService.envoyer', async () => {
      const dto = {
        utilisateurId: 'user-uuid',
        type: NotificationTypeDto.INFO,
        message: 'Message de notification',
        lue: false,
        entiteId: 'entite-uuid',
        dateEnvoi: '2026-04-04T12:00:00.000Z',
      };
      const result = { id: 'notification-uuid', ...dto };

      mockNotificationService.envoyer.mockResolvedValue(result);

      expect(await controller.envoyer(dto)).toEqual(result);
      expect(mockNotificationService.envoyer).toHaveBeenCalledWith(dto);
    });
  });

  describe('marquerLue', () => {
    it('should call notificationService.marquerLue', async () => {
      const notificationId = 'notification-uuid';
      const result = { id: notificationId, lue: true };

      mockNotificationService.marquerLue.mockResolvedValue(result);

      expect(await controller.marquerLue(notificationId)).toEqual(result);
      expect(mockNotificationService.marquerLue).toHaveBeenCalledWith(
        notificationId,
      );
    });
  });
});
