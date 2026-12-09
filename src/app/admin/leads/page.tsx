"use client";

import { useState, useEffect } from "react";
import {
  Inbox,
  Search,
  Filter,
  Download,
  Mail,
  Phone,
  MessageSquare,
  Building,
  CheckCircle2,
  Clock,
  Trash2,
  Eye,
  X,
  Sparkles,
  School,
  Palette,
  Send,
  RefreshCw,
} from "lucide-react";
import { getStoredLeads, syncLeadsFromServer, updateLeadStatus, deleteLead, Lead } from "@/lib/leads";

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [activeType, setActiveType] = useState<string>("all");
  const [activeStatus, setActiveStatus] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const loadLeads = () => {
    setLeads(getStoredLeads());
  };

  useEffect(() => {
    loadLeads();
    syncLeadsFromServer().then((fresh) => setLeads(fresh));

    const handleUpdate = () => loadLeads();
    window.addEventListener("prerana_leads_updated", handleUpdate);
    return () => window.removeEventListener("prerana_leads_updated", handleUpdate);
  }, []);

  useEffect(() => {
    if (!selectedLead) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedLead(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedLead]);

  const handleStatusChange = (id: string, newStatus: Lead["status"]) => {
    const updated = updateLeadStatus(id, newStatus);
    setLeads(updated);
    if (selectedLead && selectedLead.id === id) {
      setSelectedLead({ ...selectedLead, status: newStatus });
    }
    showToast(`Lead marked as ${newStatus}`);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this lead record?")) {
      const updated = deleteLead(id);
      setLeads(updated);
      if (selectedLead && selectedLead.id === id) {
        setSelectedLead(null);
      }
      showToast("Lead record deleted");
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Export CSV
  const handleExportCSV = () => {
    const sanitize = (val: string) => {
      let str = (val || "").replace(/"/g, '""').replace(/\n/g, ' ');
      if (/^[=+\-@]/.test(str)) {
        str = "'" + str;
      }
      return `"${str}"`;
    };

    const headers = ["ID", "Type", "Name", "Email", "Phone", "School/Org", "Subject", "Status", "Created At", "Message"];
    const rows = leads.map((l) => [
      l.id,
      l.type,
      sanitize(l.name),
      sanitize(l.email),
      sanitize(l.phone),
      sanitize(l.schoolName || ""),
      sanitize(l.subject || ""),
      l.status,
      l.createdAt,
      sanitize(l.message || ""),
    ]);

    const csvContent = [headers.join(","), ...rows.map((e) => e.join(","))].join("\r\n");
    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `prerana_leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast("Leads exported to CSV successfully!");
  };

  // Filtered Leads
  const filteredLeads = leads.filter((l) => {
    const matchesType = activeType === "all" || l.type === activeType;
    const matchesStatus = activeStatus === "all" || l.status === activeStatus;
    const matchesSearch =
      searchQuery === "" ||
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (l.schoolName && l.schoolName.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (l.subject && l.subject.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesType && matchesStatus && matchesSearch;
  });

  const counts = {
    all: leads.length,
    new: leads.filter((l) => l.status === "new").length,
    workshop: leads.filter((l) => l.type === "workshop" || l.type === "handwriting").length,
    creator: leads.filter((l) => l.type === "creator").length,
    support: leads.filter((l) => l.type === "support").length,
    contact: leads.filter((l) => l.type === "contact").length,
    newsletter: leads.filter((l) => l.type === "newsletter").length,
  };

  const getTypeBadge = (type: Lead["type"]) => {
    switch (type) {
      case "workshop":
        return <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-lg">🏫 School Workshop</span>;
      case "handwriting":
        return <span className="bg-sky-100 text-sky-800 text-xs font-bold px-2.5 py-1 rounded-lg">✍️ Handwriting Camp</span>;
      case "support":
        return <span className="bg-amber-100 text-amber-900 text-xs font-bold px-2.5 py-1 rounded-lg">💛 Funding / Sponsor</span>;
      case "creator":
        return <span className="bg-orange-100 text-orange-800 text-xs font-bold px-2.5 py-1 rounded-lg">🎨 Student Art/Story</span>;
      case "contact":
        return <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-1 rounded-lg">💬 Inquiry</span>;
      case "newsletter":
        return <span className="bg-purple-100 text-purple-800 text-xs font-bold px-2.5 py-1 rounded-lg">📬 Newsletter</span>;
    }
  };

  const getStatusBadge = (status: Lead["status"]) => {
    switch (status) {
      case "new":
        return <span className="bg-red-100 text-red-700 text-xs font-bold px-2.5 py-0.5 rounded-full animate-pulse">● New</span>;
      case "contacted":
        return <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-0.5 rounded-full">Contacted</span>;
      case "in_progress":
        return <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-0.5 rounded-full">In Progress</span>;
      case "resolved":
        return <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full">Resolved</span>;
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Toast */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-warm-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 font-bold text-sm">
          <CheckCircle2 className="w-4 h-4 text-golden-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-saffron-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-saffron-600">
              Inquiries & School Requests
            </span>
            {counts.new > 0 && (
              <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full animate-bounce">
                {counts.new} New
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-warm-900 mt-1">
            Leads & Messages Hub
          </h1>
          <p className="text-xs sm:text-sm text-warm-500">
            Real-time messages from teachers, school principals, parents, and student creators.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="py-2.5 px-4 rounded-xl bg-warm-100 hover:bg-warm-200 text-warm-800 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 text-warm-600" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-warm-100 shadow-sm">
          <span className="text-xs text-warm-500 font-medium block">Total Inquiries</span>
          <span className="text-2xl font-bold font-heading text-warm-900 mt-1 block">{counts.all}</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-emerald-200/80 shadow-sm">
          <span className="text-xs text-emerald-700 font-medium block">School Requests</span>
          <span className="text-2xl font-bold font-heading text-emerald-800 mt-1 block">{counts.workshop}</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-orange-200/80 shadow-sm">
          <span className="text-xs text-orange-700 font-medium block">Student Creations</span>
          <span className="text-2xl font-bold font-heading text-orange-800 mt-1 block">{counts.creator}</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-red-200/80 shadow-sm">
          <span className="text-xs text-red-700 font-medium block">Action Needed (New)</span>
          <span className="text-2xl font-bold font-heading text-red-800 mt-1 block">{counts.new}</span>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="bg-white rounded-3xl p-6 border border-warm-100 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          
          {/* Type Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            {[
              { key: "all", label: `All (${counts.all})` },
              { key: "handwriting", label: `Handwriting Camps` },
              { key: "workshop", label: `School Workshops` },
              { key: "support", label: `Funding Interests (${counts.support})` },
              { key: "creator", label: `Student Creations (${counts.creator})` },
              { key: "contact", label: `Inquiries (${counts.contact})` },
              { key: "newsletter", label: `Newsletter (${counts.newsletter})` },
            ].map((t) => (
              <button
                key={t.key}
                onClick={() => setActiveType(t.key)}
                className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeType === t.key
                    ? "bg-gradient-to-r from-saffron-500 to-golden-500 text-white shadow-sm"
                    : "bg-warm-50 text-warm-700 hover:bg-warm-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-warm-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, school, email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-warm-50 border border-warm-200 text-xs focus:outline-none focus:ring-2 focus:ring-saffron-400"
            />
          </div>
        </div>

        {/* Status Pills */}
        <div className="flex items-center gap-2 pt-2 border-t border-warm-100 text-xs">
          <span className="text-warm-500 font-semibold mr-1">Status:</span>
          {["all", "new", "contacted", "in_progress", "resolved"].map((s) => (
            <button
              key={s}
              onClick={() => setActiveStatus(s)}
              className={`px-3 py-1 rounded-full font-bold capitalize transition-colors cursor-pointer ${
                activeStatus === s
                  ? "bg-warm-900 text-white"
                  : "bg-warm-100 text-warm-600 hover:bg-warm-200"
              }`}
            >
              {s.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Leads Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredLeads.length === 0 ? (
          <div className="col-span-2 bg-white rounded-3xl p-12 text-center border border-warm-100">
            <Inbox className="w-12 h-12 text-warm-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-warm-800">No leads found</h3>
            <p className="text-xs text-warm-500 mt-1">Try resetting your filters or search keywords.</p>
          </div>
        ) : (
          filteredLeads.map((lead) => (
            <div
              key={lead.id}
              className="bg-white rounded-3xl p-6 border border-warm-200 hover:border-saffron-300 hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  {getTypeBadge(lead.type)}
                  {getStatusBadge(lead.status)}
                </div>

                <h3 className="font-bold text-base text-warm-900 font-heading mb-0.5">
                  {lead.name}
                </h3>
                
                {lead.schoolName && (
                  <span className="text-xs text-saffron-700 font-semibold block mb-2">
                    🏫 {lead.schoolName}
                  </span>
                )}

                {lead.subject && (
                  <p className="text-xs font-bold text-warm-800 mb-2">
                    {lead.subject}
                  </p>
                )}

                {lead.message && (
                  <p className="text-xs text-warm-600 line-clamp-3 leading-relaxed mb-4 bg-warm-50/70 p-3 rounded-xl border border-warm-100">
                    {lead.message}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-warm-100 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {lead.phone && (
                    <a
                      href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-bold flex items-center gap-1 transition-colors"
                      title="Chat on WhatsApp"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {lead.email && (
                    <a
                      href={`mailto:${lead.email}`}
                      className="p-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold flex items-center gap-1 transition-colors"
                      title="Send Email"
                    >
                      <Mail className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {lead.phone && (
                    <a
                      href={`tel:${lead.phone}`}
                      className="p-2 rounded-xl bg-warm-100 text-warm-700 hover:bg-warm-200 text-xs font-bold flex items-center gap-1 transition-colors"
                      title="Call Phone"
                    >
                      <Phone className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedLead(lead)}
                    className="py-1.5 px-3 rounded-xl bg-warm-100 hover:bg-warm-200 text-warm-800 text-xs font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Details</span>
                  </button>

                  <button
                    onClick={() => handleDelete(lead.id)}
                    className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 cursor-pointer"
                    title="Delete lead"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Lead Details Modal */}
      {selectedLead && (
        <div
          className="fixed inset-0 z-50 bg-warm-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedLead(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-modal-title"
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full border-2 border-saffron-300 shadow-2xl relative my-8"
          >
            <button
              onClick={() => setSelectedLead(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-warm-400 hover:text-warm-800 hover:bg-warm-100 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              {getTypeBadge(selectedLead.type)}
              <span className="text-xs text-warm-400">
                Received on {new Date(selectedLead.createdAt).toLocaleDateString()}
              </span>
            </div>

            <h3 id="lead-modal-title" className="text-xl font-bold font-heading text-warm-900 mb-1">
              {selectedLead.name}
            </h3>

            {selectedLead.schoolName && (
              <p className="text-xs font-semibold text-saffron-700 mb-3">
                🏫 School/Institution: {selectedLead.schoolName}
              </p>
            )}

            <div className="grid grid-cols-2 gap-3 p-3 bg-warm-50 rounded-2xl border border-warm-100 text-xs mb-4">
              <div>
                <span className="text-warm-400 block text-[10px] uppercase font-bold">Email</span>
                <span className="font-semibold text-warm-800 break-all">{selectedLead.email || "N/A"}</span>
              </div>
              <div>
                <span className="text-warm-400 block text-[10px] uppercase font-bold">Phone / WhatsApp</span>
                <span className="font-semibold text-warm-800">{selectedLead.phone || "N/A"}</span>
              </div>
            </div>

            {selectedLead.subject && (
              <div className="mb-3">
                <span className="text-xs font-bold text-warm-400 uppercase tracking-wider block mb-0.5">Subject</span>
                <p className="text-sm font-bold text-warm-900">{selectedLead.subject}</p>
              </div>
            )}

            <div className="mb-6">
              <span className="text-xs font-bold text-warm-400 uppercase tracking-wider block mb-1">Message & Submission Content</span>
              <div className="bg-cream-50 p-4 rounded-2xl border border-saffron-100 text-xs sm:text-sm text-warm-800 whitespace-pre-wrap leading-relaxed">
                {selectedLead.message}
              </div>
            </div>

            {/* Status Change Selector */}
            <div className="pt-4 border-t border-warm-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-warm-700">Update Status:</span>
                <select
                  value={selectedLead.status}
                  onChange={(e) => handleStatusChange(selectedLead.id, e.target.value as any)}
                  className="px-3 py-1.5 rounded-xl border border-warm-300 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-saffron-400"
                >
                  <option value="new">● New</option>
                  <option value="contacted">Contacted</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                {selectedLead.phone && (
                  <a
                    href={`https://wa.me/${selectedLead.phone.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp Reply</span>
                  </a>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
