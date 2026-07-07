import { pgTable, text, timestamp, jsonb, uuid, integer, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const contentStatusEnum = pgEnum('content_status', [
  'draft',
  'pending',
  'approved',
  'rejected',
  'posted'
]);

export const contentTypeEnum = pgEnum('content_type', [
  'video',
  'image',
  'text'
]);

export const platformEnum = pgEnum('platform', [
  'instagram',
  'tiktok',
  'linkedin'
]);

export const designKitStatusEnum = pgEnum('design_kit_status', [
  'draft',
  'active',
  'archived'
]);

export const brands = pgTable('brands', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  slug: text('slug').notNull().unique(),
  tone: text('tone'),
  voice: text('voice'),
  targetAudience: text('target_audience'),
  socialAccounts: jsonb('social_accounts').$type<{
    instagram?: string;
    tiktok?: string | {
      accessToken: string;
      refreshToken?: string;
      expiresAt?: number;
      refreshExpiresAt?: number;
      openId?: string;
      scope?: string;
      username?: string;
    };
    linkedin?: string;
  }>(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const designKits = pgTable('design_kits', {
  id: uuid('id').defaultRandom().primaryKey(),
  brandId: uuid('brand_id').references(() => brands.id).notNull(),
  name: text('name').notNull(),
  sourceUrl: text('source_url'),
  dna: jsonb('dna').$type<{
    cutStyle?: string;
    pacing?: string;
    colorPalette?: string[];
    musicStyle?: string;
    textStyle?: string;
    typography?: string;
    aspectRatio?: string;
    durationRange?: string;
    hookPattern?: string;
    transitionStyle?: string;
  }>(),
  previewExamples: jsonb('preview_examples').$type<{
    title: string;
    hook: string;
    body: string;
    cta: string;
    styleNotes: string;
  }[]>(),
  status: designKitStatusEnum('status').default('draft').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const contents = pgTable('contents', {
  id: uuid('id').defaultRandom().primaryKey(),
  brandId: uuid('brand_id').references(() => brands.id).notNull(),
  designKitId: uuid('design_kit_id').references(() => designKits.id),
  type: contentTypeEnum('type').notNull(),
  platform: platformEnum('platform').notNull(),
  hook: text('hook'),
  body: text('body'),
  cta: text('cta'),
  script: text('script'),
  status: contentStatusEnum('status').default('draft').notNull(),
  scheduledAt: timestamp('scheduled_at'),
  postedAt: timestamp('posted_at'),
  mediaUrl: text('media_url'),
  thumbnailUrl: text('thumbnail_url'),
  topicSource: text('topic_source'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const trendTopics = pgTable('trend_topics', {
  id: uuid('id').defaultRandom().primaryKey(),
  title: text('title').notNull(),
  sourceUrl: text('source_url'),
  platform: platformEnum('platform'),
  category: text('category'),
  relevanceScore: integer('relevance_score'),
  discoveredAt: timestamp('discovered_at').defaultNow().notNull(),
});

export const postJobs = pgTable('post_jobs', {
  id: uuid('id').defaultRandom().primaryKey(),
  contentId: uuid('content_id').references(() => contents.id).notNull(),
  platform: platformEnum('platform').notNull(),
  status: text('status').default('pending').notNull(),
  scheduledAt: timestamp('scheduled_at'),
  postedAt: timestamp('posted_at'),
  platformPostId: text('platform_post_id'),
  errorLog: text('error_log'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const brandsRelations = relations(brands, ({ many }) => ({
  designKits: many(designKits),
  contents: many(contents),
}));

export const designKitsRelations = relations(designKits, ({ one, many }) => ({
  brand: one(brands, {
    fields: [designKits.brandId],
    references: [brands.id],
  }),
  contents: many(contents),
}));

export const contentsRelations = relations(contents, ({ one, many }) => ({
  brand: one(brands, {
    fields: [contents.brandId],
    references: [brands.id],
  }),
  designKit: one(designKits, {
    fields: [contents.designKitId],
    references: [designKits.id],
  }),
  postJobs: many(postJobs),
}));

export const postJobsRelations = relations(postJobs, ({ one }) => ({
  content: one(contents, {
    fields: [postJobs.contentId],
    references: [contents.id],
  }),
}));
