"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Clock,
  ArrowLeft,
  Share2,
  CheckCircle2,
  Tag,
  MessageSquare,
  ArrowRight,
  Send,
} from "lucide-react";
import { BlogPost } from "@/data/blogs";
import { useLiveBlogs } from "@/lib/live-data";
import { saveLead } from "@/lib/leads";

interface Props {
  blog: BlogPost;
  relatedBlogs: BlogPost[];
}

function renderFormattedText(text: string): React.ReactNode[] {
  // Regex to split bold (**text**) and italic (*text*)
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-bold text-warm-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={index} className="italic text-warm-800">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

export function BlogDetailClient({ blog: initialBlog, relatedBlogs }: Props) {
  const liveBlogs = useLiveBlogs();
  const blog = liveBlogs.find((b) => b.id === initialBlog.id || b.slug === initialBlog.slug) || initialBlog;

  const [commentName, setCommentName] = useState("");
  const [commentContact, setCommentContact] = useState("");
  const [commentText, setCommentText] = useState("");
  const [commentSubmitted, setCommentSubmitted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const timersRef = useRef<NodeJS.Timeout[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const handleShare = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(window.location.href)
        .then(() => {
          setCopiedLink(true);
          const t1 = setTimeout(() => setCopiedLink(false), 3000);
          timersRef.current.push(t1);
        })
        .catch(() => {});
    }
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName || !commentText) return;

    const isEmail = commentContact.includes("@");
    saveLead({
      type: "contact",
      name: commentName,
      email: isEmail ? commentContact : "",
      phone: !isEmail ? commentContact : "",
      subject: `Question/Comment on Article: "${blog.title}"`,
      message: `Reader Question on Article (${blog.title}):\n${commentText}\nContact provided: ${commentContact || "None"}`,
    });

    setCommentSubmitted(true);
    setCommentName("");
    setCommentContact("");
    setCommentText("");
    const t2 = setTimeout(() => setCommentSubmitted(false), 5000);
    timersRef.current.push(t2);
  };

  return (
    <article className="pt-28 md:pt-32 pb-24 bg-gradient-to-b from-cream-50 via-white to-amber-50/20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold text-warm-600 hover:text-saffron-600 transition-colors bg-white px-4 py-2 rounded-xl border border-warm-200 shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Articles</span>
          </Link>
        </div>

        {/* Category & Read Time */}
        <div className="flex flex-wrap items-center gap-3 text-xs mb-4">
          <span className="bg-saffron-100 text-saffron-800 font-bold px-3 py-1 rounded-full border border-saffron-200">
            {blog.category}
          </span>
          <span className="text-warm-500 font-medium flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-saffron-600" />
            {new Date(blog.publishedAt).toLocaleDateString("en-IN", { month: "long", day: "numeric", year: "numeric" })}
          </span>
          <span className="text-warm-300">•</span>
          <span className="text-warm-500 font-medium flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-golden-600" />
            {blog.readTime}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-warm-900 leading-tight mb-6 tracking-tight">
          {blog.title}
        </h1>

        {/* Summary Lead */}
        <p className="text-base sm:text-lg text-warm-700 leading-relaxed font-medium mb-8 bg-amber-50/70 p-5 rounded-2xl border border-amber-200/80">
          {blog.summary}
        </p>

        {/* Author Bar & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-saffron-100 shadow-sm mb-10">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-2xl overflow-hidden border-2 border-saffron-300 shadow-sm shrink-0">
              <Image src={blog.author.image} alt={blog.author.name} fill className="object-cover" />
            </div>
            <div>
              <span className="font-bold text-sm text-warm-900 block">{blog.author.name}</span>
              <span className="text-xs text-warm-500 block">{blog.author.role}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="py-2 px-3.5 rounded-xl bg-warm-100 hover:bg-warm-200 text-warm-800 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copiedLink ? "Link Copied!" : "Share Article"}</span>
            </button>
          </div>
        </div>

        {/* Cover Graphic Banner */}
        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-xl mb-12 border-4 border-white bg-amber-100">
          <Image src={blog.coverImage} alt={blog.title} fill className="object-cover" priority />
        </div>

        {/* Main Markdown / Text Content */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-saffron-100 shadow-sm prose prose-amber max-w-none mb-12">
          <div className="space-y-6 text-warm-800 leading-relaxed font-normal text-base sm:text-lg">
            {blog.content.split("\n\n").map((para, i) => {
              const trimmed = para.trim();
              if (trimmed.startsWith("# ")) {
                return (
                  <h2 key={i} className="text-2xl sm:text-3xl font-bold font-heading text-warm-900 pt-4 pb-1 border-b border-warm-100">
                    {renderFormattedText(trimmed.replace(/^#\s+/, ""))}
                  </h2>
                );
              }
              if (trimmed.startsWith("## ")) {
                return (
                  <h3 key={i} className="text-xl sm:text-2xl font-bold font-heading text-warm-900 pt-4">
                    {renderFormattedText(trimmed.replace(/^##\s+/, ""))}
                  </h3>
                );
              }
              if (trimmed.startsWith("### ")) {
                return (
                  <h4 key={i} className="text-lg font-bold font-heading text-saffron-800 pt-2">
                    {renderFormattedText(trimmed.replace(/^###\s+/, ""))}
                  </h4>
                );
              }
              if (trimmed.startsWith("> ")) {
                return (
                  <blockquote key={i} className="border-l-4 border-saffron-500 bg-amber-50/70 p-4 rounded-r-2xl italic text-warm-800 font-medium">
                    {renderFormattedText(trimmed.replace(/^>\s+/, ""))}
                  </blockquote>
                );
              }

              // Check if paragraph contains numbered list items
              const lines = trimmed.split("\n").map((l) => l.trim()).filter(Boolean);
              const isNumberedList = lines.length > 1 && lines.every((l) => /^\d+\.\s+/.test(l));
              if (isNumberedList) {
                return (
                  <ol key={i} className="list-decimal pl-6 space-y-2.5 my-4">
                    {lines.map((line, lineIdx) => (
                      <li key={lineIdx} className="text-warm-800 leading-relaxed">
                        {renderFormattedText(line.replace(/^\d+\.\s+/, ""))}
                      </li>
                    ))}
                  </ol>
                );
              }

              // Check if paragraph contains bulleted list items
              const isBulletList = lines.length > 1 && lines.every((l) => /^[-*]\s+/.test(l));
              if (isBulletList) {
                return (
                  <ul key={i} className="list-disc pl-6 space-y-2 my-4">
                    {lines.map((line, lineIdx) => (
                      <li key={lineIdx} className="text-warm-800 leading-relaxed">
                        {renderFormattedText(line.replace(/^[-*]\s+/, ""))}
                      </li>
                    ))}
                  </ul>
                );
              }

              return (
                <p key={i} className="leading-relaxed">
                  {renderFormattedText(trimmed)}
                </p>
              );
            })}
          </div>

          {/* Tags */}
          <div className="pt-8 border-t border-warm-100 mt-10 flex flex-wrap items-center gap-2">
            <Tag className="w-4 h-4 text-saffron-600 mr-1" />
            {(blog.tags || []).map((tag) => (
              <span key={tag} className="text-xs font-semibold bg-warm-100 text-warm-800 px-3 py-1 rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Reader Question / Feedback Section */}
        <div className="bg-gradient-to-br from-warm-900 to-warm-950 rounded-3xl p-6 sm:p-10 text-white shadow-xl mb-16">
          <div className="flex items-center gap-2 text-golden-400 font-bold text-xs uppercase tracking-wider mb-2">
            <MessageSquare className="w-4 h-4" />
            <span>Have a Question or Idea for Our Educators?</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold font-heading mb-2">
            Join the Discussion with Prerana Foundation
          </h3>
          <p className="text-warm-300 text-xs sm:text-sm leading-relaxed mb-6">
            Are you an educator or parent looking to implement these ideas in your school? Send your thoughts to our editorial desk.
          </p>

          {commentSubmitted ? (
            <div className="bg-emerald-600 text-white p-4 rounded-2xl flex items-center gap-2 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5" />
              <span>Thank you! Your feedback has been sent to Editor G. Nareshkumar.</span>
            </div>
          ) : (
            <form onSubmit={handleCommentSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Your Name & School/Location *"
                  aria-label="Your Name and School or Location"
                  value={commentName}
                  onChange={(e) => setCommentName(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-warm-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-golden-400"
                />
                <input
                  type="text"
                  placeholder="Your Email or WhatsApp Number"
                  aria-label="Your Email or WhatsApp Number"
                  value={commentContact}
                  onChange={(e) => setCommentContact(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-warm-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-golden-400"
                />
              </div>
              <textarea
                rows={3}
                required
                placeholder="Write your question, comment, or experience... *"
                aria-label="Your question, comment, or experience"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-warm-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-golden-400 resize-none"
              />
              <button
                type="submit"
                className="py-3 px-6 rounded-2xl bg-gradient-to-r from-saffron-500 to-golden-500 hover:from-saffron-600 hover:to-golden-600 text-white font-bold text-xs shadow-warm flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit to Editorial Desk</span>
              </button>
            </form>
          )}
        </div>

        {/* Related Articles */}
        {relatedBlogs.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold font-heading text-warm-900 mb-6">
              Related Articles & Insights
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedBlogs.map((r) => (
                <Link
                  key={r.id}
                  href={`/blog/${r.slug}`}
                  className="bg-white rounded-3xl p-5 border border-saffron-100 hover:border-saffron-300 hover:shadow-lg transition-all flex flex-col justify-between group"
                >
                  <div className="flex items-center gap-2 text-xs text-saffron-600 font-bold mb-2">
                    <span>{r.category}</span>
                    <span>•</span>
                    <span className="text-warm-500 font-normal">{r.readTime}</span>
                  </div>
                  <h4 className="font-bold text-base text-warm-900 group-hover:text-saffron-600 transition-colors line-clamp-2 mb-2">
                    {r.title}
                  </h4>
                  <p className="text-xs text-warm-600 line-clamp-2 mb-4 leading-relaxed">
                    {r.summary}
                  </p>
                  <span className="text-xs font-bold text-saffron-600 flex items-center gap-1 mt-auto">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </article>
  );
}
