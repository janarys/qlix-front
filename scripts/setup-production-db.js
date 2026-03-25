#!/usr/bin/env node

/**
 * Production Database Setup Script
 * 
 * This script helps set up the production database with sample data
 * Usage: node scripts/setup-production-db.js <DATABASE_URL>
 */

const { execSync } = require('child_process');
const crypto = require('crypto');

function generateJWTSecret() {
    return crypto.randomBytes(32).toString('hex');
}

function main() {
    const databaseUrl = process.argv[2];

    if (!databaseUrl) {
        console.log('❌ Please provide DATABASE_URL');
        console.log('Usage: node scripts/setup-production-db.js <DATABASE_URL>');
        console.log('');
        console.log('Example:');
        console.log('node scripts/setup-production-db.js "postgresql://user:pass@host:5432/db"');
        process.exit(1);
    }

    console.log('🚀 Setting up production database...');
    console.log('📊 Database URL:', databaseUrl.replace(/:[^:@]+@/, ':***@')); // Hide password

    try {
        // Set environment variable
        process.env.DATABASE_URL = databaseUrl;

        console.log('📋 Step 1: Pushing database schema...');
        execSync('npx prisma db push', { stdio: 'inherit' });

        console.log('🌱 Step 2: Seeding database with sample data...');
        execSync('npx tsx prisma/seed.ts', { stdio: 'inherit' });

        console.log('✅ Database setup completed successfully!');
        console.log('');
        console.log('📝 Next steps:');
        console.log('1. Add these environment variables to Vercel:');
        console.log(`   DATABASE_URL = ${databaseUrl}`);
        console.log(`   JWT_SECRET = ${generateJWTSecret()}`);
        console.log('   NEXT_PUBLIC_API_URL = https://mmo-front-arxu.vercel.app/api/');
        console.log('   NEXT_PUBLIC_BASE_URL = https://mmo-front-arxu.vercel.app');
        console.log('   NODE_ENV = production');
        console.log('');
        console.log('2. Redeploy your Vercel app:');
        console.log('   vercel --prod');
        console.log('');
        console.log('🧪 Test your deployment:');
        console.log('   - API: https://mmo-front-arxu.vercel.app/api/v1/category/roots');
        console.log('   - Frontend: https://mmo-front-arxu.vercel.app');

    } catch (error) {
        console.error('❌ Error setting up database:', error.message);
        process.exit(1);
    }
}

main();
