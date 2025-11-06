import { PartialType } from '@nestjs/mapped-types';
import { BannerDto } from './banner.dto';

export class UpdateBannerDto extends PartialType(BannerDto) {}
