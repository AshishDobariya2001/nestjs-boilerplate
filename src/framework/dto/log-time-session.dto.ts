import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class LogTimeSessionDto {
  @ApiProperty({
    description: 'The duration of the workout',
    example: 30,
  })
  @IsNotEmpty()
  @IsNumber()
  duration: number;
}
