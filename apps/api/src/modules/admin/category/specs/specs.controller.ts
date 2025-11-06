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
import { AdminSpecsService } from './specs.service';
import { SpecsDto } from './dto/specs.dto';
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

@ApiTags('admin/specs')
@Controller('category/:categoryId/specs')
@ApiBearerAuth('bearer')
@UseGuards(JwtAuthGuard, RolesGuard) // JWT 驗證
@Roles(UserRoleEnum.Admin, UserRoleEnum.SuperAdmin) // 驗證角色
export class AdminSpecsController {
  constructor(private readonly service: AdminSpecsService) {}

  @Get()
  @ApiOperation({ summary: '規格列表' })
  findAll(
    @Req() req: { storeId: string },
    @Param('categoryId') categoryId: string,
  ) {
    return this.service.findAll(req.storeId, categoryId);
  }

  @Post('create')
  @ApiParam({
    name: 'categoryId',
    type: String,
    description: 'categoryId',
    example: 'cme703wwg0001cy6wfr5xjp85',
  })
  @ApiOperation({ summary: '新增規格' })
  create(
    @Req() req: { storeId: string },
    @Param('categoryId') categoryId: string,
    @Body() data: SpecsDto,
  ) {
    return this.service.create({
      name: data.name,
      storeId: req.storeId,
      categoryId,
    });
  }

  @Patch(':id')
  @ApiOperation({ summary: '修改規格' })
  update(@Param('id') id: string, @Body() data: SpecsDto) {
    return this.service.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: '刪除規格' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
