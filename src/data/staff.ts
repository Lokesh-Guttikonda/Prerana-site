export interface StaffUser {
  id: string;
  name: string;
  email: string;
  roleTitle: string;
  avatar: string;
  isSuperAdmin: boolean;
  permissions: Array<"magazines" | "books" | "daily_activities" | "activities" | "blogs" | "leads" | "settings" | "staff">;
  status: "active" | "inactive";
  createdAt: string;
}

export const INITIAL_STAFF: StaffUser[] = [
  {
    id: "staff-1",
    name: "G. Nareshkumar",
    email: "nareshkumar@preranashikshafoundation.com",
    roleTitle: "Director & Editor-in-Chief",
    avatar: "/images/editor-nareshkumar-portrait.jpg",
    isSuperAdmin: true,
    permissions: ["magazines", "books", "daily_activities", "activities", "blogs", "leads", "settings", "staff"],
    status: "active",
    createdAt: "2026-01-15T00:00:00.000Z",
  },
  {
    id: "staff-2",
    name: "Mrs. Parijatha Venkata Narendra",
    email: "parijatha@preranashikshafoundation.com",
    roleTitle: "Director & Founder",
    avatar: "/images/founder-parijatha-portrait.jpg",
    isSuperAdmin: true,
    permissions: ["magazines", "books", "daily_activities", "activities", "blogs", "leads", "settings", "staff"],
    status: "active",
    createdAt: "2026-01-15T00:00:00.000Z",
  },
  {
    id: "staff-3",
    name: "S. Ramana",
    email: "ramana.events@preranashikshafoundation.com",
    roleTitle: "Field Coordinator & RRR Lead",
    avatar: "/images/mascot-tiger.jpeg",
    isSuperAdmin: false,
    permissions: ["activities", "leads"],
    status: "active",
    createdAt: "2026-03-10T00:00:00.000Z",
  },
  {
    id: "staff-4",
    name: "K. Srilatha",
    email: "srilatha.editorial@preranashikshafoundation.com",
    roleTitle: "Editorial & Content Associate",
    avatar: "/images/book-river-riddles.jpg",
    isSuperAdmin: false,
    permissions: ["magazines", "books", "blogs"],
    status: "active",
    createdAt: "2026-04-05T00:00:00.000Z",
  },
];
