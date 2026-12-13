import { GameReadModel } from '../../application/ports/games.query-repository';
import { GameStatus } from '../../domain/game.entity';
import { AnswerStatus } from '../../domain/game-answer.entity';

export type GamePlayerProgressView = {
  answers: { questionId: string; answerStatus: AnswerStatus; addedAt: string }[];
  player: { id: string; login: string };
  score: number;
};

export type GameView = {
  id: string;
  firstPlayerProgress: GamePlayerProgressView | null;
  secondPlayerProgress: GamePlayerProgressView | null;
  questions: { id: string; body: string }[] | null;
  status: GameStatus;
  pairCreatedDate: string;
  startGameDate: string | null;
  finishGameDate: string | null;
};

export class GameApiMapper {
  static mapToView(game: GameReadModel): GameView {
    const progress = (position: number): GamePlayerProgressView | null => {
      const player = game.players.find((item) => item.position === position);
      return player
        ? { answers: player.answers.map((answer) => ({ ...answer, addedAt: answer.addedAt.toISOString() })), player: { id: player.userId, login: player.login }, score: player.score }
        : null;
    };

    return {
      id: game.id,
      firstPlayerProgress: progress(1),
      secondPlayerProgress: progress(2),
      questions: game.status === GameStatus.Pending ? null : game.questions.map(({ id, body }) => ({ id, body })),
      status: game.status,
      pairCreatedDate: game.createdAt.toISOString(),
      startGameDate: game.startedAt?.toISOString() ?? null,
      finishGameDate: game.finishedAt?.toISOString() ?? null,
    };
  }
}
