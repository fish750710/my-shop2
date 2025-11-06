import { Module } from '@nestjs/common';
import { WebCartController } from './cart.controller';
import { WebCartService } from './cart.service';

@Module({
  controllers: [WebCartController],
  providers: [WebCartService],
})
export class WebCartModule {}
