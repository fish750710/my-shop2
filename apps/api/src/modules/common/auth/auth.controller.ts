import { Controller, Post, Body, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { SwaggerResponse } from 'src/dto/swagger-response.decorator';
import { JwtAuthGuard } from 'src/modules/common/auth/guards/jwt-auth-guard';
import { RolesGuard } from 'src/modules/common/auth/guards/roles.guard';
import { Roles } from 'src/modules/common/auth/roles.decorator';
import { UserRoleEnum } from 'src/common/enums/user-role.enum';

@ApiTags('auth')
@Controller('api/auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: '註冊' })
  @SwaggerResponse(RegisterDto)
  async register(@Req() req: { storeId: string }, @Body() dto: RegisterDto) {
    return this.auth.register({
      ...dto,
      storeId: req.storeId,
      role: 'customer',
    });
  }

  @Post('login')
  @ApiOperation({ summary: '登錄' })
  @SwaggerResponse(RegisterDto)
  async login(@Req() req: { storeId: string }, @Body() dto: LoginDto) {
    return this.auth.login(req.storeId, dto.email, dto.password);
  }
}

@ApiTags('admin/auth')
@Controller('api/admin/auth')
export class AdminAuthController {
  constructor(private auth: AuthService) {}

  @Post('register')
  @ApiBearerAuth('bearer') // 和 DocumentBuilder 裡的 name 一致
  @UseGuards(JwtAuthGuard, RolesGuard) // JWT 驗證
  @Roles(UserRoleEnum.SuperAdmin) // 驗證角色
  @ApiOperation({ summary: 'admin 註冊' })
  async register(@Req() req: { storeId: string }, @Body() dto: RegisterDto) {
    return this.auth.register({
      ...dto,
      storeId: req.storeId,
      role: UserRoleEnum.Admin,
    });
  }

  @Post('login')
  @ApiOperation({ summary: '登錄' })
  async login(@Req() req: { storeId: string }, @Body() dto: LoginDto) {
    return this.auth.adminLogin(req.storeId, dto.email, dto.password);
  }

  @Post('superAdmin/login')
  @ApiOperation({ summary: '登錄' })
  async superAdminLogin(@Body() dto: LoginDto) {
    return this.auth.superAdminLogin(dto.email, dto.password);
  }
}
