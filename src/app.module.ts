import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import {
  DomainHttpExceptionFilter,
  GlobalHttpExceptionFilter,
} from './core/exceptions';
import { CoreModule } from './core';
import { AppConfigModule } from './config';
import { UsersModule } from './modules/users/users.module';
import { DatabaseModule } from './modules/database/database.module';
import { CryptoModule } from './modules/crypto/crypto.module';
import { AuthModule } from './modules/auth/auth.module';
import { TestsModule } from './modules/tests/tests.module';
import { QuizModule } from './modules/quiz/quiz.module';

@Module({
  imports: [
    AppConfigModule,
    CoreModule,
    DatabaseModule,
    CryptoModule,
    UsersModule,
    AuthModule,
    TestsModule,
    QuizModule,
  ],
  controllers: [],
  providers: [
    {
      provide: APP_FILTER,
      useClass: GlobalHttpExceptionFilter,
    },
    {
      provide: APP_FILTER,
      useClass: DomainHttpExceptionFilter,
    }, // Порядок важен, сначала обрабатываются доменные ошибки
  ],
})
export class AppModule {}
