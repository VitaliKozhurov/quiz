import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BasicAuthModule } from '../auth/basic';
import { QuestionsController } from './api/questions.controller';
import { QuestionsService } from './application/questions.service';
import { QuestionEntity } from './domain/question.entity';

@Module({
  imports: [BasicAuthModule, TypeOrmModule.forFeature([QuestionEntity])],
  controllers: [QuestionsController],
  providers: [QuestionsService],
})
export class QuizModule {}
