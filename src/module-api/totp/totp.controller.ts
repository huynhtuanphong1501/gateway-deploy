import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TotpService } from './totp.service';
import { User } from 'src/common/decorator/user.decorator';
import type {Users} from "../../module-system/prisma/generated/prisma/client.js"
import { SaveTotpDto, DisableTotpDto } from './DTO/totp.dto.js';


@Controller('totp')
export class TotpController {
  constructor(private readonly totpService: TotpService) {}

  //generate secret user -> qr
  @Post('generate')
  generate(@User() user: Users) {
    return this.totpService.generate(user);
  }

  //luu secret vao db
  @Post("save")
  save(@User() user: Users,
    @Body() body: SaveTotpDto
  ) {
    return this.totpService.save(user, body);
  }

  //xoa secret trong db
  @Post("disable")
  disable(@User() user: Users,
    @Body() body:DisableTotpDto
  ) {
    return this.totpService.disable(user, body);
  }
}
