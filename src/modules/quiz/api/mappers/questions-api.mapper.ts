import { PaginatedResult } from 'src/core/query';

import {
  QuestionItemReadModel,
  QuestionsListReadModel,
} from '../../application/queries/get-questions/get-questions.read-model';

export type QuestionView = {
  id: string;
  body: string;
  correctAnswers: string[];
  published: boolean;
  createdAt: string;
  updatedAt: string;
};

export type QuestionsListView = PaginatedResult<QuestionView>;

export class QuestionApiMapper {
  static mapToView({
    body,
    correctAnswers,
    id,
    published,
    createdAt,
    updatedAt,
  }: QuestionItemReadModel): QuestionView {
    return {
      id,
      body,
      correctAnswers,
      published,
      createdAt: createdAt.toISOString(),
      updatedAt: updatedAt.toISOString(),
    };
  }

  static mapToViewList(data: QuestionsListReadModel): QuestionsListView {
    return {
      ...data,
      items: data.items.map((item) => this.mapToView(item)),
    };
  }
}
