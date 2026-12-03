import { Controller, HttpCode, HttpStatus, Post, Res } from '@nestjs/common';
import { UseLocalAuth } from '../local/use-local-auth.decorator';
import { CurrentUser } from '../decorators';
import { AuthService } from '../services';
import { type Response } from 'express';
import { type LocalAuthUser } from '../local/local.strategy';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @UseLocalAuth()
  login(
    @CurrentUser() user: LocalAuthUser,
    @Res({ passthrough: true }) response: Response,
  ) {
    const { accessToken, refreshToken } = this.authService.login(user);

    response.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: true,
    });

    return { accessToken };
  }
}
