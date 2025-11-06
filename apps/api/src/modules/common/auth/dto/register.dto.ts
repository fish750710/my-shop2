import {
  IsEmail,
  IsNotEmpty,
  MinLength,
  MaxLength,
  IsOptional,
  Matches,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { UserRoleEnum } from 'src/common/enums/user-role.enum';

export type UserRoleType = `${UserRoleEnum}`;

export class RegisterDto {
  @ApiProperty({ description: '電子郵件', example: 'hans@example.com' })
  @IsEmail({}, { message: '電子郵件格式不正確' })
  @IsNotEmpty({ message: '電子郵件不能為空' })
  @Type(() => String)
  email: string;

  @ApiProperty({ description: '密碼', example: 'Aa123456' })
  @IsNotEmpty({ message: '密碼不能為空' })
  @MinLength(8, { message: '密碼至少 8 個字元' })
  @MaxLength(20, { message: '密碼不能超過 20 個字元' })
  password: string;

  @ApiProperty({ description: '姓名', example: 'Hans' })
  @IsNotEmpty({ message: '姓名不能為空' })
  @IsOptional()
  name: string;

  @ApiProperty({ description: '手機電話', example: '0912-345-678' })
  @IsNotEmpty({ message: '手機電話不能為空' })
  @Matches(/^09\d{2}-?\d{3}-?\d{3}$/, {
    message: '電話格式不正確，需為 09xx-xxx-xxx',
  })
  phone: string;

  @IsOptional()
  storeId?: string;

  role: UserRoleType;

  @IsOptional()
  @Type(() => String)
  inviteCode?: string;

  @IsOptional()
  @Type(() => String)
  language?: string = 'zh-TW';

  @IsOptional()
  @Type(() => Boolean)
  isBlacklisted?: boolean;

  @IsOptional()
  @Type(() => Number)
  totalConsumptionAmount?: number;

  @IsOptional()
  @Type(() => String)
  contactNumber?: string;

  @IsOptional()
  @Type(() => String)
  address?: string;

  @Type(() => Date)
  lastLoginTime?: Date;
}
