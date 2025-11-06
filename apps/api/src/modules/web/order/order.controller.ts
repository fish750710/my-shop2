import {
  Controller,
  Get,
  Req,
  Param,
  Post,
  Body,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { WebOrderService } from './order.service';
import type { Order } from '@prisma/client';
import { CreateOrderDto } from './dto/create-order.dto';
import { JwtAuthGuard } from 'src/modules/common/auth/guards/jwt-auth-guard';
import { RolesGuard } from 'src/modules/common/auth/guards/roles.guard';
import { Roles } from 'src/modules/common/auth/roles.decorator';
import { UserRoleEnum } from 'src/common/enums/user-role.enum';

@ApiTags('web/order')
@Controller('api/web/order')
@ApiBearerAuth('bearer')
@UseGuards(JwtAuthGuard, RolesGuard) // JWT 驗證
@Roles(UserRoleEnum.Customer, UserRoleEnum.Admin, UserRoleEnum.SuperAdmin) // 驗證角色
export class WebOrderController {
  constructor(private readonly service: WebOrderService) {}

  @Get(':id')
  @ApiOperation({ summary: '獲取訂單資訊' })
  async getOrderById(
    @Req() req: { storeId: string },
    @Param('id') id: string,
  ): Promise<Order> {
    return this.service.getOrderById(req.storeId, id);
  }

  @Post('create')
  @ApiOperation({ summary: '建立訂單' })
  create(@Req() req: { storeId: string }, @Body() dto: CreateOrderDto) {
    return this.service.createOrder({ ...dto, storeId: req.storeId });
  }
}
