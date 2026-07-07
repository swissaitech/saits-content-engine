import { Worker, Job } from "bullmq";
import { eq } from "drizzle-orm";
import { orchestrateContent } from "@/src/services/content-orchestrator";
import { db } from "@/src/db";
import { contents } from "@/src/db/schema";

interface ContentJobData {
  brandId: string;
  type: "video" | "image" | "text";
  platform: "instagram" | "tiktok" | "linkedin";
  topic: string;
  designKitId?: string;
  scheduledAt?: string;
}

const connection = {
  url: process.env.REDIS_URL || "redis://localhost:6379",
};

const worker = new Worker<ContentJobData>(
  "content-generation",
  async (job: Job<ContentJobData>) => {
    const result = await orchestrateContent({
      brandId: job.data.brandId,
      type: job.data.type,
      platform: job.data.platform,
      topic: job.data.topic,
      designKitId: job.data.designKitId,
      scheduledAt: job.data.scheduledAt ? new Date(job.data.scheduledAt) : undefined,
    });
    return { contentId: result.id };
  },
  {
    connection,
    concurrency: 3,
    limiter: {
      max: 10,
      duration: 60_000,
    },
  }
);

worker.on("completed", (job) => {
  console.log(`[content-worker] Job ${job.id} completed`);
});

worker.on("failed", async (job, err) => {
  console.error(`[content-worker] Job ${job?.id} failed:`, err.message);

  if (job?.data) {
    try {
      await db
        .update(contents)
        .set({ status: "rejected" })
        .where(eq(contents.topicSource, job.data.topic));
    } catch (dbError) {
      console.error("[content-worker] Failed to update content status:", dbError);
    }
  }
});

worker.on("error", (err) => {
  console.error("[content-worker] Worker error:", err);
});

console.log("[content-worker] Started, waiting for jobs...");

export { worker };
