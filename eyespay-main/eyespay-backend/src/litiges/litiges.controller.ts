import {
  Controller,
  UseGuards,
  Post,
  Get,
  Put,
  Param,
  Body,
  Req,
  ParseUUIDPipe,
} from '@nestjs/common';
import { Request } from 'express';
import { LitigesService } from './litiges.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CreateLitigeDto } from './dto/create-litige.dto';
import { CreateMessageLitigeDto } from './dto/create-message-litige.dto';
import { DecisionLitigeDto } from './dto/decision-litige.dto';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    typeCompte: 'CLIENT' | 'VENDEUR' | 'ADMIN';
  };
}

@Controller('litiges')
export class LitigesController {
  constructor(private readonly litigesService: LitigesService) {}

  @Post()
  @Roles('CLIENT')
  create(@Req() req: AuthenticatedRequest, @Body() body: CreateLitigeDto) {
    return this.litigesService.create(body, req.user.id);
  }

  @Get()
  findAll(@Req() req: AuthenticatedRequest) {
    return this.litigesService.findAll(req.user);
  }

  @Get(':id/messages')
  findMessages(
    @Req() req: AuthenticatedRequest,
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    return this.litigesService
      .findOne(id, req.user)
      .then((litige) => litige.messages);
  }

  @Get(':id')
  findOne(
    @Req() req: AuthenticatedRequest,
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    return this.litigesService.findOne(id, req.user);
  }

  @Post(':id/messages')
  addMessage(
    @Req() req: AuthenticatedRequest,
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() body: CreateMessageLitigeDto,
  ) {
    return this.litigesService.addMessage(id, body, req.user);
  }

  @Put(':id/decision')
  @Roles('ADMIN')
  decision(
    @Req() req: AuthenticatedRequest,
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() body: DecisionLitigeDto,
  ) {
    return this.litigesService.decision(id, body, req.user.id);
  }
}
