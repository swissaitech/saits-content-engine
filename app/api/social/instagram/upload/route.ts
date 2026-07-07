import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db } from "@/src/db";
import { contents, postJobs } from "@/src/db/schema";
import { publishToInstagram } from "@/src/services/social/instagram";

const uploadSchema = z.object({
  contentId: z.string().uuid(),
  mediaUrl: z.string().url(),
  caption: z.string().min(1).max(2200),
  mediaType: z.enum(["IMAGE", "VIDEO", "REELS", "CAROUSEL"]),
  brandId: z.string().uuid(),
  accessToken: z.string().min(1),
  igUserId: z.string().min(1),
  carouselItems: z
    .array(
      z.object({
        mediaType: z.enum(["IMAGE", "VIDEO"]),
        mediaUrl: z.string().url(),
      })
    )
    .min(2)
    .max(10)
    .optional(),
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

    const {
      contentId,
      mediaUrl,
      caption,
      mediaType,
      accessToken,
      igUserId,
      carouselItems,
    } = parsed.data;

    const [content] = await db
      .select()
      .from(contents)
      .where(eq(contents.id, contentId))
      .limit(1);

    if (!content) {
      return NextResponse.json(
        { error: "Content not found" },
        { status: 404 }
      );
    }

    if (content.status !== "approved") {
      return NextResponse.json(
        { error: "Content must be approved before publishing" },
        { status: 400 }
      );
    }

    const [job] = await db
      .insert(postJobs)
      .values({
        contentId,
        platform: "instagram",
        status: "processing",
      })
      .returning();

    try {
      const publishedId = await publishToInstagram({
        accessToken,
        igUserId,
        mediaType,
        mediaUrl,
        caption,
        carouselItems,
      });

      const [updated] = await db
        .update(postJobs)
        .set({
          status: "published",
          platformPostId: publishedId,
          postedAt: new Date(),
          updatedAt: new Date(),
        })
        .where(eq(postJobs.id, job.id))
        .returning();

      await db
        .update(contents)
        .set({
          status: "posted",
          postedAt: new Date(),
          updatedAt: new Date(),
        })
        .where(eq(contents.id, contentId));

      return NextResponse.json({ data: updated });
    } catch (publishError) {
      const errorMessage =
        publishError instanceof Error
          ? publishError.message
          : "Unknown error";

      await db
        .update(postJobs)
        .set({
          status: "failed",
          errorLog: errorMessage,
          updatedAt: new Date(),
        })
        .where(eq(postJobs.id, job.id));

      return NextResponse.json(
        { error: "Failed to publish to Instagram", details: errorMessage },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Instagram upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload to Instagram" },
      { status: 500 }
    );
  }
}
