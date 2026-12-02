import { applyDecorators, UseGuards } from '@nestjs/common';
import { BasicAuthGuard } from './basic-auth.guard';

export const UseBasicAuth = () => {
  return applyDecorators(UseGuards(BasicAuthGuard));
};
