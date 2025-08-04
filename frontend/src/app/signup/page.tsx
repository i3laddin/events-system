'use client';

import { useAuthForm } from '@/hooks/useAuth';
import { AuthForm } from '@/components/auth/AuthForm';

export default function SignupPage() {
  const {
    name, setName,
    email, setEmail,
    password, setPassword,
    error, loading,
    handleSubmit
  } = useAuthForm('signup');

  return (
 
          <AuthForm
            title='Create an account'
            mode="signup"
            name={name}
            setName={setName}
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            loading={loading}
            error={error}
            onSubmit={handleSubmit}
          />
  );
}
