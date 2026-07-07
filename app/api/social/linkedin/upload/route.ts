import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db } from "@/src/db";
import { contents, postJobs } from "@/src/db/schema";
import { postingQueue } from "@/src/queues";
import { createPost } from "@/src/services/social/linkedin";

const uploadSchema = z.object({
  contentId: z.string().uuid(),
  text: z.string().min(1).max(3000),
  mediaUrl: z.string().url().optional(),
  mediaType: z.enum(["IMAGE", "VIDEO", "ARTICLE"]).optional(),
  brandId: z.string().uuid(),
  authorUrn: z.string().regex(/^urn:li:(person|organization):.+$/),
  accessToken: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = uploadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const { contentId, text, mediaUrl, mediaType, authorUrn, accessToken } = parsed.data;

    const [existing] = await db
      .select()
      .from(contents)
      .where(eq(contents.id, contentId))
      .limit(1);

    if (!existing) {
      return NextResponse.json(
        { error: "Content not found" },
        { status: 404 }
      );
    }

    const mediaUrls = mediaUrl ? [mediaUrl] : undefined;

    const result = await createPost({
      accessToken,
      authorUrn,
      text,
      mediaUrls,
      mediaType,
    });

    const [postJob] = await db
      .insert(postJobs)
      .values({
        contentId,
        platform: "linkedin",
        status: "posted",
        platformPostId: result.postUrn,
        postedAt: new Date(),
      })
      .returning();

    await db
      .update(contents)
      .set({ status: "posted", postedAt: new Date(), updatedAt: new Date() })
      .where(eq(contents.id, contentId));

    return NextResponse.json({
      data: {
        postJob,
        postUrn: result.postUrn,
        postId: result.postId,
      },
    });
  } catch (error) {
    console.error("LinkedIn upload error:", error);

    const errorMessage = error instanceof Error ? error.message : "Unknown error";

    return NextResponse.json(
      { error: "Failed to upload to LinkedIn", details: errorMessage },
      { status: 500 }
    );
  }
}
