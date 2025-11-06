import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { SpecsDto } from './dto/specs.dto';

@Injectable()
export class AdminSpecsService {
  constructor(private prisma: PrismaService) {}

  findAll(storeId: string, categoryId: string) {
    return this.prisma.categorySpec.findMany({
      where: { categoryId, storeId },
      include: { SpecOption: true },
    });
  }

  create(data: SpecsDto & { storeId: string; categoryId: string }) {
    return this.prisma.categorySpec.create({
      data,
    });
  }

  update(id: string, data: Prisma.CategorySpecUpdateInput) {
    return this.prisma.categorySpec.update({
      where: { id },
      data,
    });
  }

  remove(id: string) {
    return this.prisma.categorySpec.delete({
      where: { id },
    });
  }
}
