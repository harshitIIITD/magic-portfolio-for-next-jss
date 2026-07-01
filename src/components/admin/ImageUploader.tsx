'use client';

import { useState, useRef } from 'react';
import { Column, Row, Button, Text } from '@once-ui-system/core';

interface ImageUploaderProps {
  onUploadComplete: (url: string) => void;
  currentImage?: string;
}

export function ImageUploader({
  onUploadComplete,
  currentImage,
}: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState(currentImage || '');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB');
      return;
    }

    setError('');
    setUploading(true);

    try {
      // Upload file
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Upload failed');
        setUploading(false);
        return;
      }

      // Set preview and notify parent
      setPreview(data.url);
      onUploadComplete(data.url);
      setUploading(false);
    } catch (err) {
      console.error('Upload error:', err);
      setError('Failed to upload image');
      setUploading(false);
    }
  };

  return (
    <Column fillWidth gap={12}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />

      <Row gap={12}>
        <Button
          variant="secondary"
          size="m"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          prefixIcon={uploading ? undefined : 'upload'}
        >
          {uploading ? 'Uploading...' : 'Upload Image'}
        </Button>
        {preview && (
          <Button
            variant="tertiary"
            size="m"
            onClick={() => {
              setPreview('');
              onUploadComplete('');
            }}
          >
            Remove
          </Button>
        )}
      </Row>

      {error && (
        <Text variant="body-default-s" style={{ color: 'var(--danger-strong)' }}>
          {error}
        </Text>
      )}

      {preview && (
        <Column
          fillWidth
          gap={8}
          padding="12"
          style={{
            backgroundColor: 'var(--neutral-alpha-weak)',
            borderRadius: '8px',
          }}
        >
          <img
            src={preview}
            alt="Preview"
            style={{
              width: '100%',
              maxWidth: '400px',
              height: 'auto',
              borderRadius: '8px',
            }}
          />
          <Text variant="body-default-s" onBackground="neutral-weak">
            {preview}
          </Text>
        </Column>
      )}
    </Column>
  );
}
