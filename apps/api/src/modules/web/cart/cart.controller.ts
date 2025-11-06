import {
  Controller,
  UseGuards,
  Post,
  Req,
  Body,
  Get,
  Param,
  Delete,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { WebCartService } from './cart.service';
import { JwtAuthGuard } from 'src/modules/common/auth/guards/jwt-auth-guard';
import { RolesGuard } from 'src/modules/common/auth/guards/roles.guard';
import { Roles } from 'src/modules/common/auth/roles.decorator';
import { UserRoleEnum } from 'src/common/enums/user-role.enum';
import { AddCartDto } from './dto/add.dto';
import { AuthUser } from 'src/common/types/index';

@ApiTags('web/cart')
@Controller('api/web/cart')
@ApiBearerAuth('bearer')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRoleEnum.Customer, UserRoleEnum.Admin, UserRoleEnum.SuperAdmin)
export class WebCartController {
  constructor(private readonly service: WebCartService) {}

  @Get('')
  @ApiOperation({ summary: '獲取購物車資訊' })
  getCart(@Req() req: { storeId: string; user: AuthUser }) {
    return this.service.getCart(req.storeId, req.user.userId);
  }

  @Post('add')
  @ApiOperation({ summary: '加入購物車' })
  add(
    @Req() req: { storeId: string },
    @Body()
    body: AddCartDto,
  ) {
    return this.service.add({ ...body, storeId: req.storeId });
  }

  @Delete('clear')
  @ApiOperation({ summary: '清空購物車' })
  clear(@Req() req: { storeId: string; user: AuthUser }) {
    return this.service.clearCart(req.storeId, req.user.userId);
  }

  @Delete(':productId')
  @ApiOperation({ summary: '刪除購物車' })
  remove(
    @Req() req: { storeId: string; user: AuthUser },
    @Param('productId') productId: string,
  ) {
    return this.service.removeItem(req.storeId, req.user.userId, productId);
  }
}
