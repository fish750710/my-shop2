import { Module } from '@nestjs/common';
import { WebCategoryModule } from './categories/categories.module';
import { WebProductModule } from './products/products.module';
import { WebBannerModule } from './banner/banner.module';
import { WebOrderModule } from './order/order.module';
import { WebCartModule } from './cart/cart.module';

@Module({
  imports: [
    WebCategoryModule,
    WebProductModule,
    WebBannerModule,
    WebOrderModule,
    WebCartModule,
  ],
})
export class WebModule {}
