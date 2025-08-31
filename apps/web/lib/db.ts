import { prisma } from '@vibe/database';

// Re-export prisma client for use in the web app
export { prisma };
export const db = prisma;
