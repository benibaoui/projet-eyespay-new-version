import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { TypeCompte } from '@prisma/client';

jest.mock('bcrypt');

describe('AuthService', () => {
  let service: AuthService;

  const mockPrismaService = {
    utilisateur: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  };
  const mockJwtService = {
    sign: jest.fn().mockReturnValue('token'),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: JwtService, useValue: mockJwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    jest.clearAllMocks();
  });

  it('should not create a portefeuille for ADMIN registration', async () => {
    (bcrypt.hash as jest.Mock).mockResolvedValue('hashed');
    mockPrismaService.utilisateur.findUnique.mockResolvedValue(null);
    mockPrismaService.utilisateur.create.mockResolvedValue({
      id: 'admin-1',
      email: 'admin@example.com',
      typeCompte: TypeCompte.ADMIN,
    });

    const result = await service.register({
      nom: 'Admin',
      email: 'admin@example.com',
      telephone: '770000000',
      motDePasse: 'password',
      typeCompte: TypeCompte.ADMIN,
    } as any);

    expect(mockPrismaService.utilisateur.create).toHaveBeenCalledWith({
      data: {
        nom: 'Admin',
        email: 'admin@example.com',
        telephone: '770000000',
        motDePasse: 'hashed',
        typeCompte: TypeCompte.ADMIN,
      },
      include: { portefeuille: true },
    });
    expect(result).toEqual({ access_token: 'token' });
  });
});
