import { CanActivate, ExecutionContext } from '@nestjs/common';

export class TypeGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    return req.body.type === 'electric';
  }
}

