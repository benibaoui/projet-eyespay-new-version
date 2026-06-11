import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
  Req,
  ForbiddenException,
} from '@nestjs/common';
import { Request } from 'express';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { NabooPayService, MethodePaiement } from './naboopay.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Public } from '../auth/decorators/public.decorator';
import { PrismaService } from '../prisma/prisma.service';

@ApiTags('naboopay')
@Controller('naboopay')
export class NabooPayController {
  constructor(
    private readonly nabooPayService: NabooPayService,
    private readonly prisma: PrismaService,
  ) {}

  @Post('depot')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async initierDepot(
    @Req()
    req: Request & { user: { id: string } },
    @Body()
    body: {
      walletId: string;
      montant: number;
      methode: MethodePaiement;
    },
  ) {
    const wallet = await this.prisma.portefeuille.findUnique({
      where: { id: body.walletId },
    });
    if (!wallet || wallet.utilisateurId !== req.user.id) {
      throw new ForbiddenException('Portefeuille non autorisé');
    }
    return this.nabooPayService.initierDepot(
      body.walletId,
      body.montant,
      body.methode,
    );
  }

  @Post('retrait')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async initierRetrait(
    @Req()
    req: Request & { user: { id: string } },
    @Body()
    body: {
      walletId: string;
      montant: number;
      methode: MethodePaiement;
      telephone: string;
      nomComplet: string;
    },
  ) {
    const wallet = await this.prisma.portefeuille.findUnique({
      where: { id: body.walletId },
    });
    if (!wallet || wallet.utilisateurId !== req.user.id) {
      throw new ForbiddenException('Portefeuille non autorisé');
    }
    return this.nabooPayService.initierRetrait(
      body.walletId,
      body.montant,
      body.methode,
      body.telephone,
      body.nomComplet,
    );
  }

  @Post('webhook')
  @Public()
  handleWebhook(@Body() payload: any) {
    return this.nabooPayService.handleWebhook(payload);
  }

  @Get('depot/:orderId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  verifierStatut(@Param('orderId') orderId: string) {
    return this.nabooPayService.verifierStatutDepot(orderId);
  }
}
