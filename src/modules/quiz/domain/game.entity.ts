import { BaseDbEntity } from 'src/core/db';
import { Column, Entity } from 'typeorm';

export enum GameStatus {
  Pending = 'PendingSecondPlayer',
  Active = 'Active',
  Finished = 'Finished',
}

@Entity('pair_games')
export class GameEntity extends BaseDbEntity {
  @Column({ type: 'varchar', default: GameStatus.Pending })
  status: GameStatus;

  @Column({ type: 'timestamptz', nullable: true })
  startedAt: Date | null;

  @Column({ type: 'timestamptz', nullable: true })
  finishedAt: Date | null;

  @Column({ type: 'uuid', nullable: true })
  firstFinishedPlayerId: string | null;

  static createGame() {
    const newGame = new GameEntity();

    newGame.status = GameStatus.Pending;
    newGame.startedAt = null;
    newGame.finishedAt = null;
    newGame.firstFinishedPlayerId = null;

    return { newGame };
  }
}
