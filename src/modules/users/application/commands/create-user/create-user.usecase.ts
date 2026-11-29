import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateUserReadModel, CreateUserCommand } from './create-user.command';
import { UsersRepository } from '../../ports/users.repository';
import { UserEntity } from '../../../domain/user.entity';
import { PasswordHasher } from 'src/modules/crypto/ports/password-hasher';

@CommandHandler(CreateUserCommand)
export class CreateUserUseCase implements ICommandHandler<CreateUserCommand> {
  constructor(
    private usersRepository: UsersRepository,
    private passwordHasher: PasswordHasher,
  ) {}

  async execute({ input }: CreateUserCommand): Promise<CreateUserReadModel> {
    const passwordHash = await this.passwordHasher.hash(input.password);

    const { user } = UserEntity.createVerifiedUser({
      login: input.login,
      email: input.email,
      passwordHash,
    });

    const savedUser = await this.usersRepository.save(user);

    return {
      id: savedUser.id,
      login: savedUser.login,
      email: savedUser.email,
      createdAt: savedUser.createdAt,
    };
  }
}
