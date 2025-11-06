import { IsString, MinLength, MaxLength, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer'; // 轉換器
import { ApiProperty } from '@nestjs/swagger';

export class CategoryDto {
  @ApiProperty({ description: '分類名稱', example: '手機' })
  @Type(() => String) // 轉為字串
  @IsString({ message: '分類名稱必須是字串' })
  @MinLength(2, { message: '分類名稱至少 2 個字元' })
  @MaxLength(20, { message: '分類名稱不能超過 20 個字元' })
  @IsNotEmpty({ message: '分類名稱不能為空' })
  name: string;
}
