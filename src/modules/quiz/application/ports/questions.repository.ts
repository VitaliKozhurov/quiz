import { QuestionEntity } from '../../domain/question.entity';

export abstract class QuestionsRepository {
  abstract save(question: QuestionEntity): Promise<QuestionEntity>;
  abstract update(
    id: string,
    input: Pick<QuestionEntity, 'body' | 'correctAnswers'>,
  ): Promise<boolean>;
  abstract findOne(id: string): Promise<QuestionEntity | null>;
  abstract softDelete(id: string): Promise<boolean>;
}
