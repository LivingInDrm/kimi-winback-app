'use client';
import { useSession } from 'next-auth/react';

export function useAuth() {
  const { data: session, status } = useSession();
  return {
    user: session?.user as
      | { id?: string; name?: string | null; email?: string | null; image?: string | null }
      | undefined,
    isAuthenticated: status === 'authenticated',
    isLoading: status === 'loading'
  };
}
