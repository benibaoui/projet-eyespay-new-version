import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TransactionsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.transaction.findMany({
      include: {
        envoyeur: {
          include: {
            utilisateur: true,
          },
        },
        recepteur: {
          include: {
            utilisateur: true,
          },
        },
      },
      orderBy: {
        date: 'desc',
      },
    });
  }
}