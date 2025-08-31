import { auth, clerkClient } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const { userId } = await auth();

    console.log('Auth userId:', userId);

    if (!userId) {
      return NextResponse.json({
        error: 'No user ID found',
        authenticated: false,
      });
    }

    // Try to get user from Clerk
    const client = await clerkClient();
    const user = await client.users.getUser(userId);

    return NextResponse.json({
      authenticated: true,
      userId,
      userEmail: user.emailAddresses[0]?.emailAddress,
      userCreatedAt: user.createdAt,
      environment: process.env.NODE_ENV,
      clerkPublishableKey:
        process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.substring(0, 20) + '...',
    });
  } catch (error) {
    console.error('Debug Clerk error:', error);
    return NextResponse.json({
      error: error instanceof Error ? error.message : 'Unknown error',
      authenticated: false,
    });
  }
}
