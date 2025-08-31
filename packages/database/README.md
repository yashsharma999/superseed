# @vibe/database

Database package for the Vibe Marketing Site using Prisma ORM with PostgreSQL.

## Setup

1. **Install dependencies:**

   ```bash
   pnpm install
   ```

2. **Set up environment variables:**
   Copy `.env.example` to `.env` in the web app and configure:

   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/vibe_marketing_dev"
   ```

3. **Set up PostgreSQL database:**

   - Install PostgreSQL locally or use a cloud service
   - Create a database named `vibe_marketing_dev`
   - Update the DATABASE_URL with your credentials

4. **Generate Prisma client:**

   ```bash
   pnpm db:generate
   ```

5. **Push schema to database:**

   ```bash
   pnpm db:push
   ```

6. **Seed the database with sample data:**
   ```bash
   pnpm db:seed
   ```

## Available Scripts

- `pnpm db:generate` - Generate Prisma client
- `pnpm db:push` - Push schema changes to database (development)
- `pnpm db:migrate` - Create and run migrations (production)
- `pnpm db:reset` - Reset database and run migrations
- `pnpm db:seed` - Seed database with sample data
- `pnpm db:studio` - Open Prisma Studio for database inspection

## Schema Overview

The database includes the following main entities:

- **UserProfile** - Extended user data (Clerk handles core auth)
- **UserPreferences** - User settings and preferences
- **MarketingStrategy** - Marketing strategies with goals and tactics
- **Goal** - Strategy goals with targets and deadlines
- **Tactic** - Marketing tactics with channels and budgets
- **Campaign** - Marketing campaigns with metrics
- **CampaignMetrics** - Performance metrics for campaigns
- **Content** - Marketing content with metadata
- **ContentPerformance** - Performance metrics for content

## Usage in Web App

```typescript
import { prisma } from '@vibe/database';

// Example: Get user strategies
const strategies = await prisma.marketingStrategy.findMany({
  where: { userId: 'user_id' },
  include: {
    goals: true,
    tactics: true,
    campaigns: true,
  },
});
```

## Development

The seed file creates sample data for development including:

- 2 sample user profiles
- 2 marketing strategies with goals and tactics
- 2 campaigns with metrics
- 3 content items with performance data

This provides a realistic dataset for testing and development.
