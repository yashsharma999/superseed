'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface UserProfileSetupProps {
  onComplete?: () => void;
}

export function UserProfileSetup({ onComplete }: UserProfileSetupProps) {
  const [formData, setFormData] = useState({
    company: '',
    industry: '',
    businessSize: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/user/profile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create profile');
      }

      if (onComplete) {
        onComplete();
      } else {
        router.push('/dashboard');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className='flex min-h-screen items-center justify-center p-4'>
      <Card className='w-full max-w-md'>
        <CardHeader>
          <CardTitle>Complete Your Profile</CardTitle>
          <CardDescription>
            Tell us about your business to get personalized marketing
            recommendations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className='space-y-4'>
            <div className='space-y-2'>
              <Label htmlFor='company'>Company Name</Label>
              <Input
                id='company'
                type='text'
                placeholder='Enter your company name'
                value={formData.company}
                onChange={(e) => handleInputChange('company', e.target.value)}
                required
              />
            </div>

            <div className='space-y-2'>
              <Label htmlFor='industry'>Industry</Label>
              <Input
                id='industry'
                type='text'
                placeholder='e.g., Technology, Healthcare, Retail'
                value={formData.industry}
                onChange={(e) => handleInputChange('industry', e.target.value)}
                required
              />
            </div>

            <div className='space-y-2'>
              <Label htmlFor='businessSize'>Business Size</Label>
              <Select
                value={formData.businessSize}
                onValueChange={(value) =>
                  handleInputChange('businessSize', value)
                }
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder='Select business size' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='startup'>
                    Startup (1-10 employees)
                  </SelectItem>
                  <SelectItem value='small'>Small (11-50 employees)</SelectItem>
                  <SelectItem value='medium'>
                    Medium (51-200 employees)
                  </SelectItem>
                  <SelectItem value='enterprise'>
                    Enterprise (200+ employees)
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {error && (
              <div className='text-sm text-red-600 bg-red-50 p-3 rounded-md'>
                {error}
              </div>
            )}

            <Button type='submit' className='w-full' disabled={isLoading}>
              {isLoading ? 'Setting up...' : 'Complete Setup'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
