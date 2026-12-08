import { Injectable } from '@nestjs/common';
import { QuestionsQuery } from '../api/question.schemas';
import { QuestionsQueryRepository } from './ports/questions.query-repository';

@Injectable()
export class QuestionsService {
  constructor(private readonly queryRepository: QuestionsQueryRepository) {}

  findAll(query: QuestionsQuery) {
    return this.queryRepository.findAll(query);
  }
}
