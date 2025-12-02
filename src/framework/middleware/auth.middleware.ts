// import {
//   Injectable,
//   NestMiddleware,
//   UnauthorizedException,
// } from '@nestjs/common';
// import { Request, Response, NextFunction } from 'express';
// import { JwtService } from '@nestjs/jwt';

// import { Message } from '@/framework/constants/messages.constant';
// import { IJwtPayload } from '@/framework/interfaces/user.interface';

// // Per Route or Module
// @Injectable()
// export class AuthMiddleware implements NestMiddleware {
//   constructor(
//     // private readonly authService: MobileAuthService, // You can separate service per role
//     private readonly jwtService: JwtService,
//   ) {}

//   private parseJwtToken(authHeader: string): string | null {
//     return authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;
//   }

//   private async validateJwtPayload(token: string) {
//     try {
//       const payload: IJwtPayload = await this.jwtService.verifyAsync(token);
//       if (!payload?.id) {
//         throw new UnauthorizedException(Message.error.UNAUTHORIZED_ACCESS);
//       }

//       // const user = await this.authService.findByPayload(payload);
//       // if (!user) {
//       //   throw new UnauthorizedException(Message.error.UNAUTHORIZED_ACCESS);
//       // }

//       // return user;
//     } catch (error: any) {
//       console.error(error);
//       throw new UnauthorizedException(Message.error.UNAUTHORIZED_ACCESS);
//     }
//   }

//   async use(req: Request & { user?: any }, res: Response, next: NextFunction) {
//     const authHeader = req.headers.authorization || '';
//     const token = this.parseJwtToken(authHeader);

//     if (!token) {
//       throw new UnauthorizedException(Message.error.UNAUTHORIZED_ACCESS);
//     }

//     req.user = await this.validateJwtPayload(token);
//     next();
//   }
// }
