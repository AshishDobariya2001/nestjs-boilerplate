import { ConfigOptions as CloudinaryConfigOptions } from 'cloudinary';

export default () =>
  ({
    appName: process.env.APP_NAME ?? 'MANA',
    version: process.env.APP_VERSION ?? '1.0.0',
    backendUrl: process.env.BACKEND_URL ?? 'http://localhost:3000',
    port: parseInt(process.env.PORT!, 10) || 3000,
    env: process.env.NODE_ENV! || 'development',
    database: {
      url: process.env.DATABASE_URL,
    },
    aws: {
      region: process.env.AWS_S3_REGION ?? '',
      accessKeyId: process.env.AWS_ACCESS_KEY ?? '',
      secretAccessKey: process.env.AWS_SECRET_KEY ?? '',
      s3Bucket: process.env.AWS_INPUT_BUCKET ?? '',
      cdnWebStatic: process.env.CDN_WEB_STATIC ?? '',
    },
    jwtSecret: process.env.JWT_SECRET_KEY ?? '',
    jwtExpiresIn: process.env.JWT_EXPIRATION ?? '1d',
    swagger: {
      enabled: process.env.SWAGGER_ENABLED === 'true',
      admin: {
        username: process.env.SWAGGER_ADMIN_USER ?? 'admin',
        password: process.env.SWAGGER_ADMIN_PASSWORD ?? 'mana@2025',
      },
      user: {
        username: process.env.SWAGGER_MOBILE_USER ?? 'user',
        password: process.env.SWAGGER_MOBILE_PASSWORD ?? 'mana',
      },
      coach: {
        username: process.env.SWAGGER_COACH_USER ?? 'coach@mana.com',
        password: process.env.SWAGGER_COACH_PASSWORD ?? 'coach@mana',
      },
    },
    edamam: {
      appId: process.env.EDAMAM_APP_ID,
      appKey: process.env.EDAMAM_APP_KEY,
      baseUrl: process.env.EDAMAM_BASE_URL,
    },
    geminiApiKey: process.env.GEMINI_API_KEY,
    cloudinary: {
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    } as CloudinaryConfigOptions,
    cloudinaryBucket: process.env.CLOUDINARY_BUCKET,
  }) as const;
