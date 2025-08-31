import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export function DesignSystemShowcase() {
  return (
    <div className='space-y-8'>
      <div>
        <h2 className='text-2xl font-bold mb-4'>Design System Components</h2>
        <p className='text-muted-foreground mb-6'>
          A showcase of the core design system components and styling.
        </p>
      </div>

      {/* Typography */}
      <Card>
        <CardHeader>
          <CardTitle>Typography</CardTitle>
          <CardDescription>Font sizes and weights</CardDescription>
        </CardHeader>
        <CardContent className='space-y-4'>
          <div>
            <h1 className='text-4xl font-bold'>Heading 1</h1>
            <h2 className='text-3xl font-bold'>Heading 2</h2>
            <h3 className='text-2xl font-bold'>Heading 3</h3>
            <h4 className='text-xl font-semibold'>Heading 4</h4>
            <p className='text-base'>Body text - regular paragraph content</p>
            <p className='text-sm text-muted-foreground'>
              Small text - secondary information
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Buttons */}
      <Card>
        <CardHeader>
          <CardTitle>Buttons</CardTitle>
          <CardDescription>Button variants and sizes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className='flex flex-wrap gap-4'>
            <Button>Primary Button</Button>
            <Button variant='secondary'>Secondary</Button>
            <Button variant='outline'>Outline</Button>
            <Button variant='ghost'>Ghost</Button>
            <Button variant='destructive'>Destructive</Button>
          </div>
          <div className='flex flex-wrap gap-4 mt-4'>
            <Button size='sm'>Small</Button>
            <Button size='default'>Default</Button>
            <Button size='lg'>Large</Button>
          </div>
        </CardContent>
      </Card>

      {/* Colors */}
      <Card>
        <CardHeader>
          <CardTitle>Colors</CardTitle>
          <CardDescription>Color palette and usage</CardDescription>
        </CardHeader>
        <CardContent>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
            <div className='space-y-2'>
              <div className='w-full h-16 bg-primary rounded-md'></div>
              <p className='text-sm font-medium'>Primary</p>
            </div>
            <div className='space-y-2'>
              <div className='w-full h-16 bg-secondary rounded-md'></div>
              <p className='text-sm font-medium'>Secondary</p>
            </div>
            <div className='space-y-2'>
              <div className='w-full h-16 bg-muted rounded-md'></div>
              <p className='text-sm font-medium'>Muted</p>
            </div>
            <div className='space-y-2'>
              <div className='w-full h-16 bg-accent rounded-md'></div>
              <p className='text-sm font-medium'>Accent</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cards */}
      <Card>
        <CardHeader>
          <CardTitle>Cards</CardTitle>
          <CardDescription>
            Card layouts and content organization
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className='grid md:grid-cols-2 gap-4'>
            <Card>
              <CardHeader>
                <CardTitle className='text-lg'>Sample Card</CardTitle>
                <CardDescription>
                  This is a sample card description
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className='text-sm'>
                  Card content goes here. This demonstrates how content looks
                  within a card component.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className='text-lg'>Another Card</CardTitle>
                <CardDescription>
                  Cards can contain various types of content
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className='space-y-2'>
                  <div className='flex justify-between'>
                    <span className='text-sm'>Metric 1:</span>
                    <span className='text-sm font-medium'>Value</span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-sm'>Metric 2:</span>
                    <span className='text-sm font-medium'>Another Value</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
