import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import {
  AccessTokenGuard,
  RefreshTokenGuard,
  AccessTokenStrategy,
  RefreshTokenStrategy,
  AuthTokensService,
} from './jwt';
import { UsersModule } from '../users/users.module';
import { LocalAuthGuard } from './local/local-auth.guard';
import { LocalStrategy } from './local/local.strategy';
import {
  accessTokenConfigProvider,
  refreshTokenConfigProvider,
} from './jwt/jwt.config';
import { AuthService } from './services';
import { AuthController } from './api/auth.controller';

const jwtProviders = [accessTokenConfigProvider, refreshTokenConfigProvider];

@Module({
  controllers: [AuthController],
  imports: [PassportModule, UsersModule],
  providers: [
    LocalStrategy,
    LocalAuthGuard,
    AccessTokenStrategy,
    RefreshTokenStrategy,
    AccessTokenGuard,
    RefreshTokenGuard,
    AuthTokensService,
    AuthService,
    ...jwtProviders,
  ],
  exports: [AccessTokenGuard],
})
export class AuthModule {}
