import { IsString, IsInt, Min, IsEnum } from 'class-validator';

export enum CarType {
  ELECTRIC = 'electric',
  DIESEL = 'diesel',
  ESSENCE = 'essence',
}

export class CreateCarDto {
  @IsString()
  brand: string;

  @IsString()
  model: string;

  @IsInt()
  @Min(1990)
  year: number;

  @IsEnum(CarType)
  type: CarType;
}
