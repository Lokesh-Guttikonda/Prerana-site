"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  BookMarked,
  Sparkles,
  Settings,
  Globe,
  PlusCircle,
  LogOut,
  Menu,
  X,
  Bell,
  CheckCircle,
  Inbox,
  MessageSquare,
  FileText,
  Shield,
  Users,
  CalendarDays,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getStoredLeads } from "@/lib/leads";

interface Props {
  children: React.ReactNode;
}

const ADMIN_NAV = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Leads & Messages", href: "/admin/leads", icon: Inbox, badgeKey: "leads" },
  { label: "Magazines Manager", href: "/admin/magazines", icon: BookOpen },
  { label: "E-Books & Downloads", href: "/admin/books", icon: BookMarked },
  { label: "Daily Updates Studio", href: "/admin/daily-activities", icon: CalendarDays },
  { label: "Activities & Workshops", href: "/admin/activities", icon: Sparkles },
  { label: "Blog Articles", href: "/admin/blogs", icon: FileText },
  { label: "Staff & Permissions", href: "/admin/staff", icon: Shield },
  { label: "Site Settings & Compliance", href: "/admin/settings", icon: Settings },
];

export function AdminLayoutClient({ children }: Props) {
  const pathname = usePathname();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [newLeadsCount, setNewLeadsCount] = useState(0);

  const checkLeads = () => {
    const leads = getStoredLeads();
    const unread = leads.filter((l) => l.status === "new").length;
    setNewLeadsCount(unread);
  };

  useEffect(() => {
    checkLeads();
    const handleUpdate = () => checkLeads();
    window.addEventListener("prerana_leads_updated", handleUpdate);
    return () => window.removeEventListener("prerana_leads_updated", handleUpdate);
  }, []);

  return (
    <div className="min-h-screen bg-warm-100 flex flex-col md:flex-row text-warm-900 font-sans">
      
      {/* Mobile Top Navbar */}
      <div className="md:hidden bg-warm-900 text-white p-4 flex items-center justify-between sticky top-0 z-40 border-b border-warm-800">
        <div className="flex items-center gap-2.5">
          <div className="relative w-8 h-8 rounded-full overflow-hidden border border-saffron-400">
            <Image src="/images/mascot-tiger.jpeg" alt="Mascot" fill className="object-cover" />
          </div>
          <span className="font-bold text-base tracking-tight text-white flex items-center gap-1.5">
            Prerana Admin <span className="text-xs bg-saffron-500 text-white px-2 py-0.5 rounded-full font-bold">PRO</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          {newLeadsCount > 0 && (
            <Link
              href="/admin/leads"
              className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1"
            >
              <span>{newLeadsCount} new</span>
            </Link>
          )}
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="p-2 rounded-lg bg-warm-800 text-warm-200 hover:text-white cursor-pointer"
            aria-label={mobileSidebarOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileSidebarOpen}
          >
            {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Backdrop */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setMobileSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        aria-label="Admin navigation"
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 bg-warm-900 text-white p-6 flex flex-col justify-between transition-transform duration-300 md:translate-x-0 md:static md:h-screen md:sticky md:top-0",
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        <div>
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 pb-6 border-b border-warm-800 mb-6">
            <div className="relative w-11 h-11 rounded-2xl overflow-hidden border-2 border-saffron-400 shrink-0 bg-white p-0.5 shadow-md">
              <Image src="/images/prerana-logo.jpeg" alt="Prerana" fill className="object-cover" />
            </div>
            <div>
              <h2 className="font-bold text-base text-white tracking-tight flex items-center gap-1.5">
                Prerana Studio 🐯
              </h2>
              <span className="text-[11px] text-golden-400 font-semibold uppercase tracking-wider block">
                Content Management
              </span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1.5">
            {ADMIN_NAV.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileSidebarOpen(false)}
                  className={cn(
                    "flex items-center justify-between px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200",
                    isActive
                      ? "bg-gradient-to-r from-saffron-500 to-golden-500 text-white shadow-md shadow-saffron-500/20 font-bold"
                      : "text-warm-300 hover:bg-warm-800/80 hover:text-white"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={cn("w-4 h-4", isActive ? "text-white" : "text-warm-400")} />
                    <span>{item.label}</span>
                  </div>

                  {item.badgeKey === "leads" && newLeadsCount > 0 && (
                    <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse">
                      {newLeadsCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Status & View Live Website Bridge */}
        <div className="pt-4 border-t border-warm-800 space-y-2.5">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-warm-800/80 hover:bg-warm-800 text-xs font-semibold text-warm-200 hover:text-white transition-colors"
          >
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-saffron-400" />
              <span>View Public Website</span>
            </div>
            <span className="text-[10px] bg-warm-700 px-1.5 py-0.5 rounded text-warm-300">Live ↗</span>
          </Link>

          <div className="p-3 rounded-2xl bg-warm-950/70 border border-warm-800 text-xs flex items-center gap-3">
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-golden-400 shrink-0 bg-[#F8F5EF]">
              <Image src="/images/editor-nareshkumar-portrait.jpg" alt="Admin" fill sizes="32px" className="object-cover object-top" />
            </div>
            <div className="overflow-hidden">
              <span className="font-bold text-white block truncate">G. Nareshkumar</span>
              <span className="text-[10px] text-golden-400 block truncate">Super Admin</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-8 lg:p-10 overflow-y-auto max-w-7xl">
        {children}
      </main>

    </div>
  );
}
