import { Body, Controller, Post, Res, Get, Req } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LoginDTO } from './DTO/login.DTO.js';
import type { Response } from 'express';
import { Public } from '../../common/decorator/public.decorator.js';
import { User } from '../../common/decorator/user.decorator.js';
import { Role } from '../../common/decorator/role.decorator.js';
import type { Request } from 'express'

@Controller('auth') //định nghĩa route gốc cho controller này là /auth
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login') // định nghĩa route và phương thức cho method
  @Public()
  @Role('USER')
  async login(
    @Body()
    body: LoginDTO,

    //passthrought: true để cho phép trả về response bình thường,
    //  không bị can thiệp xử lý dữ liệu bởi NestJS
    @Res({ passthrough: true })
    res: Response,
  ) {
    const result = await this.authService.login(body);

    if (result.isTotp) {
      return {isTotp: true}
    } else {
      res.cookie('accessToken', result.accessToken);
      res.cookie('refreshToken', result.refreshToken);

      return true;
      // return result;
    }
  }

  @Role('USER')
  @Get('get-info')
  getInfo(
   @User() user
  ) {
    if (user.totpSecret) {
      user.isTotp = true;
    }
    return user;
  }

  @Post('refresh-token')
  @Public()
  async refreshToken(
    @Req() req: Request,
    @Res({ passthrough: true}) res: Response
  ) {
    const result = await this.authService.refreshToken(req);

    res.cookie('accessToken', result.accessToken)
    res.cookie('refreshToken', result.refreshToken)
    return true;
  }
}
