import { QuestionEntity } from '../../domain/question.entity';

export abstract class QuestionsRepository {
  abstract create(
    input: Pick<QuestionEntity, 'body' | 'correctAnswers'>,
  ): QuestionEntity;
  abstract save(question: QuestionEntity): Promise<QuestionEntity>;
  abstract findOne(id: string): Promise<QuestionEntity | null>;
  abstract softDelete(id: string): Promise<boolean>;
}
