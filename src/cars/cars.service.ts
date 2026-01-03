import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCarDto } from './dto/create-car.dto/create-car.dto';
import { CarsGateway } from 'src/sockets/cars.gateway';
import { Roles } from 'src/common/decorators/roles.decorator';

@Injectable()
export class CarsService {
  constructor(private prisma: PrismaService,  private gateway: CarsGateway) {}

   // ✔ Créer une voiture pour un user + notifier WebSocket
  async create(dto: CreateCarDto, userId: number) {
    const car = await this.prisma.car.create({
      data: {
        ...dto,
        userId,
      },
    });

    // 🔥 Notifier tous les clients instantanément
    this.gateway.notifyNewCar(car);

    return car;
  }

  // ✅ Voir SES voitures uniquement
  findMyCars(userId: number) {
    return this.prisma.car.findMany({
      where: { userId },
    });
  }

  // ✅ Supprimer SA voiture uniquement
  @Roles('ADMIN')
  delete(id: number, userId: number) {
    return this.prisma.car.deleteMany({
      where: {
        id,
        userId,
      },
    });
  }
  async createNotif(data: any) {
  const car = await this.prisma.car.create({ data });
  this.gateway.notifyNewCar(car);
  return car;
}

async update(id: number, dto: any, userId: number) {
  const result = await this.prisma.car.updateMany({
    where: { id, userId },
    data: dto,
  });

  if (result.count === 0) {
    throw new NotFoundException("Vous ne pouvez modifier que vos propres voitures.");
  }

  return { message: "Voiture mise à jour" };
}
}
