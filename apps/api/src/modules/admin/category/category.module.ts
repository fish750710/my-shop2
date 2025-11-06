import { Module } from '@nestjs/common';
import { AdminCategoryController } from './category.controller';
import { AdminCategoryService } from './category.service';
import { AdminOptionsController } from './options/options.controller';
import { AdminOptionsService } from './options/options.service';
import { AdminSpecsController } from './specs/specs.controller';
import { AdminSpecsService } from './specs/specs.service';

@Module({
  controllers: [
    AdminCategoryController,
    AdminOptionsController,
    AdminSpecsController,
  ],
  providers: [AdminCategoryService, AdminOptionsService, AdminSpecsService],
})
export class AdminCategoryModule {}
