import { Test, TestingModule } from '@nestjs/testing';
import { NotificationService } from './notification.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException } from '@nestjs/common';
import { NotificationTypeDto } from './dto/create-notification.dto';

describe('NotificationService', () => {
  let service: NotificationService;

  const mockPrismaService = {
    utilisateur: {
      findUnique: jest.fn(),
    },
    notification: {
      create: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotificationService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<NotificationService>(NotificationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('envoyer', () => {
    it('should create a notification successfully', async () => {
      const dto = {
        utilisateurId: 'user-uuid',
        type: NotificationTypeDto.INFO,
        message: 'Nouvelle notification',
        lue: false,
        entiteId: 'entite-uuid',
        dateEnvoi: '2026-04-04T12:00:00.000Z',
      };

      const mockUser = { id: dto.utilisateurId };
      const mockNotification = {
        id: 'notification-uuid',
        ...dto,
        dateEnvoi: new Date(dto.dateEnvoi),
      };

      mockPrismaService.utilisateur.findUnique.mockResolvedValue(mockUser);
      mockPrismaService.notification.create.mockResolvedValue(mockNotification);

      const result = await service.envoyer(dto);

      expect(mockPrismaService.utilisateur.findUnique).toHaveBeenCalledWith({
        where: { id: dto.utilisateurId },
      });
      expect(mockPrismaService.notification.create).toHaveBeenCalledWith({
        data: {
          utilisateurId: dto.utilisateurId,
          type: dto.type,
          message: dto.message,
          lue: dto.lue,
          entiteId: dto.entiteId,
          dateEnvoi: new Date(dto.dateEnvoi),
        },
      });
      expect(result).toEqual(mockNotification);
    });

    it('should throw NotFoundException if utilisateur not found', async () => {
      const dto = {
        utilisateurId: 'invalid-user',
        type: NotificationTypeDto.ALERT,
        message: 'Test',
        lue: false,
        entiteId: 'entite-uuid',
        dateEnvoi: '2026-04-04T12:00:00.000Z',
      };

      mockPrismaService.utilisateur.findUnique.mockResolvedValue(null);

      await expect(service.envoyer(dto)).rejects.toThrow(NotFoundException);
    });
  });

  describe('marquerLue', () => {
    it('should mark notification as read', async () => {
      const notificationId = 'notification-uuid';
      const mockNotification = { id: notificationId, lue: false };
      const updatedNotification = { id: notificationId, lue: true };

      mockPrismaService.notification.findUnique.mockResolvedValue(
        mockNotification,
      );
      mockPrismaService.notification.update.mockResolvedValue(
        updatedNotification,
      );

      const result = await service.marquerLue(notificationId);

      expect(mockPrismaService.notification.findUnique).toHaveBeenCalledWith({
        where: { id: notificationId },
      });
      expect(mockPrismaService.notification.update).toHaveBeenCalledWith({
        where: { id: notificationId },
        data: { lue: true },
      });
      expect(result).toEqual(updatedNotification);
    });

    it('should throw NotFoundException if notification not found', async () => {
      const notificationId = 'invalid-notification';
      mockPrismaService.notification.findUnique.mockResolvedValue(null);

      await expect(service.marquerLue(notificationId)).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
