import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { Model, isValidObjectId } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { QueryProductDto } from './dto/query-product.dto';
import { ProductDropDown } from './dto/dropdown-product.dto';
import { Product, ProductDocument } from './schemas/product.schema';

@Injectable()
export class ProductsService {

  constructor(
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  private validateObjectId(id: string): void {
    if (!isValidObjectId(id)) {
      throw new BadRequestException(`Invalid id: "${id}"`);
    }
  }
  async create(createProductDto: CreateProductDto): Promise<Product> {
    const created = new this.productModel(createProductDto);
    return created.save();
  }

  async findAll(query: QueryProductDto): Promise<{
    data: Product[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const filter: Record<string, any> = {};

    // Search: ค้นหาจาก SKU, Name หรือ Barcode
    if (query.search) {
      const regex = new RegExp(query.search, 'i');
      filter.$or = [
        { sku: regex },
        { name: regex },
        { barcode: regex },
      ];
    }

    // Category
    if (query.category) {
      filter.category = new RegExp(query.category, 'i');
    }

    // Status
    if (query.status) {
      filter.status = query.status;
    }

    // Stock Level เทียบกับ minStock
    if (query.stockLevel) {
      if (query.stockLevel === 'out_of_stock') {
        filter.stock = { $lte: 0 };
      } else if (query.stockLevel === 'low_stock') {
        filter.$expr = { $and: [{ $gt: ['$stock', 0] }, { $lte: ['$stock', '$minStock'] }] };
      } else if (query.stockLevel === 'in_stock') {
        filter.$expr = { $gt: ['$stock', '$minStock'] };
      }
    }

    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.productModel.find(filter).skip(skip).limit(limit).exec(),
      this.productModel.countDocuments(filter).exec(),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<Product> {
    this.validateObjectId(id);
    const product = await this.productModel.findById(id).exec();
    if (!product) {
      throw new NotFoundException(`Product #${id} not found`);
    }
    return product;
  }

  async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
    this.validateObjectId(id);
    const updated = await this.productModel
      .findByIdAndUpdate(id, updateProductDto, { new: true })
      .exec();
    if (!updated) {
      throw new NotFoundException(`Product #${id} not found`);
    }
    return updated;
  }

  async remove(id: string): Promise<Product> {
    this.validateObjectId(id);
    const removed = await this.productModel.findByIdAndDelete(id).exec();
    if (!removed) {
      throw new NotFoundException(`Product #${id} not found`);
    }
    return removed;
  }

  async getAllProductDropDown(): Promise<ProductDropDown[]> {
    const products = await this.productModel
      .find({ status: { $ne: 'Discontinued' } })
      .select('_id name sku')
      .lean()
      .exec();

    return products.map((p) => ({
      id: p._id.toString(),
      productName: p.name,
      sku: p.sku,
    }));
  }
}
