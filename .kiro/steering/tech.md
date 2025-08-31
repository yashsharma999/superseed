# Technology Stack

## Core Technologies

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript (strict mode enabled)
- **Monorepo**: Turborepo for build orchestration
- **Package Manager**: pnpm (v8.15.0+)
- **Node.js**: Version 18+

## Planned Integrations

- **Styling**: Tailwind CSS
- **Authentication**: Clerk
- **Database**: Prisma + PostgreSQL

## Build System

This project uses Turborepo for efficient monorepo management with the following pipeline:

### Common Commands

```bash
# Development
pnpm dev              # Start all development servers
pnpm build            # Build all packages and apps
pnpm lint             # Run ESLint across all packages
pnpm type-check       # Run TypeScript type checking
pnpm test             # Run tests (when configured)
pnpm clean            # Clean build artifacts

# Package-specific commands
pnpm --filter @vibe/web dev    # Run only web app
pnpm --filter @vibe/types build # Build only types package
```

## Code Quality Standards

- **ESLint**: Extends recommended TypeScript rules with Prettier integration
- **TypeScript**: Strict mode with ES2022 target
- **Unused variables**: Prefixed with underscore are allowed
- **Any types**: Discouraged (warning level)

## Package Structure

- Shared configurations in `@vibe/config`
- Shared types in `@vibe/types`
- Main application in `@vibe/web`
- Workspace dependencies using `workspace:*` protocol
