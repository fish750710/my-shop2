import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  Delete,
  Patch,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AdminProductService } from './products.service';
import { ProductDto } from './dto/products.dto';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { SwaggerResponse } from '../../../dto/swagger-response.decorator';
import { UpdateProductDto } from './dto/update-products.dto';
import { JwtAuthGuard } from 'src/modules/common/auth/guards/jwt-auth-guard';
import { RolesGuard } from 'src/modules/common/auth/guards/roles.guard';
import { Roles } from 'src/modules/common/auth/roles.decorator';
import { UserRoleEnum } from 'src/common/enums/user-role.enum';

@ApiTags('admin/products')
@Controller('api/admin/products')
@ApiBearerAuth('bearer')
@UseGuards(JwtAuthGuard, RolesGuard) // JWT 驗證
@Roles(UserRoleEnum.Admin, UserRoleEnum.SuperAdmin) // 驗證角色
export class AdminProductController {
  constructor(private readonly service: AdminProductService) {}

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

  @Post()
  @ApiOperation({ summary: '新增商品' })
  // @ApiBody({ type: ProductDto }) 會自動產生
  @SwaggerResponse(ProductDto)
  create(@Req() req: { storeId: string }, @Body() dto: ProductDto) {
    return this.service.create({ ...dto, storeId: req.storeId });
  }

  @Delete(':id')
  @ApiOperation({ summary: '刪除商品' })
  @ApiParam({
    name: 'uuid',
    type: String,
    description: '商品ID',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  async remove(@Param('id') uuid: string) {
    await this.service.remove(uuid);
    return { _responseMeta: true, data: null, code: 1, message: '刪除成功' };
  }

  @Patch(':id')
  @ApiOperation({ summary: '更新商品' })
  @ApiParam({
    name: 'uuid',
    type: String,
    description: '商品ID',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @SwaggerResponse(ProductDto)
  async update(@Param('id') uuid: string, @Body() body: UpdateProductDto) {
    return this.service.update(uuid, body);
  }
}
