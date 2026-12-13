import { AnswerStatus } from '../../domain/game-answer.entity';

export type AnswerReadModel = {
  questionId: string;
  answerStatus: AnswerStatus;
  addedAt: Date;
};

export abstract class GameAnswersRepository {
  abstract submit(userId: string, answer: string): Promise<AnswerReadModel>;
}
