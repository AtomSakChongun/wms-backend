import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { InboundService } from './inbound.service';
import { InboundController } from './inbound.controller';
import { Inbound, InboundSchema } from './schemas/inbound.schemas';
import { ProductsModule } from '../products/products.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Inbound.name, schema: InboundSchema }]),
    ProductsModule,
  ],
  controllers: [InboundController],
  providers: [InboundService],
})
export class InboundModule {}
