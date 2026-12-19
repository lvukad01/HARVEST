import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';

// PRIVREMENO: dok ne postoji prava prijava, ID korisnika čitamo iz zaglavlja "x-user-id".
// Kad prijava bude gotova, ovaj guard se zamjenjuje pravim (npr. JWT).
@Injectable()
export class TemporaryAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const id = Number(req.headers['x-user-id']);
    if (!Number.isInteger(id) || id <= 0) {
      throw new UnauthorizedException('Niste prijavljeni');
    }
    req.userId = id;
    return true;
  }
}