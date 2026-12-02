import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { AccessTokenStrategy } from './jwt/access-token.strategy';
import { AccessTokenGuard } from './jwt/access-token.guard';
import { RefreshTokenStrategy } from './jwt/refresh-token.strategy';
import { RefreshTokenGuard } from './jwt/refresh-token.guard';
import { UsersModule } from '../users/users.module';
import { LocalAuthGuard } from './local/local-auth.guard';
import { LocalStrategy } from './local/local.strategy';
import {
  accessTokenConfigProvider,
  refreshTokenConfigProvider,
} from './jwt/jwt.config';

const jwtProviders = [accessTokenConfigProvider, refreshTokenConfigProvider];

@Module({
  imports: [PassportModule, UsersModule],
  providers: [
    LocalStrategy,
    LocalAuthGuard,
    AccessTokenStrategy,
    RefreshTokenStrategy,
    AccessTokenGuard,
    RefreshTokenGuard,
    ...jwtProviders,
  ],
  exports: [AccessTokenGuard],
})
export class AuthModule {}
