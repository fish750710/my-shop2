import { Controller, Get, Param, Query, Req } from '@nestjs/common';
import { WebProductService } from './products.service';
import { ProductDto } from './dto/products.dto';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { SwaggerResponse } from 'src/dto/swagger-response.decorator';

@ApiTags('web/products')
@Controller('api/web/products')
export class WebProductController {
  constructor(private readonly service: WebProductService) {}

  @Get()
  @ApiOperation({ summary: '取得所有商品' })
  @SwaggerResponse(ProductDto, 'array')
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  async findAll(
    @Req() req: { storeId: string },
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    const { data, ...rest } = await this.service.getList(
      req.storeId,
      +page,
      +limit,
    );
    return { result: data, ...rest };
  }

  @Get('search')
  @ApiOperation({ summary: '搜尋商品(模糊搜尋)' })
  @ApiQuery({ name: 'page', required: false, description: '頁碼', example: 1 })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: '每頁數量',
    example: 10,
  })
  searchProducts(
    @Req() req: { storeId: string },
    @Query('keyword') keyword: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.service.searchProducts(req.storeId, keyword, +page, +limit);
  }

  @Get(':uuid')
  @ApiOperation({ summary: '取得指定商品' })
  @SwaggerResponse(ProductDto)
  getOne(@Req() req: { storeId: string }, @Param('uuid') uuid: string) {
    return this.service.findOneByUuid(req.storeId, uuid);
  }
}
