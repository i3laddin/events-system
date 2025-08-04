'use client';

import { Field } from '@/components/ui/FormControl';
import { Text } from '@/components/ui/Text';
import { StyledLink } from '@/components/ui/Link';
import { FormWrapper } from '../ui/FormWrapper';
import { ErrorMessage, FormButtons } from '../events/FormFields';

type Props = {
  mode: 'login' | 'signup';
  email: string;
  title: string;
  password: string;
  name?: string;
  loading: boolean;
  error: string[];
  setEmail: (v: string) => void;
  setPassword: (v: string) => void;
  setName?: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
};

export function AuthForm({
  mode,
  email,
  title,
  password,
  name,
  loading,
  error,
  setEmail,
  setPassword,
  setName,
  onSubmit
}: Props) {


  return (
    <FormWrapper title={title} onSubmit={onSubmit}>
      {mode === 'signup' && setName && (
        <Field
          id="name"
          label="Name"
          value={name ?? ''}
          onChange={setName}
          placeholder="Enter your name"
        />
      )}

      <Field
        id="email"
        label="Email address"
        type="email"
        autoComplete="email"
        value={email}
        onChange={setEmail}
        placeholder="Enter your email"
      />

      <Field
        id="password"
        label="Password"
        type="password"
        autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
        value={password}
        onChange={setPassword}
        placeholder="Enter your password"
      />
      {error?.length ? <ErrorMessage errors={error} /> : null}

      <FormButtons
        loading={loading}
        onSubmit={onSubmit}
        submitLabel={mode === 'signup' ? 'Sign up' : 'Sign in'}
        loadingLabel={mode === 'signup' ? 'Signing up...' : 'Signing in...'}
        aria-label={mode === 'signup' ? 'Sign up' : 'Log in'}
      >
        <Text $size="sm" $variant="muted" className="text-center">
          {mode === 'signup' ? 'Already have an account?' : 'Don’t have an account?'}{' '}
          <StyledLink href={mode === 'signup' ? '/login' : '/signup'}>
            {mode === 'signup' ? 'Log in here' : 'Sign up here'}
          </StyledLink>
        </Text>
      </FormButtons>
    </FormWrapper>
  );
}