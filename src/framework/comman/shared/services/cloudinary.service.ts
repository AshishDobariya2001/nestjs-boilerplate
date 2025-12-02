import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  v2 as cloudinary,
  ConfigOptions,
  VideoTransformationOptions,
} from 'cloudinary';

@Injectable()
export class CloudinaryService {
  private static initialized = false;

  private static defaultVideoOptions: VideoTransformationOptions = {
    resource_type: 'video',
    transformation: [{ streaming_profile: 'auto' }],
    format: 'm3u8',
  };

  constructor(private readonly config: ConfigService) {
    // Run only once
    if (!CloudinaryService.initialized) {
      cloudinary.config(this.config.get<ConfigOptions>('cloudinary'));
      CloudinaryService.initialized = true;
    }
  }

  getURL(publicId: string, options?: VideoTransformationOptions) {
    return cloudinary.url(publicId, options);
  }

  // --------- STATIC METHODS ---------
  static getURL(publicId: string, options?: VideoTransformationOptions) {
    return cloudinary.url(publicId, options);
  }

  static generateVideoUrl(
    publicId: string,
    options?: VideoTransformationOptions,
  ) {
    return cloudinary.url(`${process.env.CLOUDINARY_BUCKET}/${publicId}`, {
      ...this.defaultVideoOptions,
      ...options,
    });
  }
}
