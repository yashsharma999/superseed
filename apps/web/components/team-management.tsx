'use client';

import { useState, useEffect } from 'react';
import { useOrganization, useOrganizationList } from '@clerk/nextjs';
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
import { Plus, Users, Mail } from 'lucide-react';

export function TeamManagement() {
  const { organization, membership } = useOrganization();
  const { createOrganization } = useOrganizationList() || {};
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const [createOrgData, setCreateOrgData] = useState({
    name: '',
  });

  const [inviteData, setInviteData] = useState({
    emailAddress: '',
    role: 'org:member',
  });

  const handleCreateOrganization = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (createOrganization) {
        await createOrganization({ name: createOrgData.name });
      }
      setShowCreateForm(false);
      setCreateOrgData({ name: '' });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to create organization'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleInviteUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!organization) return;

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(
        `/api/organizations/${organization.id}/invitations`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(inviteData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to send invitation');
      }

      setShowInviteForm(false);
      setInviteData({ emailAddress: '', role: 'org:member' });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to send invitation'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const isAdmin = membership?.role === 'org:admin';

  if (!organization) {
    return (
      <div className='space-y-6'>
        <Card>
          <CardHeader>
            <CardTitle className='flex items-center gap-2'>
              <Users className='h-5 w-5' />
              Team Collaboration
            </CardTitle>
            <CardDescription>
              Create or join an organization to collaborate with your team.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!showCreateForm ? (
              <Button
                onClick={() => setShowCreateForm(true)}
                className='w-full'
              >
                <Plus className='h-4 w-4 mr-2' />
                Create Organization
              </Button>
            ) : (
              <form onSubmit={handleCreateOrganization} className='space-y-4'>
                <div className='space-y-2'>
                  <Label htmlFor='orgName'>Organization Name</Label>
                  <Input
                    id='orgName'
                    type='text'
                    placeholder='Enter organization name'
                    value={createOrgData.name}
                    onChange={(e) => setCreateOrgData({ name: e.target.value })}
                    required
                  />
                </div>

                {error && (
                  <div className='text-sm text-red-600 bg-red-50 p-3 rounded-md'>
                    {error}
                  </div>
                )}

                <div className='flex gap-2'>
                  <Button type='submit' disabled={isLoading}>
                    {isLoading ? 'Creating...' : 'Create'}
                  </Button>
                  <Button
                    type='button'
                    variant='outline'
                    onClick={() => setShowCreateForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className='space-y-6'>
      <Card>
        <CardHeader>
          <CardTitle className='flex items-center gap-2'>
            <Users className='h-5 w-5' />
            {organization.name}
          </CardTitle>
          <CardDescription>
            Manage your team members and collaboration settings.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className='space-y-4'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='font-medium'>
                  Members: {organization.membersCount}
                </p>
                <p className='text-sm text-muted-foreground'>
                  Your role:{' '}
                  {membership?.role === 'org:admin' ? 'Admin' : 'Member'}
                </p>
              </div>

              {isAdmin && (
                <Button
                  onClick={() => setShowInviteForm(!showInviteForm)}
                  variant='outline'
                  size='sm'
                >
                  <Mail className='h-4 w-4 mr-2' />
                  Invite Member
                </Button>
              )}
            </div>

            {showInviteForm && isAdmin && (
              <form
                onSubmit={handleInviteUser}
                className='space-y-4 border-t pt-4'
              >
                <div className='space-y-2'>
                  <Label htmlFor='email'>Email Address</Label>
                  <Input
                    id='email'
                    type='email'
                    placeholder='Enter email address'
                    value={inviteData.emailAddress}
                    onChange={(e) =>
                      setInviteData((prev) => ({
                        ...prev,
                        emailAddress: e.target.value,
                      }))
                    }
                    required
                  />
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='role'>Role</Label>
                  <Select
                    value={inviteData.role}
                    onValueChange={(value) =>
                      setInviteData((prev) => ({ ...prev, role: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='org:member'>Member</SelectItem>
                      <SelectItem value='org:admin'>Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {error && (
                  <div className='text-sm text-red-600 bg-red-50 p-3 rounded-md'>
                    {error}
                  </div>
                )}

                <div className='flex gap-2'>
                  <Button type='submit' disabled={isLoading}>
                    {isLoading ? 'Sending...' : 'Send Invitation'}
                  </Button>
                  <Button
                    type='button'
                    variant='outline'
                    onClick={() => setShowInviteForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
