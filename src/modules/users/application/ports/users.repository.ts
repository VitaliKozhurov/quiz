import { UserEntity } from '../../domain/user.entity';

export abstract class UsersRepository {
  abstract save(user: UserEntity): Promise<UserEntity>;
  abstract softDelete(userId: string): Promise<boolean>;
  abstract findByLoginOrEmail(value: string): Promise<UserEntity | null>;
}
