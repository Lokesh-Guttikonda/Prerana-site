"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FileText,
  PlusCircle,
  Edit,
  Trash2,
  Eye,
  CheckCircle2,
  Clock,
  Calendar,
  X,
  Search,
  Tag,
} from "lucide-react";
import { BlogPost, INITIAL_BLOGS } from "@/data/blogs";

const STORAGE_KEY = "prerana_admin_blogs";

export default function AdminBlogsPage() {
  const [blogsList, setBlogsList] = useState<BlogPost[]>(INITIAL_BLOGS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [successToast, setSuccessToast] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Load from server and localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setBlogsList(JSON.parse(stored));
    } catch (e) {}

    fetch("/api/blogs")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.blogs)) {
          setBlogsList(data.blogs);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data.blogs));
        }
      })
      .catch(() => {});
  }, []);

  const updateList = (newList: BlogPost[], actionPayload?: { type: "create" | "update" | "delete"; data?: any; id?: string }) => {
    setBlogsList(newList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("prerana_blogs_updated"));
      }
    } catch (e) {}

    if (actionPayload) {
      if (actionPayload.type === "create") {
        fetch("/api/blogs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(actionPayload.data),
        }).catch(() => {});
      } else if (actionPayload.type === "update") {
        fetch("/api/blogs", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(actionPayload.data),
        }).catch(() => {});
      } else if (actionPayload.type === "delete") {
        fetch(`/api/blogs?id=${actionPayload.id}`, {
          method: "DELETE",
        }).catch(() => {});
      }
    }
  };

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  // Form State
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<BlogPost["category"]>("Foundational Literacy");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [readTime, setReadTime] = useState("5 min read");
  const [coverImage, setCoverImage] = useState("/images/act-reading-room-formal.jpg");
  const [tags, setTags] = useState("Literacy, Education, Rural");
  const [status, setStatus] = useState<BlogPost["status"]>("published");
  const [authorName, setAuthorName] = useState("G. Nareshkumar");
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.success && data.url) {
        setCoverImage(data.url);
      } else {
        alert(data.error || "Upload failed");
      }
    } catch (err) {
      alert("Error uploading file to server");
    } finally {
      setIsUploading(false);
    }
  };

  const getAuthorDetails = (name: string) => {
    switch (name) {
      case "Mrs. Parijatha Venkata Narendra":
        return {
          name: "Mrs. Parijatha Venkata Narendra",
          role: "Director & Founder",
          image: "/images/founder-parijatha-portrait.jpg",
        };
      case "K. Srilatha":
        return {
          name: "K. Srilatha",
          role: "Editorial & Content Associate",
          image: "/images/editor-nareshkumar-portrait.jpg",
        };
      case "Guest Educator":
        return {
          name: "Prerana Education Desk",
          role: "Guest Contributor",
          image: "/images/editor-nareshkumar-portrait.jpg",
        };
      default:
        return {
          name: "G. Nareshkumar",
          role: "Director & Editor-in-Chief",
          image: "/images/editor-nareshkumar-portrait.jpg",
        };
    }
  };

  const openCreateModal = () => {
    setEditingBlog(null);
    setTitle("");
    setCategory("Foundational Literacy");
    setSummary("");
    setContent("");
    setReadTime("5 min read");
    setCoverImage("/images/act-reading-room-formal.jpg");
    setTags("Literacy, Education, Rural");
    setStatus("published");
    setAuthorName("G. Nareshkumar");
    setIsModalOpen(true);
  };

  const openEditModal = (blog: BlogPost) => {
    setEditingBlog(blog);
    setTitle(blog.title);
    setCategory(blog.category);
    setSummary(blog.summary);
    setContent(blog.content);
    setReadTime(blog.readTime);
    setCoverImage(blog.coverImage);
    setTags(blog.tags.join(", "));
    setStatus(blog.status);
    setAuthorName(blog.author?.name || "G. Nareshkumar");
    setIsModalOpen(true);
  };

  const handleSaveBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    const parsedTags = tags.split(",").map((t) => t.trim()).filter(Boolean);
    const author = getAuthorDetails(authorName);

    if (editingBlog) {
      const updatedBlog: BlogPost = {
        ...editingBlog,
        title,
        category,
        summary,
        content,
        author,
        readTime,
        coverImage,
        tags: parsedTags,
        status,
      };
      const updated = blogsList.map((b) => (b.id === editingBlog.id ? updatedBlog : b));
      updateList(updated, { type: "update", data: updatedBlog });
    } else {
      const newBlog: BlogPost = {
        id: `blog-${Date.now()}`,
        slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title,
        category,
        summary,
        content,
        author,
        publishedAt: new Date().toISOString().slice(0, 10),
        readTime,
        coverImage,
        tags: parsedTags,
        status,
      };
      updateList([newBlog, ...blogsList], { type: "create", data: newBlog });
    }

    setIsModalOpen(false);
    setSuccessToast(true);
    setTimeout(() => setSuccessToast(false), 3500);
  };

  const handleDeleteBlog = (id: string) => {
    if (confirm("Are you sure you want to delete this blog post?")) {
      updateList(blogsList.filter((b) => b.id !== id), { type: "delete", id });
    }
  };

  const filtered = blogsList.filter(
    (b) =>
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      
      {/* Toast */}
      {successToast && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 font-bold text-sm animate-bounce">
          <CheckCircle2 className="w-5 h-5" />
          <span>Article Saved to Database Successfully!</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-saffron-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-saffron-600">
            Publishing & Thought Leadership
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-warm-900 mt-1">
            Blog Articles Manager
          </h1>
          <p className="text-xs sm:text-sm text-warm-500">
            Write, edit, and manage educational articles and foundation news.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="py-3 px-6 rounded-2xl bg-gradient-to-r from-saffron-500 to-golden-500 hover:from-saffron-600 hover:to-golden-600 text-white font-bold text-xs sm:text-sm shadow-warm flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Write New Article</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-3xl p-4 border border-warm-100 shadow-sm flex items-center justify-between">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 text-warm-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search articles by title or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-warm-50 border border-warm-200 text-xs focus:outline-none focus:ring-2 focus:ring-saffron-400"
          />
        </div>
        <span className="text-xs font-bold text-warm-500 pr-2">
          {filtered.length} Articles Total
        </span>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((blog) => (
          <div
            key={blog.id}
            className="bg-white rounded-3xl p-5 border border-saffron-100 shadow-sm hover:shadow-lg transition-all flex flex-col group relative"
          >
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-4 bg-amber-50 border border-saffron-100">
              <Image src={blog.coverImage} alt={blog.title} fill className="object-cover" />
              <div className="absolute top-3 left-3 bg-white/95 text-saffron-800 text-xs font-bold px-2.5 py-0.5 rounded-full shadow">
                {blog.category}
              </div>
              <div className="absolute top-3 right-3 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow capitalize">
                {blog.status}
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-warm-500 font-semibold mb-2">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-saffron-600" />
                {blog.publishedAt}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-golden-600" />
                {blog.readTime}
              </span>
            </div>

            <h3 className="font-bold text-base text-warm-900 line-clamp-2 mb-2 group-hover:text-saffron-600 transition-colors">
              {blog.title}
            </h3>

            <p className="text-xs text-warm-600 line-clamp-2 leading-relaxed mb-4 flex-grow">
              {blog.summary}
            </p>

            <div className="pt-3 border-t border-warm-100 flex items-center justify-between text-xs">
              <span className="text-xs font-bold text-warm-700">{blog.author.name}</span>
              
              <div className="flex items-center gap-1.5">
                <Link
                  href={`/blog/${blog.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 text-warm-600 hover:bg-warm-100 rounded-lg transition-colors"
                  title="View Live Article"
                >
                  <Eye className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => openEditModal(blog)}
                  className="p-1.5 text-saffron-600 hover:bg-saffron-50 rounded-lg transition-colors cursor-pointer"
                  title="Edit Article"
                >
                  <Edit className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleDeleteBlog(blog.id)}
                  className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                  title="Delete Article"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Article Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-warm-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-modal-title"
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full border-2 border-saffron-300 shadow-2xl relative my-8"
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-warm-400 hover:text-warm-800 hover:bg-warm-100 cursor-pointer"
              aria-label="Close article dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-saffron-100 text-saffron-600 flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h2 id="blog-modal-title" className="text-xl font-bold font-heading text-warm-900">
                  {editingBlog ? "Edit Blog Article" : "Write New Educational Article"}
                </h2>
                <span className="text-xs text-warm-500">
                  {editingBlog ? `Updating "${editingBlog.title}"` : "Publish insights for teachers and parents"}
                </span>
              </div>
            </div>

            <form onSubmit={handleSaveBlog} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Article Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. How Daily Reading Circles Accelerate Child Vocabulary"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  >
                    <option value="Rural Reading Rooms">Rural Reading Rooms</option>
                    <option value="Foundational Literacy">Foundational Literacy</option>
                    <option value="Hands-on STEM">Hands-on STEM</option>
                    <option value="Cultural Heritage">Cultural Heritage</option>
                    <option value="Child Psychology">Child Psychology</option>
                    <option value="Eco Initiatives">Eco Initiatives</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Estimated Read Time</label>
                  <input
                    type="text"
                    value={readTime}
                    onChange={(e) => setReadTime(e.target.value)}
                    placeholder="e.g. 5 min read"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Author</label>
                  <select
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  >
                    <option value="G. Nareshkumar">G. Nareshkumar (Editor in Chief)</option>
                    <option value="Mrs. Parijatha Venkata Narendra">Mrs. Parijatha (Founder)</option>
                    <option value="K. Srilatha">K. Srilatha (Editorial)</option>
                    <option value="Guest Educator">Prerana Education Desk</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Publishing Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  >
                    <option value="published">Published (Live on Website)</option>
                    <option value="draft">Draft (Private)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Cover Image</label>
                  <div className="space-y-1.5">
                    <select
                      value={coverImage}
                      onChange={(e) => setCoverImage(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-warm-200 text-xs focus:outline-none focus:ring-2 focus:ring-saffron-400"
                    >
                      <option value="/images/act-reading-room-formal.jpg">Reading Room Illustration</option>
                      <option value="/images/program-handwriting.jpg">Prerana Handwriting Program</option>
                      <option value="/images/women-empowerment.jpg">Women Empowerment Wing</option>
                      <option value="/images/act-clay-workshop-formal.jpg">Clay Ganesha Workshop</option>
                      <option value="/images/act-story-contest-formal.jpg">Young Storytellers</option>
                      <option value="/images/act-akshara-abhyas.jpg">Akshara Abhyas Classroom</option>
                      <option value="/images/hero-students-wonder.jpg">Children &amp; Chatur Reading</option>
                      <option value="/images/act-gita-outdoors.jpg">Outdoor Bhagavad Gita Circle</option>
                      <option value="/images/mascot-tiger.jpeg">Chatur the Tiger Mascot</option>
                      <option value="/images/book-stem-wonders.jpg">STEM Science Book Cover</option>
                      <option value="/images/book-math-fln.jpg">FLN Math Book Cover</option>
                      <option value="/images/book-folk-tales.jpg">Cultural Folk Tales Book Cover</option>
                      {(coverImage.startsWith("/uploads/") || coverImage.startsWith("/api/uploads/")) && (
                        <option value={coverImage}>Uploaded: {coverImage.split("/").pop()}</option>
                      )}
                    </select>
                    <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-saffron-600 hover:text-saffron-700 cursor-pointer">
                      <span>📁 Upload Custom Cover</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleFileUpload}
                      />
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Tags (Comma-separated)</label>
                  <input
                    type="text"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="e.g. Literacy, Reading, STEM"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Short Summary (Lead paragraph) *</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Key takeaway of the article for readers..."
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Article Content (Markdown supported) *</label>
                <textarea
                  rows={8}
                  required
                  placeholder="Write paragraphs, use # for Headings, ## for Subheadings, and > for Quotes..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400 font-mono text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-warm-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="py-2.5 px-4 rounded-xl text-warm-600 hover:bg-warm-100 text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2.5 px-6 rounded-xl bg-gradient-to-r from-saffron-500 to-golden-500 hover:from-saffron-600 hover:to-golden-600 text-white font-bold text-xs shadow-warm cursor-pointer"
                >
                  {editingBlog ? "Save Changes" : "Publish Article"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
