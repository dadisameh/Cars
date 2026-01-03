import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  // ✅ Créer un utilisateur
  async create(username: string, plainPassword: string, fullName?: string) {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(plainPassword, salt);

    return this.prisma.user.create({
      data: {
        username,
        password: hash,
        fullName,
      },
    });
  }

  // ✅ Trouver un user par username (Login)
  async findByUsername(username: string) {
    return this.prisma.user.findUnique({
      where: { username },
    });
  }

  // ✅ Trouver un user par ID (JWT)
  async findById(id: number) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  // ✅ Vérifier le mot de passe
  async validatePassword(user: any, plain: string): Promise<boolean> {
    return bcrypt.compare(plain, user.password);
  }
}
