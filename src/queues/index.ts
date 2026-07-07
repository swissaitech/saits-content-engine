import { Queue } from 'bullmq';

const connection = {
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379'),
  maxRetriesPerRequest: null as null,
};

export const contentQueue = new Queue('content-generation', { connection });
export const postingQueue = new Queue('social-posting', { connection });
export const scrapingQueue = new Queue('trend-scraping', { connection });
export const styleQueue = new Queue('style-analysis', { connection });
export const telegramQueue = new Queue('telegram-delivery', { connection });
