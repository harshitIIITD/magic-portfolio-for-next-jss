// Quick script to create admin user - run with: node scripts/create-admin-simple.js
require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

async function createAdmin() {
  // Create Prisma client same way as app does
  const prisma = new PrismaClient({
    log: ['error'],
  });

  try {
    const email = process.env.ADMIN_EMAIL || 'admin@example.com';
    const password = process.env.ADMIN_PASSWORD || 'admin123';

    console.log('\n🔧 Creating admin user...\n');

    // Check if user exists
    const existing = await prisma.user.findUnique({ where: { email } });

    if (existing) {
      console.log(`⚠️  User already exists: ${email}`);
      console.log(`   If you forgot the password, delete this user first.\n`);
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hashSync(password, 10);

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name: 'Admin User',
        role: 'admin',
      },
    });

    console.log('✅ Admin user created successfully!\n');
    console.log(`   Email:    ${email}`);
    console.log(`   Password: ${password}\n`);
    console.log('🌐 Login at: http://localhost:3000/admin/login\n');
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.message.includes('DATABASE_URL')) {
      console.log('\n💡 Make sure your .env file has DATABASE_URL set\n');
    }
  } finally {
    await prisma.$disconnect();
  }
}

createAdmin();
