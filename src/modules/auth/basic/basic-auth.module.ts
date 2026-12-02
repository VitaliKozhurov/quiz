import { Module } from '@nestjs/common';
import { BasicAuthGuard } from './basic-auth.guard';
import { PassportModule } from '@nestjs/passport';
import { BasicAuthStrategy } from './basic-auth.strategy';

@Module({
  imports: [PassportModule],
  providers: [BasicAuthStrategy, BasicAuthGuard],
  exports: [BasicAuthGuard],
})
export class BasicAuthModule {}
