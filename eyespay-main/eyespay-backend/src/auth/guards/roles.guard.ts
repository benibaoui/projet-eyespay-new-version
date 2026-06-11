import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.get<'CLIENT' | 'VENDEUR' | 'ADMIN'[]>(
      ROLES_KEY,
      context.getHandler(),
    );
    if (!requiredRoles?.length) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user || !user.typeCompte) {
      throw new ForbiddenException(
        'Utilisateur non authentifié ou rôle absent',
      );
    }

    if (!requiredRoles.includes(user.typeCompte)) {
      throw new ForbiddenException('Accès interdit');
    }

    return true;
  }
}
