import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { Prisma, Product } from '@prisma/client';

@Injectable()
export class WebProductService {
  constructor(private prisma: PrismaService) {}

  async getList(storeId: string, page: number, limit: number) {
    const where = {
      storeId,
      // isActive: true, // 若需要只撈上架商品，否則移除這行
    };

    const skip = (page - 1) * limit;
    const [data, total] = await this.prisma.$transaction([
      this.prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          // 巢狀 include
          Category: {
            include: {
              spec: {
                include: {
                  SpecOption: true,
                },
              },
            },
          },
        },
      }),
      this.prisma.product.count({ where }),
    ]);
    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      code: 1,
      message: 'SUCCESS',
    };
  }

  // 搜尋商品
  async searchProducts(storeId: string, keyword: string, page = 1, limit = 10) {
    // 查詢條件
    const where = {
      storeId,
      OR: [
        { title: { contains: keyword, mode: Prisma.QueryMode.insensitive } }, // 模糊搜尋
        { brand: { contains: keyword, mode: Prisma.QueryMode.insensitive } },
        {
          description: {
            contains: keyword,
            mode: Prisma.QueryMode.insensitive,
          },
        },
      ],
    };

    // 總筆數
    const total = await this.prisma.product.count({ where });

    // 分頁查詢
    const result = await this.prisma.product.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
      select: {
        // 指撈出這幾個欄位
        id: true,
        title: true,
        brand: true,
        description: true,
        price: true,
        imageUrl: true,
        uuid: true,
      },
    });

    return {
      result,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  // 查詢單一商品
  async findOneByUuid(storeId: string, uuid: string): Promise<Product> {
    const product = await this.prisma.product.findUnique({
      where: { uuid, storeId },
      include: {
        // 巢狀 include
        Category: {
          include: {
            spec: {
              include: {
                SpecOption: true,
              },
            },
          },
        },
      },
    });
    if (!product) {
      throw new NotFoundException('找不到商品');
    }
    return product;
  }
}
