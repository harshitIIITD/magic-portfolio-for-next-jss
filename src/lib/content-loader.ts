/**
 * Content Loader
 *
 * Provides cached database queries for content fetching.
 * These functions are used by pages for static and server-side rendering.
 */

import { cache } from 'react';
import { prisma } from './prisma';

/**
 * Get site configuration by key
 */
export const getSiteConfig = cache(async (key: string) => {
  try {
    const config = await prisma.siteConfig.findUnique({
      where: { key },
    });
    return config?.value || null;
  } catch (error) {
    console.error(`Error fetching site config for key ${key}:`, error);
    return null;
  }
});

/**
 * Get all published projects (destinations)
 */
export const getProjects = cache(async () => {
  try {
    const projects = await prisma.project.findMany({
      where: { published: true },
      orderBy: { publishedAt: 'desc' },
    });
    return projects;
  } catch (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
});

/**
 * Get a single project by slug
 */
export const getProjectBySlug = cache(async (slug: string) => {
  try {
    const project = await prisma.project.findUnique({
      where: { slug },
    });
    return project;
  } catch (error) {
    console.error(`Error fetching project with slug ${slug}:`, error);
    return null;
  }
});

/**
 * Get all project slugs (for static generation)
 */
export const getProjectSlugs = cache(async () => {
  try {
    const projects = await prisma.project.findMany({
      where: { published: true },
      select: { slug: true },
    });
    return projects.map((p: { slug: string }) => p.slug);
  } catch (error) {
    console.error('Error fetching project slugs:', error);
    return [];
  }
});

/**
 * Get featured projects
 */
export const getFeaturedProjects = cache(async () => {
  try {
    const projects = await prisma.project.findMany({
      where: { published: true, featured: true },
      orderBy: { publishedAt: 'desc' },
      take: 3,
    });
    return projects;
  } catch (error) {
    console.error('Error fetching featured projects:', error);
    return [];
  }
});

/**
 * Get all published blog posts (travel journal)
 */
export const getBlogPosts = cache(async () => {
  try {
    const posts = await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { publishedAt: 'desc' },
    });
    return posts;
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
});

/**
 * Get a single blog post by slug
 */
export const getBlogPostBySlug = cache(async (slug: string) => {
  try {
    const post = await prisma.blogPost.findUnique({
      where: { slug },
    });
    return post;
  } catch (error) {
    console.error(`Error fetching blog post with slug ${slug}:`, error);
    return null;
  }
});

/**
 * Get all blog post slugs (for static generation)
 */
export const getBlogPostSlugs = cache(async () => {
  try {
    const posts = await prisma.blogPost.findMany({
      where: { published: true },
      select: { slug: true },
    });
    return posts.map((p: { slug: string }) => p.slug);
  } catch (error) {
    console.error('Error fetching blog post slugs:', error);
    return [];
  }
});

/**
 * Get featured blog posts
 */
export const getFeaturedBlogPosts = cache(async () => {
  try {
    const posts = await prisma.blogPost.findMany({
      where: { published: true, featured: true },
      orderBy: { publishedAt: 'desc' },
      take: 3,
    });
    return posts;
  } catch (error) {
    console.error('Error fetching featured blog posts:', error);
    return [];
  }
});

/**
 * Get all published gallery images (photo album)
 */
export const getGalleryImages = cache(async () => {
  try {
    const images = await prisma.galleryImage.findMany({
      where: { published: true },
      orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
    });
    return images;
  } catch (error) {
    console.error('Error fetching gallery images:', error);
    return [];
  }
});

/**
 * Get about sections grouped by type
 */
export const getAboutData = cache(async () => {
  try {
    const sections = await prisma.aboutSection.findMany({
      where: { published: true },
      orderBy: [{ type: 'asc' }, { order: 'asc' }],
    });

    // Group by type
    type SectionType = typeof sections[number];
    const grouped = sections.reduce((acc: Record<string, SectionType[]>, section: SectionType) => {
      if (!acc[section.type]) {
        acc[section.type] = [];
      }
      acc[section.type].push(section);
      return acc;
    }, {} as Record<string, SectionType[]>);

    return grouped;
  } catch (error) {
    console.error('Error fetching about data:', error);
    return {};
  }
});

/**
 * Get about sections by type
 */
export const getAboutSectionsByType = cache(async (type: string) => {
  try {
    const sections = await prisma.aboutSection.findMany({
      where: { published: true, type },
      orderBy: { order: 'asc' },
    });
    return sections;
  } catch (error) {
    console.error(`Error fetching about sections of type ${type}:`, error);
    return [];
  }
});

/**
 * Get all media assets
 */
export const getMediaAssets = cache(async () => {
  try {
    const assets = await prisma.mediaAsset.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return assets;
  } catch (error) {
    console.error('Error fetching media assets:', error);
    return [];
  }
});

/**
 * Search projects by query
 */
export const searchProjects = cache(async (query: string) => {
  try {
    const projects = await prisma.project.findMany({
      where: {
        published: true,
        OR: [
          { title: { contains: query, mode: 'insensitive' } },
          { summary: { contains: query, mode: 'insensitive' } },
          { destination: { contains: query, mode: 'insensitive' } },
        ],
      },
      orderBy: { publishedAt: 'desc' },
    });
    return projects;
  } catch (error) {
    console.error('Error searching projects:', error);
    return [];
  }
});

/**
 * Search blog posts by query
 */
export const searchBlogPosts = cache(async (query: string) => {
  try {
    const posts = await prisma.blogPost.findMany({
      where: {
        published: true,
        OR: [
          { title: { contains: query, mode: 'insensitive' } },
          { summary: { contains: query, mode: 'insensitive' } },
          { location: { contains: query, mode: 'insensitive' } },
        ],
      },
      orderBy: { publishedAt: 'desc' },
    });
    return posts;
  } catch (error) {
    console.error('Error searching blog posts:', error);
    return [];
  }
});
