import { Transform, Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';

const trim = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value);

export class ListProductsDto {
  @Max(100000, { message: 'Stranica je prevelika' })
  @Min(1, { message: 'Stranica mora biti najmanje 1' })
  @IsInt({ message: 'Stranica mora biti cijeli broj' })
  @Type(() => Number)
  stranica: number = 1;

  @Max(100, { message: 'Veličina stranice može biti najviše 100' })
  @Min(1, { message: 'Veličina stranice mora biti najmanje 1' })
  @IsInt({ message: 'Veličina stranice mora biti cijeli broj' })
  @Type(() => Number)
  velicina: number = 12;

  @IsOptional()
  @MaxLength(100, { message: 'Pojam može imati najviše 100 znakova' })
  @IsString({ message: 'Pojam mora biti tekst' })
  @Transform(trim)
  pojam?: string;

  @IsOptional()
  @MaxLength(100, { message: 'Kategorija može imati najviše 100 znakova' })
  @IsString({ message: 'Kategorija mora biti tekst' })
  @Transform(trim)
  kategorija?: string;

  @IsOptional()
  @MaxLength(100, { message: 'Mjesto može imati najviše 100 znakova' })
  @IsString({ message: 'Mjesto mora biti tekst' })
  @Transform(trim)
  mjesto?: string;
}
