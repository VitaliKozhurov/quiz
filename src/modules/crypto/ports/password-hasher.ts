export abstract class PasswordHasher {
  abstract hash(originalPassword: string): Promise<string>;

  abstract verify(args: {
    plainPassword: string;
    passwordHash: string;
  }): Promise<boolean>;
}
