import {
  Controller,
  Get,
  Post,
  Body,
  Delete,
  Param,
  Patch,
  Query,
  NotFoundException,
  UseGuards,
} from '@nestjs/common';
import { AdminMangerStoreService } from './adminMangerStore.service';
import type { Store } from '@prisma/client';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { SwaggerResponse } from '../../../dto/swagger-response.decorator';
import { StoreDto } from './dto/store.dto';
import { UpdateStoreDto } from './dto/update-store.dto';
import { JwtAuthGuard } from 'src/modules/common/auth/guards/jwt-auth-guard';
import { RolesGuard } from 'src/modules/common/auth/guards/roles.guard';
import { Roles } from 'src/modules/common/auth/roles.decorator';
import { UserRoleEnum } from 'src/common/enums/user-role.enum';

@ApiTags('admin-manger/store')
@ApiBearerAuth('bearer')
@UseGuards(JwtAuthGuard, RolesGuard) // JWT 驗證
@Roles(UserRoleEnum.SuperAdmin)
@Controller('api/admin-manger/store')
export class AdminMangerStoreController {
  constructor(private readonly service: AdminMangerStoreService) {}

  @Get('all')
  @ApiOperation({ summary: '所有店家列表' })
  @SwaggerResponse(StoreDto, 'array')
  findAll(): Promise<Store[]> {
    return this.service.getAll();
  }

  @Post('create')
  @ApiOperation({ summary: '新增店家' })
  @SwaggerResponse(StoreDto)
  create(@Body() body: StoreDto) {
    return this.service.create(body);
  }

  @Get('info')
  @ApiOperation({ summary: '取得店家資訊（依網域）' })
  @SwaggerResponse(StoreDto)
  @ApiQuery({
    name: 'domain',
    type: String,
    description: 'domain',
    example: 'aaa.com',
    required: true,
  })
  async getByDomain(@Query('domain') domain: string) {
    const store = await this.service.findByDomain(domain);
    if (!store) {
      throw new NotFoundException('找不到該店家');
    }
    return store;
  }

  @Delete(':uuid')
  @ApiParam({
    name: 'uuid',
    type: String,
    description: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiOperation({ summary: '刪除店家' })
  async remove(@Param('uuid') uuid: string) {
    await this.service.remove(uuid);
    return {
      _responseMeta: true,
      data: null,
      code: 1,
      message: '刪除成功',
    };
  }

  @Patch(':uuid') // 部分更新
  @ApiOperation({ summary: '修改店家' })
  update(@Param('uuid') uuid: string, @Body() body: UpdateStoreDto) {
    return this.service.update(uuid, body);
  }
}
