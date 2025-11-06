import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { StoreMiddleware } from './common/middleware/store.middleware';
import { LoggerMiddleware } from './common/middleware/logger.middleware';
import { WebModule } from './modules/web/web.module';
import { AdminModule } from './modules/admin/admin.module';
import { AdminMangerModule } from './modules/adminManger/adminManger.module';
import { AuthModule } from './modules/common/auth/auth.module';
import { MemberModule } from './modules/common/member/member.module';
// import { RedisModule } from './modules/redis/redis.module';

@Module({
  imports: [
    // RedisModule, // redis 配置
    ConfigModule.forRoot({ isGlobal: true }), // 加載環境變數
    PrismaModule,
    AuthModule,
    AdminMangerModule,
    WebModule,
    AdminModule,
    MemberModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(StoreMiddleware, LoggerMiddleware).forRoutes('*'); // Apply LoggerMiddleware to all routes
  }
}
