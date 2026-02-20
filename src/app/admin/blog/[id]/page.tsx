'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Column, Text } from '@once-ui-system/core';
import { BlogPostForm } from '@/components/admin/BlogPostForm';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  content: string;
  location: string | null;
  coordinates: string | null;
  image: string | null;
  tags: string[] | null;
  published: boolean;
  featured: boolean;
  publishedAt: string;
}

export default function EditBlogPostPage() {
  const params = useParams();
  const postId = params.id as string;
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPost();
  }, [postId]);

  const fetchPost = async () => {
    try {
      const res = await fetch(`/api/admin/blog/${postId}`);
      if (res.ok) {
        const data = await res.json();
        setPost(data.post);
      } else {
        setError('Post not found');
      }
    } catch (err) {
      console.error('Error fetching post:', err);
      setError('Failed to load post');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Column fillWidth fillHeight horizontal="center" vertical="center">
        <Text variant="body-default-m" onBackground="neutral-weak">
          Loading...
        </Text>
      </Column>
    );
  }

  if (error || !post) {
    return (
      <Column fillWidth fillHeight horizontal="center" vertical="center">
        <Text variant="body-default-m" style={{ color: 'var(--danger-strong)' }}>
          {error || 'Post not found'}
        </Text>
      </Column>
    );
  }

  return (
    <BlogPostForm
      mode="edit"
      postId={postId}
      initialData={{
        ...post,
        summary: post.summary || '',
        location: post.location || '',
        coordinates: post.coordinates || '',
        image: post.image || '',
        tags: post.tags || [],
        publishedAt: new Date(post.publishedAt).toISOString().split('T')[0],
      }}
    />
  );
}
