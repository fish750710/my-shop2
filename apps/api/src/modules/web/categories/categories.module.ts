import { Module } from '@nestjs/common';
import { WebCategoryController } from './categories.controller';
import { WebCategoryService } from './categories.service';

@Module({
  controllers: [WebCategoryController],
  providers: [WebCategoryService],
})
export class WebCategoryModule {}
