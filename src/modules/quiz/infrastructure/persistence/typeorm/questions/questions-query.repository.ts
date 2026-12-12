import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, ILike, Repository } from 'typeorm';
import {
  createPaginatedResult,
  toTypeOrmPaginationOptions,
} from 'src/core/query';
import { QuestionsQueryRepository } from '../../../../application/ports/questions.query-repository';
import { QuestionEntity } from '../../../../domain/question.entity';
import { GetQuestionsParams } from '../../../../application/queries/get-questions';

@Injectable()
export class TypeOrmQuestionsQueryRepository implements QuestionsQueryRepository {
  constructor(
    @InjectRepository(QuestionEntity)
    private readonly questions: Repository<QuestionEntity>,
  ) {}

  async findAll(params: GetQuestionsParams) {
    const {
      bodySearchTerm,
      publishedStatus,
      sortBy,
      sortDirection,
      pageNumber,
      pageSize,
    } = params;

    const where: FindOptionsWhere<QuestionEntity> = {};

    if (bodySearchTerm) {
      where.body = ILike(`%${bodySearchTerm}%`);
    }

    if (publishedStatus !== 'all') {
      where.published = publishedStatus === 'published';
    }

    const { skip, take } = toTypeOrmPaginationOptions({ pageNumber, pageSize });

    const result = await this.questions.findAndCount({
      select: {
        id: true,
        body: true,
        correctAnswers: true,
        published: true,
        createdAt: true,
        updatedAt: true,
      },
      where,
      withDeleted: false,
      order: { [sortBy]: sortDirection },
      skip,
      take,
    });

    const paginatedResult = createPaginatedResult({
      items: result[0],
      totalCount: result[1],
      paginatedParams: { pageNumber, pageSize },
    });

    return paginatedResult;
  }
}
