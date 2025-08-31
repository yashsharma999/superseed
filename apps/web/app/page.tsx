import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function HomePage() {
  return (
    <main className='flex-1'>
      <div className='container space-y-6 p-8'>
        <div className='flex flex-col items-start gap-2'>
          <h1 className='text-3xl font-bold tracking-tight'>Dashboard</h1>
          <p className='text-muted-foreground'>
            Welcome to your marketing command center
          </p>
        </div>

        <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Active Campaigns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>12</div>
              <p className='text-xs text-muted-foreground'>
                +2 from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Total Strategies
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>8</div>
              <p className='text-xs text-muted-foreground'>
                +1 from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Content Pieces
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>156</div>
              <p className='text-xs text-muted-foreground'>
                +23 from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Conversion Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>3.2%</div>
              <p className='text-xs text-muted-foreground'>
                +0.5% from last month
              </p>
            </CardContent>
          </Card>
        </div>

        <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-7'>
          <Card className='col-span-4'>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Your latest marketing activities and updates
              </CardDescription>
            </CardHeader>
            <CardContent className='space-y-4'>
              <div className='flex items-center space-x-4'>
                <div className='w-2 h-2 bg-blue-500 rounded-full'></div>
                <div className='flex-1 space-y-1'>
                  <p className='text-sm font-medium leading-none'>
                    New campaign "Summer Sale" launched
                  </p>
                  <p className='text-sm text-muted-foreground'>2 hours ago</p>
                </div>
              </div>
              <div className='flex items-center space-x-4'>
                <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                <div className='flex-1 space-y-1'>
                  <p className='text-sm font-medium leading-none'>
                    Content strategy updated
                  </p>
                  <p className='text-sm text-muted-foreground'>5 hours ago</p>
                </div>
              </div>
              <div className='flex items-center space-x-4'>
                <div className='w-2 h-2 bg-orange-500 rounded-full'></div>
                <div className='flex-1 space-y-1'>
                  <p className='text-sm font-medium leading-none'>
                    Analytics report generated
                  </p>
                  <p className='text-sm text-muted-foreground'>1 day ago</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className='col-span-3'>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Get started with common tasks</CardDescription>
            </CardHeader>
            <CardContent className='space-y-2'>
              <Button className='w-full justify-start'>
                Create New Campaign
              </Button>
              <Button variant='outline' className='w-full justify-start'>
                Generate Content Ideas
              </Button>
              <Button variant='outline' className='w-full justify-start'>
                View Analytics
              </Button>
              <Button variant='outline' className='w-full justify-start'>
                Update Strategy
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
