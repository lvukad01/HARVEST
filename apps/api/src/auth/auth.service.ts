import { ConflictException, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { Prisma, Role } from '../generated/prisma/client';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './register.dto';

@Injectable()
export class AuthService {
  constructor(private readonly users: UsersService) {}

  async register(dto: RegisterDto) {
    if (await this.users.findByEmail(dto.email)) {
      throw new ConflictException('Korisnik s tim emailom već postoji');
    }
    const passwordHash = await bcrypt.hash(dto.password, 10);
    try {
      const user = await this.users.create({
        firstName: dto.firstName,
        lastName: dto.lastName,
        email: dto.email,
        passwordHash,
        role: Role.CUSTOMER,
      });
      return this.users.toPublic(user);
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
        throw new ConflictException('Korisnik s tim emailom već postoji');
      }
      throw err;
    }
  }
}
