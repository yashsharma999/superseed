'use client';

import { useUser, useAuth } from '@clerk/nextjs';

export function DebugAuth() {
  const { user, isLoaded: userLoaded } = useUser();
  const { userId, isLoaded: authLoaded } = useAuth();

  if (!userLoaded || !authLoaded) {
    return <div>Loading auth state...</div>;
  }

  return (
    <div className='p-4 bg-gray-100 rounded-md text-sm'>
      <h3 className='font-bold mb-2'>Debug Auth State:</h3>
      <p>
        <strong>User ID:</strong> {userId || 'null'}
      </p>
      <p>
        <strong>User Object:</strong> {user ? 'exists' : 'null'}
      </p>
      <p>
        <strong>User Email:</strong>{' '}
        {user?.emailAddresses?.[0]?.emailAddress || 'null'}
      </p>
      <p>
        <strong>Auth Loaded:</strong> {authLoaded ? 'true' : 'false'}
      </p>
      <p>
        <strong>User Loaded:</strong> {userLoaded ? 'true' : 'false'}
      </p>
    </div>
  );
}
