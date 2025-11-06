import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

// declare const module: {
//   hot?: {
//     accept: () => void;
//     dispose: (callback: () => void) => void;
//   };
// };

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Swagger 設定
  const config = new DocumentBuilder()
    .setTitle('My API')
    .setDescription('API 說明文件')
    .setVersion('1.0')
    .addBearerAuth(
      // 這行設定 Bearer token
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'Authorization',
        in: 'header',
      },
      'bearer', // 這是security name，後面要用
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true, // 保留授權資訊
    },
  }); // 產出在 /api-docs 路由

  // ➕ 加入全域回應格式處理器
  app.useGlobalInterceptors(new ResponseInterceptor());

  // 使用全域異常過濾器
  app.useGlobalFilters(new HttpExceptionFilter());

  // ✅ 加入全域資料驗證
  app.useGlobalPipes(
    new ValidationPipe({
      stopAtFirstError: true, // 每個欄位只回報第一個錯誤
      // whitelist: true, // 去除未定義的欄位
      transform: true,
      forbidNonWhitelisted: false, // 若傳入額外欄位就丟錯
      // disableErrorMessages: false,
    }),
  );

  // 開始 CORS
  app.enableCors({
    origin: [
      configService.get<string>('FRONTEND_WEB_ORIGIN'),
      configService.get<string>('FRONTEND_ADMIN_ORIGIN'),
    ],
    credentials: true,
  });

  // 熱重載 (沒效果)
  // if (module.hot) {
  //   module.hot.accept();
  //   module.hot.dispose(() => {
  //     console.log('♻️ 模組釋放（HMR dispose）');
  //     void app.close();
  //   });
  // }

  await app.listen(configService.get<number>('PORT') || 3002);
}
void bootstrap();
