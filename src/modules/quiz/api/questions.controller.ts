import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { uuidParamSchema } from 'src/core/schemas';
import { UseBasicAuth } from 'src/modules/auth/basic';
import { QuestionsService } from '../application/questions.service';
import {
  publishQuestionSchema,
  questionInputSchema,
  questionsQuerySchema,
} from './question.schemas';
import type {
  PublishQuestionInput,
  QuestionInput,
  QuestionsQuery,
} from './question.schemas';

@UseBasicAuth()
@Controller('sa/quiz/questions')
export class QuestionsController {
  constructor(private readonly questions: QuestionsService) {}

  @Get()
  findAll(@Query({ schema: questionsQuerySchema }) query: QuestionsQuery) {
    return this.questions.findAll(query);
  }

  @Post()
  create(@Body({ schema: questionInputSchema }) input: QuestionInput) {
    return this.questions.create(input);
  }

  @Put(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  update(
    @Param('id', { schema: uuidParamSchema }) id: string,
    @Body({ schema: questionInputSchema }) input: QuestionInput,
  ) {
    return this.questions.update(id, input);
  }

  @Put(':id/publish')
  @HttpCode(HttpStatus.NO_CONTENT)
  publish(
    @Param('id', { schema: uuidParamSchema }) id: string,
    @Body({ schema: publishQuestionSchema }) input: PublishQuestionInput,
  ) {
    return this.questions.publish(id, input.published);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id', { schema: uuidParamSchema }) id: string) {
    return this.questions.delete(id);
  }
}
