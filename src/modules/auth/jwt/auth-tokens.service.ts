import { Inject, Injectable } from '@nestjs/common';
import {
  ACCESS_TOKEN_JWT_SERVICE_TOKEN,
  REFRESH_TOKEN_JWT_SERVICE_TOKEN,
} from './jwt.config';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from './jwt.payload';

@Injectable()
export class AuthTokensService {
  constructor(
    @Inject(ACCESS_TOKEN_JWT_SERVICE_TOKEN)
    private accessTokenService: JwtService,
    @Inject(REFRESH_TOKEN_JWT_SERVICE_TOKEN)
    private refreshTokenService: JwtService,
  ) {}

  createAuthTokens(payload: JwtPayload) {
    const accessToken = this.accessTokenService.sign(payload);
    const refreshToken = this.refreshTokenService.sign(payload);

    return {
      accessToken,
      refreshToken,
    };
  }
}
