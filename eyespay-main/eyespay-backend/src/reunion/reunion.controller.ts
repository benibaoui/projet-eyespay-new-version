import {
  Controller,
  Post,
  Body,
  Param,
  Get,
  UseGuards,
  Req,
  BadRequestException,
} from '@nestjs/common';
import type { Request } from 'express';
import { ReunionService } from './reunion.service';
import { CreateReunionDto } from './dto/create-reunion.dto';
import { InviteReunionDto } from './dto/invite-reunion.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    email: string;
    typeCompte: 'CLIENT' | 'VENDEUR' | 'ADMIN';
  };
}

@Controller('reunion')
export class ReunionController {
  constructor(private readonly reunionService: ReunionService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('CLIENT', 'ADMIN')
  creer(
    @Body() createReunionDto: CreateReunionDto,
    @Req() req: AuthenticatedRequest,
  ) {
    let adminId = req.user.id;

    if (req.user.typeCompte === 'ADMIN') {
      if (!createReunionDto.clientId) {
        throw new BadRequestException(
          "Un administrateur doit fournir l'id du client qui sera administrateur de la réunion",
        );
      }
      adminId = createReunionDto.clientId;
    } else if (createReunionDto.clientId) {
      throw new BadRequestException(
        "Le champ clientId n'est pas autorisé pour un client connecté",
      );
    }

    return this.reunionService.creer({
      adminId,
      nom: createReunionDto.nom,
      montantCible: createReunionDto.montantCible,
      dateEcheance: createReunionDto.dateEcheance,
    });
  }

  @Get('user/:userId')
  findByUser(@Param('userId') userId: string) {
    return this.reunionService.findByUser(userId);
  }

  @Get()
  findAll() {
    return this.reunionService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.reunionService.findOne(id);
  }

  @Post(':id/inviter')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('CLIENT')
  inviter(@Param('id') id: string, @Body() inviteReunionDto: InviteReunionDto) {
    return this.reunionService.inviter(id, inviteReunionDto.membreId);
  }

  @Post(':id/cloturer')
  cloturer(@Param('id') id: string) {
    return this.reunionService.cloturer(id);
  }
}
