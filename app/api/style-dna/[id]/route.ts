import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/src/db';
import { designKits } from '@/src/db/schema';
import { eq } from 'drizzle-orm';
import type { StyleDNA } from '@/src/services/style-analyzer';

const updateSchema = z.object({
  name: z.string().min(1).optional(),
  status: z.enum(['draft', 'active', 'archived']).optional(),
  dna: z
    .object({
      cutStyle: z.string().optional(),
      pacing: z.string().optional(),
      colorPalette: z.array(z.string()).optional(),
      musicStyle: z.string().optional(),
      textStyle: z.string().optional(),
      typography: z.string().optional(),
      aspectRatio: z.string().optional(),
      durationRange: z.string().optional(),
      hookPattern: z.string().optional(),
      transitionStyle: z.string().optional(),
    })
    .optional(),
});

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const parsed = updateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: parsed.error.issues },
        { status: 400 },
      );
    }

    const [existing] = await db
      .select()
      .from(designKits)
      .where(eq(designKits.id, id));

    if (!existing) {
      return NextResponse.json({ error: 'Design kit not found' }, { status: 404 });
    }

    const updates: Record<string, unknown> = { updatedAt: new Date() };

    if (parsed.data.name !== undefined) {
      updates.name = parsed.data.name;
    }
    if (parsed.data.status !== undefined) {
      updates.status = parsed.data.status;
    }
    if (parsed.data.dna !== undefined) {
      const existingDna = (existing.dna ?? {}) as StyleDNA;
      updates.dna = { ...existingDna, ...parsed.data.dna };
    }

    const [updated] = await db
      .update(designKits)
      .set(updates)
      .where(eq(designKits.id, id))
      .returning();

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Style DNA update error:', error);
    const message = error instanceof Error ? error.message : 'Update failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const [existing] = await db
      .select()
      .from(designKits)
      .where(eq(designKits.id, id));

    if (!existing) {
      return NextResponse.json({ error: 'Design kit not found' }, { status: 404 });
    }

    await db.delete(designKits).where(eq(designKits.id, id));

    return NextResponse.json({ deleted: true, id });
  } catch (error) {
    console.error('Style DNA delete error:', error);
    return NextResponse.json({ error: 'Delete failed' }, { status: 500 });
  }
}
