import { Body, Controller, Get, Patch, Req, UseGuards } from '@nestjs/common';
import { ChangePasswordDto } from './change-password.dto';
import { ProfileService } from './profile.service';
import { TemporaryAuthGuard } from './temporary-auth.guard';
import { UpdateProfileDto } from './update-profile.dto';

@Controller('profile')
@UseGuards(TemporaryAuthGuard)
export class ProfileController {
  constructor(private readonly profile: ProfileService) {}

  @Get()
  getProfile(@Req() req: { userId: number }) {
    return this.profile.getProfile(req.userId);
  }

  @Patch()
  updateProfile(@Req() req: { userId: number }, @Body() dto: UpdateProfileDto) {
    return this.profile.updateProfile(req.userId, dto);
  }

  @Patch('password')
  changePassword(@Req() req: { userId: number }, @Body() dto: ChangePasswordDto) {
    return this.profile.changePassword(req.userId, dto);
  }
}