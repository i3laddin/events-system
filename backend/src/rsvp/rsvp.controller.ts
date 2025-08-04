import {
    Controller,
    Post,
    Delete,
    Param,
    UseGuards,
    Req,
  } from '@nestjs/common';
  import { RSVPService } from './rsvp.service';
  import { JwtAuthGuard } from '../auth/jwt-auth.guard';
  import type { AuthRequest } from 'src/types/auth-request';
  
  @Controller('events/:id/rsvp')
  @UseGuards(JwtAuthGuard)
  export class RSVPController {
    constructor(private readonly rsvpService: RSVPService) {}
  
    @Post()
    async rsvp(@Param('id') eventId: string, @Req() req: AuthRequest) {
      const user = req.user as any;
      return this.rsvpService.rsvpToEvent(eventId, user);
    }
  
    @Delete()
    async cancel(@Param('id') eventId: string, @Req() req: AuthRequest) {
      const user = req.user as any;
      return this.rsvpService.cancelRSVP(eventId, user.email);
    }
  }
  