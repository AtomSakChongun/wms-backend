import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductsModule } from './products/products.module';
import { InboundModule } from './inbound/inbound.module';


@Module({
  imports: [MongooseModule.forRoot('mongodb://root:example@localhost:27017/wms?authSource=admin'), ProductsModule, InboundModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}