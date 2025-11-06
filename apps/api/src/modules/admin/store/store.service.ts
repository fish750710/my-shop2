import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { Prisma, Store } from '@prisma/client';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

@Injectable()
export class AdminStoreService {
  constructor(private prisma: PrismaService) {}

  // 查詢店家資訊
  findStoreInfo(id: string): Promise<Store | null> {
    return this.prisma.store.findUnique({
      where: { id },
    });
  }

  allowedFields = ['name', 'address', 'phone', 'logoUrl', 'email'];
  validateUpdateFields(body: Prisma.StoreUpdateInput) {
    const invalidFields = Object.keys(body).filter(
      (key) => !this.allowedFields.includes(key),
    );

    if (invalidFields.length > 0) {
      throw new BadRequestException(`更新欄位失敗`);
    }
  }

  // 更新
  async update(id: string, data: Prisma.StoreUpdateInput): Promise<Store> {
    const allowedData: Prisma.StoreUpdateInput = {};
    this.validateUpdateFields(data); // 驗證
    if ('name' in data) allowedData.name = data.name;
    if ('address' in data) allowedData.address = data.address;
    if ('phone' in data) allowedData.phone = data.phone;
    if ('logoUrl' in data) allowedData.logoUrl = data.logoUrl;
    if ('email' in data) allowedData.email = data.email;

    try {
      return await this.prisma.store.update({
        where: { id },
        data: allowedData,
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
