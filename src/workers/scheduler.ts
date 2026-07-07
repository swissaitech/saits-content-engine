import { Queue } from "bullmq";

const connection = {
  host: process.env.REDIS_HOST || "localhost",
  port: parseInt(process.env.REDIS_PORT || "6379"),
  maxRetriesPerRequest: null as null,
};

const scrapingQueue = new Queue("trend-scraping", { connection });
const postingQueue = new Queue("social-posting", { connection });

export async function initializeScheduledJobs() {
  const existingScraping = await scrapingQueue.getRepeatableJobs();
  const hasScrapingJob = existingScraping.some((j) => j.name === "scheduled-trend-scraping");

  if (!hasScrapingJob) {
    await scrapingQueue.add(
      "scheduled-trend-scraping",
      { trigger: "scheduled" },
      {
        repeat: {
          every: 4 * 60 * 60 * 1000,
        },
        removeOnComplete: {
          age: 24 * 3600,
          count: 10,
        },
      }
    );
    console.log("[scheduler] Trend scraping job scheduled (every 4 hours)");
  }

  const existingTokenRefresh = await postingQueue.getRepeatableJobs();
  const hasTokenRefresh = existingTokenRefresh.some((j) => j.name === "daily-token-refresh");

  if (!hasTokenRefresh) {
    await postingQueue.add(
      "daily-token-refresh",
      { action: "token-refresh" },
      {
        repeat: {
          every: 24 * 60 * 60 * 1000,
        },
        removeOnComplete: {
          age: 24 * 3600,
          count: 5,
        },
      }
    );
    console.log("[scheduler] Token refresh check scheduled (daily)");
  }

  console.log("[scheduler] All scheduled jobs initialized");
}
