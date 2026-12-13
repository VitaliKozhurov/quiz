import { BaseDbEntity } from 'src/core/db';
import { Column, Entity, JoinColumn, ManyToOne, Unique } from 'typeorm';
import { GamePlayerEntity } from './game-player.entity';
import { GameQuestionEntity } from './game-question.entity';

export enum AnswerStatus {
  Correct = 'Correct',
  Incorrect = 'Incorrect',
}

@Entity('pair_game_answers')
@Unique(['playerId', 'gameQuestionId'])
export class GameAnswerEntity extends BaseDbEntity {
  @Column('uuid')
  playerId: string;

  @ManyToOne(() => GamePlayerEntity, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'playerId' })
  player: GamePlayerEntity;

  @Column('uuid')
  gameQuestionId: string;

  @ManyToOne(() => GameQuestionEntity, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'gameQuestionId' })
  gameQuestion: GameQuestionEntity;

  @Column({ type: 'varchar' })
  status: AnswerStatus;
}
