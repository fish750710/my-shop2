import { IsOptional, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';
import { UserRoleEnum } from 'src/common/enums/user-role.enum';
import { ApiProperty } from '@nestjs/swagger';

export type UserRoleType = `${UserRoleEnum}`;

export class InviteCodeDto {
  @Type(() => String)
  @IsOptional()
  role?: UserRoleEnum;

  @Type(() => String)
  @ApiProperty({ description: '店家 ID', example: 'xxxx' })
  @IsNotEmpty({ message: '店家 ID 不能為空' })
  storeId: string;
}
