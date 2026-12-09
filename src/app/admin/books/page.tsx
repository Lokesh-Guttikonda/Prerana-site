"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BookMarked,
  PlusCircle,
  Upload,
  Trash2,
  Download,
  Star,
  CheckCircle2,
  X,
  FileText,
  Edit,
  Eye,
} from "lucide-react";
import { BOOKS, Book } from "@/data";

const STORAGE_KEY = "prerana_admin_books";

export default function AdminBooksPage() {
  const [booksList, setBooksList] = useState<Book[]>(BOOKS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [successToast, setSuccessToast] = useState(false);

  // Load from localStorage on mount
  // Load from server and localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setBooksList(JSON.parse(stored));
      }
    } catch (e) {}

    fetch("/api/books")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.books)) {
          setBooksList(data.books);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data.books));
        }
      })
      .catch(() => {});
  }, []);

  const updateList = (newList: Book[], actionPayload?: { type: "create" | "update" | "delete"; data?: any; id?: string }) => {
    setBooksList(newList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("prerana_books_updated"));
      }
    } catch (e) {}

    if (actionPayload) {
      if (actionPayload.type === "create") {
        fetch("/api/books", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(actionPayload.data),
        }).catch(() => {});
      } else if (actionPayload.type === "update") {
        fetch("/api/books", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(actionPayload.data),
        }).catch(() => {});
      } else if (actionPayload.type === "delete") {
        fetch(`/api/books?id=${actionPayload.id}`, {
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
  const [author, setAuthor] = useState("G. Nareshkumar");
  const [category, setCategory] = useState<Book["category"]>("Moral Stories");
  const [ageGroup, setAgeGroup] = useState("6-12 Years");
  const [description, setDescription] = useState("");
  const [pages, setPages] = useState(36);
  const [language, setLanguage] = useState("English & Telugu");
  const [coverImage, setCoverImage] = useState("/images/book-river-riddles.jpg");
  const [downloadUrl, setDownloadUrl] = useState("/files/books/chatur-tiger-river-riddles.pdf");
  const [outcomesText, setOutcomesText] = useState("Creative Thinking, Values & Character Building");
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: "cover" | "pdf") => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.success && data.url) {
        if (field === "cover") setCoverImage(data.url);
        if (field === "pdf") setDownloadUrl(data.url);
      } else {
        alert(data.error || "Upload failed");
      }
    } catch (err) {
      alert("Error uploading file to server");
    } finally {
      setIsUploading(false);
    }
  };

  const openCreateModal = () => {
    setEditingBook(null);
    setTitle("");
    setAuthor("G. Nareshkumar");
    setCategory("Moral Stories");
    setAgeGroup("6-12 Years");
    setDescription("");
    setPages(36);
    setLanguage("English & Telugu");
    setCoverImage("/images/book-river-riddles.jpg");
    setDownloadUrl("/files/books/chatur-tiger-river-riddles.pdf");
    setOutcomesText("Creative Thinking, Values & Character Building");
    setIsModalOpen(true);
  };

  const openEditModal = (b: Book) => {
    setEditingBook(b);
    setTitle(b.title);
    setAuthor(b.author);
    setCategory(b.category);
    setAgeGroup(b.ageGroup);
    setDescription(b.description);
    setPages(b.pages);
    setLanguage(b.language);
    setCoverImage(b.coverImage);
    setDownloadUrl(b.downloadUrl || "/files/books/chatur-tiger-river-riddles.pdf");
    setOutcomesText(b.learningOutcomes ? b.learningOutcomes.join(", ") : "");
    setIsModalOpen(true);
  };

  const handleSaveBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !author) return;

    const parsedOutcomes = outcomesText
      .split(",")
      .map((o) => o.trim())
      .filter(Boolean);

    if (editingBook) {
      const updatedBook = {
        ...editingBook,
        title,
        author,
        category,
        ageGroup,
        description,
        pages: Number(pages),
        language,
        coverImage,
        downloadUrl: downloadUrl || editingBook.downloadUrl,
        learningOutcomes: parsedOutcomes.length > 0 ? parsedOutcomes : editingBook.learningOutcomes,
      };
      const updated = booksList.map((b) => (b.id === editingBook.id ? updatedBook : b));
      updateList(updated, { type: "update", data: updatedBook });
    } else {
      const newBook: Book = {
        id: `book-${Date.now()}`,
        slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title,
        author,
        category,
        coverImage,
        description,
        ageGroup,
        pages: Number(pages),
        language,
        fileSize: "4.5 MB",
        downloadUrl: downloadUrl || "/files/books/chatur-tiger-river-riddles.pdf",
        downloadCount: 0,
        rating: 5.0,
        learningOutcomes: parsedOutcomes.length > 0 ? parsedOutcomes : ["Creative Thinking", "Values & Character Building"],
      };
      updateList([newBook, ...booksList], { type: "create", data: newBook });
    }

    setIsModalOpen(false);
    setSuccessToast(true);
    setTimeout(() => setSuccessToast(false), 3500);
  };

  const handleDeleteBook = (id: string) => {
    if (confirm("Are you sure you want to remove this e-book from the library?")) {
      updateList(booksList.filter((b) => b.id !== id), { type: "delete", id });
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Toast */}
      {successToast && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 font-bold text-sm animate-bounce">
          <CheckCircle2 className="w-5 h-5" />
          <span>E-Book Saved Successfully!</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-golden-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-golden-600">
            E-Library Management
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-warm-900 mt-1">
            Free E-Books & Workbooks
          </h1>
          <p className="text-xs sm:text-sm text-warm-500">
            Upload and manage downloadable PDF storybooks, STEM guides, and worksheets.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="py-3 px-6 rounded-2xl bg-gradient-to-r from-saffron-500 to-golden-500 hover:from-saffron-600 hover:to-golden-600 text-white font-bold text-xs sm:text-sm shadow-warm flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New E-Book</span>
        </button>
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {booksList.map((book) => (
          <div
            key={book.id}
            className="bg-white rounded-3xl p-5 border border-golden-100 shadow-sm hover:shadow-lg transition-all flex flex-col group relative"
          >
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="bg-golden-100 text-golden-800 font-bold px-2 py-0.5 rounded-full text-[10px]">
                {book.category}
              </span>
              <span className="text-[10px] text-warm-500 font-medium">{book.ageGroup}</span>
            </div>

            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-3 bg-amber-50 border border-golden-100">
              <Image src={book.coverImage} alt={book.title} fill className="object-cover" />
            </div>

            <h3 className="font-bold text-base text-warm-900 line-clamp-1 mb-1">{book.title}</h3>
            <p className="text-xs text-warm-500 mb-2 font-medium">By {book.author}</p>
            <p className="text-xs text-warm-600 line-clamp-2 leading-relaxed mb-4 flex-grow">
              {book.description}
            </p>

            <div className="pt-3 border-t border-warm-100 flex items-center justify-between text-xs">
              <span className="font-bold text-saffron-600 font-mono">{(book.downloadCount || 0).toLocaleString()} dl</span>
              
              <div className="flex items-center gap-1.5">
                <Link
                  href={`/books/${book.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 text-warm-600 hover:bg-warm-100 rounded-lg transition-colors"
                  title="View Book Page"
                >
                  <Eye className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => openEditModal(book)}
                  className="p-1.5 text-golden-600 hover:bg-golden-50 rounded-lg transition-colors cursor-pointer"
                  title="Edit Book"
                >
                  <Edit className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleDeleteBook(book.id)}
                  className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                  title="Delete Book"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Book Modal */}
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
            aria-labelledby="book-modal-title"
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full border-2 border-golden-300 shadow-2xl relative my-8"
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-warm-400 hover:text-warm-800 hover:bg-warm-100 cursor-pointer"
              aria-label="Close book dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-golden-100 text-golden-700 flex items-center justify-center">
                <BookMarked className="w-5 h-5" />
              </div>
              <div>
                <h2 id="book-modal-title" className="text-xl font-bold font-heading text-warm-900">
                  {editingBook ? "Edit E-Book" : "Add New E-Book"}
                </h2>
                <span className="text-xs text-warm-500">
                  {editingBook ? `Updating ${editingBook.title}` : "Provide details for the free learning library"}
                </span>
              </div>
            </div>

            <form onSubmit={handleSaveBook} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Book Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Science in the Forest: A Kid's Guide"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-golden-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Author Name *</label>
                  <input
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-golden-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-golden-400"
                  >
                    <option value="Moral Stories">Moral Stories</option>
                    <option value="Science & Curiosity">Science & Curiosity</option>
                    <option value="Activity & Workbook">Activity & Workbook</option>
                    <option value="Cultural Heritage">Cultural Heritage</option>
                    <option value="Language & Poetry">Language & Poetry</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Age Recommendation</label>
                  <input
                    type="text"
                    value={ageGroup}
                    onChange={(e) => setAgeGroup(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-golden-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Pages Count</label>
                  <input
                    type="number"
                    value={pages}
                    onChange={(e) => setPages(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-golden-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Cover Artwork</label>
                <div className="space-y-1.5">
                  <select
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-golden-400"
                  >
                    <option value="/images/book-river-riddles.jpg">Chatur Tiger River Riddles</option>
                    <option value="/images/book-stem-wonders.jpg">Little Scientists STEAM</option>
                    <option value="/images/book-math-fln.jpg">Fun with FLN Math</option>
                    <option value="/images/book-folk-tales.jpg">Golden Tales of Telangana</option>
                    <option value="/images/book-rhymes-poetry.jpg">Rhymes and Rhythms</option>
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
                      onChange={(e) => handleFileUpload(e, "cover")}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-warm-700 uppercase mb-1">E-Book PDF File URL</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="/files/books/chatur-tiger-river-riddles.pdf"
                    value={downloadUrl}
                    onChange={(e) => setDownloadUrl(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-warm-200 text-xs focus:outline-none focus:ring-2 focus:ring-golden-400 font-mono"
                  />
                  <label className="py-2.5 px-3 rounded-xl bg-warm-100 hover:bg-warm-200 text-warm-800 text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload PDF</span>
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, "pdf")}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Learning Outcomes (Comma-separated)</label>
                <input
                  type="text"
                  placeholder="e.g. Critical Thinking, FLN Math, Scientific Curiosity"
                  value={outcomesText}
                  onChange={(e) => setOutcomesText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-golden-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Synopsis & Learning Description</label>
                <textarea
                  rows={3}
                  placeholder="Describe what young readers will learn from this book..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-golden-400 resize-none"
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
                  {editingBook ? "Save Changes" : "Publish Book"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
