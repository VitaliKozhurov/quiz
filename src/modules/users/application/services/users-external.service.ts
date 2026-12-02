import { Injectable } from '@nestjs/common';
import { UsersQueryRepository } from '../ports/users.query-repository';
import { PasswordHasher } from 'src/modules/crypto';

@Injectable()
export class UsersExternalService {
  constructor(
    private usersQueryRepository: UsersQueryRepository,
    private passwordHasher: PasswordHasher,
  ) {}

  async verifyUser(args: { loginOrEmail: string; password: string }) {
    const user = await this.usersQueryRepository.findByLoginOrEmail(
      args.loginOrEmail,
    );

    if (!user) {
      return null;
    }

    const isVerifiedUser = await this.passwordHasher.verify({
      plainPassword: args.password,
      passwordHash: user.passwordHash,
    });

    if (!isVerifiedUser) {
      return null;
    }

    return { id: user.id, login: user.login };
  }
}
