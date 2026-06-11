import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AdminGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader =
      request.headers['authorization'] || request.headers['Authorization'];

    if (
      !authHeader ||
      typeof authHeader !== 'string' ||
      !authHeader.startsWith('Bearer ')
    ) {
      throw new UnauthorizedException('Token manquant');
    }

    const token = authHeader.slice(7).trim();

    let payload: any;
    try {
      payload = await this.jwtService.verifyAsync(token, {
        secret: process.env.JWT_SECRET,
      });
    } catch (e) {
      throw new UnauthorizedException('Token invalide');
    }

    if (!payload?.typeCompte) {
      throw new ForbiddenException('Rôle non autorisé');
    }

    // Back-office: on autorise les VENDEUR (ou ADMIN si ajouté dans enum)
    if (payload.typeCompte !== 'VENDEUR' && payload.typeCompte !== 'ADMIN') {
      throw new ForbiddenException('Accès réservé aux administrateurs');
    }

    request.user = payload;
    return true;
  }
}
