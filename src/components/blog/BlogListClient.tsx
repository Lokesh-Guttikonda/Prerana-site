"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Calendar, Clock, ArrowRight } from "lucide-react";
import { BlogPost } from "@/data/blogs";
import { useLiveBlogs } from "@/lib/live-data";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface Props {
  initialBlogs: BlogPost[];
}

const CATEGORIES = [
  "All",
  "Rural Reading Rooms",
  "Foundational Literacy",
  "Hands-on STEM",
  "Cultural Heritage",
  "Child Psychology",
  "Eco Initiatives",
];

export function BlogListClient({ initialBlogs }: Props) {
  const blogs = useLiveBlogs(initialBlogs);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBlogs = useMemo(() => {
    return blogs.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesSearch =
        searchQuery === "" ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (post.tags || []).some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch && post.status === "published";
    });
  }, [blogs, selectedCategory, searchQuery]);

  const featuredPost = blogs[0];

  return (
    <div className="pt-28 md:pt-32 pb-24 bg-gradient-to-b from-sage-100/70 via-ivory-50 to-ivory-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          badge="Prerana Insights & Journal"
          title="Articles, Insights & Educational Stories"
          subtitle="Thought leadership on foundational literacy, child learning psychology, hands-on STEM ideas, and grassroots initiatives."
        />

        {featuredPost && selectedCategory === "All" && searchQuery === "" && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-14 botanical-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 group"
          >
            <div
              className={`lg:col-span-7 relative aspect-[16/10] lg:aspect-auto min-h-[280px] sm:min-h-[360px] overflow-hidden ${
                featuredPost.coverImage.includes("mascot-tiger")
                  ? "bg-white"
                  : "bg-gradient-to-br from-sage-50 to-ivory-100"
              }`}
            >
              <Image
                src={featuredPost.coverImage}
                alt={featuredPost.title}
                fill
                sizes="(max-width: 1024px) 100vw, 680px"
                className={
                  featuredPost.coverImage.includes("mascot-tiger") ||
                  featuredPost.coverImage.includes("/book-") ||
                  featuredPost.coverImage.includes("/mag-cover-")
                    ? "object-contain p-5 group-hover:scale-105 transition-transform duration-700"
                    : "object-cover object-[50%_28%] group-hover:scale-105 transition-transform duration-700"
                }
                priority
              />
              <div className="absolute top-4 left-4 bg-forest-800 text-diya-200 text-xs font-bold px-3.5 py-1.5 rounded-full shadow">
                ★ Featured Article
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between bg-white">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-xs text-warm-500 font-medium">
                  <span className="bg-sage-100 text-forest-800 font-bold px-2.5 py-0.5 rounded-full border border-sage-200">
                    {featuredPost.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-forest-700" />
                    {featuredPost.readTime}
                  </span>
                </div>

                <Link href={`/blog/${featuredPost.slug}`}>
                  <h2 className="text-2xl sm:text-3xl font-bold font-heading text-forest-950 hover:text-forest-700 transition-colors leading-tight">
                    {featuredPost.title}
                  </h2>
                </Link>

                <p className="text-sm text-warm-600 line-clamp-3 leading-relaxed">
                  {featuredPost.summary}
                </p>
              </div>

              <div className="pt-6 border-t border-sage-100 flex items-center justify-between mt-6">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-sage-200 bg-[#F8F5EF] shrink-0">
                    <Image
                      src={featuredPost.author.image}
                      alt={featuredPost.author.name}
                      fill
                      sizes="40px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-forest-950 block">{featuredPost.author.name}</span>
                    <span className="text-[11px] text-warm-500 block">{featuredPost.author.role}</span>
                  </div>
                </div>

                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl btn-forest-primary px-4 py-2 text-sm font-bold"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}

        {/* Filters */}
        <div className="bg-white rounded-2xl p-5 border border-sage-200 shadow-xs mb-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`py-2 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-forest-700 text-white shadow-xs"
                      : "bg-sage-50 text-forest-800 hover:bg-sage-100 border border-sage-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-warm-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search articles & topics..."
                aria-label="Search articles and topics"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-ivory-50 border border-sage-200 text-xs focus:outline-none focus:ring-2 focus:ring-forest-600"
              />
            </div>
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredBlogs.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className="botanical-card overflow-hidden flex flex-col group"
            >
              <Link
                href={`/blog/${post.slug}`}
                className={`relative aspect-[16/10] w-full overflow-hidden block ${
                  post.coverImage.includes("mascot-tiger")
                    ? "bg-white border-b border-sage-100"
                    : "bg-gradient-to-br from-sage-50 to-ivory-100"
                }`}
              >
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 380px"
                  className={
                    post.coverImage.includes("mascot-tiger") ||
                    post.coverImage.includes("/book-") ||
                    post.coverImage.includes("/mag-cover-")
                      ? "object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                      : "object-cover object-[50%_28%] group-hover:scale-105 transition-transform duration-500"
                  }
                />
                <div className="absolute top-3 left-3 bg-white/95 px-3 py-1 rounded-full text-xs font-bold text-forest-800 shadow border border-sage-200">
                  {post.category}
                </div>
              </Link>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-3 text-[11px] text-warm-500 font-semibold mb-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-forest-700" />
                    {new Date(post.publishedAt).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-diya-600" />
                    {post.readTime}
                  </span>
                </div>

                <Link href={`/blog/${post.slug}`}>
                  <h3 className="text-lg font-bold font-heading text-forest-950 mb-2.5 group-hover:text-forest-700 transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h3>
                </Link>

                <p className="text-xs text-warm-600 line-clamp-3 leading-relaxed mb-4 flex-grow">
                  {post.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {(post.tags || []).slice(0, 3).map((tag) => (
                    <span key={tag} className="text-[10px] font-semibold bg-sage-100 text-forest-800 px-2 py-0.5 rounded-md">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-sage-100 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-2.5">
                    <div className="relative w-8 h-8 rounded-full overflow-hidden border border-sage-200 bg-[#F8F5EF] shrink-0">
                      <Image src={post.author.image} alt={post.author.name} fill sizes="32px" className="object-cover object-top" />
                    </div>
                    <span className="text-xs font-bold text-forest-900">{post.author.name}</span>
                  </div>

                  <Link href={`/blog/${post.slug}`} className="text-xs font-bold text-forest-700 hover:text-forest-900 flex items-center gap-1">
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
