const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const courses = [
  {
    title: 'React Avanzado',
    slug: 'react-avanzado',
    description: 'Patrones y arquitectura de aplicaciones React escalables.',
    price: 29,
  },
  {
    title: 'Express y APIs',
    slug: 'express-apis',
    description: 'Diseño seguro y robusto de servicios backend.',
    price: 29,
  },
  {
    title: 'PostgreSQL + Prisma',
    slug: 'postgres-prisma',
    description: 'Modelado de datos y consultas eficientes con Prisma.',
    price: 39,
  },
];

(async () => {
  for (const course of courses) {
    await prisma.course.upsert({
      where: { slug: course.slug },
      update: course,
      create: course,
    });
  }

  console.log('Seed completed');
  await prisma.$disconnect();
})().catch(async (error) => {
  console.error(error);
  await prisma.$disconnect();
  process.exit(1);
});
