import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { contentQueue } from "@/src/queues";

const generateSchema = z.object({
  brandId: z.string().uuid(),
  type: z.enum(["video", "image", "text"]),
  platform: z.enum(["instagram", "tiktok", "linkedin"]),
  topic: z.string().min(1).max(500),
  designKitId: z.string().uuid().optional(),
  scheduledAt: z.string().datetime().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = generateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const job = await contentQueue.add("generate", parsed.data, {
      attempts: 3,
      backoff: { type: "exponential", delay: 5000 },
      removeOnComplete: { count: 100 },
      removeOnFail: { count: 500 },
    });

    return NextResponse.json({ jobId: job.id }, { status: 202 });
  } catch (error) {
    console.error("Content generate error:", error);
    return NextResponse.json(
      { error: "Failed to queue content generation" },
      { status: 500 }
    );
  }
}
