import { MetadataRoute } from "next";
import { MAGAZINES, BOOKS, ACTIVITIES } from "@/data";
import { INITIAL_BLOGS } from "@/data/blogs";
import { getDb } from "@/lib/db";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.preranashikshafoundation.com";

  let magazines = MAGAZINES;
  let books = BOOKS;
  let activities = ACTIVITIES;
  let blogs = INITIAL_BLOGS;

  try {
    const db = getDb();
    if (db) {
      if (db.magazines && db.magazines.length > 0) magazines = db.magazines;
      if (db.books && db.books.length > 0) books = db.books;
      if (db.activities && db.activities.length > 0) activities = db.activities;
      if (db.blogs && db.blogs.length > 0) blogs = db.blogs;
    }
  } catch (e) {}

  const parseDateSafe = (dateStr?: string, fallback = new Date("2026-09-25")): Date => {
    if (!dateStr) return fallback;
    try {
      const parsed = new Date(dateStr);
      return isNaN(parsed.getTime()) ? fallback : parsed;
    } catch {
      return fallback;
    }
  };

  // Static routes
  const staticRoutes = [
    "",
    "/magazines",
    "/books",
    "/daily-learning",
    "/activities",
    "/blog",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-09-25"),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Dynamic Magazine Routes
  const magazineRoutes = magazines.map((mag) => ({
    url: `${baseUrl}/magazines/${mag.slug}`,
    lastModified: parseDateSafe(mag.monthYear),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  // Dynamic Book Routes
  const bookRoutes = books.map((book) => ({
    url: `${baseUrl}/books/${book.slug}`,
    lastModified: new Date("2026-09-25"),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  // Dynamic Activity Routes
  const activityRoutes = activities.map((act) => ({
    url: `${baseUrl}/activities/${act.slug}`,
    lastModified: parseDateSafe(act.date),
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  // Dynamic Blog Routes (only published)
  const blogRoutes = blogs
    .filter((blog) => blog.status === "published")
    .map((blog) => {
      let lastModified = new Date("2026-09-25");
      try {
        const d = new Date(blog.publishedAt || Date.now());
        if (!isNaN(d.getTime())) {
          lastModified = d;
        }
      } catch (e) {}

      return {
        url: `${baseUrl}/blog/${blog.slug}`,
        lastModified,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      };
    });

  return [...staticRoutes, ...magazineRoutes, ...bookRoutes, ...activityRoutes, ...blogRoutes];
}
