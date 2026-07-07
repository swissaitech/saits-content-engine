import { Worker, Job } from "bullmq";
import { eq } from "drizzle-orm";
import { db } from "@/src/db";
import { postJobs, contents, brands } from "@/src/db/schema";
import { sendTelegramMessage } from "@/src/services/telegram";
import { uploadVideo } from "@/src/services/social/tiktok";
import { publishToInstagram } from "@/src/services/social/instagram";
import { createPost as createLinkedInPost } from "@/src/services/social/linkedin";

interface PostingJobData {
  contentId: string;
  platform: "instagram" | "tiktok" | "linkedin";
  mediaUrl: string;
  text: string;
  brandId: string;
  postJobId?: string;
}

const connection = {
  url: process.env.REDIS_URL || "redis://localhost:6379",
};

async function getBrandSocial(brandId: string) {
  const [brand] = await db
    .select()
    .from(brands)
    .where(eq(brands.id, brandId))
    .limit(1);

  if (!brand) throw new Error(`Brand ${brandId} not found`);
  return brand.socialAccounts as {
    instagram?: { accessToken: string; igUserId: string };
    tiktok?: { accessToken: string };
    linkedin?: { accessToken: string; authorUrn: string };
  } | null;
}

async function handleTikTok(data: PostingJobData): Promise<string> {
  const social = await getBrandSocial(data.brandId);
  const config = social?.tiktok;
  if (!config?.accessToken) throw new Error("TikTok not configured for brand");

  return uploadVideo({
    accessToken: config.accessToken,
    videoUrl: data.mediaUrl,
    title: data.text,
    privacyLevel: "PUBLIC_TO_EVERYONE",
  });
}

async function handleInstagram(data: PostingJobData): Promise<string> {
  const social = await getBrandSocial(data.brandId);
  const config = social?.instagram;
  if (!config?.accessToken || !config?.igUserId) {
    throw new Error("Instagram not configured for brand");
  }

  return publishToInstagram({
    accessToken: config.accessToken,
    igUserId: config.igUserId,
    mediaType: "REELS",
    mediaUrl: data.mediaUrl,
    caption: data.text,
  });
}

async function handleLinkedIn(data: PostingJobData): Promise<string> {
  const social = await getBrandSocial(data.brandId);
  const config = social?.linkedin;
  if (!config?.accessToken || !config?.authorUrn) {
    throw new Error("LinkedIn not configured for brand");
  }

  const result = await createLinkedInPost({
    accessToken: config.accessToken,
    authorUrn: config.authorUrn,
    text: data.text,
    mediaUrls: data.mediaUrl ? [data.mediaUrl] : undefined,
    mediaType: data.mediaUrl ? "VIDEO" : undefined,
  });

  return result.postId;
}

const PLATFORM_HANDLERS: Record<string, (data: PostingJobData) => Promise<string>> = {
  tiktok: handleTikTok,
  instagram: handleInstagram,
  linkedin: handleLinkedIn,
};

const worker = new Worker<PostingJobData>(
  "social-posting",
  async (job: Job<PostingJobData>) => {
    const { contentId, platform, postJobId } = job.data;

    const handler = PLATFORM_HANDLERS[platform];
    if (!handler) throw new Error(`Unsupported platform: ${platform}`);

    try {
      if (postJobId) {
        await db
          .update(postJobs)
          .set({ status: "processing", updatedAt: new Date() })
          .where(eq(postJobs.id, postJobId));
      }

      const platformPostId = await handler(job.data);
      const now = new Date();

      await db
        .update(postJobs)
        .set({
          status: "posted",
          postedAt: now,
          platformPostId,
          updatedAt: now,
        })
        .where(postJobId ? eq(postJobs.id, postJobId) : eq(postJobs.contentId, contentId));

      await db
        .update(contents)
        .set({ status: "posted", postedAt: now })
        .where(eq(contents.id, contentId));

      await sendTelegramMessage(
        `✅ *Posted to ${platform}*\n\nContent: ${contentId}\nPlatform Post ID: \`${platformPostId}\``
      );

      return { platformPostId };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);

      if (postJobId) {
        await db
          .update(postJobs)
          .set({ status: "failed", errorLog: message, updatedAt: new Date() })
          .where(eq(postJobs.id, postJobId));
      }

      await sendTelegramMessage(
        `❌ *Post failed on ${platform}*\n\nContent: ${contentId}\nError: ${message}`
      );

      throw error;
    }
  },
  {
    connection,
    concurrency: 2,
    limiter: {
      max: 5,
      duration: 60_000,
    },
  }
);

worker.on("completed", (job) => {
  console.log(`[posting-worker] Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.error(`[posting-worker] Job ${job?.id} failed:`, err.message);
});

worker.on("error", (err) => {
  console.error("[posting-worker] Worker error:", err);
});

console.log("[posting-worker] Started, waiting for jobs...");

export { worker };
