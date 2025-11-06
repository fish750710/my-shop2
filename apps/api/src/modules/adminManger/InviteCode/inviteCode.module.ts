import { Module } from '@nestjs/common';
import { InviteCodeController } from './inviteCode.controller';
import { InviteCodeService } from './inviteCode.service';

@Module({
  controllers: [InviteCodeController],
  providers: [InviteCodeService],
})
export class InviteCodeModule {}
