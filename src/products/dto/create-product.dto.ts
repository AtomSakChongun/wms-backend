import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsInt,
  IsOptional,
  IsIn,
  IsPositive,
  Min,
  Max,
} from 'class-validator';

export class CreateProductDto {
  // ── Identity ──────────────────────────────────────────────
  @IsString()
  @IsNotEmpty()
  sku: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  category: string;

  @IsString()
  @IsNotEmpty()
  barcode: string;

  @IsString()
  @IsNotEmpty()
  barcodeType: string;

  // ── Pricing ───────────────────────────────────────────────
  @IsNumber()
  @IsPositive()
  cost: number;

  @IsNumber()
  @IsPositive()
  sellingPrice: number;

  @IsNumber()
  @Min(0)
  @Max(100)
  taxRate: number;

  // ── Inventory ─────────────────────────────────────────────
  @IsInt()
  @Min(0)
  stock: number;

  @IsInt()
  @Min(0)
  minStock: number;

  @IsInt()
  @Min(0)
  maxStock: number;

  @IsInt()
  @Min(0)
  reorderPoint: number;

  @IsInt()
  @Min(0)
  leadTime: number;

  /** Shelf life in days; null means non-perishable */
  @IsOptional()
  @IsInt()
  @IsPositive()
  shelfLife: number | null;

  @IsString()
  @IsIn(['In Stock', 'Out of Stock', 'Discontinued', 'Low Stock'])
  status: string;

  @IsString()
  @IsNotEmpty()
  unit: string;

  // ── Details ───────────────────────────────────────────────
  @IsOptional()
  @IsString()
  description?: string;

  // ── Dimensions & Weight ───────────────────────────────────
  @IsNumber()
  @IsPositive()
  weight: number;

  @IsNumber()
  @IsPositive()
  length: number;

  @IsNumber()
  @IsPositive()
  width: number;

  @IsNumber()
  @IsPositive()
  height: number;

  // ── Supplier ──────────────────────────────────────────────
  @IsString()
  @IsNotEmpty()
  supplier: string;

  @IsString()
  @IsNotEmpty()
  supplierSku: string;
}
