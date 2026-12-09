import { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogDetailClient } from "@/components/blog/BlogDetailClient";
import { INITIAL_BLOGS } from "@/data/blogs";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

function getAllBlogs() {
  try {
    const db = getDb();
    if (db && db.blogs && db.blogs.length > 0) {
      return db.blogs;
    }
  } catch (e) {}
  return INITIAL_BLOGS;
}

export async function generateStaticParams() {
  const blogs = getAllBlogs().filter(b => b.status === 'published');
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blogs = getAllBlogs();
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return {
      title: "Article Not Found | Prerana Magazine",
    };
  }

  return {
    title: `${blog.title} | Prerana Shiksha Foundation`,
    description: blog.summary,
    keywords: [...(blog.tags || []), "Prerana Blog", "Education Telangana", blog.category],
    openGraph: {
      title: blog.title,
      description: blog.summary,
      type: "article",
      publishedTime: blog.publishedAt,
      authors: [blog.author.name],
      images: [
        {
          url: blog.coverImage,
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.summary,
      images: [blog.coverImage],
    },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const blogs = getAllBlogs();
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    notFound();
  }

  const sameCategory = blogs.filter(
    (b) => b.slug !== slug && b.status === "published" && b.category === blog.category
  );
  const otherPublished = blogs.filter(
    (b) => b.slug !== slug && b.status === "published" && b.category !== blog.category
  );
  const relatedBlogs = [...sameCategory, ...otherPublished].slice(0, 2);

  // Article JSON-LD Structured Data for Google SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.summary,
    image: blog.coverImage,
    datePublished: blog.publishedAt,
    author: {
      "@type": "Person",
      name: blog.author.name,
      jobTitle: blog.author.role,
    },
    publisher: {
      "@type": "Organization",
      name: "Prerana Shiksha Foundation",
      logo: {
        "@type": "ImageObject",
        url: "https://www.preranamagazine.com/images/prerana-logo.jpeg",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogDetailClient blog={blog} relatedBlogs={relatedBlogs} />
    </>
  );
}
