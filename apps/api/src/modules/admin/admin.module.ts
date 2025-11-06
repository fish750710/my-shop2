import { Module } from '@nestjs/common';
import { AdminProductModule } from './product/products.module';
import { AdminStoreModule } from './store/store.module';
import { AdminCategoryModule } from './category/category.module';
import { BannerModule } from './banner/banner.module';
import { AdminOrderModule } from './order/order.module';

@Module({
  imports: [
    AdminStoreModule,
    AdminProductModule,
    AdminCategoryModule,
    BannerModule,
    AdminOrderModule,
  ],
})
export class AdminModule {}
