/**
 * Migrate MDX content to database
 * This script reads all MDX files and inserts them into the Prisma database
 */

const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const prisma = new PrismaClient();

// Read and parse MDX file
function parseMDXFile(filePath) {
  const fileContent = fs.readFileSync(filePath, 'utf8');
  const { data: frontmatter, content } = matter(fileContent);
  return { frontmatter, content };
}

// Get slug from filename
function getSlugFromPath(filePath) {
  const basename = path.basename(filePath, '.mdx');
  return basename;
}

async function migrateBlogPosts() {
  console.log('📝 Migrating blog posts...');

  const blogDir = path.join(process.cwd(), 'src/app/blog/posts');
  const files = fs.readdirSync(blogDir).filter(f => f.endsWith('.mdx'));

  for (const file of files) {
    const filePath = path.join(blogDir, file);
    const slug = getSlugFromPath(filePath);
    const { frontmatter, content } = parseMDXFile(filePath);

    // Check if already exists
    const existing = await prisma.blogPost.findUnique({ where: { slug } });
    if (existing) {
      console.log(`  ⏭️  Skipping existing: ${slug}`);
      continue;
    }

    await prisma.blogPost.create({
      data: {
        slug,
        title: frontmatter.title || slug,
        summary: frontmatter.summary || null,
        content,
        image: frontmatter.image || null,
        location: frontmatter.location || null,
        coordinates: frontmatter.coordinates || null,
        tags: frontmatter.tags || [],
        published: frontmatter.published !== false,
        featured: frontmatter.featured === true,
        publishedAt: frontmatter.publishedAt
          ? new Date(frontmatter.publishedAt)
          : new Date(),
      },
    });

    console.log(`  ✅ Migrated: ${slug}`);
  }
}

async function migrateProjects() {
  console.log('📝 Migrating projects...');

  const projectsDir = path.join(process.cwd(), 'src/app/work/projects');
  const files = fs.readdirSync(projectsDir).filter(f => f.endsWith('.mdx'));

  for (const file of files) {
    const filePath = path.join(projectsDir, file);
    const slug = getSlugFromPath(filePath);
    const { frontmatter, content } = parseMDXFile(filePath);

    // Check if already exists
    const existing = await prisma.project.findUnique({ where: { slug } });
    if (existing) {
      console.log(`  ⏭️  Skipping existing: ${slug}`);
      continue;
    }

    await prisma.project.create({
      data: {
        slug,
        title: frontmatter.title || slug,
        subtitle: frontmatter.subtitle || null,
        summary: frontmatter.summary || null,
        content,
        images: frontmatter.images || (frontmatter.image ? [frontmatter.image] : []),
        destination: frontmatter.location || null,
        location: frontmatter.coordinates || null,
        coordinates: frontmatter.coordinates || null,
        tags: frontmatter.tags || [],
        published: frontmatter.published !== false,
        featured: frontmatter.featured === true,
        publishedAt: frontmatter.publishedAt
          ? new Date(frontmatter.publishedAt)
          : new Date(),
      },
    });

    console.log(`  ✅ Migrated: ${slug}`);
  }
}

async function main() {
  try {
    console.log('\n🚀 Starting content migration...\n');

    await migrateBlogPosts();
    console.log('');
    await migrateProjects();

    console.log('\n✅ Migration complete!\n');
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
