import { Provider } from '@nestjs/common';
import { AppConfigService } from 'src/config';
import { JwtService } from '@nestjs/jwt';

export const ACCESS_TOKEN_JWT_SERVICE_TOKEN = Symbol(
  'ACCESS_TOKEN_JWT_SERVICE_TOKEN',
);
export const REFRESH_TOKEN_JWT_SERVICE_TOKEN = Symbol(
  'REFRESH_TOKEN_JWT_SERVICE_TOKEN',
);

export const accessTokenConfigProvider: Provider = {
  provide: ACCESS_TOKEN_JWT_SERVICE_TOKEN,
  useFactory: (configService: AppConfigService): JwtService => {
    const secret = configService.jwtAccessTokenSecret;
    const expiresIn = configService.jwtAccessTokenTTL;

    return new JwtService({
      secret,
      signOptions: { expiresIn },
    });
  },
  inject: [AppConfigService],
};

export const refreshTokenConfigProvider: Provider = {
  provide: REFRESH_TOKEN_JWT_SERVICE_TOKEN,
  useFactory: (configService: AppConfigService): JwtService => {
    const secret = configService.jwtRefreshTokenSecret;
    const expiresIn = configService.jwtRefreshTokenTTL;

    return new JwtService({
      secret,
      signOptions: { expiresIn },
    });
  },
  inject: [AppConfigService],
};
