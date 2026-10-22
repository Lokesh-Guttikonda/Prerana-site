export const dynamic = 'force-dynamic';

import { NextResponse } from "next/server";
import { getDb, saveDb } from "@/lib/db";
import { StaffUser } from "@/data/staff";

export async function GET() {
  try {
    const db = getDb();
    return NextResponse.json({ success: true, staff: db.staff });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch staff" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.name || !body.email) {
      return NextResponse.json({ success: false, error: "Name and email are required" }, { status: 400 });
    }

    const db = getDb();
    const newStaff: StaffUser = {
      id: body.id || `staff-${Date.now()}`,
      name: body.name,
      email: body.email,
      roleTitle: body.roleTitle || "Staff Member",
      avatar: body.avatar || "/images/mascot-tiger.jpeg",
      isSuperAdmin: Boolean(body.isSuperAdmin),
      permissions: body.isSuperAdmin
        ? ["magazines", "books", "activities", "blogs", "leads", "settings", "staff"]
        : body.permissions || ["magazines"],
      status: body.status || "active",
      createdAt: new Date().toISOString(),
    };

    const updated = [newStaff, ...db.staff];
    saveDb({ staff: updated });

    return NextResponse.json({ success: true, staffMember: newStaff, staff: updated }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to create staff member" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ success: false, error: "id is required" }, { status: 400 });
    }

    const db = getDb();
    const index = db.staff.findIndex((s) => s.id === body.id);
    if (index === -1) {
      return NextResponse.json({ success: false, error: "Staff member not found" }, { status: 404 });
    }
    const updated = db.staff.map((s) => {
      if (s.id === body.id) {
        const isSuper = body.isSuperAdmin !== undefined ? Boolean(body.isSuperAdmin) : s.isSuperAdmin;
        const perms = isSuper
          ? ["magazines", "books", "activities", "blogs", "leads", "settings", "staff"]
          : body.permissions || s.permissions;

        return {
          ...s,
          ...body,
          isSuperAdmin: isSuper,
          permissions: perms,
        };
      }
      return s;
    });

    saveDb({ staff: updated });
    return NextResponse.json({ success: true, staff: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update staff member" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "id param is required" }, { status: 400 });
    }

    const db = getDb();
    if (id === 'staff-1') {
      return NextResponse.json({ success: false, error: 'Cannot delete the founder account' }, { status: 403 });
    }
    const index = db.staff.findIndex((s) => s.id === id);
    if (index === -1) {
      return NextResponse.json({ success: false, error: "Staff member not found" }, { status: 404 });
    }
    const updated = db.staff.filter((s) => s.id !== id);
    saveDb({ staff: updated });

    return NextResponse.json({ success: true, staff: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to delete staff member" }, { status: 500 });
  }
}
