# Project Structure

## Monorepo Organization

```
vibe-marketing-site/
├── apps/
│   └── web/                    # Next.js application (@vibe/web)
├── packages/
│   ├── types/                  # Shared TypeScript types (@vibe/types)
│   └── config/                 # Shared configurations (@vibe/config)
├── .kiro/                      # Kiro AI assistant configuration
├── turbo.json                  # Turborepo configuration
└── package.json               # Root workspace configuration
```

## Package Naming Convention

- Apps: `@vibe/[app-name]` (e.g., `@vibe/web`)
- Packages: `@vibe/[package-name]` (e.g., `@vibe/types`, `@vibe/config`)

## Apps Structure

### `/apps/web` - Next.js Application

- Uses App Router architecture
- TypeScript with strict mode
- Imports shared types from `@vibe/types`
- Uses shared configs from `@vibe/config`

## Packages Structure

### `/packages/types` - Shared Type Definitions

Core domain types organized by feature:

- `user.ts` - User profiles, organizations, preferences
- `strategy.ts` - Marketing strategies, goals, tactics, budgets
- `campaign.ts` - Campaigns, metrics, status tracking
- `content.ts` - Content management, metadata, performance
- `index.ts` - Barrel exports for all types

### `/packages/config` - Shared Configurations

- `eslint/` - ESLint configurations (base, library, Next.js)
- `typescript/` - TypeScript configurations (base, Next.js)

## File Organization Principles

- Feature-based organization within domain boundaries
- Barrel exports (`index.ts`) for clean imports
- Shared types centralized in dedicated package
- Configuration reuse across all packages
- Clear separation between apps and reusable packages

## Import Conventions

- Use workspace protocol: `"@vibe/types": "workspace:*"`
- Barrel imports: `import { Campaign, Strategy } from '@vibe/types'`
- Relative imports within same package only
