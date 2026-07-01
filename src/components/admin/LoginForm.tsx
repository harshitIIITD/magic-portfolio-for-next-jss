'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Column, Icon, Input, Button, Text, Row, Heading } from '@once-ui-system/core';

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/authenticate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Login failed');
        setIsLoading(false);
        return;
      }

      router.push('/admin');
      router.refresh();
    } catch (err) {
      setError('An error occurred. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Column gap={32} maxWidth="s" fillWidth>
        {/* Branding */}
        <Column gap={12} horizontal="center" align="center">
          <Row
            gap={12}
            vertical="center"
            padding="16"
            background="brand-alpha-weak"
            border="brand-alpha-medium"
            radius="l"
          >
            <Icon name="mapPin" size="l" onBackground="brand-strong" />
            <Column gap={2}>
              <Text variant="heading-strong-l" onBackground="brand-strong">BK Manthan</Text>
              <Text variant="label-default-s" onBackground="neutral-weak">Travel CMS</Text>
            </Column>
          </Row>
          <Column gap={4} align="center">
            <Heading variant="heading-strong-xl">Welcome Back</Heading>
            <Text variant="body-default-m" onBackground="neutral-weak" align="center">
              Sign in to manage your travel portfolio
            </Text>
          </Column>
        </Column>

        {error && (
          <Text
            variant="body-default-m"
            onBackground="danger-medium"
            style={{
              padding: '12px 16px',
              borderRadius: '8px',
              background: 'var(--danger-alpha-weak)',
            }}
          >
            {error}
          </Text>
        )}

        <Column gap={16}>
          <Input
            id="email"
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
          />

          <Input
            id="password"
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
          />
        </Column>

        <Button
          type="submit"
          variant="primary"
          size="l"
          fillWidth
          disabled={isLoading}
        >
          {isLoading ? 'Signing in...' : 'Sign In'}
        </Button>
      </Column>
    </form>
  );
}
