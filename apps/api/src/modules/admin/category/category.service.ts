import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma, Category } from '@prisma/client';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { CategoryDto } from './dto/category.dto';

@Injectable()
export class AdminCategoryService {
  constructor(private prisma: PrismaService) {}

  // 查詢全部
  getAll(storeId: string): Promise<Category[]> {
    return this.prisma.category.findMany({
      where: { storeId },
      include: {
        // 巢狀 include
        spec: {
          include: {
            SpecOption: true,
          },
        },
      },
    });
  }

  // 新增
  async create(data: CategoryDto & { storeId: string }): Promise<Category> {
    try {
      if (!data.storeId) {
        throw new BadRequestException('缺少 storeId');
      }
      return await this.prisma.category.create({ data });
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2002' &&
        Array.isArray(error.meta?.target) &&
        error.meta?.target.includes('name')
      ) {
        throw new BadRequestException('類別名稱已存在');
      }

      throw error;
    }
  }

  // 刪除
  async remove(id: string): Promise<Category> {
    try {
      return await this.prisma.category.delete({ where: { id } });
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('找不到該類別');
      }
      throw error;
    }
  }

  // 更新
  async update(
    id: string,
    data: Prisma.CategoryUpdateInput,
  ): Promise<Category> {
    try {
      return await this.prisma.category.update({
        where: { id },
        data,
      });
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('找不到該類別');
      }

      throw error;
    }
  }

  // 查詢單一類別及其產品
  async findOne(
    id: string,
    page = 1,
    limit = 10,
  ): Promise<
    | (Category & {
        result: any[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
      })
    | null
  > {
    // 先查分類本身
    const category = await this.prisma.category.findUnique({ where: { id } });
    if (!category) return null;

    // 查產品總數（用來算 totalPages）
    const total = await this.prisma.product.count({
      where: { categoryId: id },
    });

    const products = await this.prisma.product.findMany({
      where: { categoryId: id },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' }, // 按照創建時間降序
    });

    // 計算總頁數
    const totalPages = Math.ceil(total / limit);
    return {
      ...category,
      result: [...products],
      total,
      page,
      limit,
      totalPages,
    };
  }
}
