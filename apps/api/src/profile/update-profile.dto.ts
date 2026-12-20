import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength, ValidateIf } from 'class-validator';

const trim = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value);

export class UpdateProfileDto {
  @ValidateIf((_, value) => value !== undefined)
  @MaxLength(50, { message: 'Ime može imati najviše 50 znakova' })
  @IsNotEmpty({ message: 'Ime ne smije biti prazno' })
  @IsString({ message: 'Ime mora biti tekst' })
  @Transform(trim)
  firstName?: string;

  @ValidateIf((_, value) => value !== undefined)
  @MaxLength(50, { message: 'Prezime može imati najviše 50 znakova' })
  @IsNotEmpty({ message: 'Prezime ne smije biti prazno' })
  @IsString({ message: 'Prezime mora biti tekst' })
  @Transform(trim)
  lastName?: string;
}