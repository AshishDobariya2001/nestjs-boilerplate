import { DefaultStatus } from '../constants/app.constant';

export interface IJwtPayload {
  id: string;
  role: string;
  status?: string;
}

export interface IUserProfile {
  id: string;
  email: string;
  countryCode: string;
  mobileNumber: string;
  profilePicture: string;
  role: string;
  firstName: string;
  lastName: string;
  status?: DefaultStatus;
  createdAt: Date;
  token?: string;
  isEmailVerified?: boolean;
  isMobileVerified?: boolean;
  isProfileCompleted?: boolean;
  timezone?: string;
}
