import { BaseDbEntity } from 'src/core/db';
import { Column, Entity } from 'typeorm';

@Entity({ name: 'quiz_questions' })
export class QuestionEntity extends BaseDbEntity {
  @Column({ type: 'varchar', length: 500 })
  body: string;

  @Column({ type: 'jsonb' })
  correctAnswers: string[];

  @Column({ default: false })
  published: boolean;
}
