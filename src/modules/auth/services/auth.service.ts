import { Injectable } from '@nestjs/common';
import { AuthTokensService } from '../jwt';
import { type LocalAuthUser } from '../local/local.strategy';

@Injectable()
export class AuthService {
  constructor(private authTokensService: AuthTokensService) {}

  login(payload: LocalAuthUser) {
    return this.authTokensService.createAuthTokens(payload);
  }
}
