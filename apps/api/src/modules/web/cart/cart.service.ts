import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AddCartDto } from './dto/add.dto';

@Injectable()
export class WebCartService {
  constructor(private prisma: PrismaService) {}

  async getCart(storeId: string, userId: string) {
    const cart = await this.prisma.cart.findFirst({
      where: { userId, storeId },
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
                brand: true,
                description: true,
              },
            },
          },
        },
      },
    });
    if (!cart) return { items: [], total: 0 };

    const total = cart.items.reduce((sum, item) => {
      return sum + item.product.price * item.quantity;
    }, 0);
    return { ...cart, total };
  }

  async add(body: AddCartDto & { storeId: string }) {
    const { userId, storeId, productId, quantity } = body;
    // 1. 先找購物車，沒有就建立
    let cart = await this.prisma.cart.findFirst({
      where: { userId, storeId },
    });

    if (!cart) {
      cart = await this.prisma.cart.create({
        data: { userId, storeId },
      });
    }

    // 2. 檢查商品是否已存在購物車
    const existingItem = await this.prisma.cartItem.findFirst({
      where: { cartId: cart.id, productId },
    });

    if (existingItem) {
      return this.prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + quantity },
      });
    }

    // 3. 新增購物車項目
    await this.prisma.cartItem.create({
      data: { cartId: cart.id, productId, quantity },
    });
    return { _responseMeta: true, data: null, code: 1, message: '加入成功' };
  }

  // 清空購物車
  async clearCart(storeId: string, userId: string) {
    const cart = await this.prisma.cart.findFirst({
      where: { userId, storeId },
      select: { id: true },
    });

    if (!cart) {
      return {
        _responseMeta: true,
        data: null,
        code: 0,
        message: '購物車不存在',
      };
    }
    // 刪除購物車，一起刪除購物車 CartItem
    await this.prisma.cart.delete({
      where: { id: cart.id },
    });

    return { _responseMeta: true, data: null, code: 1, message: '清空成功' };
  }

  async removeItem(storeId: string, userId: string, productId: string) {
    // 使用 filter 方式 刪除
    await this.prisma.cartItem.deleteMany({
      where: { cart: { userId, storeId }, productId },
    });
    return { _responseMeta: true, data: null, code: 1, message: '刪除成功' };
  }
}
