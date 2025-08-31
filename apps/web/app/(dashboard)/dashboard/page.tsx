import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { TeamManagement } from '@/components/team-management';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect('/sign-in');
  }

  return (
    <div className='container mx-auto py-8'>
      <div className='space-y-8'>
        <div>
          <h1 className='text-3xl font-bold'>Dashboard</h1>
          <p className='text-muted-foreground'>
            Welcome to your marketing command center.
          </p>
        </div>

        <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
          <div className='col-span-full'>
            <TeamManagement />
          </div>
        </div>
      </div>
    </div>
  );
}
