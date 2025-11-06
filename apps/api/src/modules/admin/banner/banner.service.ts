import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { Prisma, Banner } from '@prisma/client';
import { BannerDto } from './dto/banner.dto';

@Injectable()
export class BannerService {
  constructor(private prisma: PrismaService) {}

  async findAll(storeId: string) {
    return await this.prisma.banner.findMany({ where: { storeId } });
  }

  async create(data: BannerDto & { storeId: string }): Promise<Banner> {
    try {
      return await this.prisma.banner.create({ data });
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

  async remove(id: string): Promise<void> {
    try {
      const banner = await this.prisma.banner.findUnique({
        where: { id },
      });
      if (!banner) {
        throw new NotFoundException('找不到 Banner');
      }
      await this.prisma.banner.delete({ where: { id } });
    } catch (error) {
      throw new NotFoundException(error || '刪除失敗');
    }
  }

  async update(id: string, data: Prisma.BannerUpdateInput): Promise<Banner> {
    try {
      const banner = await this.prisma.banner.findUnique({ where: { id } });
      if (!banner) {
        throw new NotFoundException('找不到 Banner');
      }

      return await this.prisma.banner.update({
        where: { id },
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
