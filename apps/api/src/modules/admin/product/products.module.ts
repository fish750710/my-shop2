import { Module } from '@nestjs/common';
import { AdminProductController } from './products.controller';
import { AdminProductService } from './products.service';

@Module({
  controllers: [AdminProductController],
  providers: [AdminProductService],
})
export class AdminProductModule {}
