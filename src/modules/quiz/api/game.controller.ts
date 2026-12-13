import { Body, Controller, Get, HttpCode, Param, Post } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { uuidParamSchema } from 'src/core/schemas';
import { GetGameQuery } from '../application/queries/get-game/get-game.query';
import { CurrentUser } from 'src/modules/auth/decorators';
import { UseAccessTokenAuth } from 'src/modules/auth/jwt';
import type { JwtPayload } from 'src/modules/auth/jwt/jwt.payload';
import { ConnectGameCommand } from '../application/commands/connect-game';
import { GameApiMapper } from './mappers/game-api.mapper';
import { GameReadModel } from '../application/ports/games.query-repository';
import { GetCurrentGameQuery } from '../application/queries/get-current-game/get-current-game.query';
import {
  answerInputSchema,
  type AnswerInputRequestDto,
} from './schemas/answer-input.schema';
import { AnswerGameCommand } from '../application/commands/answer-game/answer-game.command';
import { AnswerReadModel } from '../application/ports/game-answers.repository';

@Controller('pair-game-quiz/pairs')
@UseAccessTokenAuth()
export class GameController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Get('my-current')
  async findCurrent(@CurrentUser() user: JwtPayload) {
    const game = await this.queryBus.execute<
      GetCurrentGameQuery,
      GameReadModel
    >(new GetCurrentGameQuery(user.id));

    return GameApiMapper.mapToView(game);
  }

  @Get(':id')
  async findById(
    @Param('id', { schema: uuidParamSchema }) id: string,
    @CurrentUser() user: JwtPayload,
  ) {
    const game = await this.queryBus.execute<GetGameQuery, GameReadModel>(
      new GetGameQuery({ id, userId: user.id }),
    );
    return GameApiMapper.mapToView(game);
  }

  @Post('connection')
  @HttpCode(200)
  async connect(@CurrentUser() user: JwtPayload) {
    const id = await this.commandBus.execute<ConnectGameCommand, string>(
      new ConnectGameCommand(user.id),
    );
    return this.findById(id, user);
  }

  @Post('my-current/answers')
  @HttpCode(200)
  async answer(
    @CurrentUser() user: JwtPayload,
    @Body({ schema: answerInputSchema }) input: AnswerInputRequestDto,
  ) {
    const result = await this.commandBus.execute<
      AnswerGameCommand,
      AnswerReadModel
    >(new AnswerGameCommand({ userId: user.id, answer: input.answer }));

    return { ...result, addedAt: result.addedAt.toISOString() };
  }
}
