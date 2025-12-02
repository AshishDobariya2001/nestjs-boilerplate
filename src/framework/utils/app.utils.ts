import axios from 'axios';
import { compare, genSaltSync, hash } from 'bcryptjs';

export const generateCloudFrontUrl = (filePath: string): string => {
  if (filePath) {
    return `${process.env.CDN_WEB_STATIC}/${filePath}`;
  }
  return '';
};

export const comparePasswords = async (
  userPassword: string,
  currentPassword: string,
) => {
  return await compare(userPassword, currentPassword);
};

export const generateHash = async (pin: string) => {
  return await hash(pin, genSaltSync(8));
};
export const generateOtp = (): string => {
  const env = process.env.NODE_ENV ?? '';
  if (['development', 'uat', 'test', 'local', 'qa'].includes(env)) {
    return '666666';
  }
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const downloadImage = async (
  imageUrl: string,
): Promise<Buffer | null> => {
  const response = await axios.get(imageUrl, {
    responseType: 'arraybuffer',
    timeout: 30000,
  });

  return Buffer.from(response.data);
};
export const getImageExtension = (imageUrl: string): string => {
  try {
    const ext = new URL(imageUrl).pathname.split('.').pop()?.toLowerCase();
    return ['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(ext!) ? ext! : 'jpg';
  } catch {
    return 'jpg';
  }
};
