import { QuestionsRepository } from './application/ports/questions.repository';
import { QuestionsQueryRepository } from './application/ports/questions.query-repository';
import {
  TypeOrmQuestionsRepository,
  TypeOrmQuestionsQueryRepository,
  TypeOrmGamesRepository,
  TypeOrmGamePlayersRepository,
  TypeOrmGameQuestionsRepository,
} from './infrastructure/persistence/typeorm';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BasicAuthModule } from '../auth/basic';
import { QuestionsController } from './api/questions.controller';
import { GetQuestionsHandler } from './application/queries/get-questions';
import { QuestionEntity } from './domain/question.entity';
import { CreateQuestionUseCase } from './application/commands/create-question';
import { UpdateQuestionUseCase } from './application/commands/update-question';
import { PublishQuestionUseCase } from './application/commands/publish-question';
import { DeleteQuestionUseCase } from './application/commands/delete-question';
import { AuthModule } from '../auth/auth.module';
import { GameController } from './api/game.controller';
import { GameEntity } from './domain/game.entity';
import { GamePlayerEntity } from './domain/game-player.entity';
import { GameQuestionEntity } from './domain/game-question.entity';
import { ConnectGameUseCase } from './application/commands/connect-game';
import { GamesRepository } from './application/ports/games.repository';
import { GamePlayersRepository } from './application/ports/game-players.repository';
import { GameQuestionsRepository } from './application/ports/game-questions.repository';

const queryHandlers = [GetQuestionsHandler];

const commandHandlers = [
  ConnectGameUseCase,
  CreateQuestionUseCase,
  UpdateQuestionUseCase,
  PublishQuestionUseCase,
  DeleteQuestionUseCase,
];

@Module({
  imports: [
    BasicAuthModule,
    AuthModule,
    TypeOrmModule.forFeature([
      QuestionEntity,
      GameEntity,
      GamePlayerEntity,
      GameQuestionEntity,
    ]),
  ],
  controllers: [QuestionsController, GameController],
  providers: [
    {
      provide: GameQuestionsRepository,
      useClass: TypeOrmGameQuestionsRepository,
    },
    {
      provide: GamePlayersRepository,
      useClass: TypeOrmGamePlayersRepository,
    },
    {
      provide: GamesRepository,
      useClass: TypeOrmGamesRepository,
    },
    {
      provide: QuestionsRepository,
      useClass: TypeOrmQuestionsRepository,
    },
    {
      provide: QuestionsQueryRepository,
      useClass: TypeOrmQuestionsQueryRepository,
    },
    ...queryHandlers,
    ...commandHandlers,
  ],
})
export class QuizModule {}
