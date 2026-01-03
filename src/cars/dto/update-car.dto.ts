import { PartialType } from '@nestjs/mapped-types';
import { CreateCarDto } from './create-car.dto/create-car.dto';

export class UpdateCarDto extends PartialType(CreateCarDto) {}
