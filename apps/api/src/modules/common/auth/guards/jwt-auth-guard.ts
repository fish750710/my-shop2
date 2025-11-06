import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  handleRequest(err: any, user: any, info?: Error): any {
    if (err || !user) {
      // 你可以依 info 的內容，客製化不同訊息
      if (info && typeof info === 'object' && 'name' in info) {
        if (info.name === 'TokenExpiredError') {
          throw new UnauthorizedException('JWT 已過期，請重新登入');
        }
        if (info.name === 'JsonWebTokenError') {
          throw new UnauthorizedException('JWT 無效');
        }
      }
      throw new UnauthorizedException('驗證失敗，請先登入');
    }
    return user;
  }
}
