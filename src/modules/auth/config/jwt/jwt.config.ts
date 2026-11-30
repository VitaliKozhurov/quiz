import { Provider } from '@nestjs/common';
import { AppConfigService } from 'src/config';
import { JwtService } from '@nestjs/jwt';

export const ACCESS_TOKEN_STRATEGY_INJECT_TOKEN = Symbol(
  'ACCESS_TOKEN_STRATEGY_INJECT_TOKEN',
);
export const REFRESH_TOKEN_STRATEGY_INJECT_TOKEN = Symbol(
  'REFRESH_TOKEN_STRATEGY_INJECT_TOKEN',
);

export const accessTokenConfigProvider: Provider = {
  provide: ACCESS_TOKEN_STRATEGY_INJECT_TOKEN,
  useFactory: (configService: AppConfigService): any => {
    const secret = configService.jwtAccessTokenSecret;
    const expiresIn = configService.jwtAccessTokenTTL;

    return new JwtService({
      secret,
      signOptions: { expiresIn },
    });
  },
};

export const refreshTokenConfigProvider: Provider = {
  provide: REFRESH_TOKEN_STRATEGY_INJECT_TOKEN,
  useFactory: (configService: AppConfigService): any => {
    const secret = configService.jwtRefreshTokenSecret;
    const expiresIn = configService.jwtRefreshTokenTTL;

    return new JwtService({
      secret,
      signOptions: { expiresIn },
    });
  },
};
