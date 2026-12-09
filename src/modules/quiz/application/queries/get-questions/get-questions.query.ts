import { Query } from '@nestjs/cqrs';
import { PaginationParams, SortDirection } from 'src/core/query';
import { QuestionsListReadModel } from './get-questions.read-model';

export enum QuestionSortBy {
  Body = 'body',
  Published = 'published',
  CreatedAt = 'createdAt',
  UpdatedAt = 'updatedAt',
}
export type GetQuestionsParams = {
  bodySearchTerm?: string;
  publishedStatus: 'all' | 'published' | 'notPublished';
  sortBy: QuestionSortBy;
  sortDirection: SortDirection;
} & PaginationParams;

export class GetQuestionsQuery extends Query<QuestionsListReadModel> {
  constructor(public readonly params: GetQuestionsParams) {
    super();
  }
}
