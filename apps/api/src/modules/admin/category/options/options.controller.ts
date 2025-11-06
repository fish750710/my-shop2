import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Patch,
  Delete,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AdminOptionsService } from './options.service';
import { OptionsDto } from './dto/options.dto';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/modules/common/auth/guards/jwt-auth-guard';
import { RolesGuard } from 'src/modules/common/auth/guards/roles.guard';
import { Roles } from 'src/modules/common/auth/roles.decorator';
import { UserRoleEnum } from 'src/common/enums/user-role.enum';

@ApiTags('admin/options')
@Controller('category/:specId/options')
@ApiBearerAuth('bearer')
@UseGuards(JwtAuthGuard, RolesGuard) // JWT 驗證
@Roles(UserRoleEnum.Admin, UserRoleEnum.SuperAdmin) // 驗證角色
export class AdminOptionsController {
  constructor(private readonly service: AdminOptionsService) {}

  @Get()
  @ApiOperation({ summary: '規格選項列表' })
  findAll(@Param('specId') specId: string) {
    return this.service.findAll(specId);
  }

  @Post('/create')
  @ApiParam({
    name: 'specId',
    type: String,
    description: 'specId',
    example: 'cme70wzhn0001cyr0bbohebbn',
  })
  @ApiOperation({ summary: '新增規格選項' })
  create(
    @Req() req: { storeId: string },
    @Param('specId') specId: string,
    @Body() data: OptionsDto,
  ) {
    return this.service.create(specId, { ...data, storeId: req.storeId });
  }

  @Patch(':id')
  @ApiOperation({ summary: '修改規格選項' })
  update(@Param('id') id: string, @Body() data: OptionsDto) {
    return this.service.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: '刪除規格' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
