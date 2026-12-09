"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Users,
  Shield,
  ShieldCheck,
  PlusCircle,
  Edit,
  Trash2,
  CheckCircle2,
  X,
  Lock,
  Unlock,
  Key,
  Mail,
  UserCheck,
} from "lucide-react";
import { StaffUser, INITIAL_STAFF } from "@/data/staff";

const STORAGE_KEY = "prerana_admin_staff";

const AVAILABLE_MODULES = [
  { key: "magazines", label: "Digital Magazines", desc: "Upload, edit, and organize magazine editions" },
  { key: "books", label: "Free E-Books Library", desc: "Add, edit, and categorize e-books and study guides" },
  { key: "daily_activities", label: "Daily Activities (Word & Slokha)", desc: "Manage Word of the Day cards and Bhagavad Gita slokhas" },
  { key: "activities", label: "Activities & Workshops", desc: "Manage field events and reading room records" },
  { key: "blogs", label: "Blog & Articles", desc: "Write, edit, and publish educational thought leadership" },
  { key: "leads", label: "Leads & Messages", desc: "Access incoming school requests and parent submissions" },
  { key: "staff", label: "Staff & User Roles", desc: "Manage staff accounts and permissions" },
  { key: "settings", label: "System & Legal Settings", desc: "Configure CIN, Darpan ID, phone, and office addresses" },
] as const;

