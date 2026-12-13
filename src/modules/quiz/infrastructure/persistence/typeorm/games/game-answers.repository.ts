import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, IsNull, Repository } from 'typeorm';
import { DomainException, DomainExceptionCode } from 'src/core/exceptions';
import { GameAnswersRepository } from '../../../../application/ports/game-answers.repository';
import {
  AnswerStatus,
  GameAnswerEntity,
} from '../../../../domain/game-answer.entity';
import { GamePlayerEntity } from '../../../../domain/game-player.entity';
import { GameQuestionEntity } from '../../../../domain/game-question.entity';
import { GameEntity, GameStatus } from '../../../../domain/game.entity';

@Injectable()
export class TypeOrmGameAnswersRepository implements GameAnswersRepository {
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

  async submit(userId: string, text: string) {
    const player = await this.players.findOne({
      where: {
        userId,
        game: { status: In([GameStatus.Pending, GameStatus.Active]) },
      },
      relations: { game: true },
      order: { createdAt: 'DESC', id: 'DESC' },
    });

    if (!player)
      throw new DomainException({
        code: DomainExceptionCode.FORBIDDEN_ERROR,
        message: 'Current game not found',
      });

    if (player.game.status !== GameStatus.Active)
      throw new DomainException({
        code: DomainExceptionCode.FORBIDDEN_ERROR,
        message: 'Game is not active',
      });

    const [questions, previous] = await Promise.all([
      this.questions.find({
        where: { gameId: player.gameId },
        relations: { question: true },
        order: { position: 'ASC' },
      }),
      this.answers.findBy({ playerId: player.id }),
    ]);

    const answered = new Set(previous.map((item) => item.gameQuestionId));
    const next = questions.find((item) => !answered.has(item.id));

    if (!next)
      throw new DomainException({
        code: DomainExceptionCode.FORBIDDEN_ERROR,
        message: 'All questions have been answered',
      });

    const status = next.question.correctAnswers.includes(text)
      ? AnswerStatus.Correct
      : AnswerStatus.Incorrect;

    const saved = await this.answers.save(
      this.answers.create({
        playerId: player.id,
        gameQuestionId: next.id,
        status,
      }),
    );

    if (previous.length + 1 === questions.length) {
      await this.games.update(
        { id: player.gameId, firstFinishedPlayerId: IsNull() },
        { firstFinishedPlayerId: player.id },
      );

      const players = await this.players.findBy({ gameId: player.gameId });

      const counts = await Promise.all(
        players.map((item) => this.answers.countBy({ playerId: item.id })),
      );

      if (
        players.length === 2 &&
        counts.every((count) => count === questions.length)
      ) {
        await this.games.update(player.gameId, {
          status: GameStatus.Finished,
          finishedAt: new Date(),
        });
        await this.players.update(
          { gameId: player.gameId },
          { isGameFinished: true },
        );
      }
    }
    return {
      questionId: next.questionId,
      answerStatus: status,
      addedAt: saved.createdAt,
    };
  }
}
