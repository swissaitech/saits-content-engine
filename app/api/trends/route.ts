import { NextRequest, NextResponse } from "next/server";
import { eq, and, desc, gte, lte, count } from "drizzle-orm";
import { db } from "@/src/db";
import { trendTopics } from "@/src/db/schema";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const category = searchParams.get("category");
    const minRelevance = searchParams.get("minRelevance");
    const dateFrom = searchParams.get("dateFrom");
    const dateTo = searchParams.get("dateTo");
    const sortBy = searchParams.get("sortBy") || "relevanceScore";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "20", 10)));
    const offset = (page - 1) * limit;

    const conditions = [];

    if (category) {
      conditions.push(eq(trendTopics.category, category));
    }

    if (minRelevance) {
      const score = parseInt(minRelevance, 10);
      if (!isNaN(score)) {
        conditions.push(gte(trendTopics.relevanceScore, score));
      }
    }

    if (dateFrom) {
      const from = new Date(dateFrom);
      if (!isNaN(from.getTime())) {
        conditions.push(gte(trendTopics.discoveredAt, from));
      }
    }

    if (dateTo) {
      const to = new Date(dateTo);
      if (!isNaN(to.getTime())) {
        conditions.push(lte(trendTopics.discoveredAt, to));
      }
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const orderBy =
      sortBy === "discoveredAt"
        ? desc(trendTopics.discoveredAt)
        : desc(trendTopics.relevanceScore);

    const [items, totalResult] = await Promise.all([
      db
        .select()
        .from(trendTopics)
        .where(whereClause)
        .orderBy(orderBy)
        .limit(limit)
        .offset(offset),
      db
        .select({ count: count() })
        .from(trendTopics)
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
    console.error("Trends list error:", error);
    return NextResponse.json(
      { error: "Failed to fetch trends" },
      { status: 500 }
    );
  }
}
