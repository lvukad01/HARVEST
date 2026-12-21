import { Injectable } from '@nestjs/common';
import { OpgRequestStatus, Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ListProductsDto } from './list-products.dto';

type ProductWithOpg = Prisma.ProductGetPayload<{ include: { opg: true } }>;

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async list({ stranica, velicina, pojam, kategorija, mjesto }: ListProductsDto) {
    const where: Prisma.ProductWhereInput = {
      opg: {
        status: OpgRequestStatus.APPROVED,
        ...(mjesto && { address: { endsWith: `, ${mjesto}`, mode: 'insensitive' } }),
      },
      ...(pojam && { name: { contains: pojam, mode: 'insensitive' } }),
      ...(kategorija && { category: kategorija }),
    };

    const [products, ukupno] = await this.prisma.$transaction([
      this.prisma.product.findMany({
        where,
        include: { opg: true },
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        skip: (stranica - 1) * velicina,
        take: velicina,
      }),
      this.prisma.product.count({ where }),
    ]);

    return { podaci: products.map((product) => this.toPublic(product)), ukupno, stranica, velicina };
  }

  async filters() {
    const products = await this.prisma.product.findMany({
      where: { opg: { status: OpgRequestStatus.APPROVED } },
      select: { category: true, opg: { select: { address: true } } },
    });

    const sorted = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b, 'hr'));
    return {
      kategorije: sorted(products.map((product) => product.category)),
      mjesta: sorted(products.map((product) => this.placeFromAddress(product.opg.address))),
    };
  }

  private placeFromAddress(address: string) {
    return address.split(',').at(-1)!.trim();
  }

  private toPublic(product: ProductWithOpg) {
    const { opg } = product;
    return {
      id: product.id,
      naziv: product.name,
      opis: product.description,
      kategorija: product.category,
      fotografija: product.imageUrl,
      cijena: product.price.toNumber(),
      mjernaJedinica: product.unit,
      raspolozivaKolicina: product.availableQuantity.toNumber(),
      opg: {
        id: opg.id,
        naziv: opg.name,
        mjesto: this.placeFromAddress(opg.address),
        opis: opg.description ?? '',
        kontakt: opg.contact,
      },
    };
  }
}
