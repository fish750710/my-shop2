import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { Prisma, Product } from '@prisma/client';
import { ProductDto } from './dto/products.dto';

@Injectable()
export class AdminProductService {
  constructor(private prisma: PrismaService) {}

  async getList(storeId: string, page: number, limit: number) {
    const where = {
      storeId,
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

  async create(data: ProductDto & { storeId: string }): Promise<Product> {
    try {
      // if (!data.storeId) {
      //   throw new BadRequestException('缺少 storeId');
      // }
      return await this.prisma.product.create({ data });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2003') {
          throw new BadRequestException(
            `${error?.meta?.constraint as string} 無效，請確認是否存在`,
          );
        }
      }
      throw error;
    }
  }

  // 刪除商品
  async remove(uuid: string): Promise<void> {
    try {
      const product = await this.prisma.product.findUnique({
        where: { uuid },
      });
      if (!product) {
        throw new NotFoundException('找不到商品');
      }
      await this.prisma.product.delete({ where: { uuid } });
    } catch (error) {
      throw new NotFoundException(error || '刪除商品失敗');
    }
  }

  // 更新商品
  async update(
    uuid: string,
    data: Prisma.ProductUpdateInput,
  ): Promise<Product> {
    try {
      const product = await this.prisma.product.findUnique({ where: { uuid } });
      if (!product) {
        throw new NotFoundException('找不到商品');
      }

      return await this.prisma.product.update({
        where: { uuid },
        data,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2003') {
          throw new BadRequestException(
            `${error?.meta?.constraint as string} 無效，請確認是否存在`,
          );
        }
      }
      throw error;
    }
  }
}
