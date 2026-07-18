import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProductDocument = Product & Document;

@Schema({ timestamps: true })
export class Product {
  // ── Identity ──────────────────────────────────────────────
  @Prop({ required: true, unique: true, trim: true })
  sku: string;

  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, trim: true })
  category: string;

  @Prop({ required: true })
  barcode: string;

  @Prop({ required: true })
  barcodeType: string;

  // ── Pricing ───────────────────────────────────────────────
  @Prop({ required: true, min: 0 })
  cost: number;

  @Prop({ required: true, min: 0 })
  sellingPrice: number;

  @Prop({ required: true, min: 0, max: 100, default: 0 })
  taxRate: number;

  // ── Inventory ─────────────────────────────────────────────
  @Prop({ required: true, min: 0, default: 0 })
  stock: number;

  @Prop({ required: true, min: 0, default: 0 })
  minStock: number;

  @Prop({ required: true, min: 0 })
  maxStock: number;

  @Prop({ required: true, min: 0 })
  reorderPoint: number;

  /** Lead time in days */
  @Prop({ required: true, min: 0 })
  leadTime: number;

  /** Shelf life in days; null = non-perishable */
  @Prop({ type: Number, default: null })
  shelfLife: number | null;

  @Prop({
    required: true,
    enum: ['In Stock', 'Out of Stock', 'Low Stock', 'Discontinued'],
    default: 'In Stock',
  })
  status: string;

  @Prop({ required: true, trim: true })
  unit: string;

  // ── Details ───────────────────────────────────────────────
  @Prop({ default: '' })
  description: string;

  // ── Dimensions & Weight ───────────────────────────────────
  @Prop({ required: true, min: 0 })
  weight: number;

  @Prop({ required: true, min: 0 })
  length: number;

  @Prop({ required: true, min: 0 })
  width: number;

  @Prop({ required: true, min: 0 })
  height: number;

  // ── Supplier ──────────────────────────────────────────────
  @Prop({ required: true, trim: true })
  supplier: string;

  @Prop({ required: true, trim: true })
  supplierSku: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
