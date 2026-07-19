import { IsOptional, IsString, IsIn } from 'class-validator';

export class ProductDropDown {
  id: string;
  productName: string;
  sku: string;
}
