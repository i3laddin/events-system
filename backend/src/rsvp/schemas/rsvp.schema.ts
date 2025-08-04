import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type RSVPDocument = RSVP & Document;

@Schema({ timestamps: true })
export class RSVP {
  @Prop({ required: true })
  eventId: string;

  @Prop({ required: true })
  userEmail: string;

  @Prop({ required: true })
  userName: string;

  @Prop({ type: String, default: () => new Types.ObjectId().toString() })
  id: string;
}

export const RSVPSchema = SchemaFactory.createForClass(RSVP);
