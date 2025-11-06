import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsEnum,
  IsArray,
  ValidateNested,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { Type } from 'class-transformer';
import { PaymentMethodEnum } from '@prisma/client';

export class OrderItemDto {
  @ApiProperty({ description: 'Item ID', example: 'cmeic17r40003cyhwxfbgz120' })
  @Type(() => String)
  @IsString()
  itemId: string;

  @IsNumber()
  quantity: number;

  @IsOptional()
  note?: string;
}

export class CreateOrderDto {
  @IsArray()
  @ValidateNested({ each: true })
  @ApiProperty({
    description: '訂單細節',
    example: [
      { itemId: 'xxxx156', quantity: 2 },
      { itemId: 'adf4s999', quantity: 1 },
    ],
  })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];

  @IsNotEmpty()
  @ApiProperty({ description: '配送方式', example: '自取' })
  @IsString({ message: '配送方式必須是字串' })
  deliveryMethod: string;

  @IsNotEmpty()
  @ApiProperty({ description: '運費', example: '100' })
  @IsNumber()
  fee: number;

  @ApiProperty({ description: '支付方式', example: 'CASH' })
  @IsEnum(PaymentMethodEnum as Record<string, string>)
  paymentMethod: PaymentMethodEnum;

  @IsNotEmpty()
  @ApiProperty({ description: '收件人', example: 'xxx' })
  @IsString({ message: '收件人必須是字串' })
  recipientName: string;

  @IsNotEmpty()
  @ApiProperty({ description: '收件人電話', example: '09-1234-5678' })
  @IsString({ message: '收件人電話必須是字串' })
  recipientPhone: string;

  @IsOptional()
  @IsString({ message: '備註必須是字串' })
  note?: string;

  @IsOptional()
  @IsString({ message: '折扣碼必須是字串' })
  discount?: string;

  @IsNotEmpty()
  @ApiProperty({ description: '稅額 %', example: '0.1' })
  tax: number;
}
