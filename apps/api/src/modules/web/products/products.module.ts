import { Module } from '@nestjs/common';
import { WebProductController } from './products.controller';
import { WebProductService } from './products.service';

@Module({
  controllers: [WebProductController],
  providers: [WebProductService],
})
export class WebProductModule {}
