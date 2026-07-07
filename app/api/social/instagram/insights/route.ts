import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getMediaInsights } from "@/src/services/social/instagram";

const insightsSchema = z.object({
  mediaId: z.string().min(1),
  accessToken: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = insightsSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.issues },
        { status: 400 }
      );
    }

    const { mediaId, accessToken } = parsed.data;

    const insights = await getMediaInsights(mediaId, accessToken);

    const metrics = insights.insights.data.reduce<Record<string, number>>(
      (acc, metric) => {
        const latestValue = metric.values[metric.values.length - 1];
        acc[metric.name.toLowerCase()] = latestValue?.value ?? 0;
        return acc;
      },
      {}
    );

    return NextResponse.json({
      data: {
        mediaId,
        metrics,
        raw: insights.insights.data,
      },
    });
  } catch (error) {
    console.error("Instagram insights error:", error);
    return NextResponse.json(
      { error: "Failed to fetch Instagram insights" },
      { status: 500 }
    );
  }
}
