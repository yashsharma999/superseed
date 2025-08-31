'use client';

import * as React from 'react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface MainNavProps {
  className?: string;
}

export function MainNav({ className }: MainNavProps) {
  const { setTheme } = useTheme();

  return (
    <div className={cn('flex items-center space-x-4 lg:space-x-6', className)}>
      <Link
        href='/'
        className='text-sm font-medium transition-colors hover:text-primary'
      >
        Dashboard
      </Link>
      <Link
        href='/strategies'
        className='text-sm font-medium text-muted-foreground transition-colors hover:text-primary'
      >
        Strategies
      </Link>
      <Link
        href='/campaigns'
        className='text-sm font-medium text-muted-foreground transition-colors hover:text-primary'
      >
        Campaigns
      </Link>
      <Link
        href='/content'
        className='text-sm font-medium text-muted-foreground transition-colors hover:text-primary'
      >
        Content
      </Link>
      <Link
        href='/analytics'
        className='text-sm font-medium text-muted-foreground transition-colors hover:text-primary'
      >
        Analytics
      </Link>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant='outline' size='icon'>
            <Sun className='h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0' />
            <Moon className='absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100' />
            <span className='sr-only'>Toggle theme</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='end'>
          <DropdownMenuItem onClick={() => setTheme('light')}>
            Light
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setTheme('dark')}>
            Dark
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setTheme('system')}>
            System
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
