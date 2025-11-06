import { ApiProperty } from '@nestjs/swagger';
import { MaxLength, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';

export class OptionsDto {
  @ApiProperty({ description: '商品規格選項', example: '紅色' })
  @MaxLength(30, { message: '商品規格選項不能超過 30 個字元' })
  @IsNotEmpty({ message: '商品規格選項不能為空' })
  @Type(() => String)
  name: string;

  // @ApiProperty({ description: 'categorySpecId', example: 'xxx' })
  // @IsNotEmpty({ message: 'categorySpecId 不能為空' })
  // @Type(() => String)
  // categorySpecId: string;
}
