import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Category } from '@prisma/client';

@Injectable()
export class WebCategoryService {
  constructor(private prisma: PrismaService) {}

  // 查詢全部
  getAll(storeId: string): Promise<Category[]> {
    return this.prisma.category.findMany({ where: { storeId } });
  }
}
