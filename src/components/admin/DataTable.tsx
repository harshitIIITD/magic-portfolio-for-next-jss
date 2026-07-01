'use client';

import { Column, Row, Text, Button, Icon } from '@once-ui-system/core';
import { ReactNode } from 'react';

export interface TableColumn<T> {
  key: string;
  label: string;
  render?: (value: any, row: T) => ReactNode;
  width?: string;
}

interface DataTableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  emptyMessage?: string;
}

export function DataTable<T extends { id: string }>({
  columns,
  data,
  onEdit,
  onDelete,
  emptyMessage = 'No data available',
}: DataTableProps<T>) {
  if (data.length === 0) {
    return (
      <Column padding="32" horizontal="center" vertical="center" gap={16}>
        <Text variant="body-default-m" onBackground="neutral-weak">
          {emptyMessage}
        </Text>
      </Column>
    );
  }

  return (
    <Column fillWidth gap={0}>
      {/* Table Header */}
      <Row
        fillWidth
        padding="16"
        gap={16}
        style={{
          borderBottom: '1px solid var(--neutral-alpha-weak)',
          backgroundColor: 'var(--neutral-alpha-weak)',
        }}
      >
        {columns.map((column) => (
          <Column
            key={column.key}
            style={{ flex: column.width || '1', minWidth: 0 }}
          >
            <Text variant="label-default-s" onBackground="neutral-strong">
              {column.label}
            </Text>
          </Column>
        ))}
        {(onEdit || onDelete) && (
          <Column style={{ width: '120px' }}>
            <Text variant="label-default-s" onBackground="neutral-strong">
              Actions
            </Text>
          </Column>
        )}
      </Row>

      {/* Table Body */}
      {data.map((row) => (
        <Row
          key={row.id}
          fillWidth
          padding="16"
          gap={16}
          style={{
            borderBottom: '1px solid var(--neutral-alpha-weak)',
          }}
        >
          {columns.map((column) => (
            <Column
              key={column.key}
              style={{ flex: column.width || '1', minWidth: 0 }}
              vertical="center"
            >
              {column.render ? (
                column.render((row as any)[column.key], row)
              ) : (
                <Text
                  variant="body-default-m"
                  onBackground="neutral-medium"
                  style={{
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {String((row as any)[column.key] || '-')}
                </Text>
              )}
            </Column>
          ))}
          {(onEdit || onDelete) && (
            <Row gap={8} style={{ width: '120px' }}>
              {onEdit && (
                <Button
                  variant="tertiary"
                  size="s"
                  prefixIcon="edit"
                  onClick={() => onEdit(row)}
                >
                  <span style={{ fontSize: '0' }}>Edit</span>
                </Button>
              )}
              {onDelete && (
                <Button
                  variant="danger"
                  size="s"
                  prefixIcon="trash"
                  onClick={() => onDelete(row)}
                >
                  <span style={{ fontSize: '0' }}>Delete</span>
                </Button>
              )}
            </Row>
          )}
        </Row>
      ))}
    </Column>
  );
}
