"use client";

import { useState, useEffect } from "react";
import { MAGAZINES, BOOKS, ACTIVITIES, Magazine, Book, Activity, DailyActivityItem, INITIAL_DAILY_ACTIVITIES } from "@/data";
import { INITIAL_BLOGS, BlogPost } from "@/data/blogs";
import { SITE_CONFIG } from "@/constants";

const STORAGE_KEYS = {
  magazines: "prerana_admin_magazines",
  books: "prerana_admin_books",
  activities: "prerana_admin_activities",
  dailyActivities: "prerana_admin_daily_activities",
  blogs: "prerana_admin_blogs",
  settings: "prerana_admin_settings",
};

/**
 * Hook to retrieve and reactively update digital magazines list.
 */
export function useLiveMagazines(fallbackList: Magazine[] = MAGAZINES) {
  const [magazines, setMagazines] = useState<Magazine[]>(fallbackList);

  useEffect(() => {
    let cancelled = false;

    const loadData = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEYS.magazines);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && !cancelled) {
            setMagazines(parsed);
          }
        }
      } catch (e) {}

      fetch("/api/magazines")
        .then((res) => res.json())
        .then((data) => {
          if (!cancelled && data.success && Array.isArray(data.magazines)) {
            setMagazines(data.magazines);
            try {
              localStorage.setItem(STORAGE_KEYS.magazines, JSON.stringify(data.magazines));
            } catch (e) {}
          }
        })
        .catch(() => {});
    };

    loadData();
    const handleUpdate = () => loadData();
    window.addEventListener("prerana_magazines_updated", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      cancelled = true;
      window.removeEventListener("prerana_magazines_updated", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  return magazines;
}

/**
 * Hook to retrieve and reactively update free e-books library.
 */
export function useLiveBooks(fallbackList: Book[] = BOOKS) {
  const [books, setBooks] = useState<Book[]>(fallbackList);

  useEffect(() => {
    let cancelled = false;

    const loadData = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEYS.books);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && !cancelled) {
            setBooks(parsed);
          }
        }
      } catch (e) {}

      fetch("/api/books")
        .then((res) => res.json())
        .then((data) => {
          if (!cancelled && data.success && Array.isArray(data.books)) {
            setBooks(data.books);
            try {
              localStorage.setItem(STORAGE_KEYS.books, JSON.stringify(data.books));
            } catch (e) {}
          }
        })
        .catch(() => {});
    };

    loadData();
    const handleUpdate = () => loadData();
    window.addEventListener("prerana_books_updated", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      cancelled = true;
      window.removeEventListener("prerana_books_updated", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  return books;
}

/**
 * Hook to retrieve and reactively update activities and workshops.
 */
export function useLiveActivities(fallbackList: Activity[] = ACTIVITIES) {
  const [activities, setActivities] = useState<Activity[]>(fallbackList);

  useEffect(() => {
    let cancelled = false;

    const loadData = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEYS.activities);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && !cancelled) {
            setActivities(parsed);
          }
        }
      } catch (e) {}

      fetch("/api/activities")
        .then((res) => res.json())
        .then((data) => {
          if (!cancelled && data.success && Array.isArray(data.activities)) {
            setActivities(data.activities);
            try {
              localStorage.setItem(STORAGE_KEYS.activities, JSON.stringify(data.activities));
            } catch (e) {}
          }
        })
        .catch(() => {});
    };

    loadData();
    const handleUpdate = () => loadData();
    window.addEventListener("prerana_activities_updated", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      cancelled = true;
      window.removeEventListener("prerana_activities_updated", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  return activities;
}

/**
 * Hook to retrieve and reactively update blog articles.
 */
export function useLiveBlogs(fallbackList: BlogPost[] = INITIAL_BLOGS) {
  const [blogs, setBlogs] = useState<BlogPost[]>(fallbackList);

  useEffect(() => {
    let cancelled = false;

    const loadData = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEYS.blogs);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && !cancelled) {
            setBlogs(parsed);
          }
        }
      } catch (e) {}

      fetch("/api/blogs")
        .then((res) => res.json())
        .then((data) => {
          if (!cancelled && data.success && Array.isArray(data.blogs)) {
            setBlogs(data.blogs);
            try {
              localStorage.setItem(STORAGE_KEYS.blogs, JSON.stringify(data.blogs));
            } catch (e) {}
          }
        })
        .catch(() => {});
    };

    loadData();
    const handleUpdate = () => loadData();
    window.addEventListener("prerana_blogs_updated", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      cancelled = true;
      window.removeEventListener("prerana_blogs_updated", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  return blogs;
}

/**
 * Hook to retrieve and reactively update foundation settings.
 */
export function useLiveSettings(fallback: typeof SITE_CONFIG = SITE_CONFIG) {
  const [settings, setSettings] = useState(fallback);

  useEffect(() => {
    let cancelled = false;

    const loadData = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEYS.settings);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed && typeof parsed === "object" && !cancelled) {
            setSettings((prev) => ({
              ...prev,
              ...parsed,
              legal: { ...prev.legal, ...(parsed.legal || (parsed.cin ? { cin: parsed.cin, darpanId: parsed.darpanId } : {})) },
              address: { ...prev.address, ...(parsed.address || (parsed.street ? { street: parsed.street, city: parsed.city, state: parsed.state, zip: parsed.zip } : {})) },
              social: { ...prev.social, ...(parsed.social || (parsed.whatsappChannel || parsed.instagram ? { instagram: parsed.instagram || prev.social.instagram, whatsappChannel: parsed.whatsappChannel || prev.social.whatsappChannel } : {})) },
              funding: { ...prev.funding, ...(parsed.funding || {}) },
            }));
          }
        }
      } catch (e) {}

      fetch("/api/settings")
        .then((res) => res.json())
        .then((data) => {
          if (!cancelled && data.success && data.settings) {
            setSettings((prev) => ({
              ...fallback,
              ...prev,
              ...data.settings,
              legal: { ...fallback.legal, ...(prev?.legal || {}), ...(data.settings.legal || {}) },
              address: { ...fallback.address, ...(prev?.address || {}), ...(data.settings.address || {}) },
              social: { ...fallback.social, ...(prev?.social || {}), ...(data.settings.social || {}) },
              funding: { ...fallback.funding, ...(prev?.funding || {}), ...(data.settings.funding || {}) },
            }));
            try {
              localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(data.settings));
            } catch (e) {}
          }
        })
        .catch(() => {});
    };

    loadData();
    const handleUpdate = () => loadData();
    window.addEventListener("prerana_settings_updated", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      cancelled = true;
      window.removeEventListener("prerana_settings_updated", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  return settings;
}

/**
 * Hook to retrieve and reactively update daily learning activities (Word of the Day & Gita Slokhas).
 */
export function useLiveDailyActivities(fallbackList: DailyActivityItem[] = INITIAL_DAILY_ACTIVITIES) {
  const [items, setItems] = useState<DailyActivityItem[]>(fallbackList);

  useEffect(() => {
    let cancelled = false;

    const loadData = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEYS.dailyActivities);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && !cancelled) {
            setItems(parsed);
          }
        }
      } catch (e) {}

      fetch("/api/daily-activities")
        .then((res) => res.json())
        .then((data) => {
          if (!cancelled && data.success && Array.isArray(data.dailyActivities)) {
            setItems(data.dailyActivities);
            try {
              localStorage.setItem(STORAGE_KEYS.dailyActivities, JSON.stringify(data.dailyActivities));
            } catch (e) {}
          }
        })
        .catch(() => {});
    };

    loadData();
    const handleUpdate = () => loadData();
    window.addEventListener("prerana_daily_activities_updated", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      cancelled = true;
      window.removeEventListener("prerana_daily_activities_updated", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  return items;
}

