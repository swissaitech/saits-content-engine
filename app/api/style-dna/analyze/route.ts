import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/src/db';
import { designKits } from '@/src/db/schema';
import { eq } from 'drizzle-orm';
import { analyzeUrl } from '@/src/services/style-analyzer';
import { brands } from '@/src/db/schema';

const analyzeSchema = z.object({
  url: z.string().url(),
  brandId: z.string().uuid(),
  name: z.string().min(1).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = analyzeSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: parsed.error.issues },
        { status: 400 },
      );
    }

    const { url, brandId, name } = parsed.data;

    const [brand] = await db.select().from(brands).where(eq(brands.id, brandId));
    if (!brand) {
      return NextResponse.json({ error: 'Brand not found' }, { status: 404 });
    }

    const dna = await analyzeUrl(url);

    const [designKit] = await db
      .insert(designKits)
      .values({
        brandId,
        name: name ?? `Style DNA - ${new Date().toISOString().slice(0, 10)}`,
        sourceUrl: url,
        dna,
        status: 'draft',
      })
      .returning();

    return NextResponse.json(designKit, { status: 201 });
  } catch (error) {
    console.error('Style DNA analyze error:', error);
    const message = error instanceof Error ? error.message : 'Analysis failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
