import { UserRole } from '@/framework/constants/app.constant';
import { Message } from '@/framework/constants/messages.constant';
import { IJwtPayload } from '@/framework/interfaces/user.interface';
import { AuthService } from '@/modules/auth/auth.service';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: configService.get<string>('jwtSecret')!,
    });
  }

  async validate(payload: IJwtPayload) {
    switch (payload.role as UserRole) {
      case UserRole.SUPER_ADMIN:
        return await this.authService.verifyByPayload(payload);
      // case UserRole.DOCTOR:
      //   return await this.authService.verifyByPayload(payload);
      default:
        throw new UnauthorizedException({
          message: Message.error.TOKEN_INVALID,
        });
    }
  }
}
