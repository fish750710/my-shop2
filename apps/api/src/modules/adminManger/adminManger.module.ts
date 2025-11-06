// 總後台模組
import { Module } from '@nestjs/common';
import { AdminMangerStoreModule } from './store/adminMangerStore.module';
import { InviteCodeModule } from './InviteCode/inviteCode.module';

@Module({
  imports: [AdminMangerStoreModule, InviteCodeModule],
})
export class AdminMangerModule {}
