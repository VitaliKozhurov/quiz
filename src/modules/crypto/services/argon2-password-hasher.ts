import argon2 from 'argon2';
import { PasswordHasher } from '../ports/password-hasher';
import { Injectable } from '@nestjs/common';

@Injectable()
export class Argon2PasswordHasher implements PasswordHasher {
  async hash(originalPassword: string): Promise<string> {
    const hashedPassword = argon2.hash(originalPassword);

    return hashedPassword;
  }

  async verify({
    plainPassword,
    passwordHash,
  }: {
    plainPassword: string;
    passwordHash: string;
  }): Promise<boolean> {
    return argon2.verify(passwordHash, plainPassword);
  }
}
