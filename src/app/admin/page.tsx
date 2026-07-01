import { Button, Column, Icon, Row, Text, Heading, Line } from '@once-ui-system/core';
import { prisma } from '@/lib/prisma';

async function getDashboardStats() {
  try {
    const [
      totalBlogPosts,
      publishedBlogPosts,
      totalProjects,
      publishedProjects,
      totalGalleryImages,
      totalMediaAssets,
    ] = await Promise.all([
      prisma.blogPost.count(),
      prisma.blogPost.count({ where: { published: true } }),
      prisma.project.count(),
      prisma.project.count({ where: { published: true } }),
      prisma.galleryImage.count(),
      prisma.mediaAsset.count(),
    ]);

    return {
      blogPosts: { total: totalBlogPosts, published: publishedBlogPosts },
      projects: { total: totalProjects, published: publishedProjects },
      galleryImages: totalGalleryImages,
      mediaAssets: totalMediaAssets,
    };
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return {
      blogPosts: { total: 0, published: 0 },
      projects: { total: 0, published: 0 },
      galleryImages: 0,
      mediaAssets: 0,
    };
  }
}

const statCards = [
  {
    key: 'blog',
    label: 'BLOG POSTS',
    icon: 'file' as const,
    color: 'brand',
  },
  {
    key: 'destinations',
    label: 'DESTINATIONS',
    icon: 'map' as const,
    color: 'accent',
  },
  {
    key: 'gallery',
    label: 'GALLERY IMAGES',
    icon: 'image' as const,
    color: 'brand',
  },
  {
    key: 'media',
    label: 'MEDIA LIBRARY',
    icon: 'folder' as const,
    color: 'accent',
  },
];

export default async function AdminDashboard() {
  const stats = await getDashboardStats();

  const statValues = {
    blog: {
      total: stats.blogPosts.total,
      subtitle: `${stats.blogPosts.published} published · ${stats.blogPosts.total - stats.blogPosts.published} drafts`,
    },
    destinations: {
      total: stats.projects.total,
      subtitle: `${stats.projects.published} published · ${stats.projects.total - stats.projects.published} drafts`,
    },
    gallery: {
      total: stats.galleryImages,
      subtitle: 'Total images in gallery',
    },
    media: {
      total: stats.mediaAssets,
      subtitle: 'Uploaded files',
    },
  };

  return (
    <Column gap={32} fillWidth>
      {/* Header */}
      <Column gap={4}>
        <Row gap={12} vertical="center">
          <Icon name="mapPin" size="m" onBackground="brand-strong" />
          <Heading variant="display-strong-l">Dashboard</Heading>
        </Row>
        <Text variant="body-default-l" onBackground="neutral-weak" paddingLeft="32">
          Welcome back, BK — here's your travel portfolio overview
        </Text>
      </Column>

      <Line background="neutral-alpha-weak" />

      {/* Stats Grid */}
      <Row gap={16} wrap>
        {statCards.map((card) => {
          const data = statValues[card.key as keyof typeof statValues];
          return (
            <Column
              key={card.key}
              padding="24"
              gap={12}
              background={`${card.color}-alpha-weak` as any}
              border={`${card.color}-alpha-medium` as any}
              radius="l"
              style={{ flex: '1', minWidth: '220px' }}
            >
              <Row gap={8} vertical="center" horizontal="between">
                <Text variant="label-default-s" onBackground="neutral-weak">
                  {card.label}
                </Text>
                <Icon name={card.icon} size="s" onBackground={`${card.color}-weak` as any} />
              </Row>
              <Heading variant="display-strong-xl" onBackground={`${card.color}-strong` as any}>
                {data.total}
              </Heading>
              <Text variant="body-default-s" onBackground="neutral-weak">
                {data.subtitle}
              </Text>
            </Column>
          );
        })}
      </Row>

      {/* Quick Actions */}
      <Column gap={16}>
        <Heading variant="heading-strong-l">Quick Actions</Heading>
        <Row gap={12} wrap>
          <Button
            href="/admin/blog/new"
            variant="secondary"
            size="m"
            prefixIcon="file"
          >
            New Blog Post
          </Button>
          <Button
            href="/admin/destinations/new"
            variant="secondary"
            size="m"
            prefixIcon="map"
          >
            New Destination
          </Button>
          <Button
            href="/admin/gallery"
            variant="secondary"
            size="m"
            prefixIcon="image"
          >
            Manage Gallery
          </Button>
        </Row>
      </Column>
    </Column>
  );
}
