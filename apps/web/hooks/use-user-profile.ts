'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@clerk/nextjs';

interface UserProfile {
  id: string;
  clerkId: string;
  company: string;
  industry: string;
  businessSize: 'startup' | 'small' | 'medium' | 'enterprise';
  createdAt: string;
  updatedAt: string;
  preferences: {
    notifications: boolean;
    theme: 'light' | 'dark';
    language: string;
    timezone: string;
  };
}

export function useUserProfile() {
  const { user, isLoaded } = useUser();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [needsSetup, setNeedsSetup] = useState(false);

  useEffect(() => {
    async function fetchProfile() {
      if (!isLoaded || !user) {
        setIsLoading(false);
        return;
      }

      try {
        const response = await fetch('/api/user/profile');

        if (response.status === 404) {
          // Profile doesn't exist, user needs to complete setup
          setNeedsSetup(true);
          setIsLoading(false);
          return;
        }

        if (!response.ok) {
          throw new Error('Failed to fetch profile');
        }

        const profileData = await response.json();

        // Check if profile is incomplete (empty company or industry)
        if (!profileData.company || !profileData.industry) {
          setNeedsSetup(true);
        } else {
          setProfile(profileData);
          setNeedsSetup(false);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setIsLoading(false);
      }
    }

    fetchProfile();
  }, [user, isLoaded]);

  const refreshProfile = async () => {
    if (!user) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/user/profile');
      if (response.ok) {
        const profileData = await response.json();
        setProfile(profileData);
        setNeedsSetup(!profileData.company || !profileData.industry);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    profile,
    isLoading,
    error,
    needsSetup,
    refreshProfile,
  };
}
