import { applyDecorators, UseGuards } from '@nestjs/common';
import { LocalAuthGuard } from './local-auth.guard';

export const UseLocalAuth = () => {
  return applyDecorators(UseGuards(LocalAuthGuard));
};
