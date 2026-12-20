import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module';
import { OpgRequestsController } from './opg-requests.controller';
import { OpgRequestsService } from './opg-requests.service';

@Module({
  imports: [UsersModule],
  controllers: [OpgRequestsController],
  providers: [OpgRequestsService],
})
export class OpgRequestsModule {}