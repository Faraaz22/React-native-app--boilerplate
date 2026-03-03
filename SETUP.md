# Setup Instructions

## Prerequisites
- Node.js (v18 or higher)
- npm or pnpm
- Expo CLI
- Firebase project

## Installation

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Configure Firebase**
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   
   - Update `.env` with your Firebase credentials from [Firebase Console](https://console.firebase.google.com/):
     - Go to Project Settings > General
     - Scroll to "Your apps" section
     - Copy the config values to your `.env` file

3. **Configure Google Sign-In (Optional)**
   - In Firebase Console, go to Authentication > Sign-in method
   - Enable Google provider
   - Copy the Web client ID to `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` in `.env`

4. **Start the development server**
   ```bash
   pnpm start
   ```

## Session Persistence

Session persistence is automatically handled by Firebase Auth using AsyncStorage. Users will remain logged in even after closing the app.

The auth state is managed through:
- `onAuthStateChanged` listener in `app/provider/authprovider.tsx`
- Zustand store for state management
- Firebase's built-in persistence with AsyncStorage

## Features

- Email/Password authentication
- Google Sign-In
- Password reset
- Session persistence
- Protected routes
- Form validation with Zod
- Type-safe with TypeScript

## Troubleshooting

If you encounter issues:
1. Make sure all environment variables are set correctly
2. Clear Expo cache: `expo start -c`
3. Reinstall dependencies: `rm -rf node_modules && pnpm install`
4. Check Firebase project settings match your `.env` file
