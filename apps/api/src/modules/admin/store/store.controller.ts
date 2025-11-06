import {
  Controller,
  Get,
  Body,
  Patch,
  NotFoundException,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AdminStoreService } from './store.service';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { SwaggerResponse } from 'src/dto/swagger-response.decorator';
import { StoreDto } from './dto/store.dto';
import { UpdateStoreDto } from './dto/update-store.dto';
import { JwtAuthGuard } from 'src/modules/common/auth/guards/jwt-auth-guard';
import { RolesGuard } from 'src/modules/common/auth/guards/roles.guard';
import { Roles } from 'src/modules/common/auth/roles.decorator';
import { UserRoleEnum } from 'src/common/enums/user-role.enum';

@ApiTags('admin/store')
@Controller('api/admin/store')
@ApiBearerAuth('bearer')
@UseGuards(JwtAuthGuard, RolesGuard) // JWT 驗證
@Roles(UserRoleEnum.Admin, UserRoleEnum.SuperAdmin) // 驗證角色
export class AdminStoreController {
  constructor(private readonly service: AdminStoreService) {}

  @Get('info')
  @ApiOperation({ summary: '取得店家資訊' })
  @SwaggerResponse(StoreDto)
  async getStoreInfo(@Req() req: { storeId: string }) {
    const store = await this.service.findStoreInfo(req.storeId);
    if (!store) {
      throw new NotFoundException('找不到該店家');
    }
    return store;
  }

  @Patch('update') // 部分更新
  @ApiOperation({ summary: '修改店家資訊' })
  update(@Req() req: { storeId: string }, @Body() body: UpdateStoreDto) {
    return this.service.update(req.storeId, body);
  }
}
