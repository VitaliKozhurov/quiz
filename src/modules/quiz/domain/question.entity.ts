import { BaseDbEntity } from 'src/core/db';
import { Column, Entity } from 'typeorm';
import { CreateQuestionProps } from './dto/create-question.dto';

@Entity({ name: 'quiz_questions' })
export class QuestionEntity extends BaseDbEntity {
  @Column({ type: 'varchar', length: 500 })
  body: string;

  @Column({ type: 'jsonb' })
  correctAnswers: string[];

  @Column({ default: false })
  published: boolean;

  static createQuestion(dto: CreateQuestionProps): {
    question: QuestionEntity;
  } {
    const question = new QuestionEntity();

    question.body = dto.body;
    question.correctAnswers = dto.correctAnswers;
    question.updatedAt = null;

    return { question };
  }
}
