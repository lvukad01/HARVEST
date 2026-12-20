
import { OpgRequestsModule } from './opg-requests/opg-requests.module';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { ProductsModule } from './products/products.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [PrismaModule, UsersModule, AuthModule, OpgRequestsModule, ProductsModule],
  controllers: [AppController],
})
export class AppModule {}
