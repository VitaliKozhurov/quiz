import { BaseDbEntity } from 'src/core/db';
import { UserEntity } from 'src/modules/users/domain/user.entity';
import { Check, Column, Entity, JoinColumn, ManyToOne, Unique } from 'typeorm';
import { GameEntity } from './game.entity';

@Entity('pair_game_players')
@Unique(['gameId', 'position'])
@Unique(['gameId', 'userId'])
@Check('"position" IN (1, 2)')
export class GamePlayerEntity extends BaseDbEntity {
  @Column('uuid')
  gameId: string;

  @ManyToOne(() => GameEntity, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'gameId' })
  game: GameEntity;

  @Column('uuid')
  userId: string;

  @ManyToOne(() => UserEntity, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'userId' })
  user: UserEntity;

  @Column('int')
  position: number;

  @Column({ default: false })
  isGameFinished: boolean;

  static createPlayer(args: {
    gameId: string;
    userId: string;
    position: number;
  }) {
    const gamePlayer = new GamePlayerEntity();

    gamePlayer.gameId = args.gameId;
    gamePlayer.userId = args.userId;
    gamePlayer.position = args.position;
    gamePlayer.isGameFinished = false;

    return { gamePlayer };
  }
}
