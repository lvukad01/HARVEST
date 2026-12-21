import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { ChangePasswordDto } from './change-password.dto';
import { UpdateProfileDto } from './update-profile.dto';

@Injectable()
export class ProfileService {
  constructor(private readonly users: UsersService) {}

  async getProfile(userId: number) {
    const user = await this.users.findById(userId);
    if (!user) throw new NotFoundException('Korisnik nije pronađen');
    return this.users.toPublic(user);
  }

  async updateProfile(userId: number, dto: UpdateProfileDto) {
    await this.getProfile(userId);
    const user = await this.users.update(userId, {
      firstName: dto.firstName,
      lastName: dto.lastName,
    });
    return this.users.toPublic(user);
  }

  async changePassword(userId: number, dto: ChangePasswordDto) {
    const user = await this.users.findById(userId);
    if (!user) throw new NotFoundException('Korisnik nije pronađen');

    const matches = await bcrypt.compare(dto.currentPassword, user.passwordHash);
    if (!matches) throw new BadRequestException('Trenutna lozinka nije točna');

    if (dto.currentPassword === dto.newPassword) {
      throw new BadRequestException('Nova lozinka mora se razlikovati od trenutne');
    }

    const passwordHash = await bcrypt.hash(dto.newPassword, 10);
    await this.users.update(userId, { passwordHash });
    return { message: 'Lozinka je uspješno promijenjena' };
  }
}