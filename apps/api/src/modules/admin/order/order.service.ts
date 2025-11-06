import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Order, Prisma } from '@prisma/client';
import { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class AdminOrderService {
  constructor(private prisma: PrismaService) {}

  async getOrderById(storeId: string, id: string): Promise<Order> {
    const order = await this.prisma.order.findUnique({
      where: { id, storeId },
      include: {
        items: {
          include: {
            product: {
              select: {
                title: true,
                imageUrl: true,
                spec: true,
                unit: true,
                originalPrice: true,
                // costPrice: true,
                // vipPrice: true,
                brand: true,
              },
            },
          },
        },
      },
    });
    if (!order) throw new NotFoundException('訂單不存在');
    return order;
  }

  getAllOrders(storeId: string): Promise<Order[]> {
    console.log(storeId);
    return this.prisma.order.findMany({
      where: { storeId },
      include: {
        items: {
          include: {
            product: {
              select: {
                title: true,
                imageUrl: true,
                spec: true,
                unit: true,
                originalPrice: true,
                brand: true,
              },
            },
          },
        },
      },
    });
  }

  async remove(id: string): Promise<void> {
    try {
      const order = await this.prisma.order.findUnique({
        where: { id },
      });
      if (!order) {
        throw new NotFoundException('找不到相關訂單');
      }
      await this.prisma.order.delete({ where: { id } });
    } catch (error) {
      throw new NotFoundException(error || '刪除失敗');
    }
  }

  async update(id: string, data: UpdateOrderDto): Promise<Order> {
    try {
      const order = await this.prisma.order.findUnique({ where: { id } });
      if (!order) {
        throw new NotFoundException('找不到相關訂單');
      }

      const { items, ...orderData } = data;

      interface UpdateOrderItemDto {
        itemId: string; // 對應前端傳的 item id
        quantity: number;
        note?: string;
      }

      let nestedItems:
        | Prisma.OrderItemUpdateManyWithoutOrderNestedInput['update']
        | undefined;

      if (Array.isArray(items)) {
        const dtoItems: UpdateOrderItemDto[] = items;
        nestedItems = dtoItems.map((item) => {
          return {
            where: { id: item.itemId }, // 前端必須提供 item.id
            data: {
              quantity: item.quantity,
              note: item.note,
            },
          };
        });
      } else if (items !== undefined) {
        throw new BadRequestException('items 必須是陣列');
      }

      return this.prisma.order.update({
        where: { id },
        data: {
          ...orderData,
          items: nestedItems ? { update: nestedItems } : undefined,
        },
        include: { items: true },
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
