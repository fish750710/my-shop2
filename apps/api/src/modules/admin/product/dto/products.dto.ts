import {
  IsString,
  MaxLength,
  IsNotEmpty,
  IsBoolean,
  IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer'; // 轉換器
import { ApiProperty } from '@nestjs/swagger';

export class ProductDto {
  @ApiProperty({ description: '商品名稱', maxLength: 50, example: 'iPhone 15' })
  @Type(() => String)
  @IsString({ message: '商品名稱必須是字串' })
  @MaxLength(50, { message: '商品名稱不能超過 50 個字元' })
  @IsNotEmpty({ message: '商品名稱不能為空' })
  title: string;

  @ApiProperty({ description: '價格', example: '100' })
  @Type(() => Number)
  @IsNotEmpty({ message: '價格不能為空' })
  price: number;

  @ApiProperty({ description: '原價', example: '150' })
  @Type(() => Number)
  @IsNotEmpty({ message: '原價不能為空' })
  originalPrice: number;

  @ApiProperty({ description: '成本價格', example: '60' })
  @Type(() => Number)
  @IsOptional()
  costPrice?: number;

  @ApiProperty({ description: '會員價', example: '90' })
  @Type(() => Number)
  @IsOptional()
  vipPrice?: number;

  @ApiProperty({
    description: '圖片網址',
    required: false,
    example: 'https://example.com/img.jpg',
  })
  @Type(() => String)
  imageUrl?: string;

  @ApiProperty({ description: '品牌', required: false, example: 'Apple' })
  @IsNotEmpty({ message: '品牌不能為空' })
  @Type(() => String)
  brand: string;

  @ApiProperty({
    description: '商品描述',
    required: false,
    example: '這是一個很棒的商品',
  })
  @Type(() => String)
  description?: string;

  @ApiProperty({ description: '規格', required: false, example: '64GB, Blue' })
  @Type(() => String)
  spec?: string;

  @ApiProperty({ description: '庫存', example: 999 })
  @Type(() => Number)
  @IsNotEmpty({ message: '庫存不能為空，最小為0' })
  stock: number;

  @ApiProperty({ description: '無限數量', example: false })
  @Type(() => Boolean)
  isUnlimitedQuantity: boolean = false;

  @ApiProperty({ description: '缺貨接單', example: false })
  @Type(() => Boolean)
  isOutOfStockOrders: boolean = false;

  @ApiProperty({ description: '預購商品', example: false })
  @Type(() => Boolean)
  isPreOrder: boolean = false;

  @ApiProperty({ description: '單位', example: '支' })
  @Type(() => String)
  @IsNotEmpty({ message: '單位不能為空' })
  unit: string;

  @ApiProperty({ description: '排序', example: 1 })
  @Type(() => Number)
  @IsNotEmpty({ message: '排序不能為空' })
  sort: number;

  // @Type(() => String)
  // @ApiProperty({
  //   description: '店家ID',
  //   example: 'cme5g2hky0000cy989sir8gja',
  // })
  // @IsNotEmpty({ message: 'storeId 不能為空' })
  // storeId: string;

  @Type(() => String)
  @ApiProperty({
    description: '商品類別ID',
    example: 'cme5g43iy0001cy98zw2xpt0y',
  })
  @IsNotEmpty({ message: 'categoryId 不能為空' })
  categoryId: string;

  @Type(() => Boolean)
  @IsBoolean()
  @IsOptional()
  isActive: boolean = true;

  @Type(() => Date)
  @ApiProperty({ description: '預計上架日期', example: '時間搓' })
  @IsOptional()
  releaseTime?: Date;

  @Type(() => Date)
  @ApiProperty({ description: '預計銷售日期', example: '時間搓' })
  @IsOptional()
  salesTime?: Date;

  @Type(() => Date)
  @ApiProperty({ description: '預計結束銷售日期', example: '時間搓' })
  @IsOptional()
  endSalesTime?: Date;

  @Type(() => Number)
  @ApiProperty({ description: '重量', example: '1' })
  @IsOptional()
  weight: number;

  @Type(() => String)
  @ApiProperty({ description: '標籤', example: 'tag1,tag2' })
  @IsOptional()
  tags?: string[];
}
