import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  Query,
  UseGuards,
  ParseUUIDPipe,
  Req,
  ForbiddenException,
} from '@nestjs/common';
import { Request } from 'express';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOkResponse,
  ApiQuery,
} from '@nestjs/swagger';
import { PortefeuilleService } from './portefeuille.service';
import { AdminGuard } from '../auth/guards/admin.guard';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Public } from '../auth/decorators/public.decorator';
import { KycResponseDto } from './dto/kyc-response.dto';
import { CreatePortefeuilleDto } from './dto/create-portefeuille.dto';
import { TransactionPortefeuilleDto } from './dto/transaction-portefeuille.dto';
import { CreateBoutiqueDto } from './dto/create-boutique.dto';
import {
  CreateTransactionDto,
  TypeTransaction,
} from './dto/create-transaction.dto';

@ApiTags('portefeuilles')
@Controller('portefeuilles')
export class PortefeuilleController {
  constructor(private readonly portefeuilleService: PortefeuilleService) {}

  private ensureWalletOwner(
    wallet: { utilisateurId: string },
    user: { id: string; typeCompte: 'CLIENT' | 'VENDEUR' | 'ADMIN' },
  ) {
    if (wallet.utilisateurId !== user.id && user.typeCompte !== 'ADMIN') {
      throw new ForbiddenException(
        'Vous ne pouvez pas accéder à ce portefeuille',
      );
    }
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  create(@Body() body: CreatePortefeuilleDto) {
    return this.portefeuilleService.create(body);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  findAll() {
    return this.portefeuilleService.findAll();
  }

  @Get('boutiques')
  listBoutiques(@Query('categorie') categorie?: string) {
    return this.portefeuilleService.listBoutiques(categorie);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.findOne(id);
  }

  @Get('utilisateur/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  findByUtilisateurId(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.findByUtilisateurId(id);
  }

  @Get(':id/summary')
  @UseGuards(JwtAuthGuard, RolesGuard)
  getSummary(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.getWalletSummary(id);
  }

  @Get(':id/total')
  @UseGuards(JwtAuthGuard, RolesGuard)
  getTotal(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.getWalletSummary(id);
  }

  @Get(':id/transactions/total/initie')
  @UseGuards(JwtAuthGuard, RolesGuard)
  getTotalTransactionsInitie(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.getTotalTransactionsByStatut(id, 'INITIE');
  }

  @Get(':id/transactions/total/annule')
  @UseGuards(JwtAuthGuard, RolesGuard)
  getTotalTransactionsAnnule(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.getTotalTransactionsByStatut(id, 'ANNULE');
  }

  @Get(':id/transactions/initie')
  @UseGuards(JwtAuthGuard, RolesGuard)
  listInitieeTransactions(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.listTransactionsByStatut(id, 'INITIE');
  }

  @Get(':id/transactions/annule')
  @UseGuards(JwtAuthGuard, RolesGuard)
  listAnnuleeTransactions(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.listTransactionsByStatut(id, 'ANNULE');
  }

  @Post(':id/deposer')
  @UseGuards(JwtAuthGuard, RolesGuard)
  async deposer(
    @Req()
    req: Request & {
      user: { id: string; typeCompte: 'CLIENT' | 'VENDEUR' | 'ADMIN' };
    },
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() body: TransactionPortefeuilleDto,
  ) {
    if (req.user.typeCompte === 'VENDEUR') {
      throw new ForbiddenException(
        "Les vendeurs ne peuvent pas déposer de l'argent",
      );
    }

    const wallet = await this.portefeuilleService.findOne(id);
    this.ensureWalletOwner(wallet, req.user);

    return this.portefeuilleService.deposer(id, body.montant);
  }

  @Post(':id/retirer')
  @UseGuards(JwtAuthGuard, RolesGuard)
  async retirer(
    @Req()
    req: Request & {
      user: { id: string; typeCompte: 'CLIENT' | 'VENDEUR' | 'ADMIN' };
    },
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() body: TransactionPortefeuilleDto,
  ) {
    const wallet = await this.portefeuilleService.findOne(id);
    this.ensureWalletOwner(wallet, req.user);

    return this.portefeuilleService.retirer(id, body.montant);
  }

  @Post('transactions')
  @UseGuards(JwtAuthGuard, RolesGuard)
  async initierTransaction(
    @Req()
    req: Request & {
      user: { id: string; typeCompte: 'CLIENT' | 'VENDEUR' | 'ADMIN' };
    },
    @Body() body: CreateTransactionDto,
  ) {
    if (req.user.typeCompte === 'VENDEUR') {
      throw new ForbiddenException(
        "Les vendeurs ne peuvent pas envoyer de l'argent",
      );
    }

    const envoyeurWallet = await this.portefeuilleService.findByUtilisateurId(
      req.user.id,
    );

    return this.portefeuilleService.initierTransaction({
      envoyeurId: envoyeurWallet.id,
      recepteurId: body.recepteurId,
      montant: body.montant,
      type: body.type,
    });
  }

  @Post('transactions/:id/confirmer')
  @UseGuards(JwtAuthGuard, RolesGuard)
  confirmerTransaction(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.confirmerTransaction(id);
  }

  @Post('envoyer')
  @UseGuards(JwtAuthGuard, RolesGuard)
  async envoyerArgent(
    @Req()
    req: Request & {
      user: { id: string; typeCompte: 'CLIENT' | 'VENDEUR' | 'ADMIN' };
    },
    @Body() body: CreateTransactionDto,
  ) {
    if (req.user.typeCompte === 'VENDEUR') {
      throw new ForbiddenException(
        "Les vendeurs ne peuvent pas envoyer de l'argent",
      );
    }
    const envoyeurWallet = await this.portefeuilleService.findByUtilisateurId(
      req.user.id,
    );
    const transaction = await this.portefeuilleService.initierTransaction({
      envoyeurId: envoyeurWallet.id,
      recepteurId: body.recepteurId,
      montant: body.montant,
      type: body.type,
    });
    return this.portefeuilleService.confirmerTransaction(transaction.id);
  }

  @Post('transactions/:id/annuler')
  @UseGuards(JwtAuthGuard, RolesGuard)
  annulerTransaction(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.annulerTransaction(id);
  }

  @Get(':id/historique')
  @UseGuards(JwtAuthGuard, RolesGuard)
  consulterHistorique(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.consulterHistorique(id);
  }

  // Liste des transactions (envoyées + reçues) d'un wallet, façonnées pour l'UI.
  @Get(':id/transactions')
  @UseGuards(JwtAuthGuard, RolesGuard)
  async listTransactions(
    @Req() req: Request & { user: { id: string; typeCompte: 'CLIENT' | 'VENDEUR' | 'ADMIN' } },
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    const wallet = await this.portefeuilleService.findOne(id);
    this.ensureWalletOwner(wallet, req.user);
    return this.portefeuilleService.listTransactions(id);
  }

  // Détail d'une transaction (vue depuis le wallet de l'utilisateur courant).
  @Get('transactions/:id/detail')
  @UseGuards(JwtAuthGuard, RolesGuard)
  async getTransactionDetail(
    @Req() req: Request & { user: { id: string } },
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    const wallet = await this.portefeuilleService.findByUtilisateurId(req.user.id);
    return this.portefeuilleService.getTransactionDetail(id, wallet.id);
  }

  @Get('transactions/:id/total')
  @UseGuards(JwtAuthGuard, RolesGuard)
  calculerTotal(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.calculerTotal(id);
  }

  @Post('commandes')
  @UseGuards(JwtAuthGuard, RolesGuard)
  createCommande(
    @Body()
    body: {
      acheteurId: string;
      vendeurId: string;
      montantTotal: number;
      dateLivraison?: Date;
      adresseLivraison: string;
    },
  ) {
    return this.portefeuilleService.createCommande(body);
  }

  @Post('commandes/:id/confirmer')
  @UseGuards(JwtAuthGuard, RolesGuard)
  confirmerCommande(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.confirmerCommande(id);
  }

  @Post('commandes/:id/rembourser')
  @UseGuards(JwtAuthGuard, RolesGuard)
  rembourserCommande(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.rembourserCommande(id);
  }

  @Post('boutiques')
  @Roles('VENDEUR')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  createBoutique(
    @Req() req: Request & { user: { id: string; typeCompte: string } },
    @Body() body: CreateBoutiqueDto,
  ) {
    if (body.proprietaireId !== req.user.id) {
      throw new ForbiddenException(
        'Vous pouvez uniquement créer une boutique pour votre propre compte',
      );
    }
    return this.portefeuilleService.createBoutique(body);
  }

  @Get('boutiques/:id')
  voirBoutique(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.voirBoutique(id);
  }

  @Get('boutiques/:id/qrcode')
  genererQRCode(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.genererQRCode(id.trim());
  }

  @Patch('boutiques/:id')
  @Roles('VENDEUR', 'ADMIN')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  async updateBoutique(
    @Req() req: Request & { user: { id: string; typeCompte: string } },
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body()
    body: {
      nomBoutique?: string;
      adresse?: string;
      categorie?: string;
      photoProfil?: string;
      photoCouverture?: string;
      badges?: string[];
      noteGlobale?: number;
      statut?: 'ACTIF' | 'INACTIF';
    },
  ) {
    const boutique = await this.portefeuilleService.voirBoutique(id);

    if (
      req.user.typeCompte === 'VENDEUR' &&
      boutique.proprietaireId !== req.user.id
    ) {
      throw new ForbiddenException(
        'Vous pouvez uniquement modifier votre propre boutique',
      );
    }

    const includesAdminFields =
      body.badges !== undefined ||
      body.noteGlobale !== undefined ||
      body.statut !== undefined;

    if (includesAdminFields && req.user.typeCompte !== 'ADMIN') {
      throw new ForbiddenException(
        'Seul un administrateur peut modifier les badges, la note globale ou le statut',
      );
    }

    return this.portefeuilleService.updateBoutique(id, body);
  }

  @Get('boutiques/:id/produits')
  getProduitsBoutique(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.getProduitsBoutique(id);
  }

  @Post('kyc')
  @UseGuards(JwtAuthGuard, RolesGuard)
  creerKyc(
    @Body()
    body: {
      utilisateurId: string;
      typeDocument: 'CNI' | 'PASSEPORT' | 'PERMIS';
      photoDocument: string;
      selfieVideo: string;
    },
  ) {
    return this.portefeuilleService.creerKyc(body);
  }

  @Post('kyc/:id/valider')
  @UseGuards(JwtAuthGuard, RolesGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOkResponse({ type: KycResponseDto })
  validerKyc(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.validerKyc(id);
  }

  @Post('kyc/:id/rejeter')
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @ApiOkResponse({ type: KycResponseDto })
  rejeterKyc(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.rejeterKyc(id);
  }

  @Get('utilisateurs/:id/kyc')
  getKycByUtilisateur(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.portefeuilleService.getKycByUtilisateur(id);
  }

  @Get('kyc')
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @ApiQuery({
    name: 'statut',
    required: false,
    enum: ['EN_ATTENTE', 'VALIDE', 'REJETE'],
  })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiOkResponse({ type: KycResponseDto, isArray: true })
  listKyc(
    @Query()
    query: {
      statut?: 'EN_ATTENTE' | 'VALIDE' | 'REJETE';
      page?: number;
      limit?: number;
    },
  ): Promise<KycResponseDto[]> {
    return this.portefeuilleService.listKyc(query);
  }

  @Patch('kyc/:id')
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @ApiOkResponse({ type: KycResponseDto })
  patchKyc(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body()
    body: {
      photoDocument?: string;
      selfieVideo?: string;
      statut?: 'EN_ATTENTE' | 'VALIDE' | 'REJETE';
    },
  ): Promise<KycResponseDto> {
    return this.portefeuilleService.patchKyc(id, body);
  }
}
