import { Module } from '@nestjs/common';
import { GetUsersQueryHandler } from './application/queries/get-users/get-users.query-handler';
import { UsersController } from './api/users.controller';
import { UserEntity } from './domain/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  TypeOrmUsersQueryRepository,
  TypeOrmUsersRepository,
} from './infrastructure/persistence';
import { UserAccountTokenEntity } from './domain/user-account-token.entity';
import { UsersQueryRepository } from './application/ports/users.query-repository';
import { CreateUserUseCase } from './application/commands/create-user';
import { UsersRepository } from './application/ports/users.repository';
import { CryptoModule } from '../crypto/crypto.module';
import { DeleteUserUseCase } from './application/commands/delete-user';
import { UsersExternalService } from './application/services/users-external.service';
import { BasicAuthModule } from '../auth/basic';

const queryHandlers = [GetUsersQueryHandler];
const commandHandlers = [CreateUserUseCase, DeleteUserUseCase];

@Module({
  imports: [
    BasicAuthModule,
    CryptoModule,
    TypeOrmModule.forFeature([
      UserEntity,
      UserAccountTokenEntity,
      // UserDeviceSessionEntity,
    ]),
    // JwtModule,
    // ThrottlerModule.forRoot({ throttlers: [{ ttl: 10000, limit: 5 }] }),
    // NotificationsModule,
  ],
  controllers: [UsersController],
  providers: [
    ...queryHandlers,
    ...commandHandlers,
    UsersExternalService,
    { provide: UsersQueryRepository, useClass: TypeOrmUsersQueryRepository },
    { provide: UsersRepository, useClass: TypeOrmUsersRepository },
  ],
  exports: [UsersExternalService],
})
export class UsersModule {}
