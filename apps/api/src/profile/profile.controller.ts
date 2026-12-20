import { Body, Controller, Get, Patch, Req, UnauthorizedException } from '@nestjs/common';
import type { AuthenticatedRequest } from '../auth/guards/authenticated-request';
import { ChangePasswordDto } from './change-password.dto';
import { ProfileService } from './profile.service';
import { UpdateProfileDto } from './update-profile.dto';

// Globalni JWT guard postavlja request.user na zaštićenim rutama.
// Provjera je ovdje jer tip dopušta da korisnik nedostaje.
function currentUserId(request: AuthenticatedRequest): number {
  if (!request.user) throw new UnauthorizedException('Niste prijavljeni');
  return request.user.id;
}

@Controller('profile')
export class ProfileController {
  constructor(private readonly profile: ProfileService) {}

  @Get()
  getProfile(@Req() request: AuthenticatedRequest) {
    return this.profile.getProfile(currentUserId(request));
  }

  @Patch()
  updateProfile(@Req() request: AuthenticatedRequest, @Body() dto: UpdateProfileDto) {
    return this.profile.updateProfile(currentUserId(request), dto);
  }

  @Patch('password')
  changePassword(@Req() request: AuthenticatedRequest, @Body() dto: ChangePasswordDto) {
    return this.profile.changePassword(currentUserId(request), dto);
  }
}