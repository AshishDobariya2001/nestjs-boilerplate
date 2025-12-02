import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AdminAuthService } from './admin-auth.service';

@ApiTags('Auth')
@Controller('auth')
export class AdminAuthController {
  userService: any;
  constructor(
    @Inject(AdminAuthService) private readonly authService: AdminAuthService,
  ) {}
}
