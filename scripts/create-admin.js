#!/usr/bin/env node

/**
 * Quick script to create an admin user
 * Run with: node scripts/create-admin.js
 */

const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

// Load .env file
require('dotenv/config');

async function createAdmin() {
  // Initialize Prisma Client same way as the app does
  const prisma = new PrismaClient({
    log: ['error'],
  });

  try {
    const email = process.env.ADMIN_EMAIL || 'admin@example.com';
    const password = process.env.ADMIN_PASSWORD || 'admin123';

    console.log('\n🔧 Creating admin user...\n');

    // Check if user already exists
    const existing = await prisma.user.findUnique({ where: { email } });

    if (existing) {
      console.log(`⚠️  Admin user already exists: ${email}\n`);
      process.exit(0);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name: 'Admin User',
        role: 'admin',
      },
    });

    console.log('✅ Admin user created successfully!\n');
    console.log(`   Email: ${email}`);
    console.log(`   Password: ${password}\n`);
    console.log('🌐 Login at: http://localhost:3000/admin/login\n');
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

createAdmin();
