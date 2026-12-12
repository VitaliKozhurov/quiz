import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GamePlayersRepository } from '../../../../application/ports/game-players.repository';
import { GamePlayerEntity } from '../../../../domain/game-player.entity';

@Injectable()
export class TypeOrmGamePlayersRepository implements GamePlayersRepository {
  constructor(
    @InjectRepository(GamePlayerEntity)
    private readonly players: Repository<GamePlayerEntity>,
  ) {}

  save(gamePlayer: GamePlayerEntity): Promise<GamePlayerEntity> {
    return this.players.save(gamePlayer);
  }

  existsInUnfinishedGame(userId: string): Promise<boolean> {
    return this.players.existsBy({ userId, isGameFinished: false });
  }

  findFirstPlayer(gameId: string): Promise<GamePlayerEntity | null> {
    return this.findByGameIdAndPosition(gameId, 1);
  }

  findSecondPlayer(gameId: string): Promise<GamePlayerEntity | null> {
    return this.findByGameIdAndPosition(gameId, 2);
  }

  private findByGameIdAndPosition(
    gameId: string,
    position: number,
  ): Promise<GamePlayerEntity | null> {
    return this.players.findOne({
      where: { gameId, position },
      relations: { user: true },
    });
  }
}
