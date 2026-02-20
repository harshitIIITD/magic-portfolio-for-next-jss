import { Row, Column } from '@once-ui-system/core';
import { LoginForm } from '@/components/admin/LoginForm';

export default function LoginPage() {
  return (
    <Row
      fillWidth
      fillHeight
      horizontal="center"
      vertical="center"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, var(--brand-alpha-weak) 0%, var(--accent-alpha-weak) 100%)',
      }}
    >
      <Column
        maxWidth="s"
        fillWidth
        padding="32"
        background="surface"
        border="neutral-alpha-weak"
        radius="xl"
        style={{
          backdropFilter: 'blur(12px)',
          boxShadow: '0 8px 32px var(--neutral-alpha-weak)',
        }}
      >
        <LoginForm />
      </Column>
    </Row>
  );
}
