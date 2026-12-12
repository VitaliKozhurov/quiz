import { Controller, HttpCode, Post } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { CurrentUser } from 'src/modules/auth/decorators';
import { UseAccessTokenAuth } from 'src/modules/auth/jwt';
import type { JwtPayload } from 'src/modules/auth/jwt/jwt.payload';
import { ConnectGameCommand } from '../application/commands/connect-game';

@Controller('pair-game-quiz/pairs')
@UseAccessTokenAuth()
export class GameController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post('connection')
  @HttpCode(200)
  connect(@CurrentUser() user: JwtPayload) {
    return this.commandBus.execute(new ConnectGameCommand(user.id));
  }
}
