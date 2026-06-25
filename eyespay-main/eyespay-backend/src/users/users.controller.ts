import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  Req,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { existsSync, mkdirSync } from 'fs';
import type { Request } from 'express';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../auth/decorators/roles.decorator';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    email: string;
    typeCompte: 'CLIENT' | 'VENDEUR' | 'ADMIN';
  };
}

const avatarStorage = diskStorage({
  destination: (_req, _file, cb) => {
    const dir = 'uploads/avatars';
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${extname(file.originalname)}`);
  },
});

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @Roles('ADMIN')
  create(@Body() body: CreateUserDto) {
    return this.usersService.create(body);
  }

  @Get()
  findAll(@Query('search') search?: string) {
    return this.usersService.findAll(search);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  findMe(@Req() req: AuthenticatedRequest) {
    return this.usersService.findOne(req.user.id);
  }

  @Get('by-phone/:telephone')
  findByPhone(@Param('telephone') telephone: string) {
    return this.usersService.findByPhone(telephone);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body()
    body: {
      nom?: string;
      email?: string;
      telephone?: string;
      typeCompte?: 'client' | 'vendeur' | 'admin';
    },
    @Req() req: AuthenticatedRequest,
  ) {
    if (req.user.typeCompte !== 'ADMIN' && req.user.id !== id) {
      throw new ForbiddenException('Accès interdit');
    }
    return this.usersService.update(id, body);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/photo')
  @UseInterceptors(
    FileInterceptor('photo', {
      storage: avatarStorage,
      fileFilter: (_req, file, cb) => {
        if (!file.mimetype.match(/\/(jpg|jpeg|png|webp)$/)) {
          cb(new BadRequestException('Seuls jpg, png et webp sont acceptés'), false);
        } else {
          cb(null, true);
        }
      },
      limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB max
    }),
  )
  async updatePhoto(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
    @Req() req: AuthenticatedRequest,
  ) {
    if (req.user.typeCompte !== 'ADMIN' && req.user.id !== id) {
      throw new ForbiddenException('Accès interdit');
    }
    if (!file) {
      throw new BadRequestException('Aucun fichier envoyé');
    }
    const photoUrl = `/uploads/avatars/${file.filename}`;
    return this.usersService.updatePhoto(id, photoUrl);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id/profile')
  getProfile(
    @Param('id') id: string,
    @Req() req: AuthenticatedRequest,
  ) {
    if (req.user.typeCompte !== 'ADMIN' && req.user.id !== id) {
      throw new ForbiddenException('Accès interdit');
    }
    return this.usersService.getProfile(id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/profile')
  saveProfile(
    @Param('id') id: string,
    @Body() body: { ui_mode?: string; ui_chosen?: boolean; onboarding?: Record<string, boolean> },
    @Req() req: AuthenticatedRequest,
  ) {
    if (req.user.typeCompte !== 'ADMIN' && req.user.id !== id) {
      throw new ForbiddenException('Accès interdit');
    }
    return this.usersService.saveProfile(id, body);
  }

  @Delete(':id')
  @Roles('ADMIN')
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
