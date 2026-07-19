import { IsOptional, IsString, IsIn } from 'class-validator';

export type StockLevel = 'in_stock' | 'low_stock' | 'out_of_stock';

export class QueryProductDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsIn(['In Stock', 'Out of Stock', 'Low Stock', 'Discontinued'])
  status?: string;

  @IsOptional()
  @IsIn(['in_stock', 'low_stock', 'out_of_stock'])
  stockLevel?: StockLevel;
}
