export const dynamic = 'force-dynamic';

import { NextResponse } from "next/server";
import { getDb, saveDb } from "@/lib/db";
import { Lead } from "@/lib/leads";

export async function GET() {
  try {
    const db = getDb();
    return NextResponse.json({ success: true, leads: db.leads });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch leads" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.name) {
      return NextResponse.json({ success: false, error: "Name is required" }, { status: 400 });
    }

    const db = getDb();
    const newLead: Lead = {
      id: body.id || `lead-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: body.type || "contact",
      name: body.name,
      email: body.email || "",
      phone: body.phone || "",
      schoolName: body.schoolName || "",
      subject: body.subject || "",
      message: body.message || "",
      status: "new",
      createdAt: new Date().toISOString(),
      meta: body.meta || {},
    };

    const updatedLeads = [newLead, ...db.leads];
    saveDb({ leads: updatedLeads });

    return NextResponse.json({ success: true, lead: newLead, total: updatedLeads.length }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to create lead" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ success: false, error: "id and status are required" }, { status: 400 });
    }

    const db = getDb();
    const index = db.leads.findIndex((l) => l.id === id);
    if (index === -1) {
      return NextResponse.json({ success: false, error: "Lead not found" }, { status: 404 });
    }
    const updatedLeads = db.leads.map((l) => (l.id === id ? { ...l, status } : l));
    saveDb({ leads: updatedLeads });

    return NextResponse.json({ success: true, leads: updatedLeads });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update lead" }, { status: 500 });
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
    const index = db.leads.findIndex((l) => l.id === id);
    if (index === -1) {
      return NextResponse.json({ success: false, error: "Lead not found" }, { status: 404 });
    }
    const updatedLeads = db.leads.filter((l) => l.id !== id);
    saveDb({ leads: updatedLeads });

    return NextResponse.json({ success: true, leads: updatedLeads });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to delete lead" }, { status: 500 });
  }
}
