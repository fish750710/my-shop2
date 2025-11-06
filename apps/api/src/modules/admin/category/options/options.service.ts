import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { OptionsDto } from './dto/options.dto';

@Injectable()
export class AdminOptionsService {
  constructor(private prisma: PrismaService) {}

  findAll(specId: string) {
    return this.prisma.specOption.findMany({
      where: { CategorySpecId: specId },
    });
  }

  create(specId: string, data: OptionsDto & { storeId: string }) {
    return this.prisma.specOption.create({
      data: {
        ...data,
        CategorySpecId: specId,
      },
    });
  }

  update(id: string, data: Prisma.CategorySpecUpdateInput) {
    return this.prisma.specOption.update({
      where: { id },
      data,
    });
  }

  remove(id: string) {
    return this.prisma.specOption.delete({
      where: { id },
    });
  }
}
