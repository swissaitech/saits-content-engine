import { db } from "@/src/db";
import { trendTopics } from "@/src/db/schema";

export interface TrendItem {
  title: string;
  sourceUrl: string;
  platform: string;
  category: string;
  relevanceScore: number;
}

const AI_KEYWORDS = [
  "ai", "artificial intelligence", "machine learning", "deep learning",
  "llm", "gpt", "claude", "neural", "transformer", "diffusion",
  "generative", "agi", "copilot", "openai", "anthropic", "gemini",
  "stable diffusion", "midjourney", "chatbot", "automation", "agent",
  "rag", "embedding", "fine-tuning", "multimodal", "reasoning",
];

function scoreRelevance(title: string, platform: string, publishedHoursAgo: number): number {
  let score = 0;
  const lower = title.toLowerCase();

  for (const keyword of AI_KEYWORDS) {
    if (lower.includes(keyword)) score += 10;
  }

  if (publishedHoursAgo <= 2) score += 20;
  else if (publishedHoursAgo <= 6) score += 15;
  else if (publishedHoursAgo <= 24) score += 10;
  else if (publishedHoursAgo <= 48) score += 5;

  if (platform === "hackernews") score += 5;
  if (platform === "reddit") score += 3;
  if (platform === "producthunt") score += 8;

  return Math.min(100, score);
}

async function fetchWithTimeout(url: string, timeoutMs = 10000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function scrapeHackerNews(): Promise<TrendItem[]> {
  const items: TrendItem[] = [];

  try {
    const res = await fetchWithTimeout("https://hacker-news.firebaseio.com/v0/topstories.json");
    const ids: number[] = await res.json();
    const top30 = ids.slice(0, 30);

    const stories = await Promise.allSettled(
      top30.map(async (id) => {
        const storyRes = await fetchWithTimeout(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
        return storyRes.json();
      })
    );

    for (const result of stories) {
      if (result.status !== "fulfilled" || !result.value) continue;
      const story = result.value;
      if (!story.title || !story.url) continue;

      const hoursAgo = story.time
        ? (Date.now() / 1000 - story.time) / 3600
        : 72;

      items.push({
        title: story.title,
        sourceUrl: story.url,
        platform: "hackernews",
        category: "technology",
        relevanceScore: scoreRelevance(story.title, "hackernews", hoursAgo),
      });
    }
  } catch (error) {
    console.error("[trend-scraper] HN scrape error:", error);
  }

  return items;
}

export async function scrapeTechCrunch(): Promise<TrendItem[]> {
  const items: TrendItem[] = [];

  try {
    const res = await fetchWithTimeout("https://techcrunch.com/category/artificial-intelligence/feed/");
    const xml = await res.text();

    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    let match;

    while ((match = itemRegex.exec(xml)) !== null) {
      const block = match[1];
      const titleMatch = block.match(/<title>([\s\S]*?)<\/title>/);
      const linkMatch = block.match(/<link>([\s\S]*?)<\/link>/);
      const pubDateMatch = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/);

      if (!titleMatch?.[1] || !linkMatch?.[1]) continue;

      const title = titleMatch[1].replace(/<!\[CDATA\[(.*?)\]\]>/, "$1").trim();
      const url = linkMatch[1].trim();
      let hoursAgo = 24;

      if (pubDateMatch?.[1]) {
        const pubDate = new Date(pubDateMatch[1]);
        hoursAgo = (Date.now() - pubDate.getTime()) / (1000 * 60 * 60);
      }

      items.push({
        title,
        sourceUrl: url,
        platform: "techcrunch",
        category: "ai-news",
        relevanceScore: scoreRelevance(title, "techcrunch", hoursAgo),
      });
    }
  } catch (error) {
    console.error("[trend-scraper] TechCrunch scrape error:", error);
  }

  return items;
}

export async function scrapeProductHunt(): Promise<TrendItem[]> {
  const items: TrendItem[] = [];

  try {
    const res = await fetchWithTimeout("https://www.producthunt.com/feed?category=artificial-intelligence");
    const xml = await res.text();

    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    let match;

    while ((match = itemRegex.exec(xml)) !== null) {
      const block = match[1];
      const titleMatch = block.match(/<title>([\s\S]*?)<\/title>/);
      const linkMatch = block.match(/<link>([\s\S]*?)<\/link>/);
      const pubDateMatch = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/);

      if (!titleMatch?.[1] || !linkMatch?.[1]) continue;

      const title = titleMatch[1].replace(/<!\[CDATA\[(.*?)\]\]>/, "$1").trim();
      const url = linkMatch[1].trim();
      let hoursAgo = 48;

      if (pubDateMatch?.[1]) {
        const pubDate = new Date(pubDateMatch[1]);
        hoursAgo = (Date.now() - pubDate.getTime()) / (1000 * 60 * 60);
      }

      items.push({
        title,
        sourceUrl: url,
        platform: "producthunt",
        category: "ai-products",
        relevanceScore: scoreRelevance(title, "producthunt", hoursAgo),
      });
    }
  } catch (error) {
    console.error("[trend-scraper] ProductHunt scrape error:", error);
  }

  return items;
}

