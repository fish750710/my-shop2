import { IsString, IsOptional, Matches, IsEmail } from 'class-validator';

export class UpdateStoreDto {
  // 你想允許更新的欄位就定義在這裡
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @Matches(/^09\d{2}-?\d{3}-?\d{3}$/, {
    message: '電話格式不正確，需為 09xx-xxx-xxx',
  })
  @IsString()
  phone?: string;

  @IsOptional()
  logoUrl?: string;

  @IsEmail({}, { message: '電子郵件格式不正確' })
  @IsOptional()
  email?: string;
}
