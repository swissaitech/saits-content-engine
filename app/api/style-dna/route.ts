import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/src/db';
import { designKits } from '@/src/db/schema';
import { eq, and } from 'drizzle-orm';

const querySchema = z.object({
  brandId: z.string().uuid(),
  status: z.enum(['draft', 'active', 'archived']).optional(),
});

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const parsed = querySchema.safeParse({
      brandId: searchParams.get('brandId'),
      status: searchParams.get('status'),
    });

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid query parameters', details: parsed.error.issues },
        { status: 400 },
      );
    }

    const { brandId, status } = parsed.data;

    const conditions = [eq(designKits.brandId, brandId)];
    if (status) {
      conditions.push(eq(designKits.status, status));
    }

    const kits = await db
      .select()
      .from(designKits)
      .where(and(...conditions))
      .orderBy(designKits.createdAt);

    return NextResponse.json(kits);
  } catch (error) {
    console.error('Style DNA list error:', error);
    return NextResponse.json({ error: 'Failed to fetch design kits' }, { status: 500 });
  }
}
