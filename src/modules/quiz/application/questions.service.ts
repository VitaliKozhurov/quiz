import { Injectable } from '@nestjs/common';
import {
  BadRequestDomainException,
  DomainException,
  DomainExceptionCode,
} from 'src/core/exceptions';
import { QuestionsRepository } from './ports/questions.repository';
import { QuestionsQueryRepository } from './ports/questions.query-repository';
import { QuestionEntity } from '../domain/question.entity';
import { QuestionInput, QuestionsQuery } from '../api/question.schemas';

@Injectable()
export class QuestionsService {
  constructor(
    private readonly questions: QuestionsRepository,
    private readonly queryRepository: QuestionsQueryRepository,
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
    const question = this.questions.create(input);
    return this.view(await this.questions.save(question));
  }

  async findAll(query: QuestionsQuery) {
    return this.queryRepository.findAll(query);
  }

  private async findOne(id: string) {
    const question = await this.questions.findOne(id);
    if (!question)
      throw new DomainException({
        code: DomainExceptionCode.NOT_FOUND_ERROR,
        message: 'Question not found',
      });
    return question;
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
    if (!result)
      throw new DomainException({
        code: DomainExceptionCode.NOT_FOUND_ERROR,
        message: 'Question not found',
      });
  }
}
