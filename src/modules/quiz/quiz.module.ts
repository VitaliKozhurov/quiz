import { QuestionsRepository } from './application/ports/questions.repository';
import { QuestionsQueryRepository } from './application/ports/questions.query-repository';
import { TypeOrmQuestionsRepository } from './infrastructure/persistence/typeorm/questions.repository';
import { TypeOrmQuestionsQueryRepository } from './infrastructure/persistence/typeorm/questions-query.repository';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BasicAuthModule } from '../auth/basic';
import { QuestionsController } from './api/questions.controller';
import { QuestionsService } from './application/questions.service';
import { GetQuestionsHandler } from './application/queries/get-questions.query';
import { QuestionEntity } from './domain/question.entity';
import { CreateQuestionUseCase } from './application/commands/create-question';
import { UpdateQuestionUseCase } from './application/commands/update-question';
import { PublishQuestionUseCase } from './application/commands/publish-question';
import { DeleteQuestionUseCase } from './application/commands/delete-question';

const commandHandlers = [
  CreateQuestionUseCase,
  UpdateQuestionUseCase,
  PublishQuestionUseCase,
  DeleteQuestionUseCase,
];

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
    ...commandHandlers,
    GetQuestionsHandler,
  ],
})
export class QuizModule {}
