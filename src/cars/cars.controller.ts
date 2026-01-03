import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  UseGuards,
  Req,
  Put,
} from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDto } from './dto/create-car.dto/create-car.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from 'src/common/decorators/roles.decorator';

@UseGuards(JwtAuthGuard)
@Controller('cars')
export class CarsController {
  constructor(private carsService: CarsService) {}

  // ✅ Créer une voiture (user connecté)
  @Post()
  create(@Body() dto: CreateCarDto, @Req() req: any) {
    return this.carsService.create(dto, req.user.sub);
  }

  // ✅ Voir mes voitures
  @Get()
  getMyCars(@Req() req: any) {
    console.log(req.user); 
    return this.carsService.findMyCars(req.user.sub);
  }

  // ✅ Supprimer ma voiture
  @Delete(':id')
  @Roles('ADMIN')
  delete(@Param('id') id: string, @Req() req: any) {
    return this.carsService.delete(+id, req.user.sub);
  }

  @Put(':id')
   update(@Param('id') id: string, @Body() dto: any, @Req() req: any) {
  return this.carsService.update(+id, dto, req.user.sub);
}


}
