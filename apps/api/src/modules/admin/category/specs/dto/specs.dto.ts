import { ApiProperty } from '@nestjs/swagger';
import { MaxLength, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';

export class SpecsDto {
  @ApiProperty({ description: '規格名稱', example: 'Color' })
  @MaxLength(20, { message: '規格名稱不能超過 20 個字元' })
  @IsNotEmpty({ message: '規格名稱不能為空' })
  @Type(() => String)
  name: string;
}
