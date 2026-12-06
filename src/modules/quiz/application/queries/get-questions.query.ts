import { IQueryHandler, Query, QueryHandler } from '@nestjs/cqrs';
import { QuestionsQuery } from '../../api/question.schemas';
import { QuestionsService } from '../questions.service';

export class GetQuestionsQuery extends Query<
  Awaited<ReturnType<QuestionsService['findAll']>>
> {
  constructor(public readonly params: QuestionsQuery) {
    super();
  }
}
@QueryHandler(GetQuestionsQuery)
export class GetQuestionsHandler implements IQueryHandler<GetQuestionsQuery> {
  constructor(private readonly questions: QuestionsService) {}
  execute({ params }: GetQuestionsQuery) {
    return this.questions.findAll(params);
  }
}
