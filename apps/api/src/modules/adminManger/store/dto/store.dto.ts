import {
  MaxLength,
  IsNotEmpty,
  IsEmail,
  Matches,
  IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class StoreDto {
  @ApiProperty({ description: '店家名稱', example: '3C Store' })
  @Type(() => String)
  @MaxLength(20, { message: '分類名稱不能超過 20 個字元' })
  @IsNotEmpty({ message: '分類名稱不能為空' })
  name: string;

  @Type(() => String)
  @ApiProperty({ description: '地址', example: '台北市' })
  @IsNotEmpty({ message: '地址不能為空' })
  address: string;

  @Type(() => String)
  @ApiProperty({ description: '手機電話', example: '0912-345-678' })
  @IsNotEmpty({ message: '手機電話不能為空' })
  @Matches(/^09\d{2}-?\d{3}-?\d{3}$/, {
    message: '電話格式不正確，需為 09xx-xxx-xxx',
  })
  phone: string;

  @Type(() => String)
  @ApiProperty({
    description: 'logo URL',
    example: 'https://example.com/img.jpg',
  })
  @IsOptional()
  logoUrl: string;

  @Type(() => String)
  @ApiProperty({ description: '電子郵件', example: 'store@example.com' })
  @IsEmail({}, { message: '電子郵件格式不正確' })
  @IsNotEmpty({ message: '電子郵件不能為空' })
  email: string;

  @Type(() => String)
  @ApiProperty({ description: '網域名稱', example: 'mystore.com' })
  @IsNotEmpty({ message: '網域名稱不能為空' })
  domain: string;
}

// export class StoreResponseDto extends StoreDto {
//   @ApiProperty({ type: [ProductDto], description: '店家的商品列表' })
//   products: ProductDto[];
// }
