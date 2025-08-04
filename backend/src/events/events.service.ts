import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Event, EventDocument } from './schemas/event.schema';
import { CreateEventDto } from './dto/create-event.dto';
import { RSVP, RSVPDocument } from 'src/rsvp/schemas/rsvp.schema';
import { AppGateway } from 'src/gateway/app.gateway';

@Injectable()
export class EventsService {
  constructor(
    @InjectModel(Event.name) private eventModel: Model<EventDocument>,
    @InjectModel(RSVP.name) private rsvpModel: Model<RSVPDocument>,
    private appGateway: AppGateway,

  ) {}

  async create(createEventDto: CreateEventDto, createdBy: string): Promise<Event> {
    const newEvent = await this.eventModel.create({
      ...createEventDto,
      rsvpCount: 0,
      createdBy,
    });
  
    this.appGateway.emitNewEvent(newEvent);
  
    return newEvent;
  }

  async updateRSVPCount(eventId: string): Promise<void> {
    const count = await this.rsvpModel.countDocuments({ eventId });

    this.appGateway.emitRSVPUpdate(eventId, count)

    await this.eventModel.findByIdAndUpdate(eventId, { rsvpCount: count });
  }

  async findAll(page = 1, limit = 10): Promise<{ data: Event[]; total: number }> {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.eventModel.find().sort({ date: 1 }).skip(skip).limit(limit),
      this.eventModel.countDocuments(),
    ]);

    const eventsWithRSVPCounts = await Promise.all(
      data.map(async (event) => {
        const rsvpCount = await this.rsvpModel.countDocuments({ eventId: (event as any)._id.toString() });
        return {
          ...event.toObject(),
          rsvpCount
        };
      })
    );

    return { data: eventsWithRSVPCounts, total };
  }

  async findAllByUser(email: string, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const filter = { createdBy: email };

    const [data, total] = await Promise.all([
      this.eventModel.find(filter).sort({ date: 1 }).skip(skip).limit(limit),
      this.eventModel.countDocuments(filter),
    ]);

    
    const eventsWithRSVPCounts = await Promise.all(
      data.map(async (event) => {
        const rsvpCount = await this.rsvpModel.countDocuments({ eventId: (event as any)._id.toString() });
        return {
          ...event.toObject(),
          rsvpCount
        };
      })
    );

    return { data: eventsWithRSVPCounts, total };
  }

  async findById(id: string, userEmail?: string): Promise<Event & {alreadyRSVPed: boolean} | null> {
      const event = await this.eventModel.findById(id).lean();
      if (!event) throw new NotFoundException('Event not found');
    
      const rsvpCount = await this.rsvpModel.countDocuments({ eventId: id });
    
      let alreadyRSVPed = false;
      if (userEmail) {
        const existing = await this.rsvpModel.findOne({
          eventId: id,
          userEmail,
        });
        
        alreadyRSVPed = !!existing;
      }
    
      return {
        ...event,
        rsvpCount,
        alreadyRSVPed: userEmail ? alreadyRSVPed : false,
      };
    }
}