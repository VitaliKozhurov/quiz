import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GamesRepository } from '../../../../application/ports/games.repository';
import { GameEntity, GameStatus } from '../../../../domain/game.entity';

@Injectable()
export class TypeOrmGamesRepository implements GamesRepository {
  constructor(
    @InjectRepository(GameEntity)
    private readonly games: Repository<GameEntity>,
  ) {}

  save(game: GameEntity): Promise<GameEntity> {
    return this.games.save(game);
  }

  findPendingGame(): Promise<GameEntity | null> {
    return this.games.findOne({
      where: { status: GameStatus.Pending },
      order: { createdAt: 'ASC', id: 'ASC' },
    });
  }

  async activateGame(id: string): Promise<GameEntity | null> {
    const { affected } = await this.games.update(id, {
      status: GameStatus.Active,
      startedAt: new Date(),
    });

    if (affected !== 1) {
      return null;
    }

    return this.games.findOneBy({ id });
  }
}