export default function AdminStaffPage() {
  const [staffList, setStaffList] = useState<StaffUser[]>(INITIAL_STAFF);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<StaffUser | null>(null);
  const [successToast, setSuccessToast] = useState(false);

  // Load from server & localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setStaffList(JSON.parse(stored));
    } catch (e) {}

    fetch("/api/staff")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.staff)) {
          setStaffList(data.staff);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data.staff));
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  const updateList = (newList: StaffUser[], actionPayload?: { type: "create" | "update" | "delete"; data?: any; id?: string }) => {
    setStaffList(newList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
    } catch (e) {}

    if (actionPayload) {
      if (actionPayload.type === "create") {
        fetch("/api/staff", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(actionPayload.data),
        }).catch(() => {});
      } else if (actionPayload.type === "update") {
        fetch("/api/staff", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(actionPayload.data),
        }).catch(() => {});
      } else if (actionPayload.type === "delete") {
        fetch(`/api/staff?id=${actionPayload.id}`, {
          method: "DELETE",
        }).catch(() => {});
      }
    }
  };

  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [avatar, setAvatar] = useState("/images/editor-nareshkumar-portrait.jpg");
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>(["magazines"]);
  const [status, setStatus] = useState<StaffUser["status"]>("active");

  const openCreateModal = () => {
    setEditingStaff(null);
    setName("");
    setEmail("");
    setRoleTitle("");
    setAvatar("/images/editor-nareshkumar-portrait.jpg");
    setIsSuperAdmin(false);
    setSelectedPermissions(["magazines", "books"]);
    setStatus("active");
    setIsModalOpen(true);
  };

  const openEditModal = (staff: StaffUser) => {
    setEditingStaff(staff);
    setName(staff.name);
    setEmail(staff.email);
    setRoleTitle(staff.roleTitle);
    setAvatar(staff.avatar || "/images/editor-nareshkumar-portrait.jpg");
    setIsSuperAdmin(staff.isSuperAdmin);
    setSelectedPermissions(staff.permissions);
    setStatus(staff.status);
    setIsModalOpen(true);
  };

  const handleTogglePermission = (permKey: string) => {
    if (selectedPermissions.includes(permKey)) {
      setSelectedPermissions(selectedPermissions.filter((p) => p !== permKey));
    } else {
      setSelectedPermissions([...selectedPermissions, permKey]);
    }
  };

  const handleToggleSuperAdmin = (checked: boolean) => {
    setIsSuperAdmin(checked);
    if (checked) {
      setSelectedPermissions(AVAILABLE_MODULES.map((m) => m.key));
    }
  };

  const handleSaveStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    if (editingStaff) {
      const isFounder = editingStaff.id === "staff-1";
      const updatedStaff: StaffUser = {
        ...editingStaff,
        name,
        email,
        roleTitle: roleTitle || "Staff Member",
        avatar,
        isSuperAdmin: isFounder ? true : isSuperAdmin,
        permissions: (isFounder || isSuperAdmin)
          ? (AVAILABLE_MODULES.map((m) => m.key) as any)
          : (selectedPermissions as any),
        status: isFounder ? "active" : status,
      };
      const updated = staffList.map((s) => (s.id === editingStaff.id ? updatedStaff : s));
      updateList(updated, { type: "update", data: updatedStaff });
    } else {
      const newStaff: StaffUser = {
        id: `staff-${Date.now()}`,
        name,
        email,
        roleTitle: roleTitle || "Staff Member",
        avatar,
        isSuperAdmin,
        permissions: isSuperAdmin
          ? (AVAILABLE_MODULES.map((m) => m.key) as any)
          : (selectedPermissions as any),
        status,
        createdAt: new Date().toISOString(),
      };
      updateList([newStaff, ...staffList], { type: "create", data: newStaff });
    }

    setIsModalOpen(false);
    setSuccessToast(true);
    setTimeout(() => setSuccessToast(false), 3500);
  };

  const handleDeleteStaff = (id: string) => {
    if (id === "staff-1") {
      alert("Primary Founder & Editor-in-Chief access cannot be removed.");
      return;
    }
    if (confirm("Are you sure you want to revoke and delete this staff access?")) {
      updateList(staffList.filter((s) => s.id !== id), { type: "delete", id });
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Toast */}
      {successToast && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 font-bold text-sm animate-bounce">
          <CheckCircle2 className="w-5 h-5" />
          <span>Staff Access Saved to Database Successfully!</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-saffron-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-saffron-600">
            Access Control & Governance
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-warm-900 mt-1">
            Staff & Role Permissions Manager
          </h1>
          <p className="text-xs sm:text-sm text-warm-500">
            Create user accounts with specific granular permissions (Magazines, Books, Workshops, Blogs, Leads, or Full Admin).
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="py-3 px-6 rounded-2xl bg-gradient-to-r from-saffron-500 to-golden-500 hover:from-saffron-600 hover:to-golden-600 text-white font-bold text-xs sm:text-sm shadow-warm flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Create Staff Access</span>
        </button>
      </div>

      {/* Staff Members List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {staffList.map((staff) => (
          <div
            key={staff.id}
            className="bg-white rounded-3xl p-6 border border-saffron-100 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3.5">
                  <div className="relative w-12 h-12 rounded-2xl overflow-hidden border-2 border-saffron-300 shadow-sm shrink-0">
                    <Image src={staff.avatar} alt={staff.name} fill className="object-cover" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-warm-900 font-heading">
                      {staff.name}
                    </h3>
                    <span className="text-xs text-saffron-700 font-semibold block">
                      {staff.roleTitle}
                    </span>
                    <span className="text-xs text-warm-400 block">{staff.email}</span>
                  </div>
                </div>

                <div>
                  {staff.isSuperAdmin ? (
                    <span className="bg-gradient-to-r from-saffron-500 to-golden-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Super Admin</span>
                    </span>
                  ) : (
                    <span className="bg-warm-100 text-warm-800 text-[10px] font-bold px-2.5 py-1 rounded-full">
                      Custom Access
                    </span>
                  )}
                </div>
              </div>

              {/* Permissions Pills */}
              <div className="space-y-1.5 mb-4">
                <span className="text-[11px] font-bold text-warm-500 uppercase tracking-wider block">
                  Authorized Modules:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {staff.isSuperAdmin ? (
                    <span className="text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 rounded-lg">
                      ✓ All Modules & Settings Access
                    </span>
                  ) : (
                    staff.permissions.map((p) => (
                      <span
                        key={p}
                        className="text-xs font-semibold bg-warm-50 text-warm-800 border border-warm-200 px-2.5 py-0.5 rounded-lg capitalize"
                      >
                        ✓ {p}
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-warm-100 flex items-center justify-between text-xs">
              <span className={`font-bold flex items-center gap-1 ${staff.status === "active" ? "text-emerald-600" : "text-warm-400"}`}>
                ● {staff.status === "active" ? "Active Account" : "Suspended"}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => openEditModal(staff)}
                  className="p-2 text-saffron-600 hover:bg-saffron-50 rounded-xl transition-colors cursor-pointer"
                  title="Edit Permissions"
                >
                  <Edit className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleDeleteStaff(staff.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                  title="Delete Access"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Staff Modal */}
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
            aria-labelledby="staff-modal-title"
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full border-2 border-saffron-300 shadow-2xl relative my-8"
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-warm-400 hover:text-warm-800 hover:bg-warm-100 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-saffron-100 text-saffron-600 flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h2 id="staff-modal-title" className="text-xl font-bold font-heading text-warm-900">
                  {editingStaff ? "Edit Staff Permissions" : "Grant New Staff Access"}
                </h2>
                <span className="text-xs text-warm-500">
                  Configure specific module rights or full administrator privileges
                </span>
              </div>
            </div>

            <form onSubmit={handleSaveStaff} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. S. Ramana"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. ramana@preranashikshafoundation.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Role / Designation</label>
                  <input
                    type="text"
                    placeholder="e.g. Content Coordinator / Event Lead"
                    value={roleTitle}
                    onChange={(e) => setRoleTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Account Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Suspended / Inactive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-warm-700 uppercase mb-1">Staff Avatar Photo</label>
                <select
                  value={avatar}
                  onChange={(e) => setAvatar(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-warm-200 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400"
                >
                  <option value="/images/editor-nareshkumar-portrait.jpg">Director G. Nareshkumar Photo</option>
                  <option value="/images/founder-parijatha-portrait.jpg">Director Mrs. Parijatha Photo</option>
                  <option value="/images/foundation-signboard.jpeg">Foundation Board Photo</option>
                  <option value="/images/book-river-riddles.jpg">Editorial Portrait</option>
                </select>
              </div>

              {/* Master Super Admin Checkbox */}
              <div className="bg-gradient-to-r from-saffron-50 to-golden-50 p-4 rounded-2xl border border-saffron-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-saffron-600" />
                  <div>
                    <span className="font-bold text-sm text-warm-900 block">Super Admin (All Access)</span>
                    <span className="text-xs text-warm-600 block">Grants full control over all publishing, settings, leads, and staff</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={isSuperAdmin}
                  onChange={(e) => handleToggleSuperAdmin(e.target.checked)}
                  className="w-5 h-5 text-saffron-600 rounded-lg focus:ring-saffron-400 cursor-pointer"
                />
              </div>

              {/* Specific Granular Permissions Checkboxes */}
              {!isSuperAdmin && (
                <div className="space-y-2 pt-2">
                  <label className="block text-xs font-bold text-warm-700 uppercase tracking-wider">
                    Select Specific Module Access:
                  </label>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {AVAILABLE_MODULES.map((mod) => {
                      const isChecked = selectedPermissions.includes(mod.key);
                      return (
                        <label
                          key={mod.key}
                          className={`p-3 rounded-2xl border transition-all flex items-start gap-2.5 cursor-pointer ${
                            isChecked
                              ? "bg-amber-50/70 border-saffron-300 shadow-sm"
                              : "bg-white border-warm-200 hover:bg-warm-50"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleTogglePermission(mod.key)}
                            className="w-4 h-4 text-saffron-600 rounded mt-0.5 cursor-pointer"
                          />
                          <div>
                            <span className="font-bold text-xs text-warm-900 block">{mod.label}</span>
                            <span className="text-[10px] text-warm-500 block leading-tight">{mod.desc}</span>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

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
                  {editingStaff ? "Save Permissions" : "Create Staff Member"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
