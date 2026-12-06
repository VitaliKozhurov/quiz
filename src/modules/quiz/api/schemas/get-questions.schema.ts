import z from 'zod';
import { paginationQuerySchema } from 'src/core/query';

export const getQuestionsQuerySchema = paginationQuerySchema.extend({
  bodySearchTerm: z.string().optional(),
  publishedStatus: z.enum(['all', 'published', 'notPublished']).default('all'),
  sortBy: z
    .enum(['body', 'published', 'createdAt', 'updatedAt'])
    .default('createdAt'),
});

export type GetQuestionsQueryDto = z.infer<typeof getQuestionsQuerySchema>;
