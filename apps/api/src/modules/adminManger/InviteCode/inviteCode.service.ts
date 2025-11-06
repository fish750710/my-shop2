import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { InviteCode } from '@prisma/client';
import { InviteCodeDto } from './dto/inviteCode.dto';

@Injectable()
export class InviteCodeService {
  constructor(private prisma: PrismaService) {}

  findAll(): Promise<InviteCode[]> {
    return this.prisma.inviteCode.findMany();
  }

  createInvite(data: InviteCodeDto): Promise<InviteCode> {
    // 生成邀請碼
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    return this.prisma.inviteCode.create({
      data: {
        code,
        role: data.role,
        storeId: data.storeId,
      },
    });
  }

  async remove(id: string) {
    await this.prisma.inviteCode.delete({ where: { id } });
    return {
      _responseMeta: true,
      data: null,
      code: 1,
      message: '刪除成功',
    };
  }
}
