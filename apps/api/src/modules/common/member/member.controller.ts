import { Get, Param, Controller, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { MemberService } from './member.service';
import { JwtAuthGuard } from 'src/modules/common/auth/guards/jwt-auth-guard';
import { RolesGuard } from 'src/modules/common/auth/guards/roles.guard';
import { Roles } from 'src/modules/common/auth/roles.decorator';
import { UserRoleEnum } from 'src/common/enums/user-role.enum';

@ApiTags('member')
@Controller('api/member')
@ApiBearerAuth('bearer')
@UseGuards(JwtAuthGuard, RolesGuard) // JWT 驗證
@Roles(UserRoleEnum.Customer, UserRoleEnum.Admin, UserRoleEnum.SuperAdmin) // 驗證角色
export class MemberController {
  constructor(private service: MemberService) {}

  @Get('/profile/:id')
  @ApiOperation({ summary: '取得用戶資料' })
  async findProfile(@Req() req: { storeId: string }, @Param('id') id: string) {
    return this.service.findProfile(req.storeId, id);
  }
}
