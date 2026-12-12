import { GamePlayerEntity } from '../../domain/game-player.entity';

export abstract class GamePlayersRepository {
  abstract save(gamePlayer: GamePlayerEntity): Promise<GamePlayerEntity>;

  abstract existsInUnfinishedGame(userId: string): Promise<boolean>;

  abstract findFirstPlayer(gameId: string): Promise<GamePlayerEntity | null>;

  abstract findSecondPlayer(gameId: string): Promise<GamePlayerEntity | null>;
}
