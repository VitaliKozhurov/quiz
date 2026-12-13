import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { GamesQueryRepository } from '../../../../application/ports/games.query-repository';
import { GameEntity, GameStatus } from '../../../../domain/game.entity';
import { GamePlayerEntity } from '../../../../domain/game-player.entity';
import { GameQuestionEntity } from '../../../../domain/game-question.entity';
import { AnswerStatus, GameAnswerEntity } from '../../../../domain/game-answer.entity';

@Injectable()
export class TypeOrmGamesQueryRepository implements GamesQueryRepository {
  constructor(
    @InjectRepository(GameEntity)
    private readonly games: Repository<GameEntity>,
    @InjectRepository(GamePlayerEntity)
    private readonly players: Repository<GamePlayerEntity>,
    @InjectRepository(GameQuestionEntity)
    private readonly questions: Repository<GameQuestionEntity>,
    @InjectRepository(GameAnswerEntity)
    private readonly answers: Repository<GameAnswerEntity>,
  ) {}

  async findCurrentByUserId(userId: string) {
    const player = await this.players.findOne({
      where: {
        userId,
        game: { status: In([GameStatus.Pending, GameStatus.Active]) },
      },
      order: { createdAt: 'DESC', id: 'DESC' },
    });

    if (player) {
      const result = await this.findById(player.gameId);

      return result;
    }

    return null;
  }

  async findById(id: string) {
    const game = await this.games.findOneBy({ id });

    if (!game) {
      return null;
    }

    const [players, questions] = await Promise.all([
      this.players.find({
        where: { gameId: id },
        relations: { user: true },
        order: { position: 'ASC' },
      }),
      this.questions.find({
        where: { gameId: id },
        relations: { question: true },
        order: { position: 'ASC' },
      }),
    ]);

    const answers = players.length
      ? await this.answers.find({
          where: { playerId: In(players.map((player) => player.id)) },
          relations: { gameQuestion: true },
          order: { gameQuestion: { position: 'ASC' } },
        })
      : [];

    return {
      id: game.id,
      players: players.map((player) => {
        const playerAnswers = answers.filter((answer) => answer.playerId === player.id);
        const correct = playerAnswers.filter((answer) => answer.status === AnswerStatus.Correct).length;
        return {
          position: player.position,
          userId: player.userId,
          login: player.user.login,
          answers: playerAnswers.map((answer) => ({
            questionId: answer.gameQuestion.questionId,
            answerStatus: answer.status,
            addedAt: answer.createdAt,
          })),
          score: correct + (game.status === GameStatus.Finished && game.firstFinishedPlayerId === player.id && correct > 0 ? 1 : 0),
        };
      }),
      questions: questions.map(({ question }) => ({
        id: question.id,
        body: question.body,
      })),
      status: game.status,
      createdAt: game.createdAt,
      startedAt: game.startedAt,
      finishedAt: game.finishedAt,
    };
  }
}
