import { NextRequest } from "next/server";
import { extractTextFromPDF } from "@/lib/pdf";
import { chunkText, saveTextbookStore } from "@/lib/textbook";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const file = form.get("file") as File | null;

    if (!file) return Response.json({ success: false, error: "No file provided" }, { status: 400 });
    if (!file.name.endsWith(".pdf")) return Response.json({ success: false, error: "File must be a PDF" }, { status: 400 });

    const buffer = Buffer.from(await file.arrayBuffer());
    const text = await extractTextFromPDF(buffer);
    const chunks = chunkText(text, 600);

    saveTextbookStore({
      filename: file.name,
      uploadedAt: new Date().toISOString(),
      chunks,
    });

    return Response.json({ success: true, chunkCount: chunks.length });
  } catch (err) {
    console.error("Textbook upload error:", err);
    return Response.json({ success: false, error: "Failed to process PDF" }, { status: 500 });
  }
}
