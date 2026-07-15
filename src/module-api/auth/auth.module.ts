import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { TokenModule } from '../../module-system/token/token.module.js';
import { TotpModule } from '../totp/totp.module.js';
//decorators: hàm đặc biệt của nestjs định nghĩa metadata cho class, method...
@Module({
  controllers: [AuthController], //nơi chứa các controller của auth Module
  providers: [AuthService], //nơi chứa các provider của auth Module
  imports: [TokenModule, TotpModule],
})
export class AuthModule {}
