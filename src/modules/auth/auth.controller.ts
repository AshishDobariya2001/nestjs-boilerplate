import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // @Post('signup')
  // @ApiOperation({ summary: 'Sign up new user (Doctor/Patient)' })
  // @ApiResponseTypes([
  //   errorInfos.CREATED(Message.response.LOG('OTP')),
  //   errorInfos.BAD_REQUEST,
  //   errorInfos.INTERNAL_SERVER_ERROR,
  // ])
  // async signUp(@Body() dto: SignUpUserDto) {
  //   return this.authService.signUp(dto);
  // }

  // @Post('login')
  // @ApiOperation({ summary: 'Login user (Doctor/Patient)' })
  // @ApiResponseTypes([
  //   errorInfos.OK(Message.response.LOG('Login successful'), UserLoginResponse),
  //   errorInfos.BAD_REQUEST,
  //   errorInfos.UNAUTHORIZED,
  //   errorInfos.INTERNAL_SERVER_ERROR,
  // ])
  // async login(@Body() dto: LoginDto) {
  //   return this.authService.login(dto);
  // }

  // @Post('verify-otp')
  // @ApiOperation({ summary: 'Verify OTP (Doctor/Patient)' })
  // @ApiResponseTypes([
  //   errorInfos.OK(Message.response.LOG('Otp verified'), UserLoginResponse),
  //   errorInfos.BAD_REQUEST,
  //   errorInfos.UNAUTHORIZED,
  //   errorInfos.INTERNAL_SERVER_ERROR,
  // ])
  // async verifyOtp(@Body() dto: VerifyOtpDto) {
  //   return this.authService.verifyOtp(dto);
  // }
}
