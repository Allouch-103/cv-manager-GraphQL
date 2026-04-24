import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? 'file:./dev.db',
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Seeding database...');

  // Create skills first
  const js = await prisma.skill.create({
    data: { designation: 'JavaScript' },
  });

  const ts = await prisma.skill.create({
    data: { designation: 'TypeScript' },
  });

  const nest = await prisma.skill.create({
    data: { designation: 'NestJS' },
  });

  const graphql = await prisma.skill.create({
    data: { designation: 'GraphQL' },
  });

  // Create users
  const alice = await prisma.user.create({
    data: {
      name: 'Alice',
      email: 'alice@gmail.com',
      role: 'ADMIN',
    },
  });

  const bob = await prisma.user.create({
    data: {
      name: 'Bob',
      email: 'bob@gmail.com',
      role: 'USER',
    },
  });

  // Create CVs with relations
  await prisma.cv.create({
    data: {
      name: 'FullStack Developer CV',
      age: 28,
      job: 'Freelancer',
      owner: { connect: { id: alice.id } },  // connect to Alice
      skills: {
        connect: [           // connect to skills
          { id: js.id },
          { id: ts.id },
          { id: nest.id },
        ],
      },
    },
  });

  await prisma.cv.create({
    data: {
      name: 'Backend Developer CV',
      age: 35,
      job: 'Senior Developer',
      owner: { connect: { id: bob.id } },
      skills: {
        connect: [
          { id: ts.id },
          { id: nest.id },
          { id: graphql.id },
        ],
      },
    },
  });

  console.log('✅ Database seeded successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });