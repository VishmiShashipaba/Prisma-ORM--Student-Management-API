
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  await prisma.student.createMany({
    data: [
      {
        name: 'Kamal Perera',
        email: 'kamal@gmail.com',
        course: 'HNDIT'
      },
      {
        name: 'Nimal Silva',
        email: 'nimal@gmail.com',
        course: 'HNDIT'
      },
      {
        name: 'Saman Kumara',
        email: 'saman@gmail.com',
        course: 'HNDIT'
      }
    ],
    skipDuplicates: true
  });

  console.log('Sample students added successfully!');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
