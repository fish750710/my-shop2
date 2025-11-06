import { IsEmail, IsNotEmpty, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ description: '電子郵件', example: 'user@example.com' })
  @IsEmail({}, { message: '電子郵件格式不正確' })
  @IsNotEmpty({ message: '電子郵件不能為空' })
  email: string;

  @ApiProperty({ description: '密碼', example: 'Aa123456' })
  @IsNotEmpty({ message: '密碼不能為空' })
  @MinLength(8, { message: '密碼至少 8 個字元' })
  @MaxLength(20, { message: '密碼不能超過 20 個字元' })
  password: string;
}
