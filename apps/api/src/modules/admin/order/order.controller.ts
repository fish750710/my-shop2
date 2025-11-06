import {
  Controller,
  Get,
  Req,
  Param,
  UseGuards,
  Delete,
  Patch,
  Body,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { AdminOrderService } from './order.service';
import type { Order } from '@prisma/client';
import { JwtAuthGuard } from 'src/modules/common/auth/guards/jwt-auth-guard';
import { RolesGuard } from 'src/modules/common/auth/guards/roles.guard';
import { Roles } from 'src/modules/common/auth/roles.decorator';
import { UserRoleEnum } from 'src/common/enums/user-role.enum';
import { UpdateOrderDto } from './dto/update-order.dto';

@ApiTags('admin/order')
@Controller('api/admin/order')
@ApiBearerAuth('bearer')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRoleEnum.Admin, UserRoleEnum.SuperAdmin)
export class AdminOrderController {
  constructor(private readonly service: AdminOrderService) {}

  @Get('all')
  @ApiOperation({ summary: '獲取所有訂單資訊' })
  getAllOrders(@Req() req: { storeId: string }): Promise<Order[]> {
    return this.service.getAllOrders(req.storeId);
  }

  @Get(':id')
  @ApiOperation({ summary: '獲取訂單資訊' })
  async getOrderById(
    @Req() req: { storeId: string },
    @Param('id') id: string,
  ): Promise<Order> {
    return this.service.getOrderById(req.storeId, id);
  }

  @Delete(':id')
  @ApiParam({
    name: 'id',
    type: String,
    description: 'Order ID',
    example: 'xxxxxxxx',
  })
  @ApiOperation({ summary: '刪除訂單' })
  async remove(@Param('id') id: string) {
    await this.service.remove(id);
    return { _responseMeta: true, data: null, code: 1, message: '刪除成功' };
  }

  @Patch(':id')
  @ApiParam({
    name: 'id',
    type: String,
    description: 'Order ID',
    example: 'xxxxxxxx',
  })
  @ApiOperation({ summary: '更新訂單' })
  async update(@Param('id') id: string, @Body() body: UpdateOrderDto) {
    await this.service.update(id, body);
    return { _responseMeta: true, data: null, code: 1, message: '更新成功' };
  }
}
