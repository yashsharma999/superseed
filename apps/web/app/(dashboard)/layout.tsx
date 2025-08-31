import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { ProfileSetupGuard } from '@/components/profile-setup-guard';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();

  if (!userId) {
    redirect('/sign-in');
  }

  return (
    <div className='min-h-screen bg-background'>
      <ProfileSetupGuard>{children}</ProfileSetupGuard>
    </div>
  );
}
