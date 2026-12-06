import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QuestionsRepository } from '../../../application/ports/questions.repository';
import { QuestionEntity } from '../../../domain/question.entity';

@Injectable()
export class TypeOrmQuestionsRepository implements QuestionsRepository {
  constructor(
    @InjectRepository(QuestionEntity)
    private readonly questions: Repository<QuestionEntity>,
  ) {}
  create(input: Pick<QuestionEntity, 'body' | 'correctAnswers'>) {
    return this.questions.create({ ...input, published: false });
  }
  save(question: QuestionEntity) {
    return this.questions.save(question);
  }
  findOne(id: string) {
    return this.questions.findOneBy({ id });
  }
  async softDelete(id: string) {
    const result = await this.questions.softDelete(id);
    return !!result.affected;
  }
}
