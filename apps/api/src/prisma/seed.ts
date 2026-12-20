import 'dotenv/config';
import { randomUUID } from 'node:crypto';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcryptjs';
import { PrismaClient } from '../generated/prisma/client';
import { SEED_OPGS } from './seed-data';

async function seed() {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Testni podaci se ne smiju dodavati u produkciju');
  }

  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
  try {
    for (const { products, ...opg } of SEED_OPGS) {
      if (await prisma.opgRequest.findUnique({ where: { oib: opg.oib } })) {
        console.log(`${opg.name}: već postoji, preskačem`);
        continue;
      }

      await prisma.opgRequest.create({
        data: {
          ...opg,
          user: {
            create: {
              firstName: 'Testni',
              lastName: 'Vlasnik',
              email: opg.contact,
              passwordHash: await bcrypt.hash(randomUUID(), 10),
            },
          },
          products: { create: products },
        },
      });
      console.log(`${opg.name}: dodano proizvoda: ${products.length}`);
    }
  } finally {
    await prisma.$disconnect();
  }
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
