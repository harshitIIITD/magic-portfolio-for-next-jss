import { Row, Column } from '@once-ui-system/core';
import { LoginForm } from '@/components/admin/LoginForm';

export default function LoginPage() {
  return (
    <Row
      fillWidth
      fillHeight
      horizontal="center"
      vertical="center"
      style={{ minHeight: '100vh', backgroundColor: 'var(--neutral-alpha-weak)' }}
    >
      <Column maxWidth="s" fillWidth padding="24">
        <LoginForm />
      </Column>
    </Row>
  );
}

// Prevent admin layout from wrapping this page
export const metadata = {
  title: 'Admin Login',
};
