import { NextRequest, NextResponse } from "next/server";
import { eq, and, desc, count } from "drizzle-orm";
import { db } from "@/src/db";
import { contents } from "@/src/db/schema";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const brandId = searchParams.get("brandId");
    const status = searchParams.get("status");
    const platform = searchParams.get("platform");
    const type = searchParams.get("type");
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(
      100,
      Math.max(1, parseInt(searchParams.get("limit") || "20", 10))
    );
    const offset = (page - 1) * limit;

    const conditions = [];

    if (brandId) conditions.push(eq(contents.brandId, brandId));
    if (status)
      conditions.push(
        eq(
          contents.status,
          status as "draft" | "pending" | "approved" | "rejected" | "posted"
        )
      );
    if (platform)
      conditions.push(
        eq(
          contents.platform,
          platform as "instagram" | "tiktok" | "linkedin"
        )
      );
    if (type)
      conditions.push(
        eq(contents.type, type as "video" | "image" | "text")
      );

    const whereClause =
      conditions.length > 0 ? and(...conditions) : undefined;

    const [items, totalResult] = await Promise.all([
      db
        .select()
        .from(contents)
        .where(whereClause)
        .orderBy(desc(contents.createdAt))
        .limit(limit)
        .offset(offset),
      db
        .select({ count: count() })
        .from(contents)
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
    console.error("Content list error:", error);
    return NextResponse.json(
      { error: "Failed to fetch content" },
      { status: 500 }
    );
  }
}
