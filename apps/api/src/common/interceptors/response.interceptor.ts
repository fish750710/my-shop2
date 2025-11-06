import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// 攔截器
@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, any> {
  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<{ data: T; code: number; message: string }> {
    return next.handle().pipe(
      map((data) => {
        const obj = data as {
          code?: number;
          message?: string;
          data?: unknown;
          result?: unknown;
          _responseMeta?: boolean;
        };
        if (data && typeof data === 'object') {
          if (Object.hasOwn(obj, 'totalPages')) {
            // 有分頁
            const { code, message, ...rest } = obj;
            return {
              data: { ...(this.convertDate(rest) as T) },
              code: code ?? 1,
              message: message ?? 'SUCCESS',
            };
          } else if (obj._responseMeta) {
            return {
              data: this.convertDate(obj.data) as T,
              code: obj?.code ?? 1,
              message: obj?.message ?? 'SUCCESS',
            };
          }
        }

        return {
          data: this.convertDate(data) as T,
          code: 1,
          message: 'SUCCESS',
        };
      }),
    );
  }

  private convertDate(value: unknown): unknown {
    if (value instanceof Date) {
      return value.toISOString();
    }

    if (Array.isArray(value)) {
      return value.map((item) => this.convertDate(item));
    }

    if (value && typeof value === 'object') {
      const newObj: Record<string, unknown> = {};
      for (const key of Object.keys(value)) {
        newObj[key] = this.convertDate(value[key]);
      }
      return newObj;
    }

    return value;
  }
}
