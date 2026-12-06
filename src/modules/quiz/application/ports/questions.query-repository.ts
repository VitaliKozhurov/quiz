import { PaginatedResult } from 'src/core/query';
import { QuestionsQuery } from '../../api/question.schemas';

export type QuestionReadModel = {
  id: string;
  body: string;
  correctAnswers: string[];
  published: boolean;
  createdAt: string;
  updatedAt: string | null;
};
export abstract class QuestionsQueryRepository {
  abstract findAll(
    query: QuestionsQuery,
  ): Promise<PaginatedResult<QuestionReadModel>>;
}
