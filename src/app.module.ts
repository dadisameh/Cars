import { Module, MiddlewareConsumer } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { CarsModule } from './cars/cars.module';
import { UsersModule } from './users/users.module';
import { LoggerMiddleware } from './common/middleware/logger.middleware';

import { CarsGateway } from './sockets/cars.gateway';

@Module({
  imports: [AuthModule, UsersModule, CarsModule],
  providers: [CarsGateway],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*'); // applique le logger à toutes les routes
  }
}
