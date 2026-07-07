import Anthropic from "@anthropic-ai/sdk";
import { eq, and } from "drizzle-orm";
import { db } from "@/src/db";
import { brands, contents, designKits } from "@/src/db/schema";
import { createHeyGenVideo } from "@/src/services/heygen";
import { generateHiggsfieldImage } from "@/src/services/higgsfield";
import { sendContentDrop } from "@/src/services/telegram";

export interface GenerateContentParams {
  brandId: string;
  type: "video" | "image" | "text";
  platform: "instagram" | "tiktok" | "linkedin";
  topic: string;
  designKitId?: string;
  scheduledAt?: string;
}

interface ClaudeContentOutput {
  hook: string;
  body: string;
  cta: string;
  caption: string;
  hashtags: string[];
}

const claude = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const PLATFORM_GUIDELINES: Record<string, string> = {
  instagram:
    "Visual-first platform. Write engaging captions with line breaks. Use up to 20 relevant hashtags. Hooks should work as text overlays. CTAs should drive saves, shares, or link-in-bio clicks.",
  tiktok:
    "Hook MUST grab attention in the first 3 seconds. Keep it authentic and raw. Short-form focus (15-60 seconds). Use trending-style hashtags. CTAs should drive follows or duets.",
  linkedin:
    "Professional thought leadership tone. Longer form is acceptable. Open with a bold statement or question. Use 3-5 professional hashtags. CTAs should drive engagement (comments, reposts).",
};

function buildPrompt(
  brand: typeof brands.$inferSelect,
  platform: string,
  topic: string,
  contentType: string,
  dna?: typeof designKits.$inferSelect["dna"]
): string {
  const parts: string[] = [
    `Create a ${contentType} content piece for ${platform} about: "${topic}"`,
    "",
    `Brand: ${brand.name}`,
    brand.tone ? `Tone: ${brand.tone}` : "",
    brand.voice ? `Voice: ${brand.voice}` : "",
    brand.targetAudience ? `Target Audience: ${brand.targetAudience}` : "",
    "",
    `Platform Guidelines: ${PLATFORM_GUIDELINES[platform] || ""}`,
  ];

  if (dna) {
    parts.push("", "Design Kit Style DNA:");
    if (dna.cutStyle) parts.push(`- Cut Style: ${dna.cutStyle}`);
    if (dna.pacing) parts.push(`- Pacing: ${dna.pacing}`);
    if (dna.colorPalette)
      parts.push(`- Color Palette: ${dna.colorPalette.join(", ")}`);
    if (dna.musicStyle) parts.push(`- Music Style: ${dna.musicStyle}`);
    if (dna.textStyle) parts.push(`- Text Style: ${dna.textStyle}`);
    if (dna.typography) parts.push(`- Typography: ${dna.typography}`);
    if (dna.hookPattern) parts.push(`- Hook Pattern: ${dna.hookPattern}`);
    if (dna.transitionStyle)
      parts.push(`- Transition Style: ${dna.transitionStyle}`);
  }

  parts.push(
    "",
    "The hook must be attention-grabbing — the first 3 seconds for video or the first line for text/image.",
    "Include a clear CTA appropriate for the brand and platform.",
    "Generate relevant hashtags optimized for the platform."
  );

  return parts.filter(Boolean).join("\n");
}

async function generateWithClaude(
  prompt: string
): Promise<ClaudeContentOutput> {
  const response = await claude.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4096,
    tools: [
      {
        name: "generate_content",
        description:
          "Generate structured social media content with hook, body, CTA, caption, and hashtags",
        input_schema: {
          type: "object",
          properties: {
            hook: {
              type: "string",
              description:
                "Attention-grabbing opening. First 3 seconds for video, first line for text/image. Must stop the scroll.",
            },
            body: {
              type: "string",
              description:
                "Main content body. For video: full script. For image: visual description. For text: full post body.",
            },
            cta: {
              type: "string",
              description:
                "Call to action. Platform-appropriate engagement prompt.",
            },
            caption: {
              type: "string",
              description:
                "Full caption for the post including hook, body, and CTA woven together naturally.",
            },
            hashtags: {
              type: "array",
              items: { type: "string" },
              description:
                "Platform-optimized hashtags. Without # prefix. Instagram: up to 20. TikTok: 3-5. LinkedIn: 3-5.",
            },
          },
          required: ["hook", "body", "cta", "caption", "hashtags"],
        },
      },
    ],
    tool_choice: { type: "tool", name: "generate_content" },
    messages: [{ role: "user", content: prompt }],
  });

  const toolUse = response.content.find((block) => block.type === "tool_use");

  if (!toolUse || toolUse.type !== "tool_use") {
    throw new Error("Claude did not return structured content");
  }

  return toolUse.input as ClaudeContentOutput;
}

