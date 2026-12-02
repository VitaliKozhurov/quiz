export type UserCredentialsReadModel = {
  id: string;
  login: string;
  email: string;
  passwordHash: string;
  isEmailVerified: boolean;
};
