import { Worker, Job } from "bullmq";
import { sendTelegramMessage } from "@/src/services/telegram";
import { aggregateTrends, saveTrends, type TrendItem } from "@/src/services/trend-scraper";

interface ScrapingJobData {
  trigger: "manual" | "scheduled";
}

const connection = {
  url: process.env.REDIS_URL || "redis://localhost:6379",
};

function formatTrendSummary(trends: TrendItem[]): string {
  const top5 = trends.slice(0, 5);
  const lines = top5.map(
    (t, i) => `${i + 1}. *${t.title}*\n   📊 Score: ${t.relevanceScore} | 🔗 [Source](${t.sourceUrl})`
  );

  return `🔍 *Trend Report — ${new Date().toLocaleDateString()}*\n\n${lines.join("\n\n")}\n\n---\n_${trends.length} trends found, ${trends.filter((t) => t.relevanceScore >= 30).length} high-relevance_`;
}

const worker = new Worker<ScrapingJobData>(
  "trend-scraping",
  async (job: Job<ScrapingJobData>) => {
    console.log(`[scraping-worker] Starting trend aggregation (trigger: ${job.data.trigger})`);

    const trends = await aggregateTrends();
    const saved = await saveTrends(trends);

    console.log(`[scraping-worker] Aggregated ${trends.length} trends, saved ${saved} new`);

    if (trends.length > 0) {
      const summary = formatTrendSummary(trends);
      await sendTelegramMessage(summary);
    }

    return { total: trends.length, saved };
  },
  {
    connection,
    concurrency: 1,
    limiter: {
      max: 1,
      duration: 60_000,
    },
  }
);

worker.on("completed", (job) => {
  console.log(`[scraping-worker] Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.error(`[scraping-worker] Job ${job?.id} failed:`, err.message);
});

worker.on("error", (err) => {
  console.error("[scraping-worker] Worker error:", err);
});

console.log("[scraping-worker] Started, waiting for jobs...");

export { worker };
