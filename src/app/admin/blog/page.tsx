'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Column, Row, Heading, Button, Input, Text } from '@once-ui-system/core';
import { DataTable, TableColumn } from '@/components/admin/DataTable';
import { format } from 'date-fns';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  published: boolean;
  featured: boolean;
  publishedAt: string;
  createdAt: string;
}

export default function BlogListPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'published' | 'draft' | 'featured'>('all');

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    filterPosts();
  }, [posts, searchQuery, filter]);

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/admin/blog');
      if (res.ok) {
        const data = await res.json();
        setPosts(data.posts || []);
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterPosts = () => {
    let filtered = [...posts];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter((post) =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply status filter
    if (filter === 'published') {
      filtered = filtered.filter((post) => post.published);
    } else if (filter === 'draft') {
      filtered = filtered.filter((post) => !post.published);
    } else if (filter === 'featured') {
      filtered = filtered.filter((post) => post.featured);
    }

    setFilteredPosts(filtered);
  };

  const handleEdit = (post: BlogPost) => {
    router.push(`/admin/blog/${post.id}`);
  };

  const handleDelete = async (post: BlogPost) => {
    if (!confirm(`Are you sure you want to delete "${post.title}"?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/blog/${post.id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setPosts(posts.filter((p) => p.id !== post.id));
      } else {
        alert('Failed to delete post');
      }
    } catch (error) {
      console.error('Error deleting post:', error);
      alert('Error deleting post');
    }
  };

  const columns: TableColumn<BlogPost>[] = [
    {
      key: 'title',
      label: 'Title',
      width: '3',
      render: (value, row) => (
        <Column gap={4}>
          <Text variant="body-default-m" onBackground="neutral-strong">
            {value}
          </Text>
          <Text variant="body-default-s" onBackground="neutral-weak">
            /{row.slug}
          </Text>
        </Column>
      ),
    },
    {
      key: 'published',
      label: 'Status',
      width: '1',
      render: (value) => (
        <Text
          variant="label-default-s"
          style={{
            padding: '4px 8px',
            borderRadius: '4px',
            backgroundColor: value
              ? 'var(--success-alpha-weak)'
              : 'var(--neutral-alpha-weak)',
            color: value ? 'var(--success-strong)' : 'var(--neutral-strong)',
          }}
        >
          {value ? 'Published' : 'Draft'}
        </Text>
      ),
    },
    {
      key: 'featured',
      label: 'Featured',
      width: '1',
      render: (value) => (
        <Text variant="body-default-m" onBackground="neutral-medium">
          {value ? '⭐' : '-'}
        </Text>
      ),
    },
    {
      key: 'publishedAt',
      label: 'Date',
      width: '1',
      render: (value) => (
        <Text variant="body-default-s" onBackground="neutral-medium">
          {format(new Date(value), 'MMM d, yyyy')}
        </Text>
      ),
    },
  ];

  if (loading) {
    return (
      <Column fillWidth fillHeight horizontal="center" vertical="center">
        <Text variant="body-default-m" onBackground="neutral-weak">
          Loading...
        </Text>
      </Column>
    );
  }

  return (
    <Column fillWidth gap={24}>
      {/* Header */}
      <Row fillWidth horizontal="between" vertical="center">
        <Heading variant="display-strong-s">Blog Posts</Heading>
        <Button
          variant="primary"
          size="m"
          prefixIcon="add"
          onClick={() => router.push('/admin/blog/new')}
        >
          New Post
        </Button>
      </Row>

      {/* Filters */}
      <Row fillWidth gap={16} wrap>
        <Input
          id="search"
          label=""
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ flex: '1', minWidth: '200px' }}
          placeholder="Search by title..."
        />
        <Row gap={8}>
          <Button
            variant={filter === 'all' ? 'secondary' : 'tertiary'}
            size="m"
            onClick={() => setFilter('all')}
          >
            All ({posts.length})
          </Button>
          <Button
            variant={filter === 'published' ? 'secondary' : 'tertiary'}
            size="m"
            onClick={() => setFilter('published')}
          >
            Published ({posts.filter((p) => p.published).length})
          </Button>
          <Button
            variant={filter === 'draft' ? 'secondary' : 'tertiary'}
            size="m"
            onClick={() => setFilter('draft')}
          >
            Draft ({posts.filter((p) => !p.published).length})
          </Button>
          <Button
            variant={filter === 'featured' ? 'secondary' : 'tertiary'}
            size="m"
            onClick={() => setFilter('featured')}
          >
            Featured ({posts.filter((p) => p.featured).length})
          </Button>
        </Row>
      </Row>

      {/* Table */}
      <DataTable
        columns={columns}
        data={filteredPosts}
        onEdit={handleEdit}
        onDelete={handleDelete}
        emptyMessage={
          searchQuery || filter !== 'all'
            ? 'No posts match your filters'
            : 'No blog posts yet. Create your first post!'
        }
      />
    </Column>
  );
}
