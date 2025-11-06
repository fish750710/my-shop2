import { MaxLength, IsOptional, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class BannerDto {
  @ApiProperty({ description: 'Banner 標題', example: '這是 Banner' })
  @Type(() => String)
  @MaxLength(20, { message: '標題不能超過 20 個字元' })
  @IsNotEmpty({ message: '名稱不能為空' })
  title: string;

  @Type(() => String)
  @ApiProperty({
    description: 'logo URL',
    example: 'https://example.com/img.jpg',
  })
  @IsOptional()
  imageUrl?: string;

  @Type(() => String)
  @ApiProperty({
    description: 'URL',
    example: 'https://google.com.tw',
  })
  @IsOptional()
  link?: string;

  @Type(() => Boolean)
  @ApiProperty({ description: '是否啟用', example: 'true' })
  @IsOptional()
  isActive?: boolean;

  @Type(() => String)
  @IsOptional()
  storeId?: string;

  @Type(() => Number)
  @IsOptional()
  sort?: number = 1;
}
