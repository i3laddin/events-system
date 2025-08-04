'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { login, signup } from '@/lib/auth';

export function useAuthForm(mode: 'login' | 'signup') {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState(''); 
  const [error, setError] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const { checkAuth } = useAuth();

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setError([]);
    setLoading(true);

    try {
      if (mode === 'login') {
        const { successful } = await login<{successful: boolean}>(email, password);
        if (successful) {
          await checkAuth();
          router.push('/');
        }
      } else {
        const { successful } = await signup<{successful: boolean}>(name, email, password);
        if (successful) {
          await checkAuth();
          router.push('/');
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.message as string[] || ['Something went wrong']);
    } finally {
      setLoading(false);
    }
  }, [email, password, name, mode, checkAuth, router]);

  return {
    email, setEmail,
    password, setPassword,
    name, setName,
    error,
    loading,
    handleSubmit
  };
}
