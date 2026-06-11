import { Test, TestingModule } from '@nestjs/testing';
import { MessageService } from './message.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException } from '@nestjs/common';

describe('MessageService', () => {
  let service: MessageService;

  const mockPrismaService = {
    utilisateur: {
      findUnique: jest.fn(),
    },
    message: {
      create: jest.fn(),
      findUnique: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MessageService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<MessageService>(MessageService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('envoyer', () => {
    it('should send a message successfully', async () => {
      const dto = {
        expediteurId: 'expediteur-uuid',
        destinataireId: 'destinataire-uuid',
        contenu: 'Bonjour',
        mediaUrl: 'https://example.com/media.png',
        lu: false,
        dateEnvoi: '2026-04-04T12:00:00.000Z',
      };

      const mockExpediteur = { id: dto.expediteurId };
      const mockDestinataire = { id: dto.destinataireId };
      const mockMessage = {
        id: 'message-uuid',
        ...dto,
        dateEnvoi: new Date(dto.dateEnvoi),
      };

      mockPrismaService.utilisateur.findUnique.mockResolvedValueOnce(
        mockExpediteur,
      );
      mockPrismaService.utilisateur.findUnique.mockResolvedValueOnce(
        mockDestinataire,
      );
      mockPrismaService.message.create.mockResolvedValue(mockMessage);

      const result = await service.envoyer(dto);

      expect(result).toEqual(mockMessage);
      expect(mockPrismaService.message.create).toHaveBeenCalledWith({
        data: {
          expediteurId: dto.expediteurId,
          destinataireId: dto.destinataireId,
          contenu: dto.contenu,
          mediaUrl: dto.mediaUrl,
          lu: dto.lu,
          dateEnvoi: new Date(dto.dateEnvoi),
        },
      });
    });

    it('should throw NotFoundException if expediteur not found', async () => {
      const dto = {
        expediteurId: 'invalid-expediteur',
        destinataireId: 'destinataire-uuid',
        contenu: 'Bonjour',
        mediaUrl: 'https://example.com/media.png',
        lu: false,
        dateEnvoi: '2026-04-04T12:00:00.000Z',
      };

      mockPrismaService.utilisateur.findUnique.mockResolvedValueOnce(null);

      await expect(service.envoyer(dto)).rejects.toThrow(NotFoundException);
    });

    it('should throw NotFoundException if destinataire not found', async () => {
      const dto = {
        expediteurId: 'expediteur-uuid',
        destinataireId: 'invalid-destinataire',
        contenu: 'Bonjour',
        mediaUrl: 'https://example.com/media.png',
        lu: false,
        dateEnvoi: '2026-04-04T12:00:00.000Z',
      };

      mockPrismaService.utilisateur.findUnique.mockResolvedValueOnce({
        id: dto.expediteurId,
      });
      mockPrismaService.utilisateur.findUnique.mockResolvedValueOnce(null);

      await expect(service.envoyer(dto)).rejects.toThrow(NotFoundException);
    });
  });

  describe('supprimer', () => {
    it('should delete a message successfully', async () => {
      const messageId = 'message-uuid';
      const mockMessage = { id: messageId };
      const deletedMessage = { id: messageId };

      mockPrismaService.message.findUnique.mockResolvedValue(mockMessage);
      mockPrismaService.message.delete.mockResolvedValue(deletedMessage);

      const result = await service.supprimer(messageId);

      expect(mockPrismaService.message.findUnique).toHaveBeenCalledWith({
        where: { id: messageId },
      });
      expect(mockPrismaService.message.delete).toHaveBeenCalledWith({
        where: { id: messageId },
      });
      expect(result).toEqual(deletedMessage);
    });

    it('should throw NotFoundException if message not found', async () => {
      const messageId = 'invalid-message-id';

      mockPrismaService.message.findUnique.mockResolvedValue(null);

      await expect(service.supprimer(messageId)).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
