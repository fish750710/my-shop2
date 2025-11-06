import {
  Controller,
  Get,
  Post,
  Body,
  Delete,
  Param,
  Query,
  Req,
  Patch,
  UseGuards,
  // BadRequestException,
} from '@nestjs/common';
import { AdminCategoryService } from './category.service';
import { CategoryDto } from './dto/category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
// import type { Category } from '@repo/services';
import type { Category } from '@prisma/client';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { SwaggerResponse } from 'src/dto/swagger-response.decorator';
import { CategoryProductListDto } from './dto/category-product-list.dto';
import { JwtAuthGuard } from 'src/modules/common/auth/guards/jwt-auth-guard';
import { RolesGuard } from 'src/modules/common/auth/guards/roles.guard';
import { Roles } from 'src/modules/common/auth/roles.decorator';
import { UserRoleEnum } from 'src/common/enums/user-role.enum';

@ApiTags('admin/category') // API文件分類
@Controller('api/admin/category') //api route
// @UseFilters(HttpExceptionFilter) // 使用全域異常過濾器
@ApiBearerAuth('bearer')
@UseGuards(JwtAuthGuard, RolesGuard) // JWT 驗證
@Roles(UserRoleEnum.Admin, UserRoleEnum.SuperAdmin) // 驗證角色
export class AdminCategoryController {
  constructor(private readonly service: AdminCategoryService) {}

  @Get()
  @ApiOperation({ summary: '類別列表' })
  @SwaggerResponse(CategoryDto, 'array')
  // @ApiResponse({ status: 200, description: '成功取得所有商品列表' })
  findAll(@Req() req: { storeId: string }): Promise<Category[]> {
    // throw new BadRequestException('出錯囉!');
    // throw new NotFoundException('找不到該分類');
    return this.service.getAll(req.storeId);
  }

  @Post('create')
  @ApiOperation({ summary: '新增類別' })
  @SwaggerResponse(CategoryDto)
  create(@Req() req: { storeId: string }, @Body() body: CategoryDto) {
    return this.service.create({ ...body, storeId: req.storeId });
  }

  @Delete(':id')
  @ApiParam({
    name: 'id',
    type: String,
    description: 'id',
    example: 'cme704fw80003cy6wruekzwzi',
  })
  @ApiOperation({ summary: '刪除類別' })
  async remove(@Param('id') id: string) {
    await this.service.remove(id);
    return {
      _responseMeta: true,
      data: null,
      code: 1,
      message: '刪除成功',
    };
  }

  @Patch(':id')
  @ApiOperation({ summary: '修改類別' })
  update(@Param('id') id: string, @Body() body: UpdateCategoryDto) {
    return this.service.update(id, body);
  }

  @Get(':id/products')
  @ApiOperation({ summary: '取得類別產品' })
  @SwaggerResponse(CategoryProductListDto)
  async findCategoryProducts(
    @Param('id') id: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.service.findOne(id, Number(page), Number(limit)); // 內含 products
  }
}
