import { Type } from 'class-transformer';
import { ProductDto } from '../../products/dto/products.dto';
import { ApiProperty } from '@nestjs/swagger';

export class CategoryProductListDto {
  @ApiProperty({ example: '1' })
  id: string;
  @ApiProperty({ description: '分類名稱', example: '手機' })
  name: string;
  @ApiProperty({ example: '2025-08-07T11:54:56.932Z' })
  createdAt: string;
  @ApiProperty({ example: '2025-08-07T11:54:56.932Z' })
  updatedAt: string;

  @Type(() => ProductDto) // 序列化、反序列化 轉陣列
  @ApiProperty({ example: '[]' })
  products: ProductDto[];
}
