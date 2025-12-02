import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty, ApiResponseProperty } from '@nestjs/swagger';
import { IUserProfile } from '@/framework/interfaces/user.interface';

export class SuperAdminLoginDto {
  @ApiProperty({
    example: 'admin@example.com',
    description: 'Super admin email',
  })
  @IsEmail({}, { message: 'Please enter a valid email address' })
  @Transform(({ value }: { value: string }) => value.trim().toLowerCase())
  email: string;

  @ApiProperty({
    example: 'securePassword123',
    description: 'Super admin password',
    minLength: 6,
  })
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  password: string;
}

export class AdminUserProfileDto {
  @ApiProperty({
    example: 1,
    type: 'number',
  })
  id: number;
  @ApiResponseProperty({
    example: 'john doe',
    type: 'string',
  })
  @IsNotEmpty()
  fullName: string;

  @ApiResponseProperty({
    example: 'john@exmple.com',
    type: 'string',
  })
  email: string;

  @ApiResponseProperty({
    example: '91',
    type: 'string',
  })
  countryCode: string;

  @ApiResponseProperty({
    example: '9999999999',
    type: 'string',
  })
  mobileNumber: string;

  @ApiResponseProperty({
    example: 'url',
    type: 'string',
  })
  profilePicture: string;

  @ApiResponseProperty({
    example: 'system_admin',
    type: 'string',
  })
  role: string;

  @ApiResponseProperty({
    example: 'active',
    type: 'string',
  })
  status: string;

  @ApiResponseProperty({
    example: new Date(),
    type: 'string',
  })
  createdAt: Date | string;

  @ApiResponseProperty({
    example: 'random string',
    type: 'string',
  })
  token?: string;

  constructor(user: IUserProfile) {
    Object.assign(this, user);
  }
}
