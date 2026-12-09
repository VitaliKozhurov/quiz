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
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { GetQuestionsQuery } from '../application/queries/get-questions/get-questions.query';
import {
  type GetQuestionsQueryDto,
  getQuestionsQuerySchema,
} from './schemas/get-questions.schema';
import {
  questionInputSchema,
  type QuestionInputRequestDto,
} from './schemas/question-input.schema';
import {
  type PublishQuestionRequestDto,
  publishQuestionSchema,
} from './schemas/publish-question.schema';
import { CreateQuestionCommand } from '../application/commands/create-question';
import { UpdateQuestionCommand } from '../application/commands/update-question';
import { PublishQuestionCommand } from '../application/commands/publish-question';
import { DeleteQuestionCommand } from '../application/commands/delete-question';
import { QuestionApiMapper } from './mappers/questions-api.mapper';

@UseBasicAuth()
@Controller('sa/quiz/questions')
export class QuestionsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Get()
  async findAll(
    @Query({ schema: getQuestionsQuerySchema }) query: GetQuestionsQueryDto,
  ) {
    const result = await this.queryBus.execute(new GetQuestionsQuery(query));

    return QuestionApiMapper.mapToViewList(result);
  }

  @Post()
  async create(
    @Body({ schema: questionInputSchema }) input: QuestionInputRequestDto,
  ) {
    const result = await this.commandBus.execute(
      new CreateQuestionCommand(input),
    );

    return QuestionApiMapper.mapToView(result);
  }

  @Put(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  update(
    @Param('id', { schema: uuidParamSchema }) id: string,
    @Body({ schema: questionInputSchema }) input: QuestionInputRequestDto,
  ) {
    return this.commandBus.execute(new UpdateQuestionCommand(id, input));
  }

  @Put(':id/publish')
  @HttpCode(HttpStatus.NO_CONTENT)
  publish(
    @Param('id', { schema: uuidParamSchema }) id: string,
    @Body({ schema: publishQuestionSchema }) input: PublishQuestionRequestDto,
  ) {
    return this.commandBus.execute(new PublishQuestionCommand(id, input));
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id', { schema: uuidParamSchema }) id: string) {
    return this.commandBus.execute(new DeleteQuestionCommand(id));
  }
}
