import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { hasCredits } from "@/lib/credits";
import { ACCEPTED_IMAGE_TYPES, MAX_FILE_SIZE } from "@/lib/constants";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const canProcess = await hasCredits(session.user.id);
  if (!canProcess) {
    return NextResponse.json(
      { error: "Insufficient credits", code: "NO_CREDITS" },
      { status: 402 }
    );
  }

  const formData = await request.formData();
  const file = formData.get("image") as File | null;

  if (!file) {
    return NextResponse.json({ error: "No image provided" }, { status: 400 });
  }

  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return NextResponse.json({ error: "Invalid file type. Use JPEG, PNG, or WebP." }, { status: 400 });
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json({ error: "File too large. Maximum 10MB." }, { status: 400 });
  }

  const apiKey = process.env.REMOVE_BG_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Background removal service not configured" }, { status: 503 });
  }

  try {
    const startTime = Date.now();
    const buffer = await file.arrayBuffer();

    const formDataOut = new FormData();
    formDataOut.append("image_file", new Blob([buffer], { type: file.type }), file.name);
    formDataOut.append("size", "auto");

    const response = await fetch("https://api.remove.bg/v1.0/removebg", {
      method: "POST",
      headers: { "X-Api-Key": apiKey },
      body: formDataOut,
    });

    if (!response.ok) {
      const err = await response.text();
      console.error("remove.bg error:", err);
      return NextResponse.json({ error: "Background removal failed" }, { status: 500 });
    }

    const resultBuffer = await response.arrayBuffer();
    const processingTimeMs = Date.now() - startTime;

    return new NextResponse(resultBuffer, {
      headers: {
        "Content-Type": "image/png",
        "X-Processing-Time": String(processingTimeMs),
      },
    });
  } catch (err) {
    console.error("remove-bg route error:", err);
    return NextResponse.json({ error: "Processing failed" }, { status: 500 });
  }
}
