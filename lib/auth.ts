import { useAuthStore } from './store';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export function useAuthGuard() {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth');
    }
  }, [isAuthenticated, router]);

  return isAuthenticated;
}

export function useRedirectIfAuthenticated() {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/welcome');
    }
  }, [isAuthenticated, router]);
}