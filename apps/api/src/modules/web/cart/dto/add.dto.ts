import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class AddCartDto {
  @Type(() => String)
  @ApiProperty({ description: '商品ID', example: '4' })
  @IsString({ message: '商品ID必須是字串' })
  @IsNotEmpty()
  productId: string;

  @Type(() => Number)
  @ApiProperty({ description: '數量', example: 2 })
  @IsNotEmpty()
  @IsNumber()
  quantity: number;

  @Type(() => String)
  @ApiProperty({ description: 'USER ID', example: 'cme899qf50001cy0o1nghyblf' })
  @IsString({ message: 'USER ID 必須是字串' })
  @IsNotEmpty()
  userId: string;
}
