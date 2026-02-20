'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Column,
  Row,
  Input,
  Button,
  Text,
  Heading,
} from '@once-ui-system/core';
import { ImageUploader } from './ImageUploader';

interface BlogPostData {
  title: string;
  slug: string;
  summary: string;
  content: string;
  location: string;
  coordinates: string;
  image: string;
  tags: string[];
  published: boolean;
  featured: boolean;
  publishedAt: string;
}

interface BlogPostFormProps {
  postId?: string;
  initialData?: Partial<BlogPostData>;
  mode: 'create' | 'edit';
}

// Generate slug from title
function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function BlogPostForm({ postId, initialData, mode }: BlogPostFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState<BlogPostData>({
    title: initialData?.title || '',
    slug: initialData?.slug || '',
    summary: initialData?.summary || '',
    content: initialData?.content || '',
    location: initialData?.location || '',
    coordinates: initialData?.coordinates || '',
    image: initialData?.image || '',
    tags: initialData?.tags || [],
    published: initialData?.published || false,
    featured: initialData?.featured || false,
    publishedAt:
      initialData?.publishedAt ||
      new Date().toISOString().split('T')[0],
  });
  const [tagsInput, setTagsInput] = useState(
    initialData?.tags?.join(', ') || ''
  );
  const [autoSlug, setAutoSlug] = useState(mode === 'create');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Auto-generate slug from title
  useEffect(() => {
    if (autoSlug && formData.title) {
      setFormData((prev) => ({
        ...prev,
        slug: slugify(prev.title),
      }));
    }
  }, [formData.title, autoSlug]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    // Validate
    if (!formData.title || !formData.slug || !formData.content) {
      setError('Title, slug, and content are required');
      setSaving(false);
      return;
    }

    // Parse tags
    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const payload = {
      ...formData,
      tags: tags.length > 0 ? tags : null,
      summary: formData.summary || null,
      location: formData.location || null,
      coordinates: formData.coordinates || null,
      image: formData.image || null,
    };

    try {
      const url =
        mode === 'create'
          ? '/api/admin/blog'
          : `/api/admin/blog/${postId}`;
      const method = mode === 'create' ? 'POST' : 'PUT';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to save post');
        setSaving(false);
        return;
      }

      // Success - redirect to blog list
      router.push('/admin/blog');
      router.refresh();
    } catch (err) {
      console.error('Error saving post:', err);
      setError('An error occurred while saving');
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Column fillWidth gap="24">
        {/* Header */}
        <Row fillWidth horizontal="between" vertical="center">
          <Heading variant="display-strong-s">
            {mode === 'create' ? 'Create Blog Post' : 'Edit Blog Post'}
          </Heading>
          <Row gap="12">
            <Button
              variant="tertiary"
              size="m"
              onClick={() => router.push('/admin/blog')}
              type="button"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="m"
              type="submit"
              disabled={saving}
              prefixIcon={saving ? undefined : 'save'}
            >
              {saving ? 'Saving...' : 'Save Post'}
            </Button>
          </Row>
        </Row>

        {error && (
          <Row
            fillWidth
            padding="16"
            style={{
              backgroundColor: 'var(--danger-alpha-weak)',
              borderRadius: '8px',
            }}
          >
            <Text variant="body-default-m" style={{ color: 'var(--danger-strong)' }}>
              {error}
            </Text>
          </Row>
        )}

        {/* Form Fields */}
        <Column
          fillWidth
          gap="24"
          padding="24"
          style={{
            backgroundColor: 'var(--neutral-alpha-weak)',
            borderRadius: '12px',
          }}
        >
          {/* Title */}
          <Column fillWidth gap="8">
            <Text variant="label-default-s" onBackground="neutral-strong">
              Title *
            </Text>
            <Input
              id="title"
              label=""
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="Enter post title"
              required
            />
          </Column>

          {/* Slug */}
          <Column fillWidth gap="8">
            <Row fillWidth horizontal="between" vertical="center">
              <Text variant="label-default-s" onBackground="neutral-strong">
                Slug *
              </Text>
              {mode === 'create' && (
                <Row gap="8" vertical="center">
                  <input
                    type="checkbox"
                    checked={autoSlug}
                    onChange={(e) => setAutoSlug(e.target.checked)}
                    style={{ cursor: 'pointer' }}
                  />
                  <Text variant="body-default-s" onBackground="neutral-weak">
                    Auto-generate
                  </Text>
                </Row>
              )}
            </Row>
            <Input
              id="slug"
              label=""
              value={formData.slug}
              onChange={(e) => {
                setAutoSlug(false);
                setFormData({ ...formData, slug: e.target.value });
              }}
              placeholder="post-slug-here"
              required
              disabled={autoSlug}
            />
            <Text variant="body-default-s" onBackground="neutral-weak">
              URL: /blog/{formData.slug || 'post-slug-here'}
            </Text>
          </Column>

          {/* Summary */}
          <Column fillWidth gap="8">
            <Text variant="label-default-s" onBackground="neutral-strong">
              Summary
            </Text>
            <textarea
              value={formData.summary}
              onChange={(e) =>
                setFormData({ ...formData, summary: e.target.value })
              }
              placeholder="Short description (optional)"
              rows={3}
              maxLength={500}
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid var(--neutral-alpha-medium)',
                backgroundColor: 'var(--neutral-alpha-weak)',
                color: 'var(--neutral-on-background-strong)',
                fontFamily: 'inherit',
                fontSize: '14px',
                resize: 'vertical',
              }}
            />
            <Text variant="body-default-s" onBackground="neutral-weak">
              {formData.summary.length}/500 characters
            </Text>
          </Column>

          {/* Content */}
          <Column fillWidth gap="8">
            <Text variant="label-default-s" onBackground="neutral-strong">
              Content * (Markdown supported)
            </Text>
            <textarea
              value={formData.content}
              onChange={(e) =>
                setFormData({ ...formData, content: e.target.value })
              }
              placeholder="Write your blog post content here..."
              rows={20}
              required
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid var(--neutral-alpha-medium)',
                backgroundColor: 'var(--neutral-alpha-weak)',
                color: 'var(--neutral-on-background-strong)',
                fontFamily: 'monospace',
                fontSize: '14px',
                resize: 'vertical',
              }}
            />
          </Column>

          {/* Location & Coordinates Row */}
          <Row fillWidth gap="16" wrap>
            <Column style={{ flex: 1, minWidth: '200px' }} gap="8">
              <Text variant="label-default-s" onBackground="neutral-strong">
                Location
              </Text>
              <Input
                id="location"
                label=""
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
                placeholder="Mumbai, India"
              />
            </Column>
            <Column style={{ flex: 1, minWidth: '200px' }} gap="8">
              <Text variant="label-default-s" onBackground="neutral-strong">
                Coordinates
              </Text>
              <Input
                id="coordinates"
                label=""
                value={formData.coordinates}
                onChange={(e) =>
                  setFormData({ ...formData, coordinates: e.target.value })
                }
                placeholder="19.0760° N, 72.8777° E"
              />
            </Column>
          </Row>

          {/* Featured Image */}
          <Column fillWidth gap="8">
            <Text variant="label-default-s" onBackground="neutral-strong">
              Featured Image
            </Text>
            <ImageUploader
              currentImage={formData.image}
              onUploadComplete={(url) =>
                setFormData({ ...formData, image: url })
              }
            />
          </Column>

          {/* Tags */}
          <Column fillWidth gap="8">
            <Text variant="label-default-s" onBackground="neutral-strong">
              Tags
            </Text>
            <Input
              id="tags"
              label=""
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="travel, adventure, photography (comma-separated)"
            />
          </Column>

          {/* Publish Date */}
          <Column fillWidth gap="8">
            <Text variant="label-default-s" onBackground="neutral-strong">
              Publish Date
            </Text>
            <Input
              id="publishedAt"
              label=""
              type="date"
              value={formData.publishedAt}
              onChange={(e) =>
                setFormData({ ...formData, publishedAt: e.target.value })
              }
            />
          </Column>

          {/* Toggles */}
          <Row fillWidth gap="24" wrap>
            <Row gap="12" vertical="center">
              <input
                type="checkbox"
                checked={formData.published}
                onChange={(e) =>
                  setFormData({ ...formData, published: e.target.checked })
                }
                style={{ cursor: 'pointer' }}
              />
              <Column gap="4">
                <Text variant="label-default-s" onBackground="neutral-strong">
                  Published
                </Text>
                <Text variant="body-default-s" onBackground="neutral-weak">
                  Make this post visible on the site
                </Text>
              </Column>
            </Row>
            <Row gap="12" vertical="center">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) =>
                  setFormData({ ...formData, featured: e.target.checked })
                }
                style={{ cursor: 'pointer' }}
              />
              <Column gap="4">
                <Text variant="label-default-s" onBackground="neutral-strong">
                  Featured
                </Text>
                <Text variant="body-default-s" onBackground="neutral-weak">
                  Highlight this post
                </Text>
              </Column>
            </Row>
          </Row>
        </Column>
      </Column>
    </form>
  );
}
