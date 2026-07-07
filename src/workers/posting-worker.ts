import { Worker } from 'bullmq';
import { db } from '@/src/db';
import { postJobs, contents } from '@/src/db/schema';
import { eq } from 'drizzle-orm';
import { createPost } from '@/src/services/postiz';
import { sendTelegramMessage } from '@/src/services/telegram';

const redisConnection = {
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379'),
};

async function processJob(job: any) {
  const { contentId, platform } = job.data;

  const content = await db.query.contents.findFirst({
    where: eq(contents.id, contentId),
  });

  if (!content) {
    throw new Error('Content not found');
  }

  const postJob = await db.query.postJobs.findFirst({
    where: eq(postJobs.contentId, contentId),
  });

  if (!postJob) {
    throw new Error('Post job not found');
  }

  try {
    const caption = `${content.hook}\n\n${content.body}\n\n${content.cta}`;

    const postizPost = await createPost({
      content: caption,
      mediaUrls: content.mediaUrl ? [content.mediaUrl] : [],
      platform,
      scheduledAt: content.scheduledAt?.toISOString(),
    });

    await db
      .update(postJobs)
      .set({
        status: 'published',
        platformPostId: postizPost.id,
        postedAt: new Date(),
      })
      .where(eq(postJobs.id, postJob.id));

    await db
      .update(contents)
      .set({
        status: 'posted',
        postedAt: new Date(),
      })
      .where(eq(contents.id, contentId));

    await sendTelegramMessage(
      `✅ Published to ${platform}\n\n` +
      `Content: ${content.hook}\n` +
      `Postiz ID: ${postizPost.id}`
    );

    return { success: true, postizId: postizPost.id };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';

    await db
      .update(postJobs)
      .set({
        status: 'failed',
        errorLog: errorMessage,
      })
      .where(eq(postJobs.id, postJob.id));

    await sendTelegramMessage(
      `❌ Failed to publish to ${platform}\n\n` +
      `Content: ${content.hook}\n` +
      `Error: ${errorMessage}`
    );

    throw error;
  }
}

const worker = new Worker('social-posting', processJob, {
  connection: redisConnection,
  concurrency: 2,
  limiter: {
    max: 5,
    duration: 60000,
  },
});

worker.on('completed', (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on('failed', (job, err) => {
  console.error(`Job ${job?.id} failed:`, err);
});

console.log('📤 Posting worker started');

process.once('SIGINT', () => worker.close());
process.once('SIGTERM', () => worker.close());
