import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { GetQuestionsQuery } from './get-questions.query';
import { QuestionsQueryRepository } from '../../ports/questions.query-repository';

@QueryHandler(GetQuestionsQuery)
export class GetQuestionsHandler implements IQueryHandler<GetQuestionsQuery> {
  constructor(private readonly questions: QuestionsQueryRepository) {}
  execute({ params }: GetQuestionsQuery) {
    return this.questions.findAll(params);
  }
}
