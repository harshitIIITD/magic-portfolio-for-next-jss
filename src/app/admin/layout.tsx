import { Row, Column } from '@once-ui-system/core';
import { AdminNav } from '@/components/admin/AdminNav';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Row fillWidth fillHeight>
      <AdminNav />
      <Column
        fillWidth
        fillHeight
        padding="32"
        style={{
          maxHeight: '100vh',
          overflowY: 'auto',
        }}
      >
        {children}
      </Column>
    </Row>
  );
}
