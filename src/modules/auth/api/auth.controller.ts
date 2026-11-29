import { Controller } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';

@Controller('auth/login')
export class AuthController {
  constructor(private commandBus: CommandBus) {

    @Post()
    async login(@Body({ schema: createUserSchema }) body: CreateUserRequestDto) {
      const input = UserApiMapper.toCreateUserCommandInput(body);

      const result = await this.commandBus.execute(new CreateUserCommand(input));

      return UserApiMapper.mapToView(result);
    }
  }
}
