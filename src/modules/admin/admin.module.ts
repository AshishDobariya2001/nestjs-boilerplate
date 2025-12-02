import { Module } from '@nestjs/common';
import { RouterModule } from '@nestjs/core';
import { AdminAuthModule } from './auth/admin-auth.module';

@Module({
  imports: [
    AdminAuthModule,

    RouterModule.register([
      {
        path: 'admin',
        children: [AdminAuthModule],
      },
    ]),
  ],
})
export class AdminModule {}
