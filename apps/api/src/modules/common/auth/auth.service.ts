import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
// import { Prisma, User } from '@prisma/client';
import { UserRoleEnum } from 'src/common/enums/user-role.enum';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const exist = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (exist) throw new BadRequestException('Email 已被註冊');

    // 邀請碼驗證
    if (dto.role === UserRoleEnum.Admin && dto.storeId) {
      if (!dto.inviteCode) throw new BadRequestException('邀請碼為必填');

      const inviteCode = await this.prisma.inviteCode.findUnique({
        where: { code: dto.inviteCode, isUsed: false },
      });
      if (!inviteCode) throw new BadRequestException('邀請碼錯誤');
      // 啟用邀請碼
      await this.prisma.inviteCode.update({
        where: { id: inviteCode.id },
        data: { isUsed: true },
      });
    }

    const hash = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        password: hash,
        name: dto.name,
        phone: dto.phone,
        role: dto.role,
        storeId: dto.storeId ?? null,
      },
    });
    // 回傳不帶 password 的 user 與 token（立即登入）
    const token = await this.signToken(
      user.id,
      user.email,
      user.role,
      user.storeId || undefined,
    );
    const { password: _p, role: _r, ...rest } = user;
    return { ...rest, accessToken: token };
  }

  // async validateUser(email: string, password: string) {
  //   const user = await this.prisma.user.findUnique({ where: { email } });
  //   if (!user) return null;
  //   const ok = await bcrypt.compare(password, user.password);
  //   if (!ok) return null;
  //   const { password: _p, ...rest } = user;
  //   return rest;
  // }

  // 驗證登錄
  async validateLogin(storeId: string, email: string, password: string) {
    // 沒註冊
    const user = await this.prisma.user.findUnique({
      where: { email, storeId },
    });
    if (!user) throw new UnauthorizedException('帳號或密碼錯誤');

    if (!user.storeId) throw new UnauthorizedException('帳號或密碼錯誤');

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) throw new UnauthorizedException('帳號或密碼錯誤');

    return user;
  }

  async login(storeId: string, email: string, password: string) {
    const user = await this.validateLogin(storeId, email, password);

    if (user.role === 'admin')
      throw new UnauthorizedException('帳號或密碼錯誤');

    const token = await this.signToken(
      user.id,
      user.email,
      user.role,
      user.storeId || undefined,
    );
    const { password: _p, role: _r, ...rest } = user;
    return { ...rest, accessToken: token };
  }

  async adminLogin(storeId: string, email: string, password: string) {
    const user = await this.validateLogin(storeId, email, password);

    if (user.role === 'customer')
      throw new UnauthorizedException('帳號或密碼錯誤');

    const token = await this.signToken(
      user.id,
      user.email,
      user.role,
      user.storeId || undefined,
    );
    const { password: _p, ...rest } = user;
    return { ...rest, accessToken: token };
  }

  // 超級管理員登入
  async superAdminLogin(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });
    if (!user) throw new UnauthorizedException('帳號或密碼錯誤');

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) throw new UnauthorizedException('帳號或密碼錯誤');

    if (user.role === 'customer' || user.role === 'admin')
      throw new UnauthorizedException('帳號或密碼錯誤');

    const token = await this.signToken(
      user.id,
      user.email,
      user.role,
      user.storeId || undefined,
    );
    const { password: _p, ...rest } = user;
    return { ...rest, accessToken: token };
  }

  signToken(userId: string, email: string, role: string, storeId?: string) {
    const payload = { sub: userId, email, role, storeId };
    return this.jwt.signAsync(payload);
  }
}
