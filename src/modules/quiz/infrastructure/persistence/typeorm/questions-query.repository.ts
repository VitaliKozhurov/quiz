import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, ILike, Repository } from 'typeorm';
import {
  createPaginatedResult,
  toTypeOrmPaginationOptions,
} from 'src/core/query';
import { QuestionsQuery } from '../../../api/question.schemas';
import { QuestionsQueryRepository } from '../../../application/ports/questions.query-repository';
import { QuestionEntity } from '../../../domain/question.entity';

@Injectable()
export class TypeOrmQuestionsQueryRepository implements QuestionsQueryRepository {
  constructor(
    @InjectRepository(QuestionEntity)
    private readonly questions: Repository<QuestionEntity>,
  ) {}

  async findAll(query: QuestionsQuery) {
    const where: FindOptionsWhere<QuestionEntity> = {};

    if (query.bodySearchTerm) {
      where.body = ILike(`%${query.bodySearchTerm}%`);
    }

    if (query.publishedStatus !== 'all') {
      where.published = query.publishedStatus === 'published';
    }

    const { skip, take } = toTypeOrmPaginationOptions({ pageNumber, pageSize });

    const [items, totalCount] = await this.questions.findAndCount({
      where,
      order: { [query.sortBy]: query.sortDirection },
      ...toTypeOrmPaginationOptions(query),
    });
    return createPaginatedResult({
      items: items.map((question) => ({
        id: question.id,
        body: question.body,
        correctAnswers: question.correctAnswers,
        published: question.published,
        createdAt: question.createdAt.toISOString(),
        updatedAt: question.updatedAt?.toISOString() ?? null,
      })),
      totalCount,
      paginatedParams: query,
    });
  }
}
