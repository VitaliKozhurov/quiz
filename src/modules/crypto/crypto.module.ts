import { Module } from '@nestjs/common';
import { Argon2PasswordHasher } from './services/argon2-password-hasher';
import { PasswordHasher } from './ports/password-hasher';

@Module({
  imports: [],
  controllers: [],
  providers: [
    {
      provide: PasswordHasher,
      useClass: Argon2PasswordHasher,
    },
  ],
  exports: [PasswordHasher],
})
export class CryptoModule {}
