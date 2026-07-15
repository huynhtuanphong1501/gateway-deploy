import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginDTO } from './DTO/login.DTO.js';
import { PrismaService } from '../../module-system/prisma/generated/prisma.service.js';
import bcrypt from 'bcrypt';
import { TokenService } from 'src/module-system/token/token.service';
import { Request } from 'express';
import { TotpService } from '../totp/totp.service.js';

@Injectable() // đánh dấu là một provider
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private tokenService: TokenService,
    private totpService: TotpService
  ) {}

  async login(body: LoginDTO) {
    console.log({ body });
    const { email, password, token } = body;
    // console.log(email, password);
    //kiểm tra email xem có tồn tại không
    //nếu chưa tồn tại thì trả lỗi, kêu người dùng đăng ký
    //nếu đã tồn tại thì so sánh password
    const existingUser = await this.prisma.users.findUnique({
      where: {
        email: email,
      },
      omit: {
        password: false,
      },
    });

    if (!existingUser) {
      // throw new BadRequestError(`Account not valid, please try again`);
      throw new BadRequestException(
        `Người dùng không tồn tại, vui lòng đăng ký`,
      );
    }

    //kiểm tra totp có tồn tại không
    if (existingUser.totpSecret) {
      if (token) {
        // fe gọi api lần 2
        const result = await this.totpService.totp.verify(token, { secret: existingUser.totpSecret })
        if (!result.valid) {
          throw new BadRequestException("token error")
        }
      } else {
        // fe gọi api lần 1 return token
        return { isTotp: true };
      }
    }

    if (!existingUser.password) {
      throw new BadRequestException(
        `Vui lòng nhập đầy đủ thông tin hoặc vui lòng đăng ký lại`,
      );
    }

    const isPasswordValid = bcrypt.compareSync(password, existingUser.password); //true

    if (!isPasswordValid) {
      // throw new BadRequestException(`Account not valid, please try again.`);
      throw new BadRequestException(
        `Thông tin người dùng không đúng, vui lòng thử lại`,
      );
    }

    // tạo access token và refresh token
    // tạo access token
    const accessToken = this.tokenService.createAccessToken(existingUser.id);

    // tạo refresh token
    const refreshToken = this.tokenService.createRefreshToken(existingUser.id);

    return {
      accessToken,
      refreshToken,
    };
  }

  async refreshToken(req: Request) {
    const { refreshToken, accessToken } = req.cookies;
       
    
        if (!refreshToken) {
          throw new UnauthorizedException("Refresh token is required");
        }
        if (!accessToken) {
          throw new UnauthorizedException("Access token is required");
        }
    const decodeAccessToken = this.tokenService.verifyAccessToken(accessToken, {
      ignoreExpiration:true,
    })
        const decodeRefreshToken = this.tokenService.verifyRefreshToken(refreshToken);
        console.log({ decodeAccessToken, decodeRefreshToken });
        if (decodeAccessToken.userId !== decodeRefreshToken.userId) {
          throw new UnauthorizedException("Invalid token");
        }
        const userExist = await this.prisma.users.findUnique({
          where: {
            id: decodeAccessToken.userId,
          },
        });
        if (!userExist) {
          throw new UnauthorizedException("User not found");
        }
        const payload = {
          userId: userExist.id,
          email: userExist.email,
        };
    
        const newAccessToken = this.tokenService.createAccessToken(payload);
        return {
          accessToken: newAccessToken,
          refreshToken: refreshToken,
        };
  }
}
