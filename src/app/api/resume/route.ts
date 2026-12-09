import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

const RESUME_FILE_PATH = path.join(
  process.cwd(),
  "src",
  "app",
  "resume",
  "resume.pdf"
);

export async function GET() {
  try {
    const pdfBuffer = await readFile(RESUME_FILE_PATH);

    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition":
          'attachment; filename="Abhigyan_Mishra_Resume.pdf"',
        "Content-Length": String(pdfBuffer.byteLength),
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Resume PDF not found at src/app/resume/resume.pdf" },
      { status: 404 }
    );
  }
}
