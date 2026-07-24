import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { InboundService } from './inbound.service';
import { CreateInboundDto } from './dto/create-inbound.dto';
import { UpdateInboundDto } from './dto/update-inbound.dto';
import { FindInboundQueryDto } from './dto/find-inbound-query.dto';

@Controller('inbound')
export class InboundController {
  constructor(private readonly inboundService: InboundService) {}

  @Post()
  create(@Body() createInboundDto: CreateInboundDto) {
    return this.inboundService.create(createInboundDto);
  }

  @Get()
  findAll(@Query() query: FindInboundQueryDto) {
    return this.inboundService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.inboundService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateInboundDto: UpdateInboundDto) {
    return this.inboundService.update(id, updateInboundDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.inboundService.remove(id);
  }
}
