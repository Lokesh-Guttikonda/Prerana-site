export interface Lead {
  id: string;
  type: "contact" | "workshop" | "creator" | "newsletter" | "handwriting" | "support";
  name: string;
  email: string;
  phone: string;
  schoolName?: string;
  subject?: string;
  message?: string;
  status: "new" | "contacted" | "in_progress" | "resolved";
  createdAt: string;
  meta?: {
    ageOrClass?: string;
    submissionType?: string;
    activityTitle?: string;
    city?: string;
  };
}

export const INITIAL_LEADS: Lead[] = [
  {
    id: "lead-1",
    type: "workshop",
    name: "Srikanth Reddy (Headmaster)",
    email: "zphs.khammam.rural@gmail.com",
    phone: "+91 9848123456",
    schoolName: "Zilla Parishad High School, Khammam Rural",
    subject: "Requesting Rural Reading Room Setup",
    message: "Our school has 240 primary students. We would love to set up a Prerana Rural Reading Room and host a reading mentorship circle for classes 4 to 7.",
    status: "new",
    createdAt: "2026-08-30T10:15:00.000Z",
    meta: {
      activityTitle: "Rural Reading Rooms Setup",
      city: "Khammam Rural",
    },
  },
  {
    id: "lead-2",
    type: "creator",
    name: "Smt. Annapurna (Parent)",
    email: "annapurna.m@yahoo.com",
    phone: "+91 9440987654",
    schoolName: "Govt Primary School, Nelakondapalli",
    subject: "Student Poem Submission by Sahasra",
    message: "My daughter Sahasra (Class 5) wrote a poem titled 'My Little Peepal Tree' and made a drawing. We would be grateful if you could consider it for October issue.",
    status: "new",
    createdAt: "2026-08-30T09:30:00.000Z",
    meta: {
      ageOrClass: "Class 5 (10 Years)",
      submissionType: "Poem & Art",
      city: "Nelakondapalli",
    },
  },
  {
    id: "lead-3",
    type: "contact",
    name: "P. Raghava Rao",
    email: "raghava.rotary@gmail.com",
    phone: "+91 9989012345",
    subject: "CSR Collaboration for 5 Village Libraries",
    message: "We represent Rotary Club Khammam. We are interested in partnering with Prerana Shiksha Foundation to sponsor storybook sets for 5 rural schools in our taluk.",
    status: "contacted",
    createdAt: "2026-08-29T16:45:00.000Z",
    meta: {
      city: "Khammam",
    },
  },
  {
    id: "lead-4",
    type: "newsletter",
    name: "K. Swarna Latha (Teacher)",
    email: "swarna.teacher@gmail.com",
    phone: "+91 9640112233",
    subject: "Monthly Magazine Alerts",
    message: "Subscribed for instant WhatsApp & Email magazine PDF release links.",
    status: "resolved",
    createdAt: "2026-08-29T14:10:00.000Z",
    meta: {
      city: "Madhira",
    },
  },
];

const LEADS_STORAGE_KEY = "prerana_leads_data";

/** Pure local read (never fires an async GET race that can overwrite optimistic state) */
export function getStoredLeads(): Lead[] {
  if (typeof window === "undefined") return INITIAL_LEADS;
  try {
    const data = localStorage.getItem(LEADS_STORAGE_KEY);
    if (!data) {
      localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(INITIAL_LEADS));
      return INITIAL_LEADS;
    }
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : INITIAL_LEADS;
  } catch {
    return INITIAL_LEADS;
  }
}

/** Explicit server reconciliation helper for admin views */
export async function syncLeadsFromServer(): Promise<Lead[]> {
  try {
    const res = await fetch("/api/leads");
    const json = await res.json();
    if (json.success && Array.isArray(json.leads)) {
      if (typeof window !== "undefined") {
        localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(json.leads));
        window.dispatchEvent(new Event("prerana_leads_updated"));
      }
      return json.leads;
    }
  } catch {}
  return getStoredLeads();
}

export function saveLead(lead: Omit<Lead, "id" | "createdAt" | "status"> & { status?: Lead["status"] }): Lead {
  const currentLeads = getStoredLeads();
  const newLead: Lead = {
    ...lead,
    id: `lead-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    status: lead.status || "new",
    createdAt: new Date().toISOString(),
  };

  const updated = [newLead, ...currentLeads];
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event("prerana_leads_updated"));

      fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newLead),
      })
        .then((res) => res.json())
        .catch((err) => console.warn("Notice: Server API sync queued", err));
    } catch (e) {
      console.error("Error saving lead", e);
    }
  }
  return newLead;
}

export function updateLeadStatus(id: string, status: Lead["status"]): Lead[] {
  const currentLeads = getStoredLeads();
  const updated = currentLeads.map((l) => (l.id === id ? { ...l, status } : l));
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event("prerana_leads_updated"));

      fetch("/api/leads", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      }).catch((err) => console.warn("Notice: Server API sync queued", err));
    } catch (e) {
      console.error("Error updating lead", e);
    }
  }
  return updated;
}

export function deleteLead(id: string): Lead[] {
  const currentLeads = getStoredLeads();
  const updated = currentLeads.filter((l) => l.id !== id);
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event("prerana_leads_updated"));

      fetch(`/api/leads?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      }).catch((err) => console.warn("Notice: Server API sync queued", err));
    } catch (e) {
      console.error("Error deleting lead", e);
    }
  }
  return updated;
}
