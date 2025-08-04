import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type EventDocument = Event & Document;

@Schema({ timestamps: true })
export class Event {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  date: Date;

  @Prop({ required: true })
  location: string;

  @Prop({ required: true })
  maxAttendees: number;

  @Prop({ required: true })
  createdBy: string;

  @Prop({ default: 0 })
  rsvpCount: number;
}

export const EventSchema = SchemaFactory.createForClass(Event);