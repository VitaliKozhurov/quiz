import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { DomainException, DomainExceptionCode } from 'src/core/exceptions';
import { GameEntity } from '../../../domain/game.entity';
import { GamePlayerEntity } from '../../../domain/game-player.entity';
import { GameQuestionEntity } from '../../../domain/game-question.entity';
import { GamesRepository } from '../../ports/games.repository';
import { GamePlayersRepository } from '../../ports/game-players.repository';
import { ConnectGameCommand } from './connect-game.command';
import { QuestionsRepository } from '../../ports/questions.repository';
import { GameQuestionsRepository } from '../../ports/game-questions.repository';

@CommandHandler(ConnectGameCommand)
export class ConnectGameUseCase implements ICommandHandler<ConnectGameCommand> {
  constructor(
    private readonly gamesRepository: GamesRepository,
    private readonly gamePlayersRepository: GamePlayersRepository,
    private readonly questionRepository: QuestionsRepository,
    private readonly gameQuestionsRepository: GameQuestionsRepository,
  ) {}

  async execute({ userId }: ConnectGameCommand) {
    const isUserHasUnfinishedGame =
      await this.gamePlayersRepository.existsInUnfinishedGame(userId);

    if (isUserHasUnfinishedGame) {
      throw new DomainException({
        code: DomainExceptionCode.FORBIDDEN_ERROR,
        message: 'User already has a current game',
      });
    }

    const game = await this.gamesRepository.findPendingGame();

    if (game) {
      const selectedQuestions =
        await this.questionRepository.findRandomPublishedQuestions();

      if (selectedQuestions.length < 5) {
        throw new DomainException({
          code: DomainExceptionCode.BAD_REQUEST_ERROR,
          message: 'Not enough published questions',
        });
      }

      const { gamePlayer: secondPlayer } = GamePlayerEntity.createPlayer({
        gameId: game.id,
        userId: userId,
        position: 2,
      });

      const { gameQuestions } = GameQuestionEntity.createGameQuestions({
        gameId: game.id,
        questions: selectedQuestions,
      });

      await this.gameQuestionsRepository.saveMany(gameQuestions);
      await this.gamePlayersRepository.save(secondPlayer);
      const activatedGame = await this.gamesRepository.activateGame(game.id);

      if (!activatedGame) {
        throw new DomainException({
          code: DomainExceptionCode.NOT_FOUND_ERROR,
          message: 'Game not found',
        });
      }

      const firstPlayer = await this.gamePlayersRepository.findFirstPlayer(
        game.id,
      );

      if (!firstPlayer) {
        throw new DomainException({
          code: DomainExceptionCode.INTERNAL_SERVER_ERROR,
          message: 'First game player not found',
        });
      }

      return {
        id: game.id,
        firstPlayerProgress: this.getPlayerProgress(firstPlayer),
        secondPlayerProgress: this.getPlayerProgress(secondPlayer),
        questions: gameQuestions,
        status: activatedGame.status,
        pairCreatedDate: activatedGame.createdAt,
        startGameDate: activatedGame.startedAt,
        finishGameDate: activatedGame.finishedAt,
      };
    }

    const { newGame } = GameEntity.createGame();

    const { gamePlayer } = GamePlayerEntity.createPlayer({
      gameId: newGame.id,
      userId: userId,
      position: 1,
    });

    await this.gamesRepository.save(newGame);
    await this.gamePlayersRepository.save(gamePlayer);

    return {
      id: newGame.id,
      firstPlayerProgress: this.getPlayerProgress(gamePlayer),
      secondPlayerProgress: null,
      questions: null,
      status: newGame.status,
      pairCreatedDate: newGame.createdAt,
      startGameDate: newGame.startedAt,
      finishGameDate: newGame.finishedAt,
    };
  }

  private getPlayerProgress(player: GamePlayerEntity) {
    const progress = {
      answers: [],
      player: { id: player.userId, login: player.user.login },
      score: 0,
    };

    return progress;
  }
}
