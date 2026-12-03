import { setupGlobalPrefix } from './setup-global-prefix';
import { setupPipes } from './setup-pipes';
import cookieParser from 'cookie-parser';
import { NestExpressApplication } from '@nestjs/platform-express';

export const setupApp = (app: NestExpressApplication) => {
  app.set('trust proxy', 'loopback');
  app.use(cookieParser());
  setupPipes(app);
  setupGlobalPrefix(app);
};
