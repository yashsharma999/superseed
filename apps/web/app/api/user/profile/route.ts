import { auth } from '@clerk/nextjs/server';
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const userProfileSchema = z.object({
  company: z.string().min(1, 'Company name is required'),
  industry: z.string().min(1, 'Industry is required'),
  businessSize: z.enum(['startup', 'small', 'medium', 'enterprise']),
});

export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userProfile = await db.userProfile.findUnique({
      where: { clerkId: userId },
      include: { preferences: true },
    });

    if (!userProfile) {
      return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
    }

    return NextResponse.json(userProfile);
  } catch (error) {
    console.error('Error fetching user profile:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = userProfileSchema.parse(body);

    // Check if profile already exists
    const existingProfile = await db.userProfile.findUnique({
      where: { clerkId: userId },
    });

    if (existingProfile) {
      return NextResponse.json(
        { error: 'Profile already exists' },
        { status: 409 }
      );
    }

    const userProfile = await db.userProfile.create({
      data: {
        clerkId: userId,
        ...validatedData,
        preferences: {
          create: {
            notifications: true,
            theme: 'light',
            language: 'en',
            timezone: 'UTC',
          },
        },
      },
      include: { preferences: true },
    });

    return NextResponse.json(userProfile, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.issues },
        { status: 400 }
      );
    }

    console.error('Error creating user profile:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = userProfileSchema.parse(body);

    const userProfile = await db.userProfile.update({
      where: { clerkId: userId },
      data: validatedData,
      include: { preferences: true },
    });

    return NextResponse.json(userProfile);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.issues },
        { status: 400 }
      );
    }

    console.error('Error updating user profile:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
