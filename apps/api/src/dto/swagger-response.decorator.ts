// 統一處理 Swagger 的回應格式
import { applyDecorators, Type } from '@nestjs/common';
import { ApiExtraModels, ApiOkResponse, getSchemaPath } from '@nestjs/swagger';
import { BaseResponseDto } from '../dto/base-response.dto';

export const SwaggerResponse = <TModel extends Type<any>>(
  model: TModel,
  type?: string,
) => {
  return applyDecorators(
    ApiExtraModels(BaseResponseDto, model),
    ApiOkResponse({
      schema: {
        allOf: [
          { $ref: getSchemaPath(BaseResponseDto) },
          {
            properties: {
              code: { type: 'number', example: 1 },
              message: { type: 'string', example: 'SUCCESS' },
              data:
                type === 'array'
                  ? { type: 'array', items: { $ref: getSchemaPath(model) } }
                  : { $ref: getSchemaPath(model) },
            },
          },
        ],
      },
    }),
  );
};
