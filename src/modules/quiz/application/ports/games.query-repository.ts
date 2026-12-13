import { GameStatus } from '../../domain/game.entity';
import { AnswerReadModel } from './game-answers.repository';

export type GameReadModel = {
  id: string;
  players: { position: number; userId: string; login: string; answers: AnswerReadModel[]; score: number }[];
  questions: { id: string; body: string }[];
  status: GameStatus;
  createdAt: Date;
  startedAt: Date | null;
  finishedAt: Date | null;
};

export abstract class GamesQueryRepository {
  abstract findById(id: string): Promise<GameReadModel | null>;
  abstract findCurrentByUserId(userId: string): Promise<GameReadModel | null>;
}
