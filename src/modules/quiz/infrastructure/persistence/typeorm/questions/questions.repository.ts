import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { QuestionsRepository } from '../../../../application/ports/questions.repository';
import { QuestionEntity } from '../../../../domain/question.entity';

@Injectable()
export class TypeOrmQuestionsRepository implements QuestionsRepository {
  constructor(
    @InjectRepository(QuestionEntity)
    private readonly questions: Repository<QuestionEntity>,
  ) {}
  save(question: QuestionEntity) {
    return this.questions.save(question);
  }

  async update(
    id: string,
    input: Pick<QuestionEntity, 'body' | 'correctAnswers'>,
  ): Promise<boolean> {
    const { affected } = await this.questions.update(
      { id, deletedAt: IsNull(), published: false },
      { body: input.body, correctAnswers: input.correctAnswers },
    );

    return affected === 1;
  }

  async updatePublishState(id: string, published: boolean): Promise<boolean> {
    const { affected } = await this.questions.update(
      { id, deletedAt: IsNull() },
      { published },
    );

    return affected === 1;
  }

  async findOne(id: string) {
    return this.questions.findOneBy({ id });
  }

  findRandomPublishedQuestions(): Promise<QuestionEntity[]> {
    return this.questions
      .createQueryBuilder('question')
      .where('question.published = :published', { published: true })
      .orderBy('RANDOM()')
      .take(5)
      .getMany();
  }

  async softDelete(id: string) {
    const { affected } = await this.questions.softDelete(id);

    return affected === 1;
  }
}
