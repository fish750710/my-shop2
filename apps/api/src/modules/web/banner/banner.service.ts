import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class WebBannerService {
  constructor(private prisma: PrismaService) {}

  async findAll(storeId: string) {
    return await this.prisma.banner.findMany({ where: { storeId } });
  }
}
