import { NextRequest, NextResponse } from "next/server";
import { eq, and, desc, gte, lte, count } from "drizzle-orm";
import { db } from "@/src/db";
import { postJobs, contents } from "@/src/db/schema";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const status = searchParams.get("status");
    const platform = searchParams.get("platform");
    const dateFrom = searchParams.get("dateFrom");
    const dateTo = searchParams.get("dateTo");
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "20", 10)));
    const offset = (page - 1) * limit;

    const conditions = [];

    if (status) {
      conditions.push(eq(postJobs.status, status));
    }

    if (platform) {
      conditions.push(
        eq(postJobs.platform, platform as "instagram" | "tiktok" | "linkedin")
      );
    }

    if (dateFrom) {
      const from = new Date(dateFrom);
      if (!isNaN(from.getTime())) {
        conditions.push(gte(postJobs.createdAt, from));
      }
    }

    if (dateTo) {
      const to = new Date(dateTo);
      if (!isNaN(to.getTime())) {
        conditions.push(lte(postJobs.createdAt, to));
      }
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const [items, totalResult] = await Promise.all([
      db
        .select({
          id: postJobs.id,
          contentId: postJobs.contentId,
          platform: postJobs.platform,
          status: postJobs.status,
          scheduledAt: postJobs.scheduledAt,
          postedAt: postJobs.postedAt,
          platformPostId: postJobs.platformPostId,
          errorLog: postJobs.errorLog,
          createdAt: postJobs.createdAt,
          updatedAt: postJobs.updatedAt,
          content: {
            type: contents.type,
            hook: contents.hook,
            body: contents.body,
            mediaUrl: contents.mediaUrl,
          },
        })
        .from(postJobs)
        .leftJoin(contents, eq(postJobs.contentId, contents.id))
        .where(whereClause)
        .orderBy(desc(postJobs.createdAt))
        .limit(limit)
        .offset(offset),
      db
        .select({ count: count() })
        .from(postJobs)
        .where(whereClause),
    ]);

    const total = totalResult[0]?.count ?? 0;

    return NextResponse.json({
      data: items,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Posting status error:", error);
    return NextResponse.json(
      { error: "Failed to fetch posting status" },
      { status: 500 }
    );
  }
}