export async function scrapeRedditAI(): Promise<TrendItem[]> {
  const items: TrendItem[] = [];
  const subreddits = ["artificial", "MachineLearning"];

  for (const sub of subreddits) {
    try {
      const res = await fetchWithTimeout(`https://www.reddit.com/r/${sub}/hot.json?limit=25`, 15000);
      const data = await res.json();

      if (!data.data?.children) continue;

      for (const child of data.data.children) {
        const post = child.data;
        if (!post.title || post.stickied) continue;

        const hoursAgo = post.created_utc
          ? (Date.now() / 1000 - post.created_utc) / 3600
          : 72;

        const engagementBoost = Math.min(15, Math.log10(post.score + 1) * 5);

        items.push({
          title: post.title,
          sourceUrl: post.url?.startsWith("http") ? post.url : `https://reddit.com${post.permalink}`,
          platform: "reddit",
          category: "community",
          relevanceScore: Math.min(100, scoreRelevance(post.title, "reddit", hoursAgo) + engagementBoost),
        });
      }
    } catch (error) {
      console.error(`[trend-scraper] Reddit r/${sub} scrape error:`, error);
    }
  }

  return items;
}

function deduplicate(items: TrendItem[]): TrendItem[] {
  const seen = new Map<string, TrendItem>();

  for (const item of items) {
    const key = item.title.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 50);
    const existing = seen.get(key);
    if (!existing || item.relevanceScore > existing.relevanceScore) {
      seen.set(key, item);
    }
  }

  return Array.from(seen.values());
}

export async function aggregateTrends(): Promise<TrendItem[]> {
  const [hn, tc, ph, reddit] = await Promise.allSettled([
    scrapeHackerNews(),
    scrapeTechCrunch(),
    scrapeProductHunt(),
    scrapeRedditAI(),
  ]);

  const all: TrendItem[] = [
    ...(hn.status === "fulfilled" ? hn.value : []),
    ...(tc.status === "fulfilled" ? tc.value : []),
    ...(ph.status === "fulfilled" ? ph.value : []),
    ...(reddit.status === "fulfilled" ? reddit.value : []),
  ];

  const deduped = deduplicate(all);
  deduped.sort((a, b) => b.relevanceScore - a.relevanceScore);

  return deduped;
}

export async function saveTrends(trends: TrendItem[]): Promise<number> {
  let saved = 0;

  for (const trend of trends) {
    if (trend.relevanceScore < 15) continue;

    try {
      await db.insert(trendTopics).values({
        title: trend.title,
        sourceUrl: trend.sourceUrl,
        platform: null,
        category: trend.category,
        relevanceScore: trend.relevanceScore,
      });
      saved++;
    } catch {
      continue;
    }
  }

  return saved;
}
