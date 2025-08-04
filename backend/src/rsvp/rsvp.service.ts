import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RSVP, RSVPDocument } from './schemas/rsvp.schema';
import { Event, EventDocument } from '../events/schemas/event.schema';
import { EventsService } from '../events/events.service';
import { AppGateway } from 'src/gateway/app.gateway';

@Injectable()
export class RSVPService {
  constructor(
    @InjectModel(RSVP.name) private rsvpModel: Model<RSVPDocument>,
    @InjectModel(Event.name) private eventModel: Model<EventDocument>,
    private eventsService: EventsService,
    private appGateway: AppGateway,
  ) {}

  async rsvpToEvent(eventId: string, user: { email: string; name: string }) {

    
    const event = await this.eventModel.findById(eventId);
    
    if (!event) throw new NotFoundException('Event not found');

    const now = new Date();
    if (new Date(event.date) < now) {
      throw new BadRequestException('Cannot RSVP to past events');
    }

    const existing = await this.rsvpModel.findOne({
      eventId,
      userEmail: user.email,
    });
    if (existing) throw new BadRequestException('Already RSVP’d');

    const rsvpCount = await this.rsvpModel.countDocuments({ eventId });
    if (rsvpCount >= event.maxAttendees)
      throw new BadRequestException('Event is full');

    const rsvp = await this.rsvpModel.create({
      eventId,
      userEmail: user.email,
      userName: user.name,
    });
    
    this.appGateway.emitRSVPUpdate(eventId, rsvpCount);

    await this.eventsService.updateRSVPCount(eventId);
    return rsvp;
  }

  async cancelRSVP(eventId: string, userEmail: string) {
    const result = await this.rsvpModel.findOneAndDelete({
      eventId,
      userEmail,
    });

    if (!result) throw new NotFoundException('RSVP not found');
    
    await this.eventsService.updateRSVPCount(eventId);
    const rsvpCount = await this.rsvpModel.countDocuments({ eventId });

    this.appGateway.emitRSVPUpdate(eventId, rsvpCount);

    return { message: 'RSVP canceled' };
  }

  async countByEvent(eventId: string): Promise<number> {
    return this.rsvpModel.countDocuments({ eventId });
  }
}
