import { Controller, Get, Req } from '@nestjs/common';
import { WebBannerService } from './banner.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('web/banner')
@Controller('api/web/banner')
export class WebBannerController {
  constructor(private readonly service: WebBannerService) {}

  @Get()
  @ApiOperation({ summary: '取得 Banner' })
  findAll(@Req() req: { storeId: string }) {
    return this.service.findAll(req.storeId);
  }
}
