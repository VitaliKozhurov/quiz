import { UserCredentialsReadModel } from '../queries/get-user-credentials';
import { GetUsersParams, UsersListReadModel } from '../queries/get-users';

export abstract class UsersQueryRepository {
  abstract findAll(params: GetUsersParams): Promise<UsersListReadModel>;
  abstract findByLoginOrEmail(
    value: string,
  ): Promise<UserCredentialsReadModel | null>;
}
