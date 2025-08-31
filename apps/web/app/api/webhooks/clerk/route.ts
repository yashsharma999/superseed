import { headers } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { Webhook } from 'svix';
import { db } from '@/lib/db';

const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;

export async function POST(request: NextRequest) {
  if (!webhookSecret) {
    throw new Error(
      'Please add CLERK_WEBHOOK_SECRET from Clerk Dashboard to .env or .env.local'
    );
  }

  // Get the headers
  const headerPayload = headers();
  const svix_id = headerPayload.get('svix-id');
  const svix_timestamp = headerPayload.get('svix-timestamp');
  const svix_signature = headerPayload.get('svix-signature');

  // If there are no headers, error out
  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Error occured -- no svix headers', {
      status: 400,
    });
  }

  // Get the body
  const payload = await request.json();
  const body = JSON.stringify(payload);

  // Create a new Svix instance with your secret.
  const wh = new Webhook(webhookSecret);

  let evt: any;

  // Verify the payload with the headers
  try {
    evt = wh.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    }) as any;
  } catch (err) {
    console.error('Error verifying webhook:', err);
    return new Response('Error occured', {
      status: 400,
    });
  }

  // Handle the webhook
  const eventType = evt.type;

  if (eventType === 'user.created') {
    const { id: clerkId, email_addresses, first_name, last_name } = evt.data;

    try {
      // Check if user profile already exists
      const existingProfile = await db.userProfile.findUnique({
        where: { clerkId },
      });

      if (!existingProfile) {
        // Create a basic user profile that will be completed later
        await db.userProfile.create({
          data: {
            clerkId,
            company: '', // Will be filled during profile setup
            industry: '', // Will be filled during profile setup
            businessSize: 'startup', // Default value
            preferences: {
              create: {
                notifications: true,
                theme: 'light',
                language: 'en',
                timezone: 'UTC',
              },
            },
          },
        });
      }
    } catch (error) {
      console.error('Error creating user profile:', error);
      return NextResponse.json(
        { error: 'Failed to create user profile' },
        { status: 500 }
      );
    }
  }

  if (eventType === 'user.deleted') {
    const { id: clerkId } = evt.data;

    try {
      // Delete user profile and related data
      await db.userProfile.delete({
        where: { clerkId },
      });
    } catch (error) {
      console.error('Error deleting user profile:', error);
      // Don't return error as user is already deleted in Clerk
    }
  }

  return new Response('', { status: 200 });
}
