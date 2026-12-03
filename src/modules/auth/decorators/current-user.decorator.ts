import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { LocalAuthUser } from '../local/local.strategy';

export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext): LocalAuthUser => {
    const request = context.switchToHttp().getRequest<{
      user: LocalAuthUser;
    }>();

    return request.user;
  },
);
