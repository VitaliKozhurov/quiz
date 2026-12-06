import { QuestionsRepository } from './application/ports/questions.repository';
import { QuestionsQueryRepository } from './application/ports/questions.query-repository';
import { TypeOrmQuestionsRepository } from './infrastructure/persistence/typeorm/questions.repository';
import { TypeOrmQuestionsQueryRepository } from './infrastructure/persistence/typeorm/questions-query.repository';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BasicAuthModule } from '../auth/basic';
import { QuestionsController } from './api/questions.controller';
import { QuestionsService } from './application/questions.service';
import {
  CreateQuestionHandler,
  UpdateQuestionHandler,
  PublishQuestionHandler,
  DeleteQuestionHandler,
} from './application/commands/question.commands';
import { GetQuestionsHandler } from './application/queries/get-questions.query';
import { QuestionEntity } from './domain/question.entity';

@Module({
  imports: [BasicAuthModule, TypeOrmModule.forFeature([QuestionEntity])],
  controllers: [QuestionsController],
  providers: [
    QuestionsService,
    { provide: QuestionsRepository, useClass: TypeOrmQuestionsRepository },
    {
      provide: QuestionsQueryRepository,
      useClass: TypeOrmQuestionsQueryRepository,
    },
    CreateQuestionHandler,
    UpdateQuestionHandler,
    PublishQuestionHandler,
    DeleteQuestionHandler,
    GetQuestionsHandler,
  ],
})
export class QuizModule {}
