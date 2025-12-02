import { User } from '@/database/entities/user.entity';
import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { DefaultStatus, UserRole } from '@/framework/constants/app.constant';
import { Message } from '@/framework/constants/messages.constant';
import { IJwtPayload } from '@/framework/interfaces/user.interface';
import { toUserDto } from '@/framework/helpers/user.mapper';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  private static readonly OTP_EXPIRY_MINUTES = 10;
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  private _createToken(user: User): string {
    const payload = {
      id: user.id,
      status: user.status,
      role: user.role as UserRole,
    };
    const token = this.jwtService.sign(payload);
    return token;
  }

  async verifyByPayload(payload: IJwtPayload) {
    const existingUser = await this.userRepository.findOne({
      where: { id: payload.id, status: DefaultStatus.ACTIVE },
      relations: ['userVerification'],
      select: {
        id: true,
        status: true,
        role: true,
        email: true,
        mobileNumber: true,
        countryCode: true,
        profilePicture: true,
        firstName: true,
        lastName: true,
        pin: true,
      },
    });

    if (!existingUser) {
      throw new UnauthorizedException({
        message: Message.error.INVALID_CREDENTIALS,
      });
    }

    return toUserDto(existingUser);
  }
}
