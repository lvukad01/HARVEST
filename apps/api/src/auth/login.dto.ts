import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

const trim = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value);

export class LoginDto {
  @IsEmail({}, { message: 'Email nije ispravan' })
  @Transform(trim)
  email: string;

  @IsString({ message: 'Lozinka je obavezna' })
  @IsNotEmpty({ message: 'Lozinka je obavezna' })
  password: string;
}
