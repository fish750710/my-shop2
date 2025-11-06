import { Module } from '@nestjs/common';
import { AdminStoreController } from './store.controller';
import { AdminStoreService } from './store.service';

@Module({
  controllers: [AdminStoreController],
  providers: [AdminStoreService],
})
export class AdminStoreModule {}
