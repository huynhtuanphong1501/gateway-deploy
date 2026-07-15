import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { PrismaService } from '../../module-system/prisma/generated/prisma.service.js';
import { TokenService } from '../../module-system/token/token.service.js';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorator/public.decorator.js';
import { ROLE_KEY } from '../decorator/role.decorator.js';

@Injectable()
export class RoleGuard implements CanActivate {
    constructor(
    private reflector: Reflector) { }
  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean>{
      //public xu li roi role khong can
   const role = this.reflector.getAllAndOverride<boolean>(ROLE_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    // if (role) {
    //   // 💡 See this condition
    //   return true;
    // }
    

      console.log('RoleGuard', { role: role });
      
      //đã có thông tin user gọi api, 
      // thì có thể lấy thông tin thông req.user ở auth AuthGuard
    // lấy cột role trong db để so sánh
    //role của user vd: USER (db) === role (decorator)
    //if bằng === thì trả True
    //if bằng !== thì trả False
    return true;
  }
}
