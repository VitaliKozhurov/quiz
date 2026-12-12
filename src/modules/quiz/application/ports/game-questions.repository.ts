import { GameQuestionEntity } from '../../domain/game-question.entity';

export abstract class GameQuestionsRepository {
  abstract saveMany(
    gameQuestions: GameQuestionEntity[],
  ): Promise<GameQuestionEntity[]>;
}
