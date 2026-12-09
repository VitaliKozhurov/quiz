import {
  GetQuestionsParams,
  QuestionsListReadModel,
} from '../queries/get-questions';

export abstract class QuestionsQueryRepository {
  abstract findAll(query: GetQuestionsParams): Promise<QuestionsListReadModel>;
}
