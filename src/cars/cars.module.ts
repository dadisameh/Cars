import { Module } from '@nestjs/common';
import { CarsController } from './cars.controller';
import { CarsService } from './cars.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PrismaService } from 'src/prisma/prisma.service';
import { CarsGateway } from 'src/sockets/cars.gateway';

@Module({
  imports: [PrismaModule],
  controllers: [CarsController],
  providers: [CarsService,
    PrismaService,
    CarsGateway]
})
export class CarsModule {}
