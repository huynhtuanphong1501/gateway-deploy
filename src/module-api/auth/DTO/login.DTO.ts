import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsOptional, IsString, isEmail } from "class-validator";

export class LoginDTO {
  @ApiProperty({example: "test5@gmail.com"})
  @IsEmail(undefined,{ message: "email is empty" })
  email: string;

  @ApiProperty({example: "Phong@12345"})
  @IsNotEmpty({ message: "password is empty" })
  password: string;

  @IsOptional()
  @IsString()
  token?: string; // xác thực 2 yếu tố
}
