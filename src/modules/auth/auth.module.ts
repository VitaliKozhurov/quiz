import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { BasicAuthGuard } from './guards/basic-auth.guard';
import { BasicAuthStrategy } from './strategies/basic-auth.strategy';
import {
  accessTokenConfigProvider,
  refreshTokenConfigProvider,
} from './config/jwt';
import { AccessTokenStrategy } from './strategies/access-token.strategy';
import { AccessTokenGuard } from './guards/access-token.guard';
import { RefreshTokenStrategy } from './strategies/jwt-refresh.strategy';
import { RefreshTokenGuard } from './guards/refresh-token.guard';
import { AuthService } from './services/auth.service';

const jwtProviders = [accessTokenConfigProvider, refreshTokenConfigProvider];

@Module({
  imports: [PassportModule],
  providers: [
    BasicAuthStrategy,
    BasicAuthGuard,
    AccessTokenStrategy,
    RefreshTokenStrategy,
    AccessTokenGuard,
    RefreshTokenGuard,
    AuthService,
    ...jwtProviders,
  ],
  exports: [BasicAuthGuard, AccessTokenGuard],
})
export class AuthModule {}
