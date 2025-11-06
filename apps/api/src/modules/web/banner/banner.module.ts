import { Module } from '@nestjs/common';
import { WebBannerController } from './banner.controller';
import { WebBannerService } from './banner.service';

@Module({
  controllers: [WebBannerController],
  providers: [WebBannerService],
})
export class WebBannerModule {}
