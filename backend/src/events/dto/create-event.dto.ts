import { IsString, IsDateString, IsInt, Min, Max, Length } from 'class-validator';

export class CreateEventDto {
  @IsString()
  @Length(3, 100)
  title: string;

  @IsString()
  @Length(10, 1000)
  description: string;

  @IsDateString()
  date: string;

  @IsString()
  @Length(3, 200)
  location: string;

  @IsInt()
  @Min(1)
  @Max(10000)
  maxAttendees: number;
}