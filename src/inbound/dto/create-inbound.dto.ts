import { Type } from 'class-transformer';
import {
    ArrayMinSize,
    IsArray,
    IsDateString,
    IsIn,
    IsMongoId,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsString,
    Min,
    ValidateNested,
} from 'class-validator';
import { QC_STATUSES } from '../schemas/inbound.schemas';
import type { QcStatus } from '../schemas/inbound.schemas';

export class InboundItemDto {
    @IsMongoId()
    @IsOptional()
    productId?: string;

    @IsString()
    @IsOptional()
    sku?: string;

    @IsString()
    @IsOptional()
    name?: string;

    @IsNumber()
    @Min(0)
    @IsOptional()
    expectedQty?: number = 1;

    @IsNumber()
    @Min(0)
    @IsOptional()
    receivedQty?: number = 0;

    @IsNumber()
    @Min(0)
    @IsOptional()
    unitCost?: number = 0;
}

export class CreateInboundDto {
    @IsString()
    @IsOptional()
    lotId?: string;

    @IsString()
    @IsOptional()
    poNumber?: string;

    @IsString()
    @IsNotEmpty()
    supplier: string;

    @IsString()
    @IsNotEmpty()
    receivingLocation: string;

    @IsDateString()
    @IsNotEmpty()
    expectedDate: string;

    @IsDateString()
    @IsNotEmpty()
    receivedDate: string;

    @IsString()
    @IsOptional()
    qcNote?: string;

    @IsArray()
    @ArrayMinSize(1)
    @ValidateNested({ each: true })
    @Type(() => InboundItemDto)
    items: InboundItemDto[];

    @IsString()
    @IsIn(QC_STATUSES)
    @IsOptional()
    status?: QcStatus;
}
