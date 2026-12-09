import { PaginatedResult } from 'src/core/query';

export type QuestionItemReadModel = {
  id: string;
  body: string;
  correctAnswers: string[];
  published: boolean;
  createdAt: Date;
  updatedAt: Date | null;
};

export type QuestionsListReadModel = PaginatedResult<QuestionItemReadModel>;
