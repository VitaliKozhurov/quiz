import z from 'zod';
import { paginationQuerySchema } from 'src/core/query';

export const questionInputSchema = z.object({
  body: z.string().min(10).max(500),
  correctAnswers: z.array(z.string().trim().min(1)),
});
export type QuestionInput = z.infer<typeof questionInputSchema>;

export const publishQuestionSchema = z.object({ published: z.boolean() });
export type PublishQuestionInput = z.infer<typeof publishQuestionSchema>;

export const questionsQuerySchema = paginationQuerySchema.extend({
  bodySearchTerm: z.string().optional(),
  publishedStatus: z.enum(['all', 'published', 'notPublished']).default('all'),
  sortBy: z
    .enum(['body', 'published', 'createdAt', 'updatedAt'])
    .default('createdAt'),
});
export type QuestionsQuery = z.infer<typeof questionsQuerySchema>;
