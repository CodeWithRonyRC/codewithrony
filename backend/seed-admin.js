const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

(async () => {
  const admin = {
    email: 'admin@codewithrony.com',
    name: 'Admin',
    password: 'Admin12345!',
    role: 'admin',
  };

  const existing = await prisma.user.findUnique({ where: { email: admin.email } });
  if (!existing) {
    const hashedPassword = await bcrypt.hash(admin.password, 10);
    await prisma.user.create({
      data: {
        email: admin.email,
        name: admin.name,
        password: hashedPassword,
        role: admin.role,
      },
    });
  }

  console.log('Admin seeded');
  await prisma.$disconnect();
})().catch(async (error) => {
  console.error(error);
  await prisma.$disconnect();
  process.exit(1);
});
