import { IsOptional, IsString, IsIn, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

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

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 10;
}
