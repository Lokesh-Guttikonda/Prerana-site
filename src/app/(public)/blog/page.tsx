import { Metadata } from "next";
import { BlogListClient } from "@/components/blog/BlogListClient";
import { INITIAL_BLOGS } from "@/data/blogs";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Educational Blog & Insights | Rural Literacy & Hands-on STEM",
  description:
    "Explore in-depth articles on Foundational Literacy & Numeracy (FLN), Rural Reading Rooms in Telangana, zero-cost STEM experiments, and child learning psychology by Prerana Shiksha Foundation.",
  keywords: [
    "Prerana Blog",
    "Rural Reading Rooms",
    "FLN Literacy Telangana",
    "Hands-on STEM Kids",
    "Child Storytelling",
    "Children Education Articles",
  ],
};

export default function BlogPage() {
  let blogs = INITIAL_BLOGS.filter((b) => b.status === "published");
  try {
    const db = getDb();
    if (db && db.blogs && db.blogs.length > 0) {
      blogs = db.blogs.filter((b) => b.status === "published");
    }
  } catch (e) {}

  return <BlogListClient initialBlogs={blogs} />;
}
