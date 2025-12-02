import { User } from '@/database/entities';
import { ApiProperty } from '@nestjs/swagger';

export class UserResponse {
  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426614174000',
    description: 'User ID',
  })
  id: string;

  @ApiProperty({
    example: 'john@example.com',
    description: 'User email',
  })
  email: string;

  @ApiProperty({
    example: 'John',
    description: 'User first name',
  })
  firstName: string;

  @ApiProperty({
    example: 'Doe',
    description: 'User last name',
  })
  lastName: string;

  @ApiProperty({
    example: '9999999999',
    description: 'User mobile number',
  })
  mobileNumber: string;

  @ApiProperty({
    example: '91',
    description: 'User country code',
  })
  countryCode: string;

  @ApiProperty({
    example: 'active',
    description: 'User status',
  })
  status: string;

  @ApiProperty({
    example: 'doctor',
    description: 'User role',
  })
  role: string;

  @ApiProperty({
    example: 'url',
    description: 'User profile picture',
  })
  profilePicture: string;

  @ApiProperty({
    example: false,
    description: 'User email verified',
  })
  isEmailVerified?: boolean;

  @ApiProperty({
    example: false,
    description: 'User mobile verified',
  })
  isMobileVerified?: boolean;

  constructor(user: User) {
    this.id = user.id;
    this.firstName = user.firstName;
    this.lastName = user.lastName;
    this.email = user.email;
    this.mobileNumber = user?.mobileNumber;
    this.countryCode = user?.countryCode;
    this.status = user?.status;
    this.role = user?.role;
    this.profilePicture = user?.profilePicture;
  }
}

export class UserLoginResponse {
  @ApiProperty({
    type: UserResponse,
    description: 'User profile',
  })
  user: UserResponse;

  @ApiProperty({
    type: 'string',
    description: 'JWT token',
  })
  accessToken: string;

  constructor(user: User, token: string) {
    this.accessToken = token;
    this.user = new UserResponse(user);
  }
}
