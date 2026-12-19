import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString, Matches, MaxLength, MinLength } from 'class-validator';

const trim = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value);

export class RegisterDto {
  @MaxLength(50, { message: 'Ime može imati najviše 50 znakova' })
  @IsNotEmpty({ message: 'Ime je obavezno' })
  @IsString({ message: 'Ime je obavezno' })
  @Transform(trim)
  firstName: string;

  @MaxLength(50, { message: 'Prezime može imati najviše 50 znakova' })
  @IsNotEmpty({ message: 'Prezime je obavezno' })
  @IsString({ message: 'Prezime je obavezno' })
  @Transform(trim)
  lastName: string;

  @IsEmail({}, { message: 'Email nije ispravan' })
  @Transform(trim)
  email: string;

  @Matches(/(?=.*[A-Za-z])(?=.*\d)/, { message: 'Lozinka mora sadržavati barem jedno slovo i jedan broj' })
  @MinLength(8, { message: 'Lozinka mora imati barem 8 znakova' })
  @IsString({ message: 'Lozinka je obavezna' })
  password: string;
}
