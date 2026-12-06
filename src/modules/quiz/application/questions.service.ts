import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  BadRequestDomainException,
  DomainException,
  DomainExceptionCode,
} from 'src/core/exceptions';
import {
  createPaginatedResult,
  toTypeOrmPaginationOptions,
} from 'src/core/query';
import { FindOptionsWhere, ILike, Repository } from 'typeorm';
import { QuestionEntity } from '../domain/question.entity';
import { QuestionInput, QuestionsQuery } from '../api/question.schemas';

@Injectable()
export class QuestionsService {
  constructor(
    @InjectRepository(QuestionEntity)
    private readonly questions: Repository<QuestionEntity>,
  ) {}

  private view(question: QuestionEntity) {
    return {
      id: question.id,
      body: question.body,
      correctAnswers: question.correctAnswers,
      published: question.published,
      createdAt: question.createdAt.toISOString(),
      updatedAt: question.updatedAt?.toISOString() ?? null,
    };
  }

  async create(input: QuestionInput) {
    const question = this.questions.create({ ...input, published: false });
    return this.view(await this.questions.save(question));
  }

  async findAll(query: QuestionsQuery) {
    const where: FindOptionsWhere<QuestionEntity> = {};
    if (query.bodySearchTerm) where.body = ILike(`%${query.bodySearchTerm}%`);
    if (query.publishedStatus !== 'all')
      where.published = query.publishedStatus === 'published';
    const [items, totalCount] = await this.questions.findAndCount({
      where,
      order: { [query.sortBy]: query.sortDirection },
      ...toTypeOrmPaginationOptions(query),
    });
    return createPaginatedResult({
      items: items.map((item) => this.view(item)),
      totalCount,
      paginatedParams: query,
    });
  }

  private async findOne(id: string) {
    const question = await this.questions.findOneBy({ id });
    if (!question)
      throw new DomainException({
        code: DomainExceptionCode.NOT_FOUND_ERROR,
        message: 'Question not found',
      });
    return question;
  }

  async update(id: string, input: QuestionInput) {
    const question = await this.findOne(id);
    if (question.published)
      throw new BadRequestDomainException([
        { field: 'published', message: 'Published questions cannot be edited' },
      ]);
    Object.assign(question, input);
    await this.questions.save(question);
  }

  async publish(id: string, published: boolean) {
    const question = await this.findOne(id);
    if (published && question.correctAnswers.length === 0) {
      throw new BadRequestDomainException([
        {
          field: 'correctAnswers',
          message: 'Question must have correct answers',
        },
      ]);
    }
    question.published = published;
    await this.questions.save(question);
  }

  async delete(id: string) {
    await this.findOne(id);
    const result = await this.questions.softDelete(id);
    if (!result.affected)
      throw new DomainException({
        code: DomainExceptionCode.NOT_FOUND_ERROR,
        message: 'Question not found',
      });
  }
}
