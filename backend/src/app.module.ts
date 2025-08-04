import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { ConfigModule } from '@nestjs/config';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { EventsModule } from './events/events.module';
import { AuthModule } from './auth/auth.module';
import { RSVPModule } from './rsvp/rsvp.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MongooseModule.forRoot(
      process.env.MONGO_URI || "", {
      autoIndex: true
    }),
    EventsModule,
    AuthModule,
    RSVPModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
