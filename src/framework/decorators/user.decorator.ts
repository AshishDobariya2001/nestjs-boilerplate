import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const UserContext = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<{
      user?: Record<string, unknown>;
      headers: Record<string, string>;
    }>();

    const timezone = request.headers['x-timezone'];
    return {
      ...request.user,
      timezone: timezone ?? null,
    };
  },
);
