import { IsNotEmpty, IsString, Matches, MinLength } from 'class-validator';

export class ChangePasswordDto {
  @IsNotEmpty({ message: 'Trenutna lozinka je obavezna' })
  @IsString({ message: 'Trenutna lozinka je obavezna' })
  currentPassword: string;

  @Matches(/(?=.*[A-Za-z])(?=.*\d)/, { message: 'Lozinka mora sadržavati barem jedno slovo i jedan broj' })
  @MinLength(8, { message: 'Lozinka mora imati barem 8 znakova' })
  @IsString({ message: 'Nova lozinka je obavezna' })
  newPassword: string;
}