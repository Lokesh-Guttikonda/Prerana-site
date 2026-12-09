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
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-bold text-forest-950">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={index} className="italic text-forest-900">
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
    <article className="pt-28 md:pt-32 pb-24 bg-gradient-to-b from-sage-100/60 via-ivory-50 to-ivory-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold text-forest-800 hover:text-forest-950 transition-colors bg-white px-4 py-2 rounded-xl border border-sage-200 shadow-2xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Articles</span>
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs mb-4">
          <span className="bg-sage-100 text-forest-800 font-bold px-3 py-1 rounded-full border border-sage-200">
            {blog.category}
          </span>
          <span className="text-warm-500 font-medium flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-forest-700" />
            {new Date(blog.publishedAt).toLocaleDateString("en-IN", { month: "long", day: "numeric", year: "numeric" })}
          </span>
          <span className="text-warm-300">•</span>
          <span className="text-warm-500 font-medium flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-diya-600" />
            {blog.readTime}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-forest-950 leading-tight mb-6 tracking-tight">
          {blog.title}
        </h1>

        <p className="text-base sm:text-lg text-warm-700 leading-relaxed font-medium mb-8 bg-sage-50 p-5 rounded-2xl border border-sage-200">
          {blog.summary}
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-sage-200 shadow-2xs mb-10">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-2xl overflow-hidden border border-sage-200 bg-[#F8F5EF] shrink-0">
              <Image src={blog.author.image} alt={blog.author.name} fill sizes="48px" className="object-cover object-top" />
            </div>
            <div>
              <span className="font-bold text-sm text-forest-950 block">{blog.author.name}</span>
              <span className="text-xs text-warm-500 block">{blog.author.role}</span>
            </div>
          </div>

          <button
            onClick={handleShare}
            className="py-2 px-3.5 rounded-xl bg-sage-50 hover:bg-sage-100 text-forest-800 border border-sage-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copiedLink ? "Link Copied!" : "Share Article"}</span>
          </button>
        </div>

        <div
          className={`relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-xl mb-12 border-2 border-white ${
            blog.coverImage.includes("mascot-tiger")
              ? "bg-white"
              : "bg-gradient-to-br from-sage-50 to-ivory-100"
          }`}
        >
          <Image
            src={blog.coverImage}
            alt={blog.title}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className={
              blog.coverImage.includes("mascot-tiger") ||
              blog.coverImage.includes("/book-") ||
              blog.coverImage.includes("/mag-cover-")
                ? "object-contain p-6"
                : "object-cover object-[50%_28%]"
            }
            priority
          />
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-sage-200 shadow-xs max-w-none mb-12">
          <div className="space-y-6 text-warm-800 leading-relaxed font-normal text-base sm:text-lg">
            {blog.content.split("\n\n").map((para, i) => {
              const trimmed = para.trim();
              if (trimmed.startsWith("# ")) {
                return (
                  <h2 key={i} className="text-2xl sm:text-3xl font-bold font-heading text-forest-950 pt-4 pb-1 border-b border-sage-100">
                    {renderFormattedText(trimmed.replace(/^#\s+/, ""))}
                  </h2>
                );
              }
              if (trimmed.startsWith("## ")) {
                return (
                  <h3 key={i} className="text-xl sm:text-2xl font-bold font-heading text-forest-950 pt-4">
                    {renderFormattedText(trimmed.replace(/^##\s+/, ""))}
                  </h3>
                );
              }
              if (trimmed.startsWith("### ")) {
                return (
                  <h4 key={i} className="text-lg font-bold font-heading text-forest-800 pt-2">
                    {renderFormattedText(trimmed.replace(/^###\s+/, ""))}
                  </h4>
                );
              }
              if (trimmed.startsWith("> ")) {
                return (
                  <blockquote key={i} className="border-l-4 border-forest-600 bg-sage-50 p-4 rounded-r-2xl italic text-forest-950 font-medium">
                    {renderFormattedText(trimmed.replace(/^>\s+/, ""))}
                  </blockquote>
                );
              }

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

          <div className="pt-8 border-t border-sage-100 mt-10 flex flex-wrap items-center gap-2">
            <Tag className="w-4 h-4 text-forest-700 mr-1" />
            {(blog.tags || []).map((tag) => (
              <span key={tag} className="text-xs font-semibold bg-sage-100 text-forest-800 px-3 py-1 rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Feedback Box */}
        <div className="bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950 rounded-3xl p-6 sm:p-10 text-white shadow-xl mb-16 border border-forest-700">
          <div className="flex items-center gap-2 text-diya-300 font-bold text-xs uppercase tracking-wider mb-2">
            <MessageSquare className="w-4 h-4" />
            <span>Have a Question or Idea for Our Educators?</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold font-heading mb-2">
            Join the Discussion with Prerana Foundation
          </h3>
          <p className="text-forest-100/90 text-xs sm:text-sm leading-relaxed mb-6">
            Are you an educator or parent interested in implementing these ideas at school? Share your note with our editorial desk.
          </p>

          {commentSubmitted ? (
            <div className="bg-forest-700 text-white p-4 rounded-2xl flex items-center gap-2 font-bold text-sm border border-forest-500">
              <CheckCircle2 className="w-5 h-5 text-diya-300" />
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
                  className="w-full px-4 py-3 rounded-xl bg-white/15 border border-white/20 text-white placeholder-forest-200/70 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-diya-300"
                />
                <input
                  type="text"
                  placeholder="Your Email or WhatsApp Number"
                  aria-label="Your Email or WhatsApp Number"
                  value={commentContact}
                  onChange={(e) => setCommentContact(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/15 border border-white/20 text-white placeholder-forest-200/70 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-diya-300"
                />
              </div>
              <textarea
                rows={3}
                required
                placeholder="Write your question, comment, or experience... *"
                aria-label="Your question, comment, or experience"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/15 border border-white/20 text-white placeholder-forest-200/70 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-diya-300 resize-none"
              />
              <button
                type="submit"
                className="py-3 px-6 rounded-xl bg-white text-forest-900 hover:bg-diya-100 font-bold text-xs shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit to Editorial Desk</span>
              </button>
            </form>
          )}
        </div>

        {relatedBlogs.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold font-heading text-forest-950 mb-6">
              Related Articles &amp; Insights
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedBlogs.map((r) => (
                <Link
                  key={r.id}
                  href={`/blog/${r.slug}`}
                  className="botanical-card p-5 flex flex-col justify-between group"
                >
                  <div className="flex items-center gap-2 text-xs text-forest-700 font-bold mb-2">
                    <span>{r.category}</span>
                    <span>•</span>
                    <span className="text-warm-500 font-normal">{r.readTime}</span>
                  </div>
                  <h4 className="font-bold text-base text-forest-950 group-hover:text-forest-700 transition-colors line-clamp-2 mb-2">
                    {r.title}
                  </h4>
                  <p className="text-xs text-warm-600 line-clamp-2 mb-4 leading-relaxed">
                    {r.summary}
                  </p>
                  <span className="text-xs font-bold text-forest-700 flex items-center gap-1 mt-auto">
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
