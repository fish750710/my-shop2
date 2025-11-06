import { Injectable, NestMiddleware, NotFoundException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { PrismaService } from 'src/prisma/prisma.service';

// 店家 mapping
@Injectable()
export class StoreMiddleware implements NestMiddleware {
  constructor(private prisma: PrismaService) {}

  async use(
    req: Request & { storeId?: string; isAdmin?: boolean },
    res: Response,
    next: NextFunction,
  ) {
    try {
      if (req.baseUrl.includes('/api/admin-manger/store')) {
        // TODO: 新增店家，先跳過驗證
        return next();
      }
      // 1. 取得 host 並去掉 port
      const hostHeader = (req.headers.host || req.hostname || '')
        .toString()
        .toLowerCase();
      const hostWithoutPort = hostHeader.split(':')[0]; // e.g. "localhost" or "admin.abcshop.com"

      let targetHost = hostWithoutPort;

      // 2. 本地開發 (非 production) 提供 override 的機制
      //    優先順序：Header x-store-domain > query ?store=... > ENV DEV_STORE_DOMAIN
      if (
        (targetHost === 'localhost' ||
          targetHost === '127.0.0.1' ||
          targetHost === '::1') &&
        process.env.NODE_ENV !== 'production'
      ) {
        const fromHeader = (req.headers['x-store-domain'] || '') as string;
        const fromQuery = (req.query?.store as string) || '';
        const fromEnv = process.env.DEV_STORE_DOMAIN || '';

        if (fromHeader) targetHost = fromHeader.toLowerCase();
        else if (fromQuery) targetHost = fromQuery.toLowerCase();
        else if (fromEnv) targetHost = fromEnv.toLowerCase();
        else {
          // 沒有提供 override，就回傳錯誤（或你也可以選擇設定一個預設 store）
          throw new NotFoundException(
            '開發模式：請用 header "x-store-domain" 或 query "?store=your-domain" 或設定 DEV_STORE_DOMAIN',
          );
        }
      }

      // 3. 解析 subdomain & 主域名
      const parts = targetHost.split('.');
      if (parts.length < 2) {
        throw new NotFoundException('Domain 格式錯誤');
      }

      const subdomain = parts.length > 2 ? parts[0] : null;
      const isAdmin = subdomain === 'admin' || subdomain === 'backend';
      const mainDomain = !isAdmin ? parts.join('.') : parts.slice(1).join('.');

      // 4. 查 store
      const store = await this.prisma.store.findUnique({
        where: { domain: mainDomain },
      });

      if (!store) {
        throw new NotFoundException(`找不到店家 ${mainDomain}`);
      }

      req.storeId = store.id;
      req.isAdmin = isAdmin;

      next();
    } catch (err) {
      next(err);
    }
  }
}

// 需要 反向代理/Nginx

//  部署注意事項
// 反向代理（Nginx / Cloudflare）：要支援多域名映射到同一後端

// SSL 憑證：

// 如果店家多，建議用 Let's Encrypt 自動化憑證（像 Certbot 或 Cloudflare SSL）

// 如果用 Cloudflare，可以直接開啟「Full SSL」模式，由 Cloudflare 管理多域名憑證

// CORS 設定：要允許不同店家的域名請求你的 API
