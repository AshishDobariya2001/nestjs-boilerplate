// import { BadRequestException, Injectable } from '@nestjs/common';
// import { PassportStrategy } from '@nestjs/passport';
// import { Strategy } from 'passport-custom';
// import { Request } from 'express';
// import { ModuleRef } from '@nestjs/core';
// import { Message } from '@/framework/constants/messages.constant';
// import axios from 'axios';
// import { IUserProfile } from '@/framework/interfaces/user.interface';
// import { AppleIdTokenType, verifyIdToken } from 'apple-signin-auth';

// type GoogleIdTokenInfo = {
//   iss: string;
//   azp: string;
//   aud: string;
//   sub: string;
//   email: string;
//   email_verified: string;
//   at_hash: string;
//   name: string;
//   picture: string;
//   given_name: string;
//   family_name: string;
//   iat: string;
//   exp: string;
//   alg: string;
//   kid: string;
//   typ: string;
// };

// @Injectable()
// export class ThirdPartyStrategy extends PassportStrategy(
//   Strategy,
//   'third-party',
// ) {
//   constructor(private readonly ref: ModuleRef) {
//     super();
//   }

//   async validate(
//     req: Request<
//       any,
//       any,
//       { idToken: string; provider: 'google' | 'apple'; providerId: string }
//     >,
//   ): Promise<IUserProfile> {
//     const { idToken, provider, providerId } = req.body;

//     if (provider === 'google') {
//       return await this.validateGoogle(idToken, providerId);
//     } else if (provider === 'apple') {
//       return await this.validateApple(idToken, providerId);
//     }
//     throw new BadRequestException(Message.error.INVALID_PROVIDER);
//   }

//   async validateGoogle(idToken: string, googleId: string) {
//     let data: GoogleIdTokenInfo;
//     try {
//       data = (
//         await axios.get<GoogleIdTokenInfo>(
//           `https://www.googleapis.com/oauth2/v3/tokeninfo?id_token=${idToken}`,
//         )
//       ).data;
//     } catch {
//       throw new BadRequestException(Message.error.TOKEN_INVALID);
//     }

//     if (data.sub !== googleId) {
//       throw new BadRequestException(Message.error.TOKEN_INVALID);
//     }

//     // const authService = this.ref.get(MobileAuthService, {
//     //   each: true,
//     //   strict: true,
//     // });

//     // return await authService[0].findOrCreateByEmail({
//     //   email: data.email,
//     //   firstName: data.given_name,
//     //   lastName: data.family_name,
//     //   picture: data.picture,
//     //   emailVerified: data.email_verified === 'true',
//     //   googleId: data.sub,
//     // });
//   }

//   async validateApple(idToken: string, appleId: string) {
//     let data: AppleIdTokenType;
//     try {
//       data = await verifyIdToken(idToken);
//     } catch {
//       throw new BadRequestException(Message.error.TOKEN_INVALID);
//     }

//     if (data.sub !== appleId) {
//       throw new BadRequestException(Message.error.TOKEN_INVALID);
//     }
//     // const authService = this.ref.get(MobileAuthService, {
//     //   each: true,
//     //   strict: true,
//     // });

//     // return await authService[0].findOrCreateByEmail({
//     //   email: data.email,
//     //   firstName: '',
//     //   lastName: '',
//     //   emailVerified: data.email_verified === 'true',
//     //   appleId: data.sub,
//     // });
//   }
// }
