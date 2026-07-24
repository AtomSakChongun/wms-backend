import { Transform, Type } from 'class-transformer';
import { IsArray, IsIn, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { QC_STATUSES } from '../schemas/inbound.schemas';
import type { QcStatus } from '../schemas/inbound.schemas';

const toArray = ({ value }: { value: unknown }) =>
    Array.isArray(value) ? value : value === undefined ? undefined : [value];

export class FindInboundQueryDto {
    // Matches Lot ID, PO Number, or item SKU (case-insensitive, partial)
    @IsString()
    @IsOptional()
    search?: string;

    @Transform(toArray)
    @IsArray()
    @IsString({ each: true })
    @IsOptional()
    supplier?: string[];

    @Transform(toArray)
    @IsArray()
    @IsIn(QC_STATUSES, { each: true })
    @IsOptional()
    status?: QcStatus[];

    @Transform(toArray)
    @IsArray()
    @IsString({ each: true })
    @IsOptional()
    receivingLocation?: string[];

    @Type(() => Number)
    @IsInt()
    @Min(1)
    @IsOptional()
    page?: number = 1;

    @Type(() => Number)
    @IsInt()
    @Min(1)
    @IsOptional()
    limit?: number = 10;
}
