import { Module } from '@nestjs/common';
import { AdminMangerStoreController } from './adminMangerStore.controller';
import { AdminMangerStoreService } from './adminMangerStore.service';

@Module({
  controllers: [AdminMangerStoreController],
  providers: [AdminMangerStoreService],
})
export class AdminMangerStoreModule {}
