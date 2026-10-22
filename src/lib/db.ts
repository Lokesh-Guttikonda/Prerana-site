import fs from "fs";
import path from "path";
import { MAGAZINES, BOOKS, ACTIVITIES, TEAM_MEMBERS, Magazine, Book, Activity, TeamMember, DailyActivityItem, INITIAL_DAILY_ACTIVITIES } from "@/data";
import { INITIAL_LEADS, Lead } from "@/lib/leads";
import { INITIAL_BLOGS, BlogPost } from "@/data/blogs";
import { INITIAL_STAFF, StaffUser } from "@/data/staff";
import { SITE_CONFIG } from "@/constants";

export interface DatabaseSchema {
  magazines: Magazine[];
  books: Book[];
  activities: Activity[];
  dailyActivities: DailyActivityItem[];
  blogs: BlogPost[];
  staff: StaffUser[];
  team: TeamMember[];
  leads: Lead[];
  settings: typeof SITE_CONFIG;
  updatedAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

let memoryDb: DatabaseSchema | null = null;

function getInitialDbData(): DatabaseSchema {
  return {
    magazines: MAGAZINES,
    books: BOOKS,
    activities: ACTIVITIES,
    dailyActivities: INITIAL_DAILY_ACTIVITIES,
    blogs: INITIAL_BLOGS,
    staff: INITIAL_STAFF,
    team: TEAM_MEMBERS,
    leads: INITIAL_LEADS,
    settings: SITE_CONFIG,
    updatedAt: new Date().toISOString(),
  };
}

export function getDb(): DatabaseSchema {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (!fs.existsSync(DB_FILE)) {
      const initial = getInitialDbData();
      fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf-8");
      memoryDb = initial;
      return initial;
    }

    const fileData = fs.readFileSync(DB_FILE, "utf-8");
    const parsed = JSON.parse(fileData);

    // Ensure all tables exist with complete integrity
    if (!Array.isArray(parsed.magazines)) parsed.magazines = MAGAZINES;
    if (!Array.isArray(parsed.books)) parsed.books = BOOKS;
    if (!Array.isArray(parsed.activities)) parsed.activities = ACTIVITIES;
    if (!Array.isArray(parsed.dailyActivities)) parsed.dailyActivities = INITIAL_DAILY_ACTIVITIES;
    if (!Array.isArray(parsed.blogs)) parsed.blogs = INITIAL_BLOGS;
    if (!Array.isArray(parsed.staff)) parsed.staff = INITIAL_STAFF;
    if (!Array.isArray(parsed.team)) parsed.team = TEAM_MEMBERS;
    if (!Array.isArray(parsed.leads)) parsed.leads = INITIAL_LEADS;
    if (!parsed.settings || typeof parsed.settings !== "object") parsed.settings = SITE_CONFIG;

    memoryDb = parsed;
    return parsed;
  } catch (error) {
    console.warn("Notice: File-based DB fallback to memory DB.", error);
    if (!memoryDb) {
      memoryDb = getInitialDbData();
    }
    return memoryDb;
  }
}

export function saveDb(updatedData: Partial<DatabaseSchema>): DatabaseSchema {
  const current = getDb();
  const nextData: DatabaseSchema = {
    ...current,
    ...updatedData,
    updatedAt: new Date().toISOString(),
  };

  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    // Write to a unique temp file then rename for atomic write protection
    const uniqueTempFile = path.join(DATA_DIR, `db-${Date.now()}-${Math.random().toString(36).slice(2, 6)}.tmp`);
    fs.writeFileSync(uniqueTempFile, JSON.stringify(nextData, null, 2), "utf-8");
    try {
      fs.renameSync(uniqueTempFile, DB_FILE);
    } catch {
      // Direct fallback if rename fails (e.g. Windows file handle locks), then clean up temp
      fs.writeFileSync(DB_FILE, JSON.stringify(nextData, null, 2), "utf-8");
      try { fs.unlinkSync(uniqueTempFile); } catch {}
    }
  } catch (error) {
    try {
      // Direct fallback if anything fails
      fs.writeFileSync(DB_FILE, JSON.stringify(nextData, null, 2), "utf-8");
    } catch (innerError) {
      console.warn("Notice: Saved in memory session.", innerError);
    }
  }

  memoryDb = nextData;
  return nextData;
}
