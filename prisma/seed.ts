import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding started');

  const user = await prisma.user.create({
    data: {
      email: 'dev@local.test',
    },
  });

  console.log('Seed user created:', user);

  const users = await prisma.user.findMany();
  console.log('All users now in DB:', users);
}

main()
  .catch((e) => {
    console.error('SEED ERROR:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    console.log('DB disconnected');
  });
