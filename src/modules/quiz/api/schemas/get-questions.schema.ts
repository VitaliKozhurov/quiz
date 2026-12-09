import z from 'zod';
import { paginationQuerySchema } from 'src/core/query';
import { QuestionSortBy } from '../../application/queries/get-questions/get-questions.query';

export const getQuestionsQuerySchema = paginationQuerySchema.extend({
  bodySearchTerm: z.string().optional(),
  publishedStatus: z.enum(['all', 'published', 'notPublished']).default('all'),
  sortBy: z.enum(QuestionSortBy).default(QuestionSortBy.CreatedAt),
});

export type GetQuestionsQueryDto = z.infer<typeof getQuestionsQuerySchema>;
