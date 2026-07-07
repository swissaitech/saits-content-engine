import { db } from '@/src/db';
import { contents, brands, designKits } from '@/src/db/schema';
import { eq } from 'drizzle-orm';
import { generateHiggsfieldImage } from './higgsfield';
import { createHeyGenVideo } from './heygen';
import { sendContentDrop } from './telegram';
import { generateContent } from './deepseek';

export interface GenerateContentParams {
  brandId: string;
  type: 'video' | 'image' | 'text';
  platform: 'instagram' | 'tiktok' | 'linkedin';
  topic: string;
  designKitId?: string;
  scheduledAt?: Date;
}

export async function orchestrateContent(params: GenerateContentParams) {
  const brand = await db.query.brands.findFirst({
    where: eq(brands.id, params.brandId),
  });

  if (!brand) {
    throw new Error('Brand not found');
  }

  let designKitDNA = null;
  if (params.designKitId) {
    const kit = await db.query.designKits.findFirst({
      where: eq(designKits.id, params.designKitId),
    });
    designKitDNA = kit?.dna;
  }

  const generated = await generateContent({
    topic: params.topic,
    brandTone: brand.tone || 'professional',
    brandVoice: brand.voice || 'informative',
    targetAudience: brand.targetAudience || 'general',
    platform: params.platform,
    designKitDNA: designKitDNA || undefined,
  });

  let mediaUrl: string | null = null;

  if (params.type === 'video') {
    try {
      const videoId = await createHeyGenVideo(
        generated.script || generated.body,
        process.env.HEYGEN_AVATAR_ID || '',
        process.env.HEYGEN_VOICE_ID || ''
      );
      mediaUrl = `heygen://${videoId}`;
    } catch (error) {
      console.error('HeyGen video generation failed:', error);
    }
  } else if (params.type === 'image') {
    try {
      const imagePrompt = `${generated.hook} - ${designKitDNA?.colorPalette?.join(', ') || 'professional'} style`;
      const imageUrl = await generateHiggsfieldImage({
        prompt: imagePrompt,
        width: params.platform === 'instagram' ? 1080 : 1920,
        height: params.platform === 'instagram' ? 1080 : 1080,
      });
      mediaUrl = imageUrl;
    } catch (error) {
      console.error('Higgsfield image generation failed:', error);
    }
  }

  const content = await db.insert(contents).values({
    brandId: params.brandId,
    designKitId: params.designKitId,
    type: params.type,
    platform: params.platform,
    hook: generated.hook,
    body: generated.body,
    cta: generated.cta,
    script: generated.script,
    status: 'pending',
    scheduledAt: params.scheduledAt,
    mediaUrl,
    topicSource: 'manual',
  }).returning();

  await sendContentDrop({
    id: content[0].id,
    type: params.type,
    hook: generated.hook,
    body: generated.body,
    platform: params.platform,
    mediaUrl: mediaUrl || undefined,
  });

  return content[0];
}
