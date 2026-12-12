import { QuestionEntity } from '../../domain/question.entity';

export abstract class QuestionsRepository {
  abstract save(question: QuestionEntity): Promise<QuestionEntity>;

  abstract update(
    id: string,
    input: Pick<QuestionEntity, 'body' | 'correctAnswers'>,
  ): Promise<boolean>;

  abstract updatePublishState(id: string, published: boolean): Promise<boolean>;

  abstract findOne(id: string): Promise<QuestionEntity | null>;

  abstract findRandomPublishedQuestions(): Promise<QuestionEntity[]>;

  abstract softDelete(id: string): Promise<boolean>;
}
