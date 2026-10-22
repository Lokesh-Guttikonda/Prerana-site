"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search,
  BookOpen,
  Calendar,
  Clock,
  ArrowRight,
  Sparkles,
  Tag,
  Share2,
} from "lucide-react";
import { BlogPost } from "@/data/blogs";
import { useLiveBlogs } from "@/lib/live-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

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
    <div className="pt-28 md:pt-32 pb-24 bg-gradient-to-b from-cream-50 via-white to-amber-50/20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <SectionHeading
          badge="Prerana Insights & Stories"
          title="Articles, Insights & Educational Stories"
          subtitle="Explore thought leadership on rural literacy, child learning psychology, hands-on STEM guides, and community initiatives."
        />

        {/* Featured Hero Article */}
        {featuredPost && selectedCategory === "All" && searchQuery === "" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 bg-white rounded-3xl overflow-hidden border border-saffron-200 shadow-xl hover:shadow-2xl transition-all grid grid-cols-1 lg:grid-cols-12 group"
          >
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto min-h-[280px] sm:min-h-[360px] overflow-hidden bg-amber-100">
              <Image
                src={featuredPost.coverImage}
                alt={featuredPost.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                priority
              />
              <div className="absolute top-4 left-4 bg-saffron-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                ★ Featured Article
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-xs text-warm-500 font-medium">
                  <span className="bg-golden-100 text-golden-800 font-bold px-2.5 py-0.5 rounded-full">
                    {featuredPost.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-saffron-600" />
                    {featuredPost.readTime}
                  </span>
                </div>

                <Link href={`/blog/${featuredPost.slug}`}>
                  <h2 className="text-2xl sm:text-3xl font-bold font-heading text-warm-900 hover:text-saffron-600 transition-colors leading-tight">
                    {featuredPost.title}
                  </h2>
                </Link>

                <p className="text-sm text-warm-600 line-clamp-3 leading-relaxed">
                  {featuredPost.summary}
                </p>
              </div>

              <div className="pt-6 border-t border-warm-100 flex items-center justify-between mt-6">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-saffron-300">
                    <Image
                      src={featuredPost.author.image}
                      alt={featuredPost.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-warm-900 block">{featuredPost.author.name}</span>
                    <span className="text-[11px] text-warm-500 block">{featuredPost.author.role}</span>
                  </div>
                </div>

                <Link 
                  href={`/blog/${featuredPost.slug}`}
                  className="inline-flex items-center justify-center gap-1 rounded-xl bg-saffron-500 px-4 py-2 text-sm font-bold text-white shadow-warm hover:bg-saffron-600 transition-colors"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}

        {/* Filter Controls & Search */}
        <div className="bg-white rounded-3xl p-6 border border-saffron-100 shadow-sm mb-12 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`py-2 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-gradient-to-r from-saffron-500 to-golden-500 text-white shadow-sm"
                      : "bg-warm-50 text-warm-700 hover:bg-warm-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-warm-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search articles & topics..."
                aria-label="Search articles and topics"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-warm-50 border border-warm-200 text-xs focus:outline-none focus:ring-2 focus:ring-saffron-400"
              />
            </div>

          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl overflow-hidden border border-saffron-200/80 shadow-sm hover:shadow-xl transition-all flex flex-col group"
            >
              <Link href={`/blog/${post.slug}`} className="relative aspect-[16/10] w-full bg-amber-50 overflow-hidden block">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-white/95 px-3 py-1 rounded-full text-xs font-bold text-saffron-800 shadow">
                  {post.category}
                </div>
              </Link>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-3 text-[11px] text-warm-500 font-semibold mb-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-saffron-600" />
                    {new Date(post.publishedAt).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-golden-600" />
                    {post.readTime}
                  </span>
                </div>

                <Link href={`/blog/${post.slug}`}>
                  <h3 className="text-lg font-bold font-heading text-warm-900 mb-2.5 group-hover:text-saffron-600 transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h3>
                </Link>

                <p className="text-xs text-warm-600 line-clamp-3 leading-relaxed mb-4 flex-grow">
                  {post.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {(post.tags || []).slice(0, 3).map((tag) => (
                    <span key={tag} className="text-[10px] font-semibold bg-warm-100 text-warm-700 px-2 py-0.5 rounded-md">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-warm-100 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-2.5">
                    <div className="relative w-8 h-8 rounded-full overflow-hidden border border-saffron-200">
                      <Image src={post.author.image} alt={post.author.name} fill className="object-cover" />
                    </div>
                    <span className="text-xs font-bold text-warm-800">{post.author.name}</span>
                  </div>

                  <Link href={`/blog/${post.slug}`} className="text-xs font-bold text-saffron-600 hover:text-saffron-700 flex items-center gap-1">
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
