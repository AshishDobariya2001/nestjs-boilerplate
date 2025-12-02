import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/database/entities';
import { IUserProfile } from '@/framework/interfaces/user.interface';
import { Repository } from 'typeorm';

@Injectable()
export class AdminAuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  private _createToken(user: IUserProfile): string {
    const payload = {
      id: user.id,
      status: user.status,
      createdAt: user.createdAt,
      role: user.role,
    };
    const token = this.jwtService.sign(payload);
    return token;
  }
}
