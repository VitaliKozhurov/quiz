import { applyDecorators, UseGuards } from '@nestjs/common';
import { JWTAccessGuard } from '../guards/jwt-access.guard';

export const UseJwtAccess = () => {
  return applyDecorators(UseGuards(JWTAccessGuard));
};
