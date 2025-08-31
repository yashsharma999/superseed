# Clerk Authentication Setup

This document outlines the Clerk authentication integration implemented in task 4.

## Features Implemented

### 1. Clerk Provider and Middleware Configuration

- ✅ ClerkProvider configured in root layout (`app/layout.tsx`)
- ✅ Middleware for route protection (`middleware.ts`)
- ✅ Protected routes: `/dashboard`, `/strategies`, `/campaigns`, `/content`, `/analytics`, `/team`, `/settings`

### 2. Authentication Pages

- ✅ Sign-in page: `/sign-in/[[...sign-in]]`
- ✅ Sign-up page: `/sign-up/[[...sign-up]]`
- ✅ Auth layout with custom styling

### 3. User Profile Extension System

- ✅ API routes for user profile management (`/api/user/profile`)
- ✅ API routes for user preferences (`/api/user/preferences`)
- ✅ User profile setup component for new users
- ✅ Profile setup guard to redirect incomplete profiles
- ✅ Custom hook for user profile state management
- ✅ Webhook handler for Clerk user lifecycle events

### 4. Organization Setup for Team Collaboration

- ✅ API routes for organization management (`/api/organizations`)
- ✅ API routes for team invitations (`/api/organizations/[id]/invitations`)
- ✅ Team management component with organization creation
- ✅ Role-based access control (admin, member)
- ✅ Team invitation system

### 5. UI Integration

- ✅ Updated site header with Clerk authentication components
- ✅ User button and sign-in button integration
- ✅ Dashboard layout with authentication guards

## Environment Variables Required

Create a `.env.local` file in the `apps/web` directory with the following variables:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
CLERK_SECRET_KEY=sk_test_your_key_here
CLERK_WEBHOOK_SECRET=whsec_your_webhook_secret_here

# Database
DATABASE_URL="postgresql://username:password@localhost:5432/vibe_marketing_dev"
```

## Clerk Dashboard Configuration

1. **Create a Clerk Application**

   - Go to [Clerk Dashboard](https://dashboard.clerk.com)
   - Create a new application
   - Copy the publishable key and secret key

2. **Configure Redirect URLs**

   - Sign-in URL: `http://localhost:3000/sign-in`
   - Sign-up URL: `http://localhost:3000/sign-up`
   - After sign-in URL: `http://localhost:3000/dashboard`
   - After sign-up URL: `http://localhost:3000/profile-setup`

3. **Enable Organizations**

   - Go to Organizations settings in Clerk Dashboard
   - Enable organizations feature
   - Configure organization settings as needed

4. **Set up Webhooks** (Optional)
   - Create webhook endpoint: `http://localhost:3000/api/webhooks/clerk`
   - Subscribe to `user.created` and `user.deleted` events
   - Copy webhook secret to environment variables

## Database Schema

The following tables are used for user profile extension:

- `user_profiles` - Extended user data beyond Clerk
- `user_preferences` - User preferences and settings

These are automatically created when running Prisma migrations.

## API Routes

### User Profile Management

- `GET /api/user/profile` - Get user profile
- `POST /api/user/profile` - Create user profile
- `PUT /api/user/profile` - Update user profile

### User Preferences

- `GET /api/user/preferences` - Get user preferences
- `PUT /api/user/preferences` - Update user preferences

### Organization Management

- `GET /api/organizations` - Get user's organizations
- `POST /api/organizations` - Create new organization

### Team Invitations

- `GET /api/organizations/[id]/invitations` - Get pending invitations
- `POST /api/organizations/[id]/invitations` - Send team invitation

## Components

### Authentication Components

- `UserProfileSetup` - Profile completion form for new users
- `ProfileSetupGuard` - Redirects users with incomplete profiles
- `TeamManagement` - Organization and team management interface

### Custom Hooks

- `useUserProfile` - Manages user profile state and setup status

## Middleware Protection

The middleware protects the following route patterns:

- `/dashboard(.*)`
- `/strategies(.*)`
- `/campaigns(.*)`
- `/content(.*)`
- `/analytics(.*)`
- `/team(.*)`
- `/settings(.*)`

## User Flow

1. **New User Registration**

   - User signs up via Clerk
   - Webhook creates basic user profile
   - User redirected to profile setup
   - Profile completion required before dashboard access

2. **Existing User Login**

   - User signs in via Clerk
   - Profile setup guard checks completion status
   - Direct access to dashboard if profile complete

3. **Team Collaboration**
   - Users can create organizations
   - Invite team members with role-based access
   - Manage team permissions through Clerk organizations

## Testing

To test the authentication system:

1. Set up environment variables
2. Run the development server: `pnpm dev`
3. Navigate to `http://localhost:3000`
4. Test sign-up, sign-in, and profile setup flows
5. Test organization creation and team invitations

## Security Considerations

- All API routes use Clerk's `auth()` function for authentication
- Route protection via middleware
- Role-based access control for organization features
- Webhook signature verification for security
- Input validation using Zod schemas
