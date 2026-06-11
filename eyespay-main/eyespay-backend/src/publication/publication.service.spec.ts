import { Test, TestingModule } from '@nestjs/testing';
import { PublicationService } from './publication.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException } from '@nestjs/common';
import { PublicationTypeDto } from './dto/create-publication.dto';

describe('PublicationService', () => {
  let service: PublicationService;

  const mockPrismaService = {
    utilisateur: { findUnique: jest.fn() },
    avisClient: { findUnique: jest.fn() },
    publication: {
      create: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PublicationService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<PublicationService>(PublicationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('publier', () => {
    it('should create a publication', async () => {
      const dto = {
        auteurId: 'auteur-uuid',
        avisClientId: 'avis-uuid',
        type: PublicationTypeDto.VIDEO,
        contenu: 'Nouveau post',
        mediaUrl: 'https://example.com/video.mp4',
        liensPreuve: true,
        datePublication: '2026-04-04T12:00:00.000Z',
      };
      const expected = {
        id: 'publication-uuid',
        ...dto,
        nbJaimes: 0,
        nbCommentaires: 0,
        nbPartages: 0,
        datePublication: new Date(dto.datePublication),
      };

      mockPrismaService.utilisateur.findUnique.mockResolvedValue({
        id: dto.auteurId,
      });
      mockPrismaService.avisClient.findUnique.mockResolvedValue({
        id: dto.avisClientId,
      });
      mockPrismaService.publication.create.mockResolvedValue(expected);

      const result = await service.publier(dto);

      expect(result).toEqual(expected);
      expect(mockPrismaService.publication.create).toHaveBeenCalledWith({
        data: {
          auteurId: dto.auteurId,
          avisClientId: dto.avisClientId,
          type: dto.type,
          contenu: dto.contenu,
          mediaUrl: dto.mediaUrl,
          liensPreuve: dto.liensPreuve,
          nbJaimes: 0,
          nbCommentaires: 0,
          nbPartages: 0,
          datePublication: new Date(dto.datePublication),
        },
      });
    });

    it('should throw NotFoundException if auteur not found', async () => {
      mockPrismaService.utilisateur.findUnique.mockResolvedValue(null);
      await expect(
        service.publier({
          auteurId: 'invalid',
          avisClientId: 'avis-uuid',
          type: PublicationTypeDto.TEXTE,
          contenu: 'Test',
          mediaUrl: '',
          liensPreuve: false,
          datePublication: '2026-04-04T12:00:00.000Z',
        }),
      ).rejects.toThrow(NotFoundException);
    });

    it('should throw NotFoundException if avis client not found', async () => {
      mockPrismaService.utilisateur.findUnique.mockResolvedValue({
        id: 'auteur-uuid',
      });
      mockPrismaService.avisClient.findUnique.mockResolvedValue(null);
      await expect(
        service.publier({
          auteurId: 'auteur-uuid',
          avisClientId: 'invalid',
          type: PublicationTypeDto.TEXTE,
          contenu: 'Test',
          mediaUrl: '',
          liensPreuve: false,
          datePublication: '2026-04-04T12:00:00.000Z',
        }),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('aimer', () => {
    it('should increment nbJaimes', async () => {
      const id = 'publication-uuid';
      mockPrismaService.publication.findUnique.mockResolvedValue({
        id,
        nbJaimes: 5,
        nbPartages: 0,
      });
      mockPrismaService.publication.update.mockResolvedValue({
        id,
        nbJaimes: 6,
        nbPartages: 0,
      });

      const result = await service.aimer(id);

      expect(result).toEqual({ id, nbJaimes: 6, nbPartages: 0 });
      expect(mockPrismaService.publication.update).toHaveBeenCalledWith({
        where: { id },
        data: { nbJaimes: 6 },
      });
    });

    it('should throw NotFoundException if publication not found', async () => {
      mockPrismaService.publication.findUnique.mockResolvedValue(null);
      await expect(service.aimer('invalid-id')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('partager', () => {
    it('should increment nbPartages', async () => {
      const id = 'publication-uuid';
      mockPrismaService.publication.findUnique.mockResolvedValue({
        id,
        nbJaimes: 0,
        nbPartages: 3,
      });
      mockPrismaService.publication.update.mockResolvedValue({
        id,
        nbJaimes: 0,
        nbPartages: 4,
      });

      const result = await service.partager(id);

      expect(result).toEqual({ id, nbJaimes: 0, nbPartages: 4 });
      expect(mockPrismaService.publication.update).toHaveBeenCalledWith({
        where: { id },
        data: { nbPartages: 4 },
      });
    });

    it('should throw NotFoundException if publication not found', async () => {
      mockPrismaService.publication.findUnique.mockResolvedValue(null);
      await expect(service.partager('invalid-id')).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
