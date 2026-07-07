import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/src/db';
import { designKits } from '@/src/db/schema';
import { eq } from 'drizzle-orm';
import { generatePreview, type StyleDNA } from '@/src/services/style-analyzer';

const previewSchema = z.object({
  designKitId: z.string().uuid(),
  topic: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = previewSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: parsed.error.issues },
        { status: 400 },
      );
    }

    const { designKitId, topic } = parsed.data;

    const [kit] = await db
      .select()
      .from(designKits)
      .where(eq(designKits.id, designKitId));

    if (!kit) {
      return NextResponse.json({ error: 'Design kit not found' }, { status: 404 });
    }

    const dna = (kit.dna ?? {}) as StyleDNA;
    const examples = await generatePreview(dna, topic);

    await db
      .update(designKits)
      .set({ previewExamples: examples, updatedAt: new Date() })
      .where(eq(designKits.id, designKitId));

    return NextResponse.json({ designKitId, topic, examples });
  } catch (error) {
    console.error('Style DNA preview error:', error);
    const message = error instanceof Error ? error.message : 'Preview generation failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
