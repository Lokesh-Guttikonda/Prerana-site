"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  BookMarked,
  Sparkles,
  Download,
  Users,
  PlusCircle,
  TrendingUp,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Inbox,
  Mail,
  Phone,
  MessageSquare,
} from "lucide-react";
import { MAGAZINES, BOOKS, ACTIVITIES, Magazine, Book, Activity } from "@/data";
import { getStoredLeads, syncLeadsFromServer, Lead } from "@/lib/leads";
import {
  useLiveMagazines,
  useLiveBooks,
  useLiveActivities,
  useLiveBlogs,
  useLiveDailyActivities,
  useLiveSettings,
} from "@/lib/live-data";
import { FileText, CalendarCheck } from "lucide-react";

export default function AdminDashboardPage() {
  const magazines = useLiveMagazines(MAGAZINES);
  const books = useLiveBooks(BOOKS);
  const activities = useLiveActivities(ACTIVITIES);
  const blogs = useLiveBlogs();
  const dailyActivities = useLiveDailyActivities();
  const settings = useLiveSettings();
  const [leads, setLeads] = useState<Lead[]>([]);

  const loadLeads = () => {
    setLeads(getStoredLeads());
  };

  useEffect(() => {
    loadLeads();
    syncLeadsFromServer().then((fresh) => setLeads(fresh));
    const handleLeadsUpdate = () => loadLeads();
    window.addEventListener("prerana_leads_updated", handleLeadsUpdate);
    return () => window.removeEventListener("prerana_leads_updated", handleLeadsUpdate);
  }, []);

  const totalDownloads =
    books.reduce((acc, b) => acc + (b.downloadCount || 0), 0) +
    magazines.reduce((acc, m) => acc + (m.downloadCount || 0), 0);
  const totalBeneficiaries =
    activities.reduce((acc, a) => acc + (a.attendeesCount || 0), 0) + 5000;
  const newLeads = leads.filter((l) => l.status === "new");

  return (
    <div className="space-y-8">
      
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-saffron-600 via-saffron-500 to-golden-500 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left z-10">
          <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider">
            Overview Studio
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading">
            Welcome to Prerana Management Hub! 🐯
          </h1>
          <p className="text-white/90 text-sm max-w-xl">
            Manage incoming school workshop requests, child art submissions, magazine editions, and e-books in real-time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0 z-10">
          <Link
            href="/admin/daily-activities"
            className="py-3 px-5 rounded-2xl bg-white text-saffron-800 font-extrabold text-xs sm:text-sm shadow-md hover:bg-amber-50 flex items-center gap-1.5 transition-all active:scale-95"
          >
            <PlusCircle className="w-4 h-4 text-saffron-600" />
            <span>Post Word / Moral Story / Fact</span>
          </Link>
          <Link
            href="/admin/leads"
            className="py-3 px-5 rounded-2xl bg-warm-900/50 hover:bg-warm-900/70 border border-white/30 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all active:scale-95"
          >
            <Inbox className="w-4 h-4 text-golden-300" />
            <span>View Inquiries ({newLeads.length} new)</span>
          </Link>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6 gap-4">
        <Link href="/admin/leads" className="block group">
          <div className="bg-white p-4 sm:p-5 rounded-3xl border border-red-200 shadow-sm flex items-center gap-3.5 group-hover:border-red-400 group-hover:shadow-md transition-all">
            <div className="w-11 h-11 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
              <Inbox className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-warm-500 font-semibold block uppercase tracking-wider">
                Leads
              </span>
              <h3 className="text-xl font-bold font-heading text-warm-900">
                {leads.length} Total
              </h3>
              <span className="text-[10px] text-red-600 font-bold flex items-center gap-0.5 mt-0.5">
                ● {newLeads.length} Unread
              </span>
            </div>
          </div>
        </Link>

        <Link href="/admin/magazines" className="block group">
          <div className="bg-white p-4 sm:p-5 rounded-3xl border border-saffron-200 shadow-sm flex items-center gap-3.5 group-hover:border-saffron-400 group-hover:shadow-md transition-all">
            <div className="w-11 h-11 rounded-2xl bg-saffron-100 text-saffron-600 flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-warm-500 font-semibold block uppercase tracking-wider">
                Magazines
              </span>
              <h3 className="text-xl font-bold font-heading text-warm-900">
                {magazines.length} Issues
              </h3>
              <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5 mt-0.5">
                <TrendingUp className="w-3 h-3" /> Issue #{magazines[0]?.issueNumber || 9}
              </span>
            </div>
          </div>
        </Link>

        <Link href="/admin/daily-activities" className="block group">
          <div className="bg-white p-4 sm:p-5 rounded-3xl border border-teal-200 shadow-sm flex items-center gap-3.5 group-hover:border-teal-400 group-hover:shadow-md transition-all">
            <div className="w-11 h-11 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-warm-500 font-semibold block uppercase tracking-wider">
                Daily Cards
              </span>
              <h3 className="text-xl font-bold font-heading text-warm-900">
                {dailyActivities.length} Cards
              </h3>
              <span className="text-[10px] text-teal-700 font-bold flex items-center gap-0.5 mt-0.5">
                Words, Stories & Facts
              </span>
            </div>
          </div>
        </Link>

        <Link href="/admin/books" className="block group">
          <div className="bg-white p-4 sm:p-5 rounded-3xl border border-golden-200 shadow-sm flex items-center gap-3.5 group-hover:border-golden-400 group-hover:shadow-md transition-all">
            <div className="w-11 h-11 rounded-2xl bg-golden-100 text-golden-600 flex items-center justify-center shrink-0">
              <BookMarked className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-warm-500 font-semibold block uppercase tracking-wider">
                E-Books
              </span>
              <h3 className="text-xl font-bold font-heading text-warm-900">
                {books.length} Titles
              </h3>
              <span className="text-[10px] text-golden-700 font-bold flex items-center gap-0.5 mt-0.5">
                100% Free
              </span>
            </div>
          </div>
        </Link>

        <Link href="/admin/blogs" className="block group">
          <div className="bg-white p-4 sm:p-5 rounded-3xl border border-amber-200 shadow-sm flex items-center gap-3.5 group-hover:border-amber-400 group-hover:shadow-md transition-all">
            <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-warm-500 font-semibold block uppercase tracking-wider">
                Articles
              </span>
              <h3 className="text-xl font-bold font-heading text-warm-900">
                {blogs.length} Posts
              </h3>
              <span className="text-[10px] text-amber-700 font-bold flex items-center gap-0.5 mt-0.5">
                Leadership
              </span>
            </div>
          </div>
        </Link>

        <div className="bg-white p-4 sm:p-5 rounded-3xl border border-emerald-200 shadow-sm flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-warm-500 font-semibold block uppercase tracking-wider">
              Beneficiaries
            </span>
            <h3 className="text-xl font-bold font-heading text-warm-900">
              {totalBeneficiaries.toLocaleString()}+
            </h3>
            <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5 mt-0.5">
              Children & Schools
            </span>
          </div>
        </div>
      </div>

      {/* Main Two Column Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column (Col 8) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Recent Inquiries & School Requests Widget */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-saffron-200 shadow-sm">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-warm-100">
              <div>
                <h3 className="text-xl font-bold font-heading text-warm-900">
                  Recent Inquiries & School Requests
                </h3>
                <span className="text-xs text-warm-500">Live submissions from schools, parents, and partners</span>
              </div>
              <Link href="/admin/leads" className="text-xs font-bold text-saffron-600 hover:text-saffron-700 flex items-center gap-1">
                <span>View All ({leads.length})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {leads.slice(0, 4).map((lead) => (
                <div
                  key={lead.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-2xl bg-warm-50/70 border border-warm-100 hover:border-saffron-300 transition-all gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-saffron-100 text-saffron-800 uppercase tracking-wider">
                        {lead.type}
                      </span>
                      {lead.status === "new" && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-700">
                          New
                        </span>
                      )}
                      <span className="text-[11px] text-warm-400">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <h4 className="font-bold text-sm text-warm-900">{lead.name}</h4>
                    {lead.schoolName && (
                      <span className="text-xs text-saffron-700 font-medium block">
                        🏫 {lead.schoolName}
                      </span>
                    )}
                    <p className="text-xs text-warm-600 line-clamp-1 mt-0.5">{lead.message || lead.subject}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {lead.phone && (
                      <a
                        href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-xl bg-emerald-100 text-emerald-800 hover:bg-emerald-200 transition-colors"
                        title="WhatsApp"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <Link
                      href="/admin/leads"
                      className="py-1.5 px-3 rounded-xl bg-warm-200 hover:bg-warm-300 text-warm-900 text-xs font-bold transition-colors"
                    >
                      Review
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Latest Published Magazines */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-saffron-100 shadow-sm">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-warm-100">
              <div>
                <h3 className="text-xl font-bold font-heading text-warm-900">
                  Published Digital Magazines
                </h3>
                <span className="text-xs text-warm-500">Live editions accessible to young readers</span>
              </div>
              <Link href="/admin/magazines" className="text-xs font-bold text-saffron-600 hover:text-saffron-700 flex items-center gap-1">
                <span>Manage Editions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {magazines.slice(0, 3).map((mag) => (
                <div
                  key={mag.id}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-warm-50/60 border border-warm-100 hover:border-saffron-300 transition-all gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="relative w-12 h-16 rounded-xl overflow-hidden shadow-sm shrink-0 border border-saffron-200">
                      <Image src={mag.coverImage} alt={mag.title} fill className="object-cover" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-saffron-600 uppercase tracking-wider">
                        Issue #{mag.issueNumber} • {mag.monthYear}
                      </span>
                      <h4 className="font-bold text-sm text-warm-900">{mag.title}</h4>
                      <span className="text-xs text-warm-500">{mag.theme}</span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                      Active
                    </span>
                    <span className="text-xs text-warm-400 block mt-0.5">{mag.downloadCount}+ Reads</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Quick Status & Legal Credentials (Col 4) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-gradient-to-br from-warm-900 to-warm-950 rounded-3xl p-6 sm:p-8 text-white shadow-lg space-y-4">
            <div className="flex items-center gap-2 text-golden-400 font-bold text-sm">
              <ShieldCheck className="w-5 h-5 text-golden-400" />
              <span>Statutory Compliance</span>
            </div>
            
            <p className="text-xs text-warm-300 leading-relaxed">
              Prerana Shiksha Foundation is fully registered under Section 8 of the Companies Act, 2013 and verified on NITI Aayog NGO Darpan.
            </p>

            <div className="space-y-2 pt-2 border-t border-warm-800 text-xs">
              <div className="flex justify-between py-1 border-b border-warm-800/60">
                <span className="text-warm-400">Entity Type</span>
                <span className="font-bold text-white">{settings.legal?.entityType || "Section 8 Company"}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-warm-800/60">
                <span className="text-warm-400">CIN</span>
                <span className="font-mono text-golden-300">{settings.legal?.cin || "U85499TS2026NPL215194"}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-warm-400">Darpan ID</span>
                <span className="font-mono text-golden-300">{settings.legal?.darpanId || "TS/2026/1087377"}</span>
              </div>
            </div>

            <Link 
              href="/admin/settings" 
              className="block mt-2 w-full py-2.5 px-4 rounded-xl bg-warm-800 hover:bg-warm-700 text-warm-200 text-xs font-bold text-center transition-colors cursor-pointer"
            >
              Edit Legal Registration Settings
            </Link>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-saffron-100 shadow-sm space-y-3">
            <h4 className="font-bold text-sm text-warm-900">Admin Studio Quick Shortcuts</h4>
            <div className="flex flex-col gap-2 text-xs">
              <Link href="/admin/leads" className="p-2.5 rounded-xl bg-warm-50 hover:bg-red-50 text-warm-800 font-semibold flex items-center justify-between transition-colors">
                <span>View School & Partner Leads</span>
                <ArrowRight className="w-3.5 h-3.5 text-red-600" />
              </Link>
              <Link href="/admin/magazines" className="p-2.5 rounded-xl bg-warm-50 hover:bg-saffron-50 text-warm-800 font-semibold flex items-center justify-between transition-colors">
                <span>Upload New Magazine Edition</span>
                <ArrowRight className="w-3.5 h-3.5 text-saffron-600" />
              </Link>
              <Link href="/admin/daily-activities" className="p-2.5 rounded-xl bg-warm-50 hover:bg-teal-50 text-warm-800 font-semibold flex items-center justify-between transition-colors">
                <span>Manage Daily Activities (Word & Slokha)</span>
                <ArrowRight className="w-3.5 h-3.5 text-teal-600" />
              </Link>
              <Link href="/admin/books" className="p-2.5 rounded-xl bg-warm-50 hover:bg-golden-50 text-warm-800 font-semibold flex items-center justify-between transition-colors">
                <span>Add E-Book to Free Library</span>
                <ArrowRight className="w-3.5 h-3.5 text-golden-600" />
              </Link>
              <Link href="/admin/activities" className="p-2.5 rounded-xl bg-warm-50 hover:bg-amber-50 text-warm-800 font-semibold flex items-center justify-between transition-colors">
                <span>Record Workshop or Event</span>
                <ArrowRight className="w-3.5 h-3.5 text-saffron-600" />
              </Link>
              <Link href="/admin/blogs" className="p-2.5 rounded-xl bg-warm-50 hover:bg-emerald-50 text-warm-800 font-semibold flex items-center justify-between transition-colors">
                <span>Write Blog & Insight Article</span>
                <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
              </Link>
              <Link href="/admin/staff" className="p-2.5 rounded-xl bg-warm-50 hover:bg-purple-50 text-warm-800 font-semibold flex items-center justify-between transition-colors">
                <span>Manage Staff & Access Rights</span>
                <ArrowRight className="w-3.5 h-3.5 text-purple-600" />
              </Link>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
