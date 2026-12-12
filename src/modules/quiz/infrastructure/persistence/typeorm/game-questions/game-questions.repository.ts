import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GameQuestionsRepository } from '../../../../application/ports/game-questions.repository';
import { GameQuestionEntity } from '../../../../domain/game-question.entity';

@Injectable()
export class TypeOrmGameQuestionsRepository implements GameQuestionsRepository {
  constructor(
    @InjectRepository(GameQuestionEntity)
    private readonly gameQuestions: Repository<GameQuestionEntity>,
  ) {}

  saveMany(gameQuestions: GameQuestionEntity[]): Promise<GameQuestionEntity[]> {
    return this.gameQuestions.save(gameQuestions);
  }
}
