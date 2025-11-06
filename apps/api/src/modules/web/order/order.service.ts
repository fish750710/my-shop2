import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma, Order } from '@prisma/client';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class WebOrderService {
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
                price: true,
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

  async createOrder(dto: CreateOrderDto & { storeId: string }): Promise<Order> {
    try {
      const productPriceKey = 'price';
      const productsIds = dto.items.map((item) => item.productId);
      const products = await this.prisma.product.findMany({
        where: { id: { in: productsIds }, storeId: dto.storeId },
        select: { id: true, price: true, vipPrice: true },
      });
      const productPriceMap = new Map(products.map((p) => [p.id, p]));

      const subtotal = dto.items.reduce((sum, i) => {
        const price = productPriceMap.get(i.productId)?.[productPriceKey];
        if (!price) {
          throw new BadRequestException(`商品 ${i.productId} 不存在`);
        }
        return sum + price * i.quantity;
      }, 0);

      const tax = Math.round(subtotal * dto.tax); // 稅
      const total = subtotal + tax + dto.fee;

      return this.prisma.order.create({
        data: {
          storeId: dto.storeId,
          deliveryMethod: dto.deliveryMethod,
          fee: dto.fee,
          paymentMethod: dto.paymentMethod,
          recipientName: dto.recipientName,
          recipientPhone: dto.recipientPhone,
          note: dto.note,
          discount: dto.discount,
          subtotal: subtotal,
          tax: dto.tax,
          total: total,
          items: {
            create: dto.items.map((item) => {
              const price = productPriceMap.get(item.productId)?.[
                productPriceKey
              ];
              if (!price) {
                throw new BadRequestException(`商品 ${item.productId} 不存在`);
              }

              return {
                productId: item.productId,
                quantity: item.quantity,
                price: price,
                total: (price || 0) * item.quantity,
                note: item.note,
              };
            }),
          },
        },
        include: { items: true }, // 這樣回傳訂單會包含明細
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
