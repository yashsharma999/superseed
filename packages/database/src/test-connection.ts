#!/usr/bin/env tsx

import { prisma } from './index';

/**
 * Test database connection
 * This script verifies that the database connection is working
 */

async function testConnection() {
  try {
    console.log('🔍 Testing database connection...');

    // Test basic connection
    await prisma.$connect();
    console.log('✅ Database connection successful!');

    // Test a simple query
    const userCount = await prisma.userProfile.count();
    console.log(`📊 Found ${userCount} user profiles in database`);

    const strategyCount = await prisma.marketingStrategy.count();
    console.log(`📊 Found ${strategyCount} marketing strategies in database`);

    const campaignCount = await prisma.campaign.count();
    console.log(`📊 Found ${campaignCount} campaigns in database`);

    const contentCount = await prisma.content.count();
    console.log(`📊 Found ${contentCount} content items in database`);

    console.log('✅ Database test completed successfully!');
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

testConnection();
