import { applyDecorators, UseGuards } from '@nestjs/common';
import { RefreshTokenGuard } from './refresh-token.guard';

export const UseRefreshTokenAuth = () => {
  return applyDecorators(UseGuards(RefreshTokenGuard));
};
