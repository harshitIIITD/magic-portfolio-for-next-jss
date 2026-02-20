'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Column, Row, Text, Button, Icon, Line } from '@once-ui-system/core';
import { useState } from 'react';

const navItems = [
  { label: 'Dashboard', href: '/admin', icon: 'home' },
  { label: 'Blog', href: '/admin/blog', icon: 'file' },
  { label: 'Destinations', href: '/admin/destinations', icon: 'map' },
  { label: 'Gallery', href: '/admin/gallery', icon: 'image' },
  { label: 'Media', href: '/admin/media', icon: 'folder' },
  { label: 'Settings', href: '/admin/settings', icon: 'settings' },
];

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await fetch('/api/logout', { method: 'POST' });
      router.push('/admin/login');
      router.refresh();
    } catch (error) {
      console.error('Logout error:', error);
      setIsLoggingOut(false);
    }
  };

  return (
    <Column
      fillHeight
      padding="20"
      gap="24"
      background="brand-alpha-weak"
      style={{
        borderRight: '1px solid var(--brand-alpha-medium)',
        minWidth: '240px',
        position: 'sticky',
        top: 0,
        height: '100vh',
      }}
    >
      {/* Branded Header */}
      <Column gap="4" paddingBottom="8">
        <Row gap="10" vertical="center">
          <Icon name="mapPin" size="m" onBackground="brand-strong" />
          <Column gap="0">
            <Text variant="heading-strong-l" onBackground="brand-strong">BK Manthan</Text>
            <Text variant="label-default-s" onBackground="neutral-weak">Travel CMS</Text>
          </Column>
        </Row>
      </Column>

      <Line background="brand-alpha-medium" />

      {/* Navigation Links */}
      <Column gap="4" fillWidth flex={1}>
        {navItems.map((item) => {
          const isActive = pathname === item.href ||
            (item.href !== '/admin' && pathname?.startsWith(item.href));

          return (
            <Button
              key={item.href}
              href={item.href}
              variant={isActive ? 'secondary' : 'tertiary'}
              size="m"
              fillWidth
              style={{
                justifyContent: 'flex-start',
                paddingLeft: '12px',
                background: isActive ? 'var(--brand-alpha-medium)' : undefined,
              }}
            >
              <Row gap="12" vertical="center">
                <Icon name={item.icon as any} size="s" />
                <Text variant="body-default-m">{item.label}</Text>
              </Row>
            </Button>
          );
        })}
      </Column>

      <Line background="brand-alpha-medium" />

      {/* Logout Button */}
      <Button
        variant="tertiary"
        size="m"
        fillWidth
        onClick={handleLogout}
        disabled={isLoggingOut}
        style={{
          justifyContent: 'flex-start',
          paddingLeft: '12px',
        }}
      >
        <Row gap="12" vertical="center">
          <Icon name="logout" size="s" />
          <Text variant="body-default-m">
            {isLoggingOut ? 'Signing out...' : 'Sign Out'}
          </Text>
        </Row>
      </Button>
    </Column>
  );
}
