// app/api/upload/route.ts
import { NextRequest, NextResponse } from "next/server";
import { upload, runMiddleware } from "@/helper/multermiddleware";

// This function will parse the form data using multer
export async function POST(req: NextRequest) {
  

  // Create a new response object

  // Run multer middleware to handle file upload
  await runMiddleware(req, res, upload.single("Image"));

  // Access the uploaded file
  const file = (req as any).file; // Typescript will not recognize .file directly

  if (!file) {
    return NextResponse.json({ error: "File upload failed" }, { status: 500 });
  }

  return NextResponse.json({ message: "File uploaded successfully", file });
}