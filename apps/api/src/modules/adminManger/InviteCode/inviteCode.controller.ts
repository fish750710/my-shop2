import {
  Body,
  Post,
  UseGuards,
  Controller,
  Get,
  Delete,
  Param,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { InviteCodeService } from './inviteCode.service';
import { UserRoleEnum } from 'src/common/enums/user-role.enum';
import { JwtAuthGuard } from 'src/modules/common/auth/guards/jwt-auth-guard';
import { RolesGuard } from 'src/modules/common/auth/guards/roles.guard';
import { Roles } from 'src/modules/common/auth/roles.decorator';
import { InviteCodeDto } from './dto/inviteCode.dto';
import { InviteCode } from '@prisma/client';

@ApiTags('admin-manger/invite-code')
@ApiBearerAuth('bearer')
@UseGuards(JwtAuthGuard, RolesGuard) // JWT 驗證
@Roles(UserRoleEnum.SuperAdmin)
@Controller('api/admin-manger')
export class InviteCodeController {
  constructor(private readonly service: InviteCodeService) {}

  @Get('all')
  @ApiOperation({ summary: '取得所有邀請碼' })
  findAll(): Promise<InviteCode[]> {
    return this.service.findAll();
  }

  @Post('createInvite')
  @ApiOperation({ summary: '產生邀請碼 (admin建立帳號用)' })
  createInvite(@Body() body: InviteCodeDto) {
    return this.service.createInvite({
      role: body.role,
      storeId: body.storeId,
    });
  }

  @Delete(':id')
  @ApiOperation({ summary: '刪除邀請碼' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
