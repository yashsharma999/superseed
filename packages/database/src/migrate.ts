#!/usr/bin/env tsx

import { execSync } from 'child_process';

/**
 * Database migration utility
 * This script helps set up the database for development
 */

async function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  try {
    switch (command) {
      case 'init':
        console.log('🚀 Initializing database...');
        execSync('pnpm db:generate', { stdio: 'inherit' });
        execSync('pnpm db:push', { stdio: 'inherit' });
        console.log('✅ Database initialized!');
        break;

      case 'reset':
        console.log('🔄 Resetting database...');
        execSync('pnpm db:reset --force', { stdio: 'inherit' });
        console.log('✅ Database reset!');
        break;

      case 'seed':
        console.log('🌱 Seeding database...');
        execSync('pnpm db:seed', { stdio: 'inherit' });
        console.log('✅ Database seeded!');
        break;

      case 'setup':
        console.log('🛠️  Setting up database from scratch...');
        execSync('pnpm db:generate', { stdio: 'inherit' });
        execSync('pnpm db:push', { stdio: 'inherit' });
        execSync('pnpm db:seed', { stdio: 'inherit' });
        console.log('✅ Database setup complete!');
        break;

      default:
        console.log(`
Usage: tsx migrate.ts <command>

Commands:
  init    - Generate client and push schema to database
  reset   - Reset database (destructive)
  seed    - Seed database with sample data
  setup   - Complete setup (init + seed)

Examples:
  tsx migrate.ts setup
  tsx migrate.ts seed
        `);
    }
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
}

main();
