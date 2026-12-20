import { ConflictException, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { Prisma, Role } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
import { CreateOpgRequestDto } from './create-opg-request.dto';

@Injectable()
export class OpgRequestsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly users: UsersService,
  ) {}

  async submit(dto: CreateOpgRequestDto) {
    const email = dto.email.toLowerCase();

    // Provjera duplikata. Greške vraćamo po poljima, jer ih tako očekuje forma.
    const greske: Record<string, string> = {};
    if (await this.users.findByEmail(email)) {
      greske.email = 'Račun s ovom e-mail adresom već postoji.';
    }
    if (await this.prisma.opgRequest.findUnique({ where: { oib: dto.oib } })) {
      greske.oib = 'Zahtjev s ovim OIB-om već postoji.';
    }
    if (Object.keys(greske).length > 0) {
      throw new ConflictException({ greske });
    }

    const passwordHash = await bcrypt.hash(dto.lozinka, 10);

    try {
      // Jedan upis stvara i zahtjev i korisnika: ili uspije oboje, ili ništa.
      const request = await this.prisma.opgRequest.create({
        data: {
          name: dto.naziv,
          oib: dto.oib,
          address: dto.adresa,
          contact: dto.kontakt,
          description: dto.opis,
          user: {
            create: {
              firstName: dto.ime,
              lastName: dto.prezime,
              email,
              passwordHash,
              role: Role.CUSTOMER,
            },
          },
        },
      });
      return { id: request.id, name: request.name, status: request.status };
    } catch (err) {
      // Ako dvije osobe pošalju isto u istom trenutku, baza to ipak odbije.
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
        throw new ConflictException({ greske: {}, poruka: 'Račun s tim e-mailom ili OIB-om već postoji.' });
      }
      throw err;
    }
  }
}