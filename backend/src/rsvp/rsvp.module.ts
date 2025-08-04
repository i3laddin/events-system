import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RSVP, RSVPSchema } from './schemas/rsvp.schema';
import { RSVPService } from './rsvp.service';
import { RSVPController } from './rsvp.controller';
import { Event, EventSchema } from '../events/schemas/event.schema';
import { EventsModule } from '../events/events.module';
import { GatewayModule } from 'src/gateway/gateway.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: RSVP.name, schema: RSVPSchema },
      { name: Event.name, schema: EventSchema },
    ]),
    EventsModule,
    GatewayModule
  ],
  controllers: [RSVPController],
  providers: [RSVPService],
})
export class RSVPModule {}
