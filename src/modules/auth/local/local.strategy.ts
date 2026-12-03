import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';
import {
  BadRequestDomainException,
  DomainException,
  DomainExceptionCode,
} from 'src/core/exceptions';
import { UsersExternalService } from 'src/modules/users/application/services';
import z from 'zod';

export type LocalAuthUser = {
  id: string;
  login: string;
};

const schema = z.object({
  loginOrEmail: z.string().min(1, { error: 'Field validation error' }),
  password: z.string().min(1, { error: 'Field validation error' }),
});

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy, 'local') {
  constructor(private usersExternalService: UsersExternalService) {
    super({
      usernameField: 'loginOrEmail',
    });
  }

  async validate(
    loginOrEmail: string,
    password: string,
  ): Promise<LocalAuthUser> {
    const res = schema.safeParse({ loginOrEmail, password });

    if (!res.success) {
      const flattened = z.flattenError(res.error);
      const extensions = Object.entries(flattened.fieldErrors).map(
        ([field, messages]) => ({
          field,
          message: messages?.[0] ?? '',
        }),
      );

      throw new BadRequestDomainException(extensions);
    }

    const user = await this.usersExternalService.verifyUser({
      loginOrEmail,
      password,
    });

    if (!user) {
      throw new DomainException({
        code: DomainExceptionCode.UNAUTHORIZED_ERROR,
        message: 'Unauthorized',
      });
    }

    return user;
  }
}
