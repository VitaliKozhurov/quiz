import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { BasicAuthGuard } from './guards/basic-auth.guard';
import { BasicAuthStrategy } from './strategies/basic-auth.strategy';
import {
  accessTokenConfigProvider,
  refreshTokenConfigProvider,
} from './config/jwt';
import { JwtAccessStrategy } from './strategies/jwt-access.strategy';
import { JwtAccessGuard } from './guards/jwt-access.guard';

const jwtProviders = [accessTokenConfigProvider, refreshTokenConfigProvider];

@Module({
  imports: [PassportModule],
  providers: [
    BasicAuthStrategy,
    BasicAuthGuard,
    JwtAccessStrategy,
    JwtAccessGuard,
    ...jwtProviders,
  ],
  exports: [BasicAuthGuard, JwtAccessGuard],
})
export class AuthModule {}
