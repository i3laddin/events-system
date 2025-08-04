import {
    WebSocketGateway,
    WebSocketServer,
    OnGatewayConnection,
    OnGatewayDisconnect,
  } from '@nestjs/websockets';
  import { Server, Socket } from 'socket.io';
  import { JwtService } from '@nestjs/jwt';
  import { Injectable, Logger } from '@nestjs/common';
  
  @Injectable()
  @WebSocketGateway({
    cors: {
      origin: 'http://localhost:3000',
      credentials: true,
    },
  })
  export class AppGateway implements OnGatewayConnection, OnGatewayDisconnect {
    @WebSocketServer() server: Server;
  
    private readonly logger = new Logger(AppGateway.name);
    private users = new Map<string, string>();
  
    constructor(private jwtService: JwtService) {}
  
    async handleConnection(client: Socket) {
      const cookieHeader = client.handshake.headers?.cookie;

  let token: string | undefined;

  if (cookieHeader) {
    const cookies = cookieHeader.split(';').reduce((acc, cookie) => {
      const [key, value] = cookie.trim().split('=');
      acc[key] = value;
      return acc;
    }, {} as Record<string, string>);

    token = cookies['token'];
  }

  if (!token) {
    this.logger.warn('[Socket] No token found in cookie, disconnecting...');
    client.disconnect();
    return;
  }
  
      try {
        const payload = this.jwtService.verify(token);
        this.users.set(client.id, payload.email);
        this.logger.log(`Client connected: ${payload.email}`);
      } catch (err) {
        client.disconnect();
      }
    }
  
    handleDisconnect(client: Socket) {
      const email = this.users.get(client.id);
      this.logger.log(`Client disconnected: ${email}`);
      this.users.delete(client.id);
    }
  
    emitNewEvent(event: any) {
      this.server.emit('event:created', event);
    }
  
    emitRSVPUpdate(eventId: string, rsvpCount: number) {
      this.server.emit('event:rsvp-updated', { eventId, rsvpCount });
    }
  }
  