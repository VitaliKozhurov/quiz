import { BaseDbEntity } from 'src/core/db';
import { Check, Column, Entity, JoinColumn, ManyToOne, Unique } from 'typeorm';
import { GameEntity } from './game.entity';
import { QuestionEntity } from './question.entity';

@Entity('pair_game_questions')
@Unique(['gameId', 'position'])
@Unique(['gameId', 'questionId'])
@Check('"position" BETWEEN 1 AND 5')
export class GameQuestionEntity extends BaseDbEntity {
  @Column('uuid')
  gameId: string;

  @ManyToOne(() => GameEntity, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'gameId' })
  game: GameEntity;

  @Column('uuid')
  questionId: string;

  @ManyToOne(() => QuestionEntity, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'questionId' })
  question: QuestionEntity;

  @Column('int')
  position: number;

  static createGameQuestions(args: {
    gameId: string;
    questions: QuestionEntity[];
  }): { gameQuestions: GameQuestionEntity[] } {
    const gameQuestions = args.questions.map((question, index) => {
      const gameQuestion = new GameQuestionEntity();

      gameQuestion.gameId = args.gameId;
      gameQuestion.questionId = question.id;
      gameQuestion.position = index + 1;

      return gameQuestion;
    });

    return { gameQuestions };
  }
}
