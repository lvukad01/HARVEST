import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsOptional, IsString, Matches, MaxLength, MinLength } from 'class-validator';

const trim = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value);

export class CreateOpgRequestDto {
  @MaxLength(50, { message: 'Ime može imati najviše 50 znakova' })
  @IsNotEmpty({ message: 'Ime je obavezno' })
  @IsString({ message: 'Ime je obavezno' })
  @Transform(trim)
  ime: string;

  @MaxLength(50, { message: 'Prezime može imati najviše 50 znakova' })
  @IsNotEmpty({ message: 'Prezime je obavezno' })
  @IsString({ message: 'Prezime je obavezno' })
  @Transform(trim)
  prezime: string;

  @IsEmail({}, { message: 'Email nije ispravan' })
  @Transform(trim)
  email: string;

  @Matches(/(?=.*[A-Za-z])(?=.*\d)/, { message: 'Lozinka mora sadržavati barem jedno slovo i jedan broj' })
  @MinLength(8, { message: 'Lozinka mora imati barem 8 znakova' })
  @IsString({ message: 'Lozinka je obavezna' })
  lozinka: string;

  @MaxLength(100, { message: 'Naziv može imati najviše 100 znakova' })
  @IsNotEmpty({ message: 'Naziv OPG-a je obavezan' })
  @IsString({ message: 'Naziv OPG-a je obavezan' })
  @Transform(trim)
  naziv: string;

  @Matches(/^\d{11}$/, { message: 'OIB mora imati točno 11 znamenki' })
  @Transform(trim)
  oib: string;

  @MaxLength(200, { message: 'Adresa može imati najviše 200 znakova' })
  @IsNotEmpty({ message: 'Adresa je obavezna' })
  @IsString({ message: 'Adresa je obavezna' })
  @Transform(trim)
  adresa: string;

  @MaxLength(100, { message: 'Kontakt može imati najviše 100 znakova' })
  @IsNotEmpty({ message: 'Kontakt je obavezan' })
  @IsString({ message: 'Kontakt je obavezan' })
  @Transform(trim)
  kontakt: string;

  @IsOptional()
  @MaxLength(1000, { message: 'Opis može imati najviše 1000 znakova' })
  @IsString({ message: 'Opis mora biti tekst' })
  @Transform(trim)
  opis?: string;
}