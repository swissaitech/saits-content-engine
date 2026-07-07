import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/src/db";
import { brands, contents, postJobs } from "@/src/db/schema";
import { uploadVideo, TikTokApiError } from "@/src/services/social/tiktok";

const uploadSchema = z.object({
  contentId: z.string().uuid(),
  videoUrl: z.string().url(),
  title: z.string().min(1).max(150),
  brandId: z.string().uuid(),
});

interface TikTokAccountConfig {
  accessToken: string;
  refreshToken?: string;
  expiresAt?: number;
  username?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = uploadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { contentId, videoUrl, title, brandId } = parsed.data;

    const [brand] = await db
      .select()
      .from(brands)
      .where(eq(brands.id, brandId))
      .limit(1);

    if (!brand) {
      return NextResponse.json({ error: "Brand not found" }, { status: 404 });
    }

    const tiktokConfig = (brand.socialAccounts as Record<string, unknown>)?.tiktok as TikTokAccountConfig | string | undefined;

    if (!tiktokConfig) {
      return NextResponse.json(
        { error: "TikTok account not connected for this brand" },
        { status: 400 }
      );
    }

    const accessToken = typeof tiktokConfig === "string"
      ? tiktokConfig
      : tiktokConfig.accessToken;

    if (!accessToken) {
      return NextResponse.json(
        { error: "TikTok access token not configured" },
        { status: 400 }
      );
    }

    const [content] = await db
      .select()
      .from(contents)
      .where(eq(contents.id, contentId))
      .limit(1);

    if (!content) {
      return NextResponse.json({ error: "Content not found" }, { status: 404 });
    }

    const publishId = await uploadVideo({
      accessToken,
      videoUrl,
      title,
    });

    const [job] = await db
      .insert(postJobs)
      .values({
        contentId,
        platform: "tiktok",
        status: "processing",
        platformPostId: publishId,
      })
      .returning();

    return NextResponse.json({
      data: {
        jobId: job.id,
        publishId,
        status: job.status,
      },
    });
  } catch (error) {
    if (error instanceof TikTokApiError) {
      return NextResponse.json(
        {
          error: error.message,
          code: error.code,
          logId: error.logId,
        },
        { status: error.statusCode ?? 500 }
      );
    }

    console.error("TikTok upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload video to TikTok" },
      { status: 500 }
    );
  }
}
