import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, QueryFilter } from 'mongoose';
import { CreateInboundDto, InboundItemDto } from './dto/create-inbound.dto';
import { UpdateInboundDto } from './dto/update-inbound.dto';
import { FindInboundQueryDto } from './dto/find-inbound-query.dto';
import { Inbound, InboundDocument } from './schemas/inbound.schemas';
import { ProductsService } from '../products/products.service';

@Injectable()
export class InboundService {

  constructor(
      @InjectModel(Inbound.name) private inboundModel: Model<InboundDocument>,
      private productsService: ProductsService,
    ) {}

  async create(createInboundDto: CreateInboundDto) {
    const lotId = createInboundDto.lotId ?? (await this.generateLotId());
    const items = await Promise.all(
      createInboundDto.items.map((item) => this.resolveItem(item)),
    );
    const created = new this.inboundModel({ ...createInboundDto, lotId, items });
    return created.save();
  }

  private async resolveItem(item: InboundItemDto) {
    if (!item.productId) {
      if (!item.sku) {
        throw new BadRequestException('Each item needs either a productId or a sku');
      }
      return item;
    }

    const product = await this.productsService.findOne(item.productId);
    return {
      ...item,
      sku: item.sku || product.sku,
      name: item.name || product.name,
      unitCost: item.unitCost || product.cost,
    };
  }

  async findAll(query: FindInboundQueryDto) {
    const { search, supplier, status, receivingLocation, page = 1, limit = 10 } = query;

    const filter: QueryFilter<InboundDocument> = {};

    if (search) {
      const regex = new RegExp(search, 'i');
      filter.$or = [
        { lotId: regex },
        { poNumber: regex },
        { 'items.sku': regex },
      ];
    }

    if (supplier?.length) {
      filter.supplier = { $in: supplier };
    }

    if (status?.length) {
      filter.status = { $in: status };
    }

    if (receivingLocation?.length) {
      filter.receivingLocation = { $in: receivingLocation };
    }

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.inboundModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).exec(),
      this.inboundModel.countDocuments(filter).exec(),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string) {
    const inbound = await this.inboundModel.findById(id).exec();
    if (!inbound) {
      throw new NotFoundException(`Inbound lot #${id} not found`);
    }
    return inbound;
  }

  async update(id: string, updateInboundDto: UpdateInboundDto) {
    const inbound = await this.inboundModel
      .findByIdAndUpdate(id, updateInboundDto, { new: true })
      .exec();
    if (!inbound) {
      throw new NotFoundException(`Inbound lot #${id} not found`);
    }
    return inbound;
  }

  async remove(id: string) {
    const inbound = await this.inboundModel.findByIdAndDelete(id).exec();
    if (!inbound) {
      throw new NotFoundException(`Inbound lot #${id} not found`);
    }
    return inbound;
  }

  private async generateLotId() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const prefix = `INB-${y}-${m}${d}`;

    const count = await this.inboundModel.countDocuments({
      lotId: new RegExp(`^${prefix}`),
    });

    return `${prefix}-${String(count + 1).padStart(3, '0')}`;
  }
}
