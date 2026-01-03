import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  // ✅ REGISTER
  async register(username: string, password: string, fullName?: string) {
    return this.usersService.create(username, password, fullName);
  }

  // ✅ VALIDATION LOGIN
  async validateUser(username: string, password: string) {
    const user = await this.usersService.findByUsername(username);

    if (!user) throw new UnauthorizedException('Utilisateur introuvable');

    const valid = await this.usersService.validatePassword(user, password);

    if (!valid) throw new UnauthorizedException('Mot de passe incorrect');

    return user;
  }

  // ✅ LOGIN → JWT
  async login(user: any) {
    const payload = { sub: user.id, username: user.username };

    return {
      access_token: this.jwtService.sign(payload),
      username: user.username,
      role: user.role,
    };
  }
}
