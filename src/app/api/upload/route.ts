import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ success: false, error: "No file uploaded" }, { status: 400 });
    }

    // Maximum 20MB size limit for images & PDFs
    const MAX_SIZE = 20 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { success: false, error: "File size exceeds 20MB limit" },
        { status: 400 }
      );
    }

    const allowedExtensions = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".pdf"];
    const ext = path.extname(file.name).toLowerCase();

    if (!allowedExtensions.includes(ext)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid file type. Allowed formats: JPG, PNG, WEBP, GIF, PDF",
        },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const sanitizedBase = path
      .basename(file.name, ext)
      .replace(/[^a-zA-Z0-9_-]/g, "_");
    const safeName = `${Date.now()}-${sanitizedBase}${ext}`;

    // Save into data/uploads (dynamically served via /api/uploads/[filename])
    const dataUploadsDir = path.join(process.cwd(), "data", "uploads");
    if (!fs.existsSync(dataUploadsDir)) {
      fs.mkdirSync(dataUploadsDir, { recursive: true });
    }
    fs.writeFileSync(path.join(dataUploadsDir, safeName), buffer);

    // Also mirror into public/uploads for static compatibility
    try {
      const publicUploadsDir = path.join(process.cwd(), "public", "uploads");
      if (!fs.existsSync(publicUploadsDir)) {
        fs.mkdirSync(publicUploadsDir, { recursive: true });
      }
      fs.writeFileSync(path.join(publicUploadsDir, safeName), buffer);
    } catch {
      // Ignore secondary mirror errors
    }

    const dynamicUrl = `/api/uploads/${safeName}`;
    return NextResponse.json({ success: true, url: dynamicUrl, filename: safeName });
  } catch (error) {
    console.error("File upload error", error);
    return NextResponse.json({ success: false, error: "Upload failed" }, { status: 500 });
  }
}
