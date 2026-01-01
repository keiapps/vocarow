'use client';

import { useState } from 'react';

import { signIn, signUp } from '@/app/auth/action';

export default function AuthPage() {
  const [tab, setTab] = useState<'signin' | 'signup'>('signin');
  const [error, setError] = useState<string | null>(null);

  const authAction = async (formData: FormData) => {
    const result = await (tab === 'signin' ? signIn(formData) : signUp(formData));

    if (result?.error) {
      setError(result.error);
    }
  };

  return (
    <div style={{ maxWidth: 360, margin: '80px auto' }}>
      <h1>Auth</h1>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button onClick={() => setTab('signin')}>Sign in</button>
        <button onClick={() => setTab('signup')}>Sign up</button>
      </div>

      <form action={authAction}>
        <input name="email" type="email" placeholder="email" />
        <input name="password" type="password" placeholder="password" />

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <button type="submit">{tab === 'signin' ? 'Sign in' : 'Sign up'}</button>
      </form>
    </div>
  );
}
