import {
    Controller,
    Post,
    Get,
    Param,
    Body,
    Query,
    UseGuards,
    Req
  } from '@nestjs/common';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { AuthRequest } from '../types/auth-request';
import { JwtService } from '@nestjs/jwt';
  


  @Controller('events')
  export class EventsController {
    constructor(
      private readonly eventsService: EventsService,
      private readonly jwtService: JwtService
    ) {}
  

    @UseGuards(JwtAuthGuard)
    @Post()
    async create(@Body() body: CreateEventDto, @Req() req: AuthRequest) {
      const user = req.user;
      return this.eventsService.create(body, user.email);
    } 
    
    @Get()
    async findAll(@Query('page') page = 1, @Query('limit') limit = 10) {
      return this.eventsService.findAll(Number(page), Number(limit));
    }

    @UseGuards(JwtAuthGuard) 
    @Get('my')
    getMyEvents(@Req() req: AuthRequest, @Query('page') page = 1, @Query('limit') limit = 10) {
      return this.eventsService.findAllByUser(req.user.email, Number(page), Number(limit));
    }

    @Get(':id')
    async findOne(@Param('id') id: string, @Req() req: any) {
    
      let userEmail: string | undefined;
      
      try {
        const token = req.cookies?.token;
        if (token) {
          const payload = this.jwtService.verify(token);
          userEmail = payload?.email;
        }
      } catch (error) {
      
      }
      
      return this.eventsService.findById(id, userEmail);
    }

  }
  