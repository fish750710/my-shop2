import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
// import { Prisma } from '@prisma/client';

@Injectable()
export class MemberService {
  constructor(private prisma: PrismaService) {}

  async findProfile(storeId: string, id: string) {
    const user = await this.prisma.user.findUnique({ where: { id, storeId } });
    if (!user) throw new BadRequestException('找不到此用戶');
    return user;
  }
}
