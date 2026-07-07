import { NextResponse } from "next/server";
import { scrapingQueue } from "@/src/queues";

export async function POST() {
  try {
    const job = await scrapingQueue.add("manual-scrape", { trigger: "manual" });

    return NextResponse.json({
      success: true,
      jobId: job.id,
      message: "Trend scraping job queued",
    });
  } catch (error) {
    console.error("Scrape trigger error:", error);
    return NextResponse.json(
      { error: "Failed to queue scraping job" },
      { status: 500 }
    );
  }
}
