import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Patch,
  Req,
  UseGuards,
} from '@nestjs/common';
import { BannerService } from './banner.service';
import { BannerDto } from './dto/banner.dto';
import { UpdateBannerDto } from './dto/update-banner.dto';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { SwaggerResponse } from '../../../dto/swagger-response.decorator';
import { JwtAuthGuard } from 'src/modules/common/auth/guards/jwt-auth-guard';
import { RolesGuard } from 'src/modules/common/auth/guards/roles.guard';
import { Roles } from 'src/modules/common/auth/roles.decorator';
import { UserRoleEnum } from 'src/common/enums/user-role.enum';

@ApiTags('admin/banner')
@Controller('api/admin/banner')
@ApiBearerAuth('bearer')
@UseGuards(JwtAuthGuard, RolesGuard) // JWT 驗證
@Roles(UserRoleEnum.Admin, UserRoleEnum.SuperAdmin) // 驗證角色
export class BannerController {
  constructor(private readonly service: BannerService) {}

  @Get()
  @ApiOperation({ summary: '取得 Banner' })
  @SwaggerResponse(BannerDto, 'array')
  findAll(@Req() req: { storeId: string }) {
    return this.service.findAll(req.storeId);
  }

  @Post()
  @ApiOperation({ summary: '新增 Banner' })
  create(@Req() req: { storeId: string }, @Body() dto: BannerDto) {
    return this.service.create({ ...dto, storeId: req.storeId });
  }

  @Delete(':id')
  @ApiOperation({ summary: '刪除商品' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'Banner ID',
    example: 'xxxxxxxx',
  })
  async remove(@Param('id') uuid: string) {
    await this.service.remove(uuid);
    return { _responseMeta: true, data: null, code: 1, message: '刪除成功' };
  }

  @Patch(':id')
  @ApiOperation({ summary: '更新 Banner' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'Banner ID',
    example: 'xxxxxx',
  })
  async update(@Param('id') uuid: string, @Body() body: UpdateBannerDto) {
    return this.service.update(uuid, body);
  }
}
