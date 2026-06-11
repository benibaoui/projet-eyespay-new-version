import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: Array<'CLIENT' | 'VENDEUR' | 'ADMIN'>) =>
  SetMetadata(ROLES_KEY, roles);
