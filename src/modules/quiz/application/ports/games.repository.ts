import { GameEntity } from '../../domain/game.entity';

export abstract class GamesRepository {
  abstract save(game: GameEntity): Promise<GameEntity>;

  abstract findPendingGame(): Promise<GameEntity | null>;

  abstract activateGame(id: string): Promise<GameEntity | null>;
}
