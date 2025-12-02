import { User } from '@/database/entities';
import { IUserProfile } from '@/framework/interfaces/user.interface';
import { DefaultStatus } from '../constants/app.constant';

export const toUserDto = (user: User): IUserProfile => {
  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    mobileNumber: user?.mobileNumber,
    countryCode: user?.countryCode,
    status: user?.status as DefaultStatus,
    role: user?.role,
    profilePicture: user?.profilePicture,
    createdAt: user?.createdAt,
  };
};