async function generateMedia(
  type: string,
  script: string,
  caption: string,
  dna?: typeof designKits.$inferSelect["dna"]
): Promise<{ mediaUrl?: string; thumbnailUrl?: string }> {
  if (type === "video") {
    const avatarId = process.env.HEYGEN_DEFAULT_AVATAR_ID;
    const voiceId = process.env.HEYGEN_DEFAULT_VOICE_ID;

    if (!avatarId || !voiceId) {
      return {};
    }

    try {
      const videoId = await createHeyGenVideo(script, avatarId, voiceId);
      return { mediaUrl: `heygen://${videoId}` };
    } catch (error) {
      console.error("HeyGen video creation failed:", error);
      return {};
    }
  }

  if (type === "image") {
    const styleHints: string[] = [];
    if (dna?.colorPalette)
      styleHints.push(`color palette: ${dna.colorPalette.join(", ")}`);
    if (dna?.textStyle) styleHints.push(`style: ${dna.textStyle}`);
    if (dna?.typography) styleHints.push(`typography: ${dna.typography}`);

    const imagePrompt = [
      caption,
      styleHints.length > 0
        ? `Visual style: ${styleHints.join(". ")}`
        : "",
    ]
      .filter(Boolean)
      .join(". ");

    try {
      const result = await generateHiggsfieldImage({
        prompt: imagePrompt,
        width: 1080,
        height: 1080,
        style: dna?.textStyle,
      });
      return { mediaUrl: result };
    } catch (error) {
      console.error("Higgsfield image generation failed:", error);
      return {};
    }
  }

  return {};
}

export async function generateContent(params: GenerateContentParams) {
  const [brand] = await db
    .select()
    .from(brands)
    .where(eq(brands.id, params.brandId))
    .limit(1);

  if (!brand) {
    throw new Error(`Brand not found: ${params.brandId}`);
  }

  let dna: typeof designKits.$inferSelect["dna"] | undefined;

  if (params.designKitId) {
    const [kit] = await db
      .select()
      .from(designKits)
      .where(
        and(
          eq(designKits.id, params.designKitId),
          eq(designKits.brandId, params.brandId)
        )
      )
      .limit(1);

    if (!kit) {
      throw new Error(`Design kit not found: ${params.designKitId}`);
    }

    dna = kit.dna ?? undefined;
  }

  const prompt = buildPrompt(brand, params.platform, params.topic, params.type, dna);
  const generated = await generateWithClaude(prompt);

  const script =
    params.type === "video"
      ? `${generated.hook}\n\n${generated.body}\n\n${generated.cta}`
      : null;

  const media = await generateMedia(
    params.type,
    script || generated.body,
    generated.caption,
    dna
  );

  const [inserted] = await db
    .insert(contents)
    .values({
      brandId: params.brandId,
      designKitId: params.designKitId,
      type: params.type,
      platform: params.platform,
      hook: generated.hook,
      body: generated.body,
      cta: generated.cta,
      script,
      status: "pending",
      scheduledAt: params.scheduledAt
        ? new Date(params.scheduledAt)
        : null,
      mediaUrl: media.mediaUrl,
      thumbnailUrl: media.thumbnailUrl,
      topicSource: params.topic,
    })
    .returning();

  await sendContentDrop({
    id: inserted.id,
    type: inserted.type,
    hook: generated.hook,
    body: generated.body,
    platform: inserted.platform,
    mediaUrl: media.mediaUrl,
  });

  return inserted;
}
