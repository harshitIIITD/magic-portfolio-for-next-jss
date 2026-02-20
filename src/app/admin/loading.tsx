import { Column, Row, Spinner } from '@once-ui-system/core';

export default function AdminLoading() {
  return (
    <Row fillWidth fillHeight horizontal="center" vertical="center">
      <Column gap="16" horizontal="center">
        <Spinner size="l" />
      </Column>
    </Row>
  );
}
