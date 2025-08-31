# Vibe Marketing Site

A comprehensive marketing strategy and campaign management platform built with Next.js and Turborepo.

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm 8+

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build all packages
pnpm build

# Run linting
pnpm lint

# Run type checking
pnpm type-check

# Database setup (requires PostgreSQL)
pnpm db:setup
```

### Database Setup

1. **Install PostgreSQL** locally or use a cloud service
2. **Create a database** named `vibe_marketing_dev`
3. **Copy environment variables**:
   ```bash
   cp apps/web/.env.example apps/web/.env.local
   ```
4. **Update DATABASE_URL** in `apps/web/.env.local`:
   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/vibe_marketing_dev"
   ```
5. **Set up the database**:
   ```bash
   pnpm db:setup
   ```

This will generate the Prisma client, push the schema to your database, and seed it with sample data.

## Project Structure

```
vibe-marketing-site/
├── apps/
│   └── web/                    # Next.js application
├── packages/
│   ├── database/               # Prisma database package
│   ├── types/                  # Shared TypeScript types
│   └── config/                 # Shared configurations
├── turbo.json                  # Turborepo configuration
└── package.json               # Root package.json with workspaces
```

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Monorepo**: Turborepo
- **Package Manager**: pnpm
- **Styling**: Tailwind CSS (to be configured)
- **Authentication**: Clerk (to be configured)
- **Database**: Prisma + PostgreSQL

## Development

This is a Turborepo monorepo with the following packages:

- `@vibe/web`: Next.js application
- `@vibe/database`: Prisma database package with schema and utilities
- `@vibe/types`: Shared TypeScript types
- `@vibe/config`: Shared configurations (ESLint, TypeScript, etc.)

Each package has its own `package.json` and can be developed independently while sharing common dependencies and configurations.
