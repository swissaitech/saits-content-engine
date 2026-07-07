import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/src/db";
import { postJobs } from "@/src/db/schema";
import { checkPublishStatus, TikTokApiError } from "@/src/services/social/tiktok";

const statusSchema = z.object({
  publishId: z.string().min(1),
  accessToken: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = statusSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { publishId, accessToken } = parsed.data;

    const statusData = await checkPublishStatus(accessToken, publishId);

    const [job] = await db
      .select()
      .from(postJobs)
      .where(eq(postJobs.platformPostId, publishId))
      .limit(1);

    if (job) {
      const statusMap: Record<string, string> = {
        PUBLISH_COMPLETE: "posted",
        FAILED: "failed",
        PROCESSING_UPLOAD: "processing",
        PROCESSING_DOWNLOAD: "processing",
        SENDING_TO_USER_INBOX: "processing",
        UPLOADING_VIDEO: "processing",
        DOWNLOADING_VIDEO: "processing",
        INITIALIZING: "pending",
      };

      const mappedStatus = statusMap[statusData.status] ?? "processing";

      await db
        .update(postJobs)
        .set({
          status: mappedStatus,
          postedAt: mappedStatus === "posted" ? new Date() : undefined,
          errorLog: statusData.fail_reason ?? undefined,
          updatedAt: new Date(),
        })
        .where(eq(postJobs.id, job.id));
    }

    return NextResponse.json({
      data: {
        publishId,
        status: statusData.status,
        failReason: statusData.fail_reason,
        publicPostIds: statusData.publicaly_available_post_id,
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

    console.error("TikTok status check error:", error);
    return NextResponse.json(
      { error: "Failed to check publish status" },
      { status: 500 }
    );
  }
}
