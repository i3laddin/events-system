'use client';

import { useAuthForm } from '@/hooks/useAuth';
import { AuthForm } from '@/components/auth/AuthForm';

export default function LoginPage() {
  const {
    email, setEmail,
    password, setPassword,
    error, loading,
    handleSubmit
  } = useAuthForm('login');

  return (
   
          <AuthForm
            title="Welcome Back"
            mode="login"
            email={email}
            password={password}
            setEmail={setEmail}
            setPassword={setPassword}
            loading={loading}
            error={error}
            onSubmit={handleSubmit}
          />
  );
}
