export const dynamic = 'force-dynamic';

import { NextResponse } from "next/server";
import { getDb, saveDb } from "@/lib/db";

export async function GET() {
  try {
    const db = getDb();
    return NextResponse.json({ success: true, settings: db.settings });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch settings" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const db = getDb();
    const current = db.settings || {};

    const updatedSettings = {
      ...current,
      url: body.url ?? current.url,
      tagline: body.tagline ?? current.tagline,
      foundationTagline: body.foundationTagline ?? current.foundationTagline,
      phone: body.phone ?? current.phone,
      email: body.email ?? current.email,
      legal: {
        ...(current.legal || {}),
        cin: body.cin ?? body.legal?.cin ?? current.legal?.cin,
        darpanId: body.darpanId ?? body.legal?.darpanId ?? current.legal?.darpanId,
      },
      address: {
        ...(current.address || {}),
        street: body.street ?? body.address?.street ?? current.address?.street,
        city: body.city ?? body.address?.city ?? current.address?.city,
        state: body.state ?? body.address?.state ?? current.address?.state,
        zip: body.zip ?? body.address?.zip ?? current.address?.zip,
      },
      social: {
        ...(current.social || {}),
        instagram: body.instagram ?? body.social?.instagram ?? current.social?.instagram,
        email: body.email ? `mailto:${body.email}` : (current.social?.email),
        whatsapp: body.phone ? `https://wa.me/${String(body.phone).replace(/[^0-9]/g, "")}` : (current.social?.whatsapp),
        whatsappChannel: body.whatsappChannel ?? body.social?.whatsappChannel ?? current.social?.whatsappChannel,
      },
      funding: {
        ...((current as any).funding || {}),
        enabled: body.fundingEnabled ?? body.funding?.enabled ?? (current as any).funding?.enabled ?? true,
        headline: body.fundingHeadline ?? body.funding?.headline ?? (current as any).funding?.headline,
        notice: body.fundingNotice ?? body.funding?.notice ?? (current as any).funding?.notice,
        comingSoonNote: body.fundingComingSoonNote ?? body.funding?.comingSoonNote ?? (current as any).funding?.comingSoonNote,
      },
    };

    saveDb({ settings: updatedSettings as any });

    return NextResponse.json({ success: true, settings: updatedSettings });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update settings" }, { status: 500 });
  }
}
