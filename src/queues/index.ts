import { Queue } from 'bullmq';
import IORedis from 'ioredis';

const connection = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379', {
  maxRetriesPerRequest: null,
});

export const contentQueue = new Queue('content-generation', { connection });
export const postingQueue = new Queue('social-posting', { connection });
export const scrapingQueue = new Queue('trend-scraping', { connection });
export const styleQueue = new Queue('style-analysis', { connection });
export const telegramQueue = new Queue('telegram-delivery', { connection });
