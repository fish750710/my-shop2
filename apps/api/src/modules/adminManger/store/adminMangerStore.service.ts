import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma, Store } from '@prisma/client';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

@Injectable()
export class AdminMangerStoreService {
  constructor(private prisma: PrismaService) {}

  // 查詢全部
  getAll(): Promise<Store[]> {
    return this.prisma.store.findMany();
  }

  // 網域名查詢店家資訊
  findByDomain(domain: string): Promise<Store | null> {
    return this.prisma.store.findUnique({
      where: { domain },
    });
  }

  // 新增
  async create(data: Prisma.StoreCreateInput): Promise<Store> {
    try {
      return await this.prisma.store.create({ data });
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2002' &&
        Array.isArray(error.meta?.target) &&
        error.meta?.target.includes('domain')
      ) {
        throw new BadRequestException('domain 已存在');
      }

      throw error;
    }
  }

  // 刪除
  async remove(uuid: string): Promise<Store> {
    try {
      return await this.prisma.store.delete({ where: { uuid } });
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('找不到該店家');
      }

      throw error;
    }
  }

  // 更新
  async update(uuid: string, data: Prisma.StoreUpdateInput): Promise<Store> {
    try {
      return await this.prisma.store.update({
        where: { uuid },
        data,
      });
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('找不到該店家');
      }

      throw error;
    }
  }
}
