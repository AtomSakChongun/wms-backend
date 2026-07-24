import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type InboundDocument = Inbound & Document;

export const QC_STATUSES = [
    'Pending QC',
    'Putaway',
    'QC Failed',
    'QC Passed',
    'Quarantine',
] as const;

export type QcStatus = (typeof QC_STATUSES)[number];

@Schema({ _id: false })
export class InboundItem {
    @Prop({ type: Types.ObjectId, ref: 'Product' })
    productId?: Types.ObjectId;

    @Prop({ required: true, trim: true })
    sku: string;

    @Prop({ trim: true })
    name?: string;

    @Prop({ required: true, min: 0, default: 1 })
    expectedQty: number;

    @Prop({ required: true, min: 0, default: 0 })
    receivedQty: number;

    @Prop({ required: true, min: 0, default: 0 })
    unitCost: number;
}

export const InboundItemSchema = SchemaFactory.createForClass(InboundItem);

@Schema({ timestamps: true })
export class Inbound {

    @Prop({ required: true, unique: true, trim: true })
    lotId: string;

    @Prop({ trim: true })
    poNumber?: string;

    @Prop({ required: true, trim: true })
    supplier: string;

    @Prop({ required: true, trim: true })
    receivingLocation: string;

    @Prop({ required: true })
    expectedDate: Date;

    @Prop({ required: true, default: Date.now })
    receivedDate: Date;

    @Prop({ trim: true, default: '' })
    qcNote?: string;

    @Prop({ type: [InboundItemSchema], required: true, default: [] })
    items: InboundItem[];

    @Prop({
        required: true,
        enum: QC_STATUSES,
        default: 'Pending QC',
    })
    status: QcStatus;
}

export const InboundSchema = SchemaFactory.createForClass(Inbound);
