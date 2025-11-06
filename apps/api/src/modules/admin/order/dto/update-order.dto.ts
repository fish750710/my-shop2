import { PartialType } from '@nestjs/mapped-types';
import { CreateOrderDto } from './create-order.dto';

export class UpdateOrderDto extends PartialType(CreateOrderDto) {}

// {
// "items": [
//     {
//       "itemId": "cmeic17r40004cyhwddprx6bz",
//       "quantity": 200,
//       "note": "新備註"
//     }
//   ]
// }
