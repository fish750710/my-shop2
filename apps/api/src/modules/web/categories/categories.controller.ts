import { Controller, Get, Req } from '@nestjs/common';
import { WebCategoryService } from './categories.service';
import { CategoryDto } from './dto/category.dto';
import type { Category } from '@prisma/client';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { SwaggerResponse } from 'src/dto/swagger-response.decorator';

@ApiTags('web/categories') // API文件分類
@Controller('api/web/categories') //api route
// @UseFilters(HttpExceptionFilter) // 使用全域異常過濾器
export class WebCategoryController {
  constructor(private readonly service: WebCategoryService) {}

  @Get()
  @ApiOperation({ summary: '類別列表' })
  @SwaggerResponse(CategoryDto, 'array')
  // @ApiResponse({ status: 200, description: '成功取得所有商品列表' })
  findAll(@Req() req: { storeId: string }): Promise<Category[]> {
    // throw new BadRequestException('出錯囉!');
    // throw new NotFoundException('找不到該分類');
    return this.service.getAll(req.storeId);
  }
}
