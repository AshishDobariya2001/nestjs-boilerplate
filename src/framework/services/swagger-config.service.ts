import { Injectable, INestApplication, Logger } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import * as basicAuth from 'express-basic-auth';
import { apiReference } from '@scalar/nestjs-api-reference';
import { AdminModule } from '@/modules/admin/admin.module';
import helmet from 'helmet';
import { SharedModule } from '../comman/shared/shared.module';
import { AuthModule } from '@/modules/auth/auth.module';

@Injectable()
export class SwaggerConfigService {
  private readonly logger = new Logger(SwaggerConfigService.name);

  setupSwagger(app: INestApplication, configService: ConfigService) {
    const isEnabled = configService.get<boolean>('swagger.enabled');
    if (!isEnabled) return;

    const backendUrl =
      configService.get<string>('backendUrl', { infer: true }) ?? '/';

    // --- Admin Swagger
    const adminUser =
      configService.get<string>('swagger.admin.username') ?? 'admin';
    const adminPass =
      configService.get<string>('swagger.admin.password') ?? 'admin@Shuru';

    const superAdminConfig = new DocumentBuilder()
      .setTitle('Shuru Super Admin API Development')
      .setDescription('API for Super Admin (Versions v1)')
      .setVersion('1.0.0')
      .setContact('Admin Shuru', '', 'admin@Shuru.com')
      .addBearerAuth({
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      })
      .addServer(`${backendUrl}`)
      .build();

    const adminDoc = SwaggerModule.createDocument(app, superAdminConfig, {
      operationIdFactory: (controllerKey, methodKey) =>
        `${controllerKey}_${methodKey}`,
      include: [AdminModule, SharedModule],
      deepScanRoutes: true,
    });

    app.use(
      '/docs/admin',
      basicAuth({
        challenge: true,
        users: { [adminUser]: adminPass },
      }),
      helmet({
        contentSecurityPolicy: {
          useDefaults: true,
          directives: {
            'script-src': [
              "'self'",
              "'wasm-unsafe-eval'",
              'https://cdn.jsdelivr.net',
            ],
            'style-src': [
              "'self'",
              'https://cdn.jsdelivr.net',
              "'unsafe-inline'",
            ],
          },
        },
      }),
      apiReference({
        theme: 'default',
        darkMode: true,
        content: adminDoc,
        persistAuth: true,
      }),
    );

    SwaggerModule.setup('/docs/admin', app, adminDoc, {
      jsonDocumentUrl: '/docs/admin-json',
    });

    this.logger.log(`📘 Swagger Admin available at /docs/admin`);

    // --- Mobile Swagger
    const user = configService.get<string>('swagger.user.username') ?? 'admin';
    const pass =
      configService.get<string>('swagger.user.password') ?? 'admin@Shuru';

    const webMobileConfig = new DocumentBuilder()
      .setTitle('Shuru Web & Mobile API Development')
      .setDescription('API for Web & Mobile (Versions v1)')
      .setVersion('1.0.0')
      .setContact('Admin Shuru', '', 'admin@Shuru.com')
      .addBearerAuth({
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      })
      .addGlobalParameters({
        name: 'x-timezone',
        in: 'header',
        description: 'Client timezone (e.g. Asia/Kolkata)',
        required: false,
        schema: {
          type: 'string',
        },
      })
      .addServer(`${backendUrl}`) // ✅ Base path for mobile APIs
      .build();

    const webMobileDoc = SwaggerModule.createDocument(app, webMobileConfig, {
      operationIdFactory: (controllerKey, methodKey) =>
        `${controllerKey}_${methodKey}`,
      include: [AuthModule, SharedModule],
      deepScanRoutes: true,
    });

    app.use(
      '/docs/web-mobile',
      basicAuth({
        challenge: true,
        users: { [user]: pass },
      }),
      helmet({
        contentSecurityPolicy: {
          useDefaults: true,
          directives: {
            'script-src': [
              "'self'",
              "'wasm-unsafe-eval'",
              'https://cdn.jsdelivr.net',
            ],
            'style-src': [
              "'self'",
              'https://cdn.jsdelivr.net',
              "'unsafe-inline'",
            ],
          },
        },
      }),
      apiReference({
        theme: 'default',
        darkMode: true,
        content: webMobileDoc,
        persistAuth: true,
      }),
    );

    SwaggerModule.setup('/docs/web-mobile', app, webMobileDoc, {
      jsonDocumentUrl: '/docs/web-mobile-json',
    });

    this.logger.log(`📗 Swagger Web & Mobile available at /docs/web-mobile`);
  }
}
