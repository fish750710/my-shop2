import { Module } from '@nestjs/common';
import { WebOrderController } from './order.controller';
import { WebOrderService } from './order.service';

@Module({
  controllers: [WebOrderController],
  providers: [WebOrderService],
})
export class WebOrderModule {}
