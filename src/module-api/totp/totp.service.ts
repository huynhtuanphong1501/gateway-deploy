import { BadRequestException, Injectable } from '@nestjs/common';
import { TOTP, NobleCryptoPlugin, ScureBase32Plugin } from 'otplib';
import type {Users} from "../../module-system/prisma/generated/prisma/client.js"
import QRCode from 'qrcode';
import { DisableTotpDto, SaveTotpDto } from './DTO/totp.dto.js';
import { PrismaService } from '../../module-system/prisma/generated/prisma.service.js';

@Injectable()
export class TotpService {
  public totp: TOTP;

  constructor(private prisma:PrismaService) {
    this.totp = new TOTP({
      crypto: new NobleCryptoPlugin(),
      base32: new ScureBase32Plugin()
    });
  }
  async generate(user: Users) {
    if (user.totpSecret) {
      throw new BadRequestException("already 2FA")
    }

    const secret = this.totp.generateSecret();
    const uri = this.totp.toURI({
      issuer: `nodeJs55 - ${user.email}`,
      secret: secret,
      label: user.email,

    })

    const qrCode = await QRCode.toDataURL(uri);
    // console.log({secret, uri})
    return {secret, qrCode}
  }

  async save(user: Users, body: SaveTotpDto) {
    if (user.totpSecret) {
      throw new BadRequestException("already 2FA");
    }

    const result = await this.totp.verify(body.token, {
      secret: body.secret,
    })

    if (!result.valid) {
      throw new BadRequestException("Token error");
    }

    console.log({ result })
    await this.prisma.users.update({
      where: { id: user.id },
      data: {
        totpSecret: body.secret
      }
    })    
    return true;
  }

  async disable(user: Users, body: DisableTotpDto) {
    if (!user.totpSecret) {
      throw new BadRequestException("user has not had 2FA yet");
    }

    const result = await this.totp.verify(body.token, {
      secret: user.totpSecret
    })

    if (!result.valid) {
      throw new BadRequestException("Token error");
    }

    await this.prisma.users.update({
      where: { id: user.id },
      data: {
        totpSecret: null
      }
    })

    return true;
  }
}
